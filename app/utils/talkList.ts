import { TalkType } from "../types";

export const talkList: TalkType[] = [
  {
    title: "You Are the Dataset",
    event: "Festival & Expo Sains Data Nasional 2026",
    meta: "UIN Raden Intan Lampung · Dec 2026 · 35 min",
    description:
      "Where data comes from (one online store sent 167 tracking requests in the first minute of a visit), where it lives once it outgrows a laptop, and how a data science student can start a career in data.",
    tags: ["Big data", "Data pipeline", "Career"],
    imgUrl: "/images/talks/uinril-2026.jpg",
    slidesUrl: "https://thosangs.github.io/uinril-2026/",
    sourceUrl: "https://github.com/thosangs/uinril-2026",
  },
  {
    title: "The Real Bottleneck in Your dbt Pipeline",
    event: "PyCon ID 2026",
    meta: "BINUS University, Jakarta · Aug 2026 · Lightning talk · 5 min",
    description:
      "Making the slowest dbt model twice as fast barely moved a nightly pipeline. Ranking models by cumulative cost (their own runtime plus the longest chain feeding them), read straight from manifest.json and run_results.json, points at the critical path instead. The fix was a few small models on that path.",
    tags: ["dbt", "Python"],
    imgUrl: "/images/talks/pycon26.jpg",
    slidesUrl: "https://thosangs.github.io/pycon26/",
    sourceUrl: "https://github.com/thosangs/pycon26",
  },
];

export const classList: TalkType[] = [
  {
    title: "1 Line that saves $1K: Incremental Aggregations with dbt + Python",
    event: "PyCon ID 2025",
    meta: "Trilogi University, Jakarta · Dec 2025 · Class + demo repo",
    description:
      "A class on rebuilding a daily revenue aggregate that rescans its whole history on every run as an incremental dbt model with a sliding window. Each run reprocesses only recent days and still picks up late-arriving orders. The demo runs on dbt and DuckDB in Docker.",
    tags: ["dbt", "DuckDB", "Docker"],
    coverCode: "materialized='incremental'",
    sourceUrl: "https://github.com/thosangs/dbt_incremental_agg",
  },
  {
    title: "Laporan Pagi Raka: Python Fundamentals & Logic",
    event: "Beginner Python class",
    meta: "1 session · 2.5 hours · Bahasa Indonesia",
    description:
      "A beginner Python class told as one story: Raka, a data analyst at a coffee shop, turns a daily report that took 65 minutes by hand into a script that runs in a second. Comes with Colab notebooks and the final script.",
    tags: ["Python", "Colab"],
    imgUrl: "/images/talks/python-lecture.jpg",
    slidesUrl: "https://thosangs.github.io/python_lecture/",
    sourceUrl: "https://github.com/thosangs/python_lecture",
  },
  {
    title: "Web Scraping & API Integration",
    event: "dibimbing.id",
    meta: "Hands-on class · live coding",
    description:
      "Pulling data from e-commerce sites with BeautifulSoup, Selenium, XPath and Scrapy, plus API integration, built step by step into a small data pipeline. Managed with uv so the class can code along.",
    tags: ["Python", "Scraping", "API"],
    imgUrl: "/images/talks/dibimbing-scraping.jpg",
    slidesUrl: "https://thosangs.github.io/dibimbing_scraping/",
    sourceUrl: "https://github.com/thosangs/dibimbing_scraping",
  },
  {
    title: "dbt Core: The Brutalist Blueprint",
    event: "Beginner data engineering class",
    meta: "2.5 hours · instruction + live lab",
    description:
      "A hands-on dbt course on Postgres in Docker, going from messy raw SQL to a tested, self-documenting DAG on the Pagila sample database.",
    tags: ["dbt", "PostgreSQL", "Docker"],
    imgUrl: "/images/talks/dbt-lecture.jpg",
    slidesUrl: "https://thosangs.github.io/dbt_lecture/",
    sourceUrl: "https://github.com/thosangs/dbt_lecture",
  },
];
