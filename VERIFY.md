# Release smoke tests | 2026-12-26
Original make-ten exercised in real Chromium at 320, 390 and 1024 px. Three width profiles passed first-attempt logging, adaptive hints, independent transfer, next-day recall and confirmed local-record clearing. No outbound HTTP(S) requests and no unhandled JS errors observed.

Animation gallery exercised in Chromium at 320, 390 and 768 px. At each width all three fold-box prompts and both make-ten prompts passed step navigation, reset, and text checks. Silent number-line video decoded and played (960×540, 35.041667 seconds, H.264, one video stream, no audio); no horizontal overflow, external requests, or JS errors. Initial QA script missed an await; corrected and reran successfully. FFmpeg full decode check passed. Not a real-device or learning-outcome certification.

History review: the existing repo had one commit, one main branch and no tags; only .gitignore, .nojekyll, README.md, index.html and qa.cjs. Code matched the original open-source candidate; no common hard-coded secret patterns found in the selected files. No real names, student profiles, account credentials, configuration, server endpoints or unclear-origin datasets are included. This limited check is not a full security audit.

Reproduction: see README.md. Playwright 1.66.1 and installed Google Chrome were used, with separate fresh browser contexts.
