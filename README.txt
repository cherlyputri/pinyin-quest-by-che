PINYIN QUEST BY CHE — INSTALL
1. Extract ZIP. Upload index.html, style.css, app.js, data.js into repository root (main).
2. Settings > Pages > Deploy from a branch > main > / (root) > Save.
3. Open the GitHub Pages URL and sign in with the existing Firebase email/password.
4. In Firebase Firestore Data check users/{your UID}/learning/state after login.
5. Select Materi, choose 1–5 words to activate, then Play.
Rules must allow only your UID under /users/{userId}/{document=**}. Do not open the database to everyone.
Data uses one Firestore document, maximum 1 MiB; large collections will eventually need migration. Internet required. No passwords in source.
Initial vocabulary and grammar selected from the 13 PDF lessons; BAB 12 not supplied. Source typos normalized: sofa 沙发 shāfā; 商场 shopping center; 晚饭/晚餐 dinner; neutral tones normalized in common words; duplicates hotel removed; combined 做/坐 and 凉鞋/鞋子 separated. BAB 8 examples are not exhaustive. Grammar examples translated with explicit meaning rather than extra dates absent from Chinese. Pinyin/nada notes are abbreviated. No direct PDF import or AI pronunciation grading.
