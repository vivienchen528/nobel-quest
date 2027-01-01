#!/usr/bin/env python3
"""
Nobel Quest × Stay Curious — Zero-PII Nginx Access Log Bridge Analyzer (P2)

Privacy & Ethics Contract:
  - Reads standard Nginx combined access logs (.log or .log.gz) locally on the server.
  - NEVER outputs, stores, logs, or hashes client IP addresses, cookies, or raw User-Agent strings.
  - Filters out automated crawlers/monitors and non-200 responses.
  - Reports coarse HTTP 200 page-request counts grouped by `issue=YYYYMMDD` and `/learn/` path only.
  - Explicitly labels outputs as coarse page requests (NOT unique people, conversion rates, or classroom learning gains).

Usage:
  python3 scripts/analyze_wechat_bridge_logs.py /var/log/nginx/access.log*
  python3 scripts/analyze_wechat_bridge_logs.py --selftest
"""
import argparse
import gzip
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

NGINX_RE = re.compile(
    r'^\S+\s+\S+\s+\S+\s+\[(?P<ts>[^\]]+)\]\s+'
    r'"(?P<method>[A-Z]+)\s+(?P<target>\S+)\s+HTTP/[0-9.]+"\s+'
    r'(?P<status>\d{3})\s+\S+\s+"[^"]*"\s+"(?P<ua>[^"]*)"'
)

BOT_RE = re.compile(
    r"(?:bot|spider|crawl|slurp|mediapartners|facebookexternalhit|bingpreview|"
    r"curl|wget|python-requests|go-http-client|headlesschrome|lighthouse|"
    r"uptime|monitoring|pingdom|datadog|semrush|ahrefs|mj12bot|yandex|baiduspider)",
    re.IGNORECASE,
)


def open_log(path: Path):
    if path.suffix == ".gz":
        return gzip.open(path, "rt", encoding="utf-8", errors="ignore")
    return path.open("r", encoding="utf-8", errors="ignore")


def analyze_lines(lines) -> dict:
    total_learn_200 = 0
    bots_filtered = 0
    by_issue = defaultdict(lambda: Counter())
    by_path_all = Counter()
    wechat_in_app_hits = Counter()

    for line in lines:
        m = NGINX_RE.match(line)
        if not m:
            continue
        if m.group("method") != "GET" or m.group("status") != "200":
            continue
        target = m.group("target")
        if not target.startswith("/learn/"):
            continue
        ua = m.group("ua")
        if BOT_RE.search(ua):
            bots_filtered += 1
            continue

        parsed = urlsplit(target)
        path = parsed.path
        if any(path.endswith(ext) for ext in (".css", ".js", ".svg", ".ico", ".png", ".jpg", ".webp", ".pdf", ".xml", ".txt", ".json")):
            continue

        total_learn_200 += 1
        by_path_all[path] += 1

        qs = parse_qs(parsed.query)
        src = (qs.get("from") or [""])[0].strip()
        issue = (qs.get("issue") or [""])[0].strip()
        if src == "wechat_sun" and re.fullmatch(r"\d{8}", issue):
            by_issue[issue][path] += 1
            if "micromessenger" in ua.lower():
                wechat_in_app_hits[issue] += 1

    issues_report = []
    for issue in sorted(by_issue.keys(), reverse=True):
        paths = dict(by_issue[issue].most_common())
        issues_report.append({
            "issue": issue,
            "coarse_http_200_requests": sum(paths.values()),
            "wechat_webview_requests": wechat_in_app_hits[issue],
            "top_paths": paths,
        })

    return {
        "privacy_notice": "Zero-PII aggregate summary: no IPs, cookies, or user identifiers recorded. Metrics represent coarse non-bot HTTP 200 GET page requests—not unique individuals, conversion rates, or formal learning gains.",
        "total_non_bot_learn_html_200_requests": total_learn_200,
        "filtered_bot_requests": bots_filtered,
        "wechat_sunday_issues": issues_report,
        "top_learn_paths": dict(by_path_all.most_common(15)),
    }


