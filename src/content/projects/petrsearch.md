---
title: "PetrSearch"
title_additional_info: "Traditional Small-Scale Search Engine"
description: >
  Course project for CS121 at UC irvine.
tools: >
  Python, NumPy, Flask, BeautifulSoup
description_long: >
  While this was supposed to be a four-person group project, I thought I would
  challenge myself and program the entire search engine myself. In doing so,
  I taught myself the ins and outs of how search engines work: tokenization,
  cosine similarity, and massively optimizing the search to be efficient.
date_range: Sept 2024 - Present
image_path: /images/projects/petrsearch/
images: 
  - petrsearch-1
  - petrsearch-2
  - petrsearch-3
bulletpoints:
  - Built a scalable search engine indexing <strong class="text-yellow">55,000+</strong> URLS, supporting incremental corpus growth & efficient retrieval
  - Optimized query execution, averaging <strong class="text-yellow"><100ms</strong> for multi-token queries and <strong class="text-yellow"><10ms</strong> for single tokens, outperforming a <strong class="text-yellow">300ms</strong> threshold
  - Engineered a complex indexing system that merges multiple auxiliary indexes, reducing indexing overhead
  - Optimized index storage and memory management to maintain a <strong class="text-yellow">130MB</strong> index footprint across 55,000+ pages

---