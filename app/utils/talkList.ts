import { TalkType } from "../types";

export const talkList: TalkType[] = [
  {
    title: "You Are the Dataset",
    event: "Festival & Expo Sains Data Nasional 2026",
    meta: "UIN Raden Intan Lampung · Dec 2026 · 35 min",
    description:
      "One online store sent 167 tracking requests in a visit's first minute. Where that data goes, and how to start a career in it.",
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
      "Making the slowest dbt model twice as fast barely helped. Ranking models by cumulative cost found the real fix: a few small models on the critical path.",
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
      "Stop rescanning all of history every run. An incremental dbt model that still catches late orders, demoed on DuckDB.",
    tags: ["dbt", "DuckDB", "Docker"],
    coverPre: "{{ config(",
    coverCode: "materialized='incremental'",
    coverPost: ") }}",
    sourceUrl: "https://github.com/thosangs/dbt_incremental_agg",
  },
  {
    title: "Laporan Pagi Raka: Python Fundamentals & Logic",
    event: "Beginner Python class",
    meta: "1 session · 2.5 hours · Bahasa Indonesia",
    description:
      "Python basics as one story: a coffee-shop report that took 65 minutes by hand becomes a one-second script.",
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
      "Scrape e-commerce sites with BeautifulSoup, Selenium and Scrapy, pull from APIs, and turn it into a small pipeline.",
    tags: ["Python", "Scraping", "API"],
    imgUrl: "/images/talks/dibimbing-scraping.jpg",
    slidesUrl: "https://thosangs.github.io/dibimbing_scraping/",
    sourceUrl: "https://github.com/thosangs/dibimbing_scraping",
  },
  {
    title: "dbt Core: The Brutalist Blueprint",
    event: "Beginner data engineering class",
    meta: "2.5 hours · instruction + live lab",
    description: "From messy raw SQL to a tested, self-documenting dbt DAG on Postgres in Docker.",
    tags: ["dbt", "PostgreSQL", "Docker"],
    imgUrl: "/images/talks/dbt-lecture.jpg",
    slidesUrl: "https://thosangs.github.io/dbt_lecture/",
    sourceUrl: "https://github.com/thosangs/dbt_lecture",
  },
  {
    title: "Spark + Airflow Bootcamp",
    event: "dibimbing.id Data Engineering Bootcamp",
    meta: "Docker lab",
    description:
      "One Docker setup with Spark, Airflow, Kafka, PostgreSQL, Jupyter and DataHub, ready for class.",
    tags: ["Spark", "Airflow", "Kafka"],
    coverPre: "// one docker lab",
    coverCode: "spark · airflow · kafka",
    sourceUrl: "https://github.com/thosangs/dibimbing_spark_airflow",
  },
  {
    title: "Advanced SQL",
    event: "3-day intensive SQL course",
    meta: "dvdrental dataset · PostgreSQL 17",
    description:
      "Window functions, CTEs and subqueries, with SQLPad and pgAdmin in Docker.",
    tags: ["SQL", "PostgreSQL", "Docker"],
    coverPre: "-- window functions",
    coverCode: "OVER (PARTITION BY ...)",
    sourceUrl: "https://github.com/thosangs/dibimbing_sql",
  },
];