def format_markdown(report: dict) -> str:
    out = [
        "# Nobel Quest × Stay Curious — Zero-PII Bridge Log Review",
        "",
        f"> {report['privacy_notice']}",
        "",
        f"- Total non-bot `/learn/` HTML HTTP 200 requests: **{report['total_non_bot_learn_html_200_requests']}**",
        f"- Filtered crawler/bot requests: **{report['filtered_bot_requests']}**",
        "",
        "## By Sunday Issue (`?from=wechat_sun&issue=YYYYMMDD`)",
        "",
        "| Issue | Coarse HTTP 200 Requests | In-WeChat Requests | Landing Paths |",
        "| :--- | ---: | ---: | :--- |",
    ]
    if not report["wechat_sunday_issues"]:
        out.append("| *(none recorded yet)* | 0 | 0 | — |")
    else:
        for row in report["wechat_sunday_issues"]:
            p_str = ", ".join(f"`{k}` ({v})" for k, v in row["top_paths"].items())
            out.append(f"| `{row['issue']}` | {row['coarse_http_200_requests']} | {row['wechat_webview_requests']} | {p_str} |")
    return "\n".join(out) + "\n"


def run_selftest():
    sample = [
        '203.0.113.10 - - [03/Jan/2027:10:02:11 +0800] "GET /learn/zh/topic/chemistry-2012/?from=wechat_sun&issue=20270103 HTTP/2.0" 200 45100 "-" "Mozilla/5.0 MicroMessenger/8.0.50"',
        '203.0.113.11 - - [03/Jan/2027:10:05:19 +0800] "GET /learn/zh/topic/chemistry-2012/?from=wechat_sun&issue=20270103 HTTP/2.0" 200 45100 "-" "Mozilla/5.0 Safari/604.1"',
        '203.0.113.12 - - [03/Jan/2027:10:06:01 +0800] "GET /learn/zh/topic/chemistry-2012/?from=wechat_sun&issue=20270103 HTTP/2.0" 200 45100 "-" "Googlebot/2.1"',
        '203.0.113.13 - - [03/Jan/2027:10:08:44 +0800] "GET /learn/en/sunday/ HTTP/2.0" 200 38327 "-" "Mozilla/5.0 Chrome/131.0"',
        '203.0.113.14 - - [03/Jan/2027:10:09:10 +0800] "GET /learn/data/sunday_stories.json HTTP/2.0" 200 10703 "-" "Mozilla/5.0 Chrome/131.0"',
    ]
    rep = analyze_lines(sample)
    serialized = json.dumps(rep, ensure_ascii=False)
    assert "203.0.113" not in serialized, "IP leaked into output!"
    assert rep["total_non_bot_learn_html_200_requests"] == 3
    assert rep["filtered_bot_requests"] == 1
    assert rep["wechat_sunday_issues"][0]["issue"] == "20270103"
    assert rep["wechat_sunday_issues"][0]["coarse_http_200_requests"] == 2
    assert rep["wechat_sunday_issues"][0]["wechat_webview_requests"] == 1
    print("[PASS] Zero-PII Nginx log analyzer self-test passed (0 IP leakage, bot filtered, WeChat counted)")
    print(format_markdown(rep))


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("logs", nargs="*", help="Nginx access log paths (.log or .log.gz)")
    ap.add_argument("--json", action="store_true", help="Output JSON instead of Markdown")
    ap.add_argument("--selftest", action="store_true", help="Run built-in zero-PII verification test")
    args = ap.parse_args()

    if args.selftest:
        run_selftest()
        return

    if not args.logs:
        ap.error("Provide at least one Nginx access log path or run with --selftest")

    def iter_all():
        for p_str in args.logs:
            p = Path(p_str)
            if p.is_file():
                with open_log(p) as fh:
                    for line in fh:
                        yield line

    rep = analyze_lines(iter_all())
    if args.json:
        print(json.dumps(rep, ensure_ascii=False, indent=2))
    else:
        print(format_markdown(rep))


if __name__ == "__main__":
    main()
