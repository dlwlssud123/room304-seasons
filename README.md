# 304호의 계절들 (Room 304: Semesters)

기숙사 304호에서 한 학기씩 버티는 대학 생활 시뮬레이션입니다. Defold로 만들었고, Cosmo Hacks 2026 출품작입니다.

- 이웃이 문을 두드리면 선택을 하고, 생활비·마음·학점 중 하나라도 0이 되면 중퇴합니다.
- 각 판이 끝나면 304호 선반에 물건이 하나 남고, 다음 거주자를 돕습니다.
- 엔딩에서는 그 판에 필요했던 도움과 맞는 **실제 한국 복지 제도**를 보여 주고, 시도·시군구를 고르면 우리 동네 지자체 복지를 찾아 줍니다.

## 복지 데이터
공공데이터포털(data.go.kr)에 공개된 한국사회보장정보원 복지서비스 Open API(중앙부처·지자체·민간)를 빌드 시점에 수집해 대학생 기준으로 정리합니다(`tools/fetch_kr_welfare.mjs`, 매주 자동 갱신). API 키는 저장소에 없고 GitHub Secret으로만 씁니다. 신청 자격과 기간은 각 기관 링크에서 확인하세요.

## 빌드
- 데이터·글꼴·그림 생성: `node tools/export_data.mjs`, `python tools/font_check.py`, `python tools/make_room_art.py`
- 테스트: `pandoc lua tests/run.lua`, `pandoc lua tests/gui.lua`
- HTML5: Defold 1.14.2 bob.jar (`--root game --platform wasm-web`). Windows 로컬은 `tools/build_html5_docker.ps1`.

글꼴 라이선스와 출처는 `CREDITS.md`를 보세요.
