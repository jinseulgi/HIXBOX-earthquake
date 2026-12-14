# HIXBOX · 개인 지진 대피 체험

- 공개 사이트: https://jinseulgi.github.io/HIXBOX-earthquake/
- 메인 사이트: https://yugyeong050913.github.io/HITBOX-Re-act/

개인 계정 jinseulgi가 소유하는 편집 소스 저장소입니다. main에 변경을 올리면 테스트·빌드 후 GitHub Pages로 자동 배포합니다.
기존 학교 모델·이동·충돌·문·삐오·STEP 01~07을 포함합니다. 원본 학교 모델은 손실 없는 분할 압축 파일로 보관하며 무결성을 검사합니다. Git LFS나 별도 원본 GLB 다운로드 없이 실행할 수 있습니다.

## 로컬 실행

Node.js 22.13 이상에서 다음을 실행합니다.

    npm ci
    npm run dev:pio

표시되는 localhost 주소를 브라우저로 엽니다. 로컬 AI를 사용하려면 .env.example을 .env로 복사하고 본인의 GEMINI_API_KEY를 서버 환경변수로 설정하세요. 키를 커밋하거나 클라이언트에 넣지 마세요.
키가 없어도 필수 스토리 음성과 학교 체험은 실행되며 실제 AI 대화 미연결 상태를 표시합니다.

## 검사와 배포

    npm test
    npm run build

배포 파일은 dist/입니다. .github/workflows/pages.yml이 main 푸시 시 자동 게시합니다.
GitHub Pages는 학교 화면을 제공하고, AI 대화는 기존 별도 서버를 사용합니다. API 키는 이 저장소·배포 파일에 없습니다. 일반 브라우저 한국어 TTS와 마이크 인식 기능을 유지합니다.
공개 AI의 무료 사용량과 브라우저 권한에 따라 대화가 제한될 수 있습니다. 유료 API로 자동 전환하지 않습니다.

원래 팀 저장소와 팀 지진 사이트는 삭제하지 않았습니다. 이번 저장소의 변경은 팀 저장소에 자동 반영되지 않습니다.
