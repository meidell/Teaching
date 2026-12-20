#!/usr/bin/env python3
"""Writes /sitemap.xml. Run from the repo root after adding a public page:  python3 shared/build-sitemap.py
Listed are: the root page, the privacy page, and every page of a course with listed:true in courses.json,
except a page that carries noindex, a redirect stub, admin.html, or a path robots.txt disallows.
The last-change date of each page comes from git."""
import json, glob, re, subprocess, urllib.parse, urllib.robotparser, os
SITE = "https://janerikmeidell.com/"
rp = urllib.robotparser.RobotFileParser(); rp.parse(open("robots.txt").read().splitlines())
pages = ["index.html", "privacy.html"]
for c in json.load(open("courses.json"))["courses"]:
    if c.get("listed"):
        pages += sorted(glob.glob(c["dir"] + "/*.html"))
out, seen = [], set()
for f in pages:
    if f in seen or os.path.basename(f) == "admin.html": continue
    seen.add(f)
    head = open(f, encoding="utf-8", errors="ignore").read()[:8000]
    if re.search(r'noindex|http-equiv="refresh"', head, re.I): continue
    url = SITE + ("" if f == "index.html" else urllib.parse.quote(f))
    if url.endswith("/index.html"): url = url[:-10]
    if not rp.can_fetch("*", url): continue
    d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", f], capture_output=True, text=True).stdout.strip()
    out.append("  <url><loc>%s</loc>%s</url>" % (url, "<lastmod>%s</lastmod>" % d if d else ""))
open("sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(out) + "\n</urlset>\n")
print(len(out), "pages in sitemap.xml")
