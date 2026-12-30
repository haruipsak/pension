# 🏡 난다펜션(Nanda Pension) 홈페이지 제작 및 운영

> **실제 운영 중인 서비스의 예약 플랫폼 구축부터 인프라 자동화 배포까지 전 과정을 경험한 프로젝트입니다.**
> * **서비스 주소:** [https://ndpension.com/](https://ndpension.com/)
> * **개발 기간:** 2025.07.01 ~ 2025.08.14 (약 1.5개월)

---

## 📌 현재 구성 (정적 사이트)

예약 기능을 야놀자 예약 화면(iframe)으로 옮기면서 자체 서버와 DB, 관리자 페이지가 필요 없어져 정적 사이트로 전환했습니다.

| 주소 | 파일 | 내용 |
|---|---|---|
| `/` | `site/index.html` | 객실 정보, 식사 공간, 위치 |
| `/reserv` | `site/reserv/index.html` | 야놀자 예약 화면 |
| `/gallery` | `site/gallery/index.html` | 주변 관광지 |
| `/contact` | `site/contact/index.html` | 지도, 버스 안내 |

* 빌드 과정이 없습니다. HTML을 고치면 바로 반영됩니다.
* 머리말과 꼬리말은 페이지마다 들어 있으므로 전화번호나 메뉴를 바꿀 때는 `site` 전체에서 검색해 함께 고칩니다.
* 카카오맵은 카카오 개발자 콘솔에 등록된 도메인에서만 표시됩니다.

### 로컬에서 보기

```bash
python3 -m http.server 8000 --directory site
```

### 배포

**Docker (Nginx)** — `PORT` 환경 변수로 포트를 바꿀 수 있으며 기본값은 8082입니다.

```bash
docker build -t pension . && docker run -d --name pension -p 8082:8082 pension
```

**기존 Tomcat** — `ROOT.war`와 `webapps/ROOT` 폴더를 치우고 `site` 폴더의 내용을 `webapps/ROOT`에 복사합니다.

---

## 🗂 이전 버전 (Spring Boot)

전환 전 마지막 커밋은 `bf6d18b`입니다. 아래는 이 버전 기준의 기록입니다.

### 🛠 기술 스택

* **언어 (Languages)**
  * Java, JavaScript (ES6+), SQL, HTML5/CSS3
* **프레임워크 (Frameworks)**
  * Spring Boot
* **라이브러리 (Libraries)**
  * MyBatis, Thymeleaf
* **데이터베이스 (DB)**
  * MariaDB
* **형상 및 운영 관리**
  * **형상관리:** Git / GitHub (Issue 기반 브랜치 관리)
  * **CI/CD:** Jenkins (자동 배포 파이프라인 구축)
  * **컨테이너:** Docker (Jenkins, Tomcat 컨테이너 운영)
  * **인프라:** 개인 NAS (Synology/Linux 기반 서버 운영)
  * **도메인:** 호스팅케이알 (도메인 소유권 이전 및 DNS/SSL 관리)

---

### 🚀 주요 성과

1. **CI/CD 자동화 배포 및 형상 관리**
    * Docker와 Jenkins를 연동하여 소스 코드 병합 시 빌드부터 배포까지 전 과정 자동화
    * NAS 서버 내 WAR 파일 교체 및 톰캣 컨테이너 재시작 자동화로 운영 효율성 증대
    * GitHub Issue 기반 브랜치 전략을 통해 작업 단위별 독립성 및 코드 안정성 확보

2. **인프라 구축 및 도메인 관리**
    * 개인 NAS(Linux) 환경에서 컨테이너 기반 서버를 구축하여 물리적 서버 자원 관리 경험 보유
    * 기존 호스팅 업체로부터 도메인 소유권을 직접 이전하고 SSL 설치 및 DNS 설정 완료
    * 서버 가동 상태 모니터링 및 주기적인 로그 점검을 통한 안정적인 서비스 운영

3. **사용자 요구사항 대응 및 시스템 고도화**
    * 실사용자의 관리 편의성을 고려하여 자체 예약 시스템을 외부 전문 솔루션('떠나요') API로 전환
    * 비즈니스 로직 변경에 따른 유연한 아키텍처 수정을 통해 실사용자 만족도 제고
    * 유지보수 관점에서의 기능 개선 및 오류 대응 업무 수행
