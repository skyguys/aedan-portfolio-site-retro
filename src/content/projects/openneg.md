---
title: "OpenNeg"
title_additional_info: "Film Photography Negative Inversion Tool"
description: >
  A tool I created for myself to invert photo negatives into color positives.
tools: >
  Python, NumPy, OpenCV, OpenGL, Qt
description_long: >
  I originally created this project because I was frustrated with the lack of 
  free-to-use, open-source programs to invert film photos. Film photography 
  inversion isn't as simple as taking a photo and inverting the colors in
  Photoshop- there's a nuanced process in balancing color curves to get the
  right information out. Traditional programs cost quite a bit and required 
  an Adobe Lightroom subscription. Embodying the "broke college student" 
  mindset, I took up the challenge to make my own version.
date_range: Sept 2024 - Present
images: 
  - openneg-1
  - openneg-2
bulletpoints:
  - Developed a Python application to convert film negatives into positive images
  - Implemented <strong class="text-yellow">multithreading</strong> to decouple GUI operations from backend processing and to enable parallel algorithm execution
  - Utilized a <strong class="text-yellow">sliding window</strong> to load & unload images from disk to improve and optimize memory consumption
  - Implemented <strong class="text-yellow">vectorized</strong> image-processing pipelines using <strong class="text-yellow">NumPy and OpenCV</strong> for color inversion, normalization, and channel manipulation

---
