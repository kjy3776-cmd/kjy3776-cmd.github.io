/* 꿀TMI — client-side search */
(function () {
  var POSTS = [{"title":"2026 서울 다태아 안심보험 | 쌍둥이 자동가입·보장금액·청구 방법","url":"/posts/seoul-multiple-birth-insurance-2026.html","tags":["서울 다태아 안심보험","쌍둥이 출산 지원","다태아 자녀보험","2026 출산 혜택","메리츠 보험금 청구"],"status":"live"},{"title":"2026 에너지바우처 신청: 대상·지원금액·겨울 사용기한","url":"/posts/energy-voucher-application-2026.html","tags":["돈버는꿀팁","에너지바우처","생활 지원금","난방비 지원금","요금차감","국민행복카드"],"status":"live"},{"title":"주거급여 신청방법: 2026 대상·서류·임차급여 지급 확인","url":"/posts/housing-benefit-application-2026.html","tags":["내집마련꿀팁","주거급여","주거 지원금","소득인정액","임차급여","신청 서류"],"status":"live"},{"title":"여성장애인 출산비용 지원 120만 원 | 대상·중복·신청서류","url":"/posts/disabled-women-childbirth-expense-support.html","tags":["여성장애인 출산비용","출산지원금 120만원","장애인 출산지원금","유산 사산","첫만남이용권 중복","해산급여 중복"],"status":"live"},{"title":"서울형 산후조리경비 100~150만 원 | 90일 거주·사용처·신청","url":"/posts/seoul-postpartum-care-voucher-2026.html","tags":["서울형 산후조리경비","서울 출산지원금","산후조리 바우처","100만원 120만원 150만원","서울 거주 90일"],"status":"live"},{"title":"2026 육아기 근로시간 단축 급여 | 계산법·신청 조건·기간","url":"/posts/childcare-reduced-working-hours-benefit-2026.html","tags":["육아기 근로시간 단축 급여","육아 단축근무","2026 육아 지원","2027 출산 혜택","고용24"],"status":"live"},{"title":"2026 난임치료휴가 급여 | 유급 4일·최대 336,840원 신청","url":"/posts/infertility-treatment-leave-benefit-2026.html","tags":["난임치료휴가 급여","난임휴가","유급 4일","2026 난임치료","2027 임신 지원","고용24"],"status":"live"},{"title":"2026 육아휴직 급여 | 월 250만 원·6+6 특례·신청 방법","url":"/posts/childcare-leave-benefit-2026.html","tags":["육아휴직 급여","2026 육아휴직","부모함께육아휴직제","6+6 육아휴직","단기 육아휴직","고용24"],"status":"live"},{"title":"2026 배우자 출산휴가 급여 | 20일·최대 1,684,210원·신청 방법","url":"/posts/spouse-childbirth-leave-benefit-2026.html","tags":["배우자 출산휴가 급여","배우자 출산전후휴가","아빠 출산휴가 20일","출산예정일 50일","고용24"],"status":"live"},{"title":"2026 출산전후휴가 급여 | 월 220만 원 상한·180일·신청 방법","url":"/posts/maternity-leave-benefit-2026.html","tags":["출산전후휴가 급여","출산휴가 급여 220만원","출산휴가 180일","미숙아 출산휴가","고용24 출산휴가"],"status":"live"},{"title":"고용보험 미적용자 출산급여 150만 원 | 프리랜서·1인 사업자 신청","url":"/posts/uninsured-maternity-benefit.html","tags":["고용보험 미적용자 출산급여","프리랜서 출산지원금","1인 사업자 출산급여","출산급여 150만원","출산 후 1년"],"status":"live"},{"title":"긴급복지 해산비 70만 원 | 위기 가구 출산 전후 신청","url":"/posts/emergency-welfare-childbirth-expense.html","tags":["긴급복지 해산비","출산비 70만원","긴급복지 출산지원","해산급여 중복","출산 예정일 4주"],"status":"live"},{"title":"요양기관 외 출산비 25만 원 | 자택·이송 중 출산 신청","url":"/posts/out-of-hospital-childbirth-benefit.html","tags":["출산 지원금","출산비 25만원","요양기관 외 출산","자택 출산","이송 중 출산","건강보험 요양비"],"status":"live"},{"title":"영유아 발달 정밀검사비 지원 | 심화평가 권고 후 신청","url":"/posts/infant-development-assessment-support.html","tags":["출산 혜택","발달 정밀검사비","심화평가 권고","영유아 발달검사","K-DST","보건소"],"status":"live"},{"title":"영유아 건강검진 무료 대상 | 월령별 검진표·기관 예약","url":"/posts/infant-child-health-screening.html","tags":["출산 혜택","영유아 건강검진","영유아 구강검진","무료 검진","검진 예약","국민건강보험공단"],"status":"live"},{"title":"B형간염 주산기감염 예방사업 | 신생아 접종·검사비 지원","url":"/posts/perinatal-hepatitis-b-prevention-support.html","tags":["출산 지원금","B형간염","주산기감염","수직감염","신생아 예방접종","항원 항체 검사"],"status":"live"},{"title":"영구 불임 예상 난자·정자 냉동 지원 | 최대 200만 원·채취 후 6개월","url":"/posts/fertility-preservation-freezing-support.html","tags":["임신 지원금","영구 불임","난자 냉동","정자 동결","가임력 보전","e보건소"],"status":"live"},{"title":"2026 상반기 근로장려금 지급일 | 12월 17일 예정·심사 조회","url":"/posts/earned-income-tax-credit-first-half-payment-2026.html","tags":["근로장려금","반기","12월 지급일","심사진행상황","홈택스"],"status":"live"},{"title":"직업훈련 생계비 대부 | 12월 18일 은행 실행 마감","url":"/posts/vocational-training-living-cost-loan.html","tags":["취업 지원","직업훈련 생계비 대부","근로복지넷","기업은행","12월 18일"],"status":"live"},{"title":"국민내일배움카드 신청 방법 | 훈련비 300만 원·자부담 확인","url":"/posts/national-vocational-training-card.html","tags":["취업 지원","국민내일배움카드","고용24","훈련비","자부담"],"status":"live"},{"title":"2026 LH 대전·충남 청년 매입임대 536명 | 12월 23일 마감","url":"/posts/lh-daejeon-chungnam-youth-purchase-rental-2026-december.html","tags":["주거 지원","대전 청년 매입임대","충남 청년 매입임대","LH 대전충남","천안 청년주택","아산 논산","12월 23일"],"status":"live"},{"title":"2026 LH 충북 신혼·신생아 매입임대Ⅰ 255명 | 청주·음성 청약","url":"/posts/lh-chungbuk-newlywed-newborn-purchase-rental-2026-december.html","tags":["주거 지원","충북 신혼 신생아 매입임대","청주 신혼부부 임대주택","음성 매입임대","12월 30일"],"status":"live"},{"title":"2026 LH 서울 고령자 매입임대 110세대 | 12월 22·23일 신청 조건","url":"/posts/lh-seoul-senior-purchase-rental-2026-december.html","tags":["서울 고령자 매입임대","LH 고령자 임대주택","강동구 금천구 은평구","주거급여","노인 임대주택"],"status":"live"},{"title":"2026 LH 청주 신혼·신생아 매입임대Ⅱ 21명 | 전세형 청약","url":"/posts/lh-chungbuk-newlywed-newborn-purchase-rental-ii-2026-december.html","tags":["주거 지원","충북 신혼 신생아 매입임대Ⅱ","청주 신혼부부 임대주택","청주 전세형","12월 30일"],"status":"live"},{"title":"2026 LH 충북 청주 청년 매입임대 156명 | 12월 청약·월세","url":"/posts/lh-chungbuk-cheongju-youth-purchase-rental-2026-december.html","tags":["주거 지원","충북 청년 매입임대","청주 청년 매입임대","흥덕구 청년 주택","12월 30일"],"status":"live"},{"title":"2026 LH 경기북부 청년 매입임대 231명 | 고양·김포·파주 신청","url":"/posts/lh-gyeonggi-north-youth-purchase-rental-2026-december.html","tags":["주거 지원","경기북부 청년 매입임대","김포 청년 임대","고양 청년주택","파주 청년 매입임대","12월 23일"],"status":"live"},{"title":"2026 LH 부천 행복주택 420명 모집 | 12월 접수·보증금","url":"/posts/lh-bucheon-happy-housing-2026-december.html","tags":["주거 지원","부천 행복주택","LH 부천","예비입주자","부천상동","부천옥길","12월 23일"],"status":"live"},{"title":"2026 LH 서울 청년 매입임대 4차 | 12월 16일 마감·신청 자격","url":"/posts/lh-seoul-youth-purchase-rental-2026-4th.html","tags":["주거 지원","LH 청년 매입임대","서울 LH","예비입주자","12월 16일"],"status":"live"},{"title":"2026 LH 청년 전세임대 1순위 | 신청 자격·한도·마감","url":"/posts/lh-youth-jeonse-rental-first-priority-2026.html","tags":["LH 청년 전세임대","1순위","전세임대 수시모집","임대보증금","주거 지원"],"status":"live"},{"title":"냉동난자 사용 보조생식술 지원 | 시술비 100만 원 한도와 신청","url":"/posts/frozen-egg-assisted-reproduction-support.html","tags":["냉동난자","보조생식술","냉동난자 해동","시술비 지원","임신 지원금"],"status":"live"},{"title":"임신 사전건강관리 지원 | 가임력 검사비와 신청·청구 기한","url":"/posts/preconception-fertility-test-support.html","tags":["임신 사전건강관리","가임력 검사","난소기능검사","정액검사","임신 지원금"],"status":"live"},{"title":"2026 조기재취업수당 신청 | 11월 임금 기준·지급액 계산","url":"/posts/early-reemployment-allowance-2026.html","tags":["취업 지원","조기재취업수당","실업급여","300만원","재취업수당 신청"],"status":"live"},{"title":"서울 35세 이상 임산부 의료비 최대 50만 원 | 2026·2027 출산예정자 신청","url":"/posts/seoul-pregnancy-medical-expense-35-2026.html","tags":["서울 35세 이상 임산부","고령 임산부 의료비","서울 임신 지원금","2027 출산 혜택","서울 몽땅정보통"],"status":"live"},{"title":"서울 임산부 교통비 70~100만 원 | 2026 대상·신청·사용처","url":"/posts/seoul-pregnancy-transportation-voucher-2026.html","tags":["서울 임산부 교통비","서울 임신 지원금","임산부 바우처","2026 출산 혜택","서울 몽땅정보통"],"status":"live"},{"title":"2026 광역구직활동비 | 실업급여 면접 교통비·숙박비 신청 방법","url":"/posts/wide-area-job-search-expenses-2026.html","tags":["취업 지원","광역구직활동비","실업급여","면접 교통비","숙박비"],"status":"live"},{"title":"2026 실업급여 상병급여 신청 | 질병·부상 인정 기간과 지급액","url":"/posts/unemployment-sickness-benefit-2026.html","tags":["취업 지원","상병급여","실업급여","질병 부상","상병급여 신청"],"status":"live"},{"title":"2026 K-디지털 트레이닝 | 자기부담금·훈련장려금 신청 방법","url":"/posts/k-digital-training-2026.html","tags":["K-디지털 트레이닝","KDT","국비지원 교육","내일배움카드","AI 캠퍼스","훈련장려금","자기부담금"],"status":"live"},{"title":"2026 청년일자리도약장려금 | 기업 720만원·청년 근속지원금 신청","url":"/posts/youth-job-leap-incentive-2026.html","tags":["청년일자리도약장려금","청년 근속지원금","청년고용지원금","비수도권 청년 장기근속","기업 채용 지원","12월 31일"],"status":"live"},{"title":"2026 소상공인 경영안정 바우처 25만원 | 12월 31일 신청 마감","url":"/posts/small-business-stability-voucher-2026.html","tags":["소상공인 경영안정 바우처","소상공인 지원","경영안정바우처","25만원","소상공인24","12월 31일"],"status":"live"},{"title":"2026 소상공인 고용보험료 지원 | 등급별 환급액과 신청 방법","url":"/posts/small-business-employment-insurance-premium-support-2026.html","tags":["소상공인 고용보험료","자영업자 고용보험","보험료 환급","소상공인24","소상공인 지원"],"status":"live"},{"title":"서울 청년 임차보증금 이자지원 2026 | 소득 기준·추천서 신청","url":"/posts/seoul-youth-rental-deposit-interest-support-2026.html","tags":["서울 청년 임차보증금","전세 대출","이자지원","추천서","주거 지원금"],"status":"live"},{"title":"2026 선천성 대사이상 검사비·환아관리 | 1년 신청기한과 특수식이","url":"/posts/congenital-metabolic-screening-diet-support.html","tags":["선천성 대사이상","신생아 선별검사","특수식이","선천성 갑상선기능저하증","출산 지원금"],"status":"live"},{"title":"2026 선천성 난청검사·보청기 지원 | 최대 7만 원·개당 135만 원","url":"/posts/congenital-hearing-screening-hearing-aid-support.html","tags":["선천성 난청","신생아 난청검사","보청기 지원","확진검사","출산 지원금"],"status":"live"},{"title":"2026 국민취업지원제도 | 1·2유형 자격과 구직촉진수당 신청","url":"/posts/national-employment-support-2026.html","tags":["국민취업지원제도","구직촉진수당","취업 지원금","고용24","국취제"],"status":"live"},{"title":"2026 전세보증금 반환보증 보증료 지원 | 최대 40만 원 환급","url":"/posts/jeonse-return-guarantee-fee-support-2026.html","tags":["전세보증금 반환보증","전세보증보험","보증료 지원","보증료 환급","주거 지원금"],"status":"live"},{"title":"2026 미숙아·선천성이상아 의료비 지원 | 한도·신청 서류","url":"/posts/premature-infant-congenital-care-support.html","tags":["미숙아","선천성이상아","NICU","신생아중환자실","의료비 지원"],"status":"live"},{"title":"난임부부 시술비 지원 신청 | 신선배아 110만 원·출산당 25회","url":"/posts/infertility-treatment-cost-support.html","tags":["난임부부","난임 시술비","체외수정","인공수정","임신 지원금"],"status":"live"},{"title":"2026 긴급복지 생계지원 | 가구별 금액·소득 기준과 129 신청","url":"/posts/emergency-welfare-livelihood-support-2026.html","tags":["긴급복지","생계지원","생활 지원금","129"],"status":"live"},{"title":"2026 청년월세 지원 | 신청 마감과 선정 후 이사·지급 확인","url":"/posts/youth-monthly-rent-support-2026.html","tags":["청년월세","주거 지원금","월세 지원","복지로"],"status":"live"},{"title":"청소년산모 임신·출산 의료비 신청 | 만 19세 이하 최대 120만 원","url":"/posts/teen-pregnancy-medical-expense-voucher.html","tags":["청소년산모","임신 지원금","국민행복카드","의료비"],"status":"live"},{"title":"기초생활수급자 해산급여 신청 | 출생아 1명당 70만 원","url":"/posts/basic-livelihood-childbirth-benefit.html","tags":["돈버는꿀팁","해산급여","출산 지원금","기초생활수급자","쌍둥이"],"status":"live"},{"title":"고위험 임산부 의료비 지원 신청 | 19대 질환·300만 원 한도","url":"/posts/high-risk-pregnancy-medical-expense-support.html","tags":["돈버는꿀팁","임신 지원금","고위험 임산부","입원 의료비","임신성 당뇨","조기진통"],"status":"live"},{"title":"산후도우미 바우처 신청 방법과 본인부담금 | 산모·신생아 건강관리","url":"/posts/postpartum-home-care-voucher-application.html","tags":["돈버는꿀팁","산후도우미","산모·신생아 건강관리","출산 지원금","본인부담금"],"status":"live"},{"title":"기저귀·조제분유 바우처 신청: 대상·60일 기한·사용처","url":"/posts/diaper-formula-voucher-application.html","tags":["돈버는꿀팁","기저귀 지원금","기저귀 바우처","조제분유","국민행복카드","출산 지원금"],"status":"live"},{"title":"출산 혜택 총정리: 임신 지원금·첫만남이용권·2027 개편안","url":"/posts/pregnancy-childbirth-benefits-guide-2027.html","tags":["돈버는꿀팁","출산 지원금","임신 지원금","2027 출산 혜택","첫만남이용권","기저귀 바우처","부모급여"],"status":"live"},{ title: "노인장기요양 인정 신청방법: 대상·온라인 제한·의사소견서", url: "/posts/long-term-care-eligibility-application.html", tags: ["건강백과","노인장기요양","장기요양 인정","신청방법","의사소견서"], status: "live" },{ title: "2026 기초연금 신청방법: 65세 생일 한 달 전·기준액·서류", url: "/posts/basic-pension-application-guide.html", tags: ["돈버는꿀팁","기초연금","신청방법","복지로","선정기준액"], status: "live" },{ title: "실업급여 신청방법: 이직확인서·고용24·센터 방문 순서", url: "/posts/unemployment-benefit-application-guide.html", tags: ["돈버는꿀팁","구직급여","실업급여","이직확인서","고용24","고용센터"], status: "live" },{ title: "행복출산 원스톱 신청방법: 출생신고 후 지원서비스 확인", url: "/posts/happy-birth-services-one-stop.html", tags: ["신청·신고","행복출산","출산지원","정부24","부모급여","아동수당"], status: "live" },{"title":"중·고 성적증명서 발급: 졸업 연도·지역·영문 확인","url":"/posts/school-transcript-certificate-online.html","tags":["발급·조회","성적증명서","중고등학교","졸업 연도","정부24"],"status":"live"},{"title":"제적·정원외관리 증명서 발급: 학교급·학적·온라인 신청 확인","url":"/posts/school-removal-certificate-online.html","tags":["발급·조회","제적증명","정원외관리","학적","정부24"],"status":"live"},{"title":"학교생활기록부 발급: 정부24 졸업 연도·제출용·조회 오류 확인","url":"/posts/school-record-certificate-online.html","tags":["발급·조회","학교생활기록부","졸업연도","초중고","정부24"],"status":"live"},{"title":"교육비 납입증명서 발급: 유치원·초중고 신청과 납입 내역 확인","url":"/posts/school-education-payment-certificate.html","tags":["발급·조회","교육비납입증명서","유치원","초중고","정부24"],"status":"live"},{"title":"초·중·고 재학증명서 발급: 본인 온라인 신청·대리 방문 준비","url":"/posts/school-enrollment-certificate.html","tags":["발급·조회","재학증명서","초중고","대리신청","정부24"],"status":"live"},{"title":"자동차 말소사실증명서 발급: 증명용·부활용 구분과 제출 점검","url":"/posts/vehicle-cancellation-certificate.html","tags":["발급·조회","자동차","말소사실증명서","부활용","증명용"],"status":"live"},{"title":"총사업자등록내역 발급: 사실증명 신청·처리 대기·제출 확인","url":"/posts/total-business-registration-history.html","tags":["발급·조회","총사업자등록내역","사실증명","홈택스"],"status":"live"},{"title":"주민등록번호 변경 신청: 유출 입증자료·처리기간·결과 확인","url":"/posts/resident-number-change-application.html","tags":["발급·조회","주민등록번호","유출","변경신청"],"status":"live"},{"title":"입양관계증명서 발급: 일반·상세·친양자 문서 구분과 제출 점검","url":"/posts/adoption-relationship-certificate-online.html","tags":["발급·조회","입양관계증명서","일반","상세","가족관계"],"status":"live"},{"title":"국민연금 반환일시금 퇴직소득 원천징수영수증 발급: 연도·서류 구분","url":"/posts/nps-lump-sum-withholding-certificate.html","tags":["발급·조회","국민연금","반환일시금","퇴직소득","원천징수영수증"],"status":"live"},{"title":"국민연금 연금소득 원천징수영수증 발급: 연도·자료 미표시 확인","url":"/posts/nps-pension-withholding-certificate.html","tags":["발급·조회","국민연금","연금소득","원천징수영수증","세금"],"status":"live"},{"title":"연금산정용 가입내역 확인서 발급: 납부 반영·미납 표시·영문 주의","url":"/posts/nps-calculation-history-certificate.html","tags":["발급·조회","국민연금","연금산정용","가입내역","납부"],"status":"live"},{"title":"국민연금 수급증명 발급: 지급내역·기간·일시금 제외 조건 확인","url":"/posts/nps-benefit-payment-certificate.html","tags":["발급·조회","국민연금","수급증명","지급내역"],"status":"live"},{"title":"면세사업자 수입금액증명 발급: 무료 신청·기간 선택·조회 오류 확인","url":"/posts/exempt-business-income-certificate.html","tags":["발급·조회","면세사업자","수입금액증명","홈택스","세금"],"status":"live"},{"title":"건강검진 실시확인서 직장 제출: 발급 경로·결과통보서 차이·조회 오류","url":"/posts/screening-attendance-certificate-work.html","tags":["발급·조회","건강검진","실시확인서","직장제출","공단"],"status":"live"},{"title":"4대보험 완납증명서 사업장 발급: 납부확인서 차이·미납 표시 확인","url":"/posts/full-insurance-certificate-business.html","tags":["발급·조회","4대보험","완납증명서","사업장","납부 반영"],"status":"live"},{"title":"여권 실효확인서 발급: 국문·영문 신청·비용·대리 준비물 확인","url":"/posts/passport-expiry-certificate-online.html","tags":["발급·조회","여권","실효확인서","정부24","영문"],"status":"live"},{"title":"가족관계 영문증명서 발급: 자녀 미표시·여권정보·제출 전 확인","url":"/posts/english-family-certificate-online.html","tags":["발급·조회","가족관계","영문증명서","여권정보","자녀"],"status":"live"},{"title":"검정고시 합격증명서 발급: 정부24 무료 신청·옛 기록·문서 구분","url":"/posts/ged-pass-certificate-online.html","tags":["발급·조회","검정고시","합격증명","정부24","교육청"],"status":"live"},{"title":"사업자등록사실여부 사실증명 신청: 등록 이력·처리시간·서류 구분","url":"/posts/business-registration-fact-online.html","tags":["발급·조회","사업자등록사실여부","사실증명","홈택스","등록이력"],"status":"live"},{"title":"여권 온라인 재발급 신청: 성인 대상·사진 준비·본인 방문 수령","url":"/posts/passport-online-reissue.html","tags":["발급·조회","여권","온라인재발급","방문수령"],"status":"live"},{"title":"사실증명 신고사실없음 신청: 홈택스·정부24 처리시간과 결과 확인","url":"/posts/no-tax-return-fact-certificate-online.html","tags":["발급·조회","신고사실없음","사실증명","홈택스","처리시간"],"status":"live"},{"title":"지방세 납부확인서 발급: 정부24·위택스 납부내역과 납세증명서 차이","url":"/posts/local-tax-paid-confirmation-online.html","tags":["발급·조회","지방세","납부확인서","납부내역","위택스"],"status":"live"},{"title":"국민연금 소득공제용 납부확인서 발급: 연도 선택·조회 화면·제출 확인","url":"/posts/nps-income-deduction-payment-certificate.html","tags":["발급·조회","국민연금","소득공제용","납부확인서","연도"],"status":"live"},{"title":"운전면허증 분실 재발급: 온라인 신청·수수료·사진·본인 수령 확인","url":"/posts/driver-license-lost-reissue-online.html","tags":["발급·조회","운전면허증","분실","재발급","IC"],"status":"live"},{"title":"차상위계층 확인서 발급: 정부24·복지로 경로와 발급 대상 확인","url":"/posts/near-poverty-confirmation-certificate-online.html","tags":["발급·조회","차상위계층","확인서","정부24","복지로"],"status":"live"},{"title":"자동차등록증 재발급: 자동차365·정부24 신청과 수수료·원본 확인","url":"/posts/vehicle-registration-certificate-reissue.html","tags":["발급·조회","자동차등록증","재발급","정부24","자동차365"],"status":"live"},{"title":"여권 발급기록 증명서 온라인 신청: 국문·영문·수수료·대리 준비물","url":"/posts/passport-issuance-history-certificate-online.html","tags":["발급·조회","여권","발급기록","영문","대리신청"],"status":"live"},{"title":"대학 졸업·성적증명서 정부24 일괄 신청: 방문 수령·수수료·준비물","url":"/posts/university-certificates-gov24-visit-pickup.html","tags":["발급·조회","대학","졸업증명서","성적증명서","방문수령"],"status":"live"},{"title":"휴업사실증명 발급: 홈택스 무료 신청·휴업 신고와 차이·조회 안 될 때","url":"/posts/business-suspension-certificate-online.html","tags":["발급·조회","휴업사실증명","휴업","홈택스"],"status":"live"},{"title":"국세 납부내역증명 발급: 홈택스 무료 신청·기간 선택·납세증명서와 차이","url":"/posts/national-tax-payment-history-certificate-online.html","tags":["발급·조회","국세","납부내역증명","홈택스"],"status":"live"},{"title":"지적도·임야도 인터넷 발급·열람: 무료 범위와 지번 확인, 측량과 차이","url":"/posts/cadastral-map-online-issue-view.html","tags":["발급·조회","지적도","임야도","지번","측량"],"status":"live"},{"title":"부가가치세 과세표준증명 발급: 홈택스 무료 신청·과세기간·조회 오류","url":"/posts/vat-tax-base-certificate-online.html","tags":["발급·조회","부가가치세","과세표준증명","홈택스"],"status":"live"},{"title":"외국인등록 사실증명 인터넷 발급: 정부24 무료 신청·방문 서류·조회 오류","url":"/posts/alien-registration-certificate-online.html","tags":["발급·조회","외국인등록","정부24","사실증명"],"status":"live"},{"title":"폐업사실증명서 인터넷 발급: 홈택스 무료 신청·폐업신고 차이·조회 오류","url":"/posts/business-closure-certificate-online.html","tags":["발급·조회","폐업사실증명","홈택스","정부24"],"status":"live"},{"title":"여권정보증명서 인터넷 발급: 무료 신청·방문 준비물·발급기록증명서 차이","url":"/posts/passport-information-certificate-online.html","tags":["발급·조회","여권정보증명서","정부24","외교부"],"status":"live"},{"title":"초·중·고 졸업증명서 인터넷 발급: 정부24 무료 신청·발급 연도·조회 오류","url":"/posts/school-graduation-certificate-online.html","tags":["발급·조회","졸업증명서","정부24","초중고"],"status":"live"},{"title":"장애인증명서 인터넷 발급: 정부24 무료 신청·방문 대리 서류·조회 오류","url":"/posts/disability-certificate-online.html","tags":["발급·조회","장애인증명서","정부24","등록장애인"],"status":"live"},{"title":"한부모가족증명서 인터넷 발급: 정부24 무료 신청·대상 조건·조회 안 될 때","url":"/posts/single-parent-family-certificate-online.html","tags":["발급·조회","한부모가족증명서","정부24","청소년한부모"],"status":"live"},{"title":"수급자증명서 인터넷 발급: 정부24 무료 신청·주민센터 서류·조회 안 될 때","url":"/posts/basic-livelihood-recipient-certificate-online.html","tags":["발급·조회","수급자증명서","국민기초생활수급자","정부24","복지로"],"status":"live"},{"title":"운전경력증명서 인터넷 발급: 정부24 무료 신청·기간 선택·대리 서류","url":"/posts/driving-career-certificate-online.html","tags":["발급·조회","운전경력증명서","정부24","운전면허"],"status":"live"},{"title":"건강보험 자격확인서 인터넷 발급: 자격득실확인서와 차이·모바일 제출","url":"/posts/health-insurance-eligibility-certificate.html","tags":["발급·조회","건강보험 자격확인서","피부양자","전자증명서"],"status":"live"},{"title":"보건증 인터넷 발급: e보건소 건강진단결과서 조회 안 될 때 확인","url":"/posts/health-certificate-online-ehealth.html","tags":["발급·조회","건강진단결과서","보건증","e보건소"],"status":"live"},{"title":"사업자등록증명 발급: 정부24 무료 신청과 등록증 재발급 차이","url":"/posts/business-registration-certificate-online.html","tags":["발급·조회","사업자등록증명","정부24"],"status":"live"},{"title":"자동차등록원부 인터넷 발급·열람: 갑부·을부 차이와 조회 오류 확인","url":"/posts/vehicle-registration-record-online.html","tags":["발급·조회","자동차등록원부","갑부·을부"],"status":"live"},{"title":"본인서명사실확인서 발급: 방문 준비물·무료 기간·전자확인서 차이","url":"/posts/personal-signature-confirmation-certificate.html","tags":["발급·조회","본인서명사실확인서","인감증명서"],"status":"live"},{"title":"토지이용계획확인서 열람·발급: 토지이음 조회와 정부24 신청 차이","url":"/posts/land-use-plan-view-certificate.html","tags":["발급·조회","토지이용계획","토지이음"],"status":"live"},{"title":"토지대장 인터넷 발급·열람: 정부24 무료 신청과 지번 확인","url":"/posts/land-register-online-issue-view.html","tags":["발급·조회","토지대장","정부24"],"status":"live"},{"title":"병적증명서 인터넷 발급: 정부24 신청·대리 방문·초본 대체 조건","url":"/posts/military-service-certificate-online.html","tags":["발급·조회","병적증명서","정부24"],"status":"live"},{"title":"지방세 세목별 과세증명서 발급: 과세지역·기간·미과세 확인","url":"/posts/local-tax-itemized-certificate-online.html","tags":["발급·조회","지방세","세목별 과세증명"],"status":"live"},{"title":"출입국사실증명 발급: 정부24 신청·조회 기간·기록 확인 방법","url":"/posts/immigration-fact-certificate-online.html","tags":["발급·조회","출입국사실증명","정부24"],"status":"live"},{"title":"국민연금 가입증명서 발급: PC 출력·모바일 전자문서 제출 방법","url":"/posts/national-pension-membership-certificate-online.html","tags":["발급·조회","국민연금","가입증명서"],"status":"live"},{"title":"소득금액증명 발급: 정부24 무료 신청·귀속연도·신고내역 없음 확인","url":"/posts/income-certificate-online.html","tags":["발급·조회","소득금액증명","재발급"],"status":"live"},{"title":"주민등록증 재발급 신청: 정부24 사진·수수료·수령 조건","url":"/posts/resident-id-card-reissue-online.html","tags":["발급·조회","주민등록증","재발급"],"status":"live"},
    {
      title: "건강보험 피부양자 등록 방법: 90일 기준·서류·온라인 신고",
      url: "/posts/health-insurance-dependent-registration-90-days.html",
      tags: ["건강백과", "건강보험", "피부양자 등록", "피부양자 자격취득 신고", "90일", "가족관계증명서", "국민건강보험공단"],
      status: "live"
    },
    {
      title: "양도소득세 신고방법·기한·서류·가산세: 부동산 예정신고부터 확인",
      url: "/posts/capital-gains-tax-filing-deadline-documents-penalty.html",
      tags: ["돈버는꿀팁", "양도소득세", "양도소득세 신고방법", "양도소득세 신고기한", "양도소득세 서류", "양도소득세 가산세", "홈택스"],
      status: "live"
    },
    {
      title: "제적등본·초본 인터넷 발급: 차이와 법원 신청 경로",
      url: "/posts/removed-family-register-certificate-online.html",
      tags: ["생활·행정", "제적등본", "제적초본", "제적부", "옛 호적", "인터넷 발급", "전자가족관계등록시스템"],
      status: "live"
    },
    {
      title: "기본증명서 인터넷 발급: 일반·상세 선택과 개명 이력 확인",
      url: "/posts/basic-certificate-online-general-detailed.html",
      tags: ["생활·행정", "기본증명서", "인터넷 발급", "일반증명서", "상세증명서", "개명 이력", "전자가족관계등록시스템"],
      status: "live"
    },
    {
      title: "혼인관계증명서 인터넷 발급: 일반·상세 선택과 이혼 이력 확인",
      url: "/posts/marriage-relationship-certificate-online.html",
      tags: ["생활·행정", "혼인관계증명서", "인터넷 발급", "일반증명서", "상세증명서", "전자가족관계등록시스템"],
      status: "live"
    },
    {
      title: "건강보험료 납부확인서 온라인 발급: 기간·용도 선택과 출력 확인",
      url: "/posts/nhis-premium-payment-certificate-online.html",
      tags: ["건강백과", "건강보험료", "납부확인서", "건강보험료 납부확인서 발급", "정부24", "국민건강보험공단"],
      status: "live"
    },
    {
      title: "상속포기 방법: 3개월 기한·가정법원 신고·서류 확인",
      url: "/posts/inheritance-renunciation-deadline-court.html",
      tags: ["생활·행정", "상속포기", "상속포기 방법", "상속포기 3개월", "가정법원"],
      status: "live"
    },
    {
      title: "사망신고 언제까지? 1개월 기한·신고인·방문 준비서류",
      url: "/posts/death-registration-deadline-documents.html",
      tags: ["생활·행정", "사망신고", "사망신고 기한", "사망진단서", "가족관계등록"],
      status: "live"
    },
    {
      title: "인감증명서 인터넷 발급 가능할까? 일반용·부동산·금융기관 제출 구분",
      url: "/posts/seal-certificate-online-eligible-purposes.html",
      tags: ["내집마련꿀팁", "인감증명서", "정부24", "부동산 매도용", "금융기관 제출용"],
      status: "live"
    },
    {
      title: "혼인신고 어디서 하나요? 증인 2명·한쪽만 방문할 때 준비물",
      url: "/posts/marriage-registration-visit-witnesses.html",
      tags: ["생활·행정", "혼인신고", "혼인신고 증인", "한쪽만 혼인신고", "혼인관계증명서"],
      status: "live"
    },
    {
      title: "가족관계증명서 인터넷 발급: 일반·상세·특정 선택과 자녀 확인",
      url: "/posts/family-relationship-certificate-online.html",
      tags: ["생활·행정", "가족관계증명서", "인터넷 발급", "일반증명서", "상세증명서"],
      status: "live"
    },
    {
      title: "출생신고 언제·어디서 하나요? 1개월 기한과 온라인·방문 준비물",
      url: "/posts/birth-registration-online-or-visit.html",
      tags: ["생활·행정", "출생신고", "출생증명서", "온라인 출생신고", "전자가족관계등록시스템"],
      status: "live"
    },
    {
      title: "지방세 환급금 조회·신청: 위택스와 서울 ETAX에서 확인하는 방법",
      url: "/posts/wetax-local-tax-refund-lookup.html",
      tags: ["돈버는꿀팁", "지방세 환급금", "위택스", "스마트위택스", "서울시 ETAX"],
      status: "live"
    },
    {
      title: "주택 임대차계약 신고 대상·기한·온라인 신청",
      url: "/posts/rental-contract-report-eligibility-online.html",
      tags: ["내집마련꿀팁", "임대차 신고", "전월세 신고", "보증금 6천만 원", "월세 30만 원"],
      status: "live"
    },
    {
      title: "전월세 계약 전 확정일자 부여현황 확인: 임대인 동의와 선순위 보증금",
      url: "/posts/fixed-date-rental-history-before-lease.html",
      tags: ["내집마련꿀팁", "확정일자 부여현황", "선순위 보증금", "임대인 동의", "전월세 계약"],
      status: "live"
    },
    {
      title: "정부24 전입신고 통보서비스 신청: 세대주·소유자·임대인 자격과 서류",
      url: "/posts/move-in-notification-service-eligibility.html",
      tags: ["내집마련꿀팁", "전입신고 통보서비스", "세대주", "소유자", "임대인", "주소 변경 알림", "정부24"],
      status: "live"
    },
    {
      title: "전월세 임대인 미납국세 열람: 동의 없이 가능한 보증금·신청 기한",
      url: "/posts/unpaid-national-tax-inspection-before-lease.html",
      tags: ["내집마련꿀팁", "미납국세 열람", "전월세 계약", "임대인 동의", "보증금 1천만원", "세무서"],
      status: "live"
    },
    {
      title: "전세계약 전 HUG 안심전세 앱 집주인 정보조회: 임대인 동의·신청 조건",
      url: "/posts/hug-ansimjeonse-landlord-info-before-contract.html",
      tags: ["내집마련꿀팁", "HUG", "안심전세", "임대인 정보조회", "전세계약", "집주인 조회"],
      status: "live"
    },
    {
      title: "전월세 계약 전 임대인 국세 납세증명서 확인: 지방세와 차이·발급 경로",
      url: "/posts/national-tax-certificate-before-lease.html",
      tags: ["내집마련꿀팁", "국세 납세증명서", "전월세 계약", "임대인", "정부24", "홈택스"],
      status: "live"
    },
    {
      title: "전월세 계약 전 건축물대장 무료 열람: 정부24에서 용도·위반 표시 확인",
      url: "/posts/building-register-before-lease-online.html",
      tags: ["내집마련꿀팁", "건축물대장", "정부24", "무료 열람", "집합건축물대장", "위반건축물", "전월세 계약"],
      status: "live"
    },
    {
      title: "국민건강보험 환급금 3가지 차이와 조회·신청 방법",
      url: "/posts/nhis-refund-lookup-types.html",
      tags: ["건강백과", "건강보험 환급금", "본인부담상한액 초과금", "본인부담금환급금", "보험료 환급금", "국민건강보험공단", "환급금 조회", "환급금 신청"],
      status: "live"
    },
    {
      title: "원천동 광교 A17 자연앤센트레빌 600호 공급 계획: 위치·지분적립형·청약 자격 확인",
      url: "/posts/gwanggyo-a17-centreville-supply-guide.html",
      tags: ["내집마련꿀팁", "광교 A17", "광교 자연앤센트레빌", "원천동", "원천동 633", "지분적립형", "공공분양", "청약 자격", "600호"],
      status: "live"
    },
    {
      title: "힐스테이트 안양펠루스 줍줍 5억대? 10월 2일 임의공급 6세대 분양가·청약 조건",
      url: "/posts/hillstate-anyang-pellus-random-supply-2026.html",
      tags: ["내집마련꿀팁", "힐스테이트 안양펠루스", "안양동", "줍줍", "임의공급", "무순위", "분양가", "청약홈", "2026940215"],
      status: "live"
    },
    {
      title: "지방세 납세증명서 인터넷 발급: 정부24 무료 신청과 유효기간 확인",
      url: "/posts/local-tax-payment-certificate-online.html",
      tags: ["돈버는꿀팁", "지방세", "지방세 납세증명서", "완납증명", "정부24", "유효기간", "무료 발급"],
      status: "live"
    },
    {
      title: "건강보험 자격득실확인서 온라인 발급: 정부24·공단 경로와 제출 전 확인",
      url: "/posts/health-insurance-qualification-history-online.html",
      tags: ["건강백과", "건강보험", "자격득실확인서", "정부24", "국민건강보험공단", "온라인 발급", "재직증명서"],
      status: "live"
    },
    {
      title: "전입세대확인서 열람·발급: 전월세 계약 전 신청 자격·준비물·방문 수수료",
      url: "/posts/move-in-household-certificate-before-lease.html",
      tags: ["내집마련꿀팁", "전입세대확인서", "전입세대열람", "전월세 계약", "방문 신청", "주민센터", "열람 수수료"],
      status: "live"
    },
    {
      title: "국민연금 예상연금액 조회: 가입내역 기반 조회와 모의계산 차이",
      url: "/posts/nps-expected-pension-lookup.html",
      tags: ["돈버는꿀팁", "국민연금", "예상연금액", "가입내역", "납부내역", "모의계산", "연금 조회"],
      status: "live"
    },
    {
      title: "주민등록등본 인터넷 발급 방법: 정부24 무료 신청·초본 선택·출력 확인",
      url: "/posts/gov24-resident-registration-copy-online.html",
      tags: ["내집마련꿀팁", "주민등록등본", "주민등록표 등본", "주민등록표 초본", "정부24", "인터넷 발급", "무료 발급"],
      status: "live"
    },
    {
      title: "국가건강검진 결과 온라인 조회·출력: 공단에서 안 보일 때 확인 순서",
      url: "/posts/health-checkup-results-online.html",
      tags: ["건강백과", "국가건강검진", "건강검진 결과", "결과조회", "결과 출력", "국민건강보험공단"],
      status: "live"
    },
    {
      title: "2026년 국가건강검진 대상자 조회: 일반·암검진 확인과 검진기관 찾기",
      url: "/posts/national-health-checkup-eligibility-lookup.html",
      tags: ["건강백과", "국가건강검진", "건강검진 대상자", "일반건강검진", "암검진", "검진기관", "국민건강보험공단", "2026"],
      status: "live"
    },
    {
      title: "전입신고와 확정일자 차이: 전월세 세입자가 둘 다 확인해야 하는 이유",
      url: "/posts/move-in-report-fixed-date-difference.html",
      tags: ["내집마련꿀팁", "전입신고", "확정일자", "대항력", "우선변제권", "전월세", "보증금", "이사"],
      status: "live"
    },
    {
      title: "전월세 계약 전 등기사항증명서 확인: 소유자·근저당·신탁 점검",
      url: "/posts/lease-registry-before-contract.html",
      tags: ["내집마련꿀팁", "전월세", "등기사항증명서", "등기부등본", "인터넷등기소", "소유자", "근저당", "신탁", "전세사기 예방"],
      status: "live"
    },
    {
      title: "청년도약계좌 부분인출: 2년·3년 조건과 정부기여금",
      url: "/posts/youth-leap-account-partial-withdrawal.html",
      tags: ["돈버는꿀팁", "청년도약계좌", "부분인출", "2년", "3년", "정부기여금", "중도해지", "서민금융진흥원"],
      status: "live"
    },
    {
      title: "예방접종증명서 온라인 발급: 본인·자녀 국문·영문 신청과 기록 누락 확인",
      url: "/posts/vaccination-certificate-online.html",
      tags: ["건강백과", "예방접종증명서", "질병관리청", "예방접종도우미", "접종기록", "국문", "영문", "자녀"],
      status: "live"
    },
    {
      title: "정부24 전입신고 온라인 신청: 세대주 확인·처리결과 조회",
      url: "/posts/gov24-move-in-report-status.html",
      tags: ["정부24", "전입신고", "세대주 확인", "처리완료", "나의 신청내역", "이사", "내집마련꿀팁"],
      status: "live"
    },
    {
      title: "홈택스 미수령 국세환급금 조회·환급계좌 신고 방법",
      url: "/posts/hometax-unclaimed-refund-account.html",
      tags: ["국세청", "홈택스", "국세환급금", "미수령 환급금", "환급금찾기", "환급계좌", "돈버는꿀팁"],
      status: "live"
    },
    {
      title: "정부24 혜택알리미 ‘나의 혜택’ 조회 방법: 로그인·이용동의부터 신청 확인까지",
      url: "/posts/gov24-benefit-alert-my-benefits.html",
      tags: ["정부24", "혜택알리미", "나의 혜택", "정부 혜택 조회", "지원금", "돈버는꿀팁", "간편찾기"],
      status: "live"
    },
  ];

  var primaryCategories = {"/posts/long-term-care-eligibility-application.html":"건강백과","/posts/health-insurance-qualification-history-online.html":"발급·조회","/posts/wetax-local-tax-refund-lookup.html":"돈버는꿀팁","/posts/rental-contract-report-eligibility-online.html":"신청·신고","/posts/health-insurance-dependent-registration-90-days.html":"신청·신고","/posts/capital-gains-tax-filing-deadline-documents-penalty.html":"신청·신고","/posts/removed-family-register-certificate-online.html":"발급·조회","/posts/basic-certificate-online-general-detailed.html":"발급·조회","/posts/marriage-relationship-certificate-online.html":"발급·조회","/posts/nhis-premium-payment-certificate-online.html":"발급·조회","/posts/fixed-date-rental-history-before-lease.html":"내집마련꿀팁","/posts/move-in-notification-service-eligibility.html":"신청·신고","/posts/unpaid-national-tax-inspection-before-lease.html":"내집마련꿀팁","/posts/hug-ansimjeonse-landlord-info-before-contract.html":"내집마련꿀팁","/posts/national-tax-certificate-before-lease.html":"발급·조회","/posts/building-register-before-lease-online.html":"내집마련꿀팁","/posts/nhis-refund-lookup-types.html":"돈버는꿀팁","/posts/gwanggyo-a17-centreville-supply-guide.html":"내집마련꿀팁","/posts/hillstate-anyang-pellus-random-supply-2026.html":"내집마련꿀팁","/posts/local-tax-payment-certificate-online.html":"발급·조회","/posts/move-in-household-certificate-before-lease.html":"발급·조회","/posts/nps-expected-pension-lookup.html":"돈버는꿀팁","/posts/gov24-resident-registration-copy-online.html":"발급·조회","/posts/health-checkup-results-online.html":"건강백과","/posts/national-health-checkup-eligibility-lookup.html":"건강백과","/posts/move-in-report-fixed-date-difference.html":"내집마련꿀팁","/posts/lease-registry-before-contract.html":"내집마련꿀팁","/posts/youth-leap-account-partial-withdrawal.html":"돈버는꿀팁","/posts/unemployment-benefit-application-guide.html":"돈버는꿀팁","/posts/basic-pension-application-guide.html":"돈버는꿀팁","/posts/vaccination-certificate-online.html":"발급·조회","/posts/gov24-move-in-report-status.html":"신청·신고","/posts/hometax-unclaimed-refund-account.html":"돈버는꿀팁","/posts/gov24-benefit-alert-my-benefits.html":"돈버는꿀팁","/posts/inheritance-renunciation-deadline-court.html":"신청·신고","/posts/death-registration-deadline-documents.html":"신청·신고","/posts/birth-registration-online-or-visit.html":"신청·신고","/posts/happy-birth-services-one-stop.html":"신청·신고","/posts/family-relationship-certificate-online.html":"발급·조회","/posts/marriage-registration-visit-witnesses.html":"신청·신고","/posts/seal-certificate-online-eligible-purposes.html":"발급·조회"};
  POSTS.forEach(function(p) { if (primaryCategories[p.url]) p.tags[0] = primaryCategories[p.url]; });
  function normalize(s) {
    return (s || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function search(q) {
    q = normalize(q);
    if (!q) return [];
    var parts = q.split(" ").filter(Boolean);
    return POSTS.filter(function (p) {
      if (p.status !== "live") return false;
      var hay = normalize(p.title + " " + p.tags.join(" "));
      return parts.every(function (part) {
        return hay.indexOf(part) !== -1;
      });
    });
  }

  function render(results, box) {
    if (!results.length) {
      box.innerHTML = '<div class="search-empty">검색 결과가 없습니다.</div>';
      box.classList.add("open");
      return;
    }
    box.innerHTML = results
      .map(function (p) {
        return (
          '<a href="' +
          p.url +
          '"><strong>' +
          p.title +
          "</strong>" +
          '<span class="sr-tags">' +
          p.tags.slice(0, 4).join(" · ") +
          "</span></a>"
        );
      })
      .join("");
    box.classList.add("open");
  }

  function init() {
    var input = document.getElementById("site-search");
    var box = document.getElementById("search-results");
    if (!input || !box) return;

    var timer;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var q = input.value;
        if (!normalize(q)) {
          box.classList.remove("open");
          box.innerHTML = "";
          return;
        }
        render(search(q), box);
      }, 120);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        box.classList.remove("open");
        input.blur();
      }
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".search-wrap")) {
        box.classList.remove("open");
      }
    });
  }

  function enhanceNavigation() {
    document.querySelectorAll(".site-header .header-inner").forEach(function (header) {
      if (header.querySelector(".nav")) return;
      var nav = document.createElement("nav");
      nav.className = "nav";
      nav.setAttribute("aria-label", "주 메뉴");
      header.appendChild(nav);
    });
    document.querySelectorAll(".site-header .nav").forEach(function (nav) {
      if (nav.querySelector(".search-wrap")) return;
      var wrap = document.createElement("div");
      wrap.className = "search-wrap";
      wrap.innerHTML = '<label class="visually-hidden" for="site-search">사이트 글 검색</label><input type="search" id="site-search" class="search-input" placeholder="글 검색..." autocomplete="off" aria-controls="search-results"><div id="search-results" class="search-results" aria-live="polite"></div>';
      nav.appendChild(wrap);
    });
    document.querySelectorAll(".nav").forEach(function (nav) {
      if (nav.querySelector('a[href="/articles.html"]')) return;
      var search = nav.querySelector(".search-wrap");
      if (!search) return;
      var link = document.createElement("a");
      link.href = "/articles.html";
      link.textContent = "전체 글";
      link.className = "nav-hide-sm";
      nav.insertBefore(link, search);
    });
    document.querySelectorAll(".footer-links").forEach(function (footer) {
      if (footer.querySelector('a[href="/articles.html"]')) return;
      var link = document.createElement("a");
      link.href = "/articles.html";
      link.textContent = "전체 글";
      footer.appendChild(link);
    });
  }

  function enhanceContents() {
    var article = document.querySelector(".post-wrap");
    var body = article && article.querySelector(".post-body");
    if (!body) return;
    var headings = Array.prototype.filter.call(body.querySelectorAll("h2"), function (heading) {
      return !heading.closest(".toc, .related, .manual-ad");
    });
    if (!headings.length) return;
    article.classList.add("reading-layout");
    var entries = headings.map(function (heading, index) {
      var section = heading.closest("section[id]");
      var target = heading.id ? heading : (section || heading);
      if (!target.id) {
        var id = "article-section-" + (index + 1);
        while (document.getElementById(id)) id += "-heading";
        target.id = id;
      }
      return { id: target.id, title: heading.textContent.trim() };
    });
    function links(container, list) {
      entries.forEach(function (entry) {
        var link = document.createElement("a");
        link.href = "#" + entry.id;
        link.textContent = entry.title;
        if (list) {
          var item = document.createElement("li");
          item.appendChild(link);
          container.appendChild(item);
        } else container.appendChild(link);
      });
    }
    if (!article.querySelector(".reading-sidebar")) {
      var sidebar = document.createElement("aside");
      sidebar.className = "reading-sidebar";
      sidebar.setAttribute("aria-label", "본문 목차");
      var title = document.createElement("h2");
      title.textContent = "빠른 이동";
      sidebar.appendChild(title);
      var nav = document.createElement("nav");
      nav.setAttribute("aria-label", "본문 목차");
      links(nav, false);
      sidebar.appendChild(nav);
      body.insertAdjacentElement("afterend", sidebar);
    }
    if (!body.querySelector(".toc")) {
      var toc = document.createElement("nav");
      toc.className = "toc";
      toc.setAttribute("aria-label", "본문 목차");
      var label = document.createElement("div");
      label.className = "toc-title";
      label.textContent = "목차";
      toc.appendChild(label);
      var list = document.createElement("ol");
      links(list, true);
      toc.appendChild(list);
      var firstSection = headings[0];
      while (firstSection.parentNode !== body) firstSection = firstSection.parentNode;
      body.insertBefore(toc, firstSection);
    }
  }

  function enhanceBackToTop() {
    if (document.querySelector(".back-to-top")) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "back-to-top";
    button.setAttribute("aria-label", "맨 위로 이동");
    button.innerHTML = '<span aria-hidden="true">↑</span><span>맨 위로</span>';
    button.hidden = true;
    button.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
    document.body.appendChild(button);
    function update() { button.hidden = window.scrollY < 300; }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function enhanceRelated() {
    var related = document.querySelector(".related ul");
    if (!related) return;
    var path = window.location.pathname;
    var current = POSTS.find(function (p) { return p.url === path; });
    var existing = Array.prototype.map.call(related.querySelectorAll("a"), function (a) { return a.getAttribute("href"); });
    var currentTags = current ? current.tags.map(normalize) : [];
    var candidates = POSTS.filter(function (p) {
      return p.status === "live" && p.url !== path && existing.indexOf(p.url) === -1;
    }).map(function (p) {
      var score = p.tags.reduce(function (n, tag) { return n + (currentTags.indexOf(normalize(tag)) !== -1 ? 1 : 0); }, 0);
      return { post: p, score: score };
    }).sort(function (a, b) { return b.score - a.score; });
    candidates.slice(0, Math.max(0, 5 - existing.length)).forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = item.post.url;
      a.textContent = item.post.title;
      li.appendChild(a);
      related.appendChild(li);
    });
  }

  function enhanceArticleAds() {
    var body = document.querySelector(".reading-layout .post-body");
    if (!body || body.querySelector(".manual-ad")) return;
    var stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "/assets/article-ads.css?v=20261008-sticky-nav";
    document.head.appendChild(stylesheet);
    function slot(id, sidebar) {
      var box = document.createElement("div");
      box.className = "manual-ad" + (sidebar ? " manual-ad-sidebar" : "");
      box.setAttribute("aria-label", "광고");
      var label = document.createElement("div");
      label.className = "manual-ad-label";
      label.textContent = "광고";
      box.appendChild(label);
      var ad = document.createElement("ins");
      ad.className = "adsbygoogle";
      ad.style.display = "block";
      ad.setAttribute("data-ad-client", "ca-pub-1328779882408752");
      ad.setAttribute("data-ad-slot", id);
      ad.setAttribute("data-ad-format", "rectangle");
      ad.setAttribute("data-full-width-responsive", sidebar ? "false" : "true");
      box.appendChild(ad);
      return box;
    }
    var fourth = Array.prototype.find.call(body.querySelectorAll("h2"), function (h) {
      return /^4[.)]\s/.test(h.textContent.trim());
    });
    if (fourth) fourth.parentNode.insertBefore(slot("1850818389", false), fourth);
    var sidebar = document.querySelector(".reading-sidebar");
    var desktop = window.matchMedia("(min-width: 941px)");
    if (sidebar && desktop.matches) {
      var rail = document.createElement("div");
      rail.className = "reading-rail";
      sidebar.parentNode.insertBefore(rail, sidebar);
      // The ad scrolls away first; only the navigation card remains sticky.
      rail.appendChild(slot("7770104338", true));
      rail.appendChild(sidebar);
    }
    // Do not request ads on local previews or inside a hidden mobile sidebar.
    function requestVisibleAds() {
      if (!/^(www\.)?innerapple\.com$/.test(window.location.hostname)) return;
      document.querySelectorAll(".manual-ad .adsbygoogle").forEach(function (ad) {
        if (ad.dataset.manualRequested || ad.getBoundingClientRect().width === 0) return;
        ad.dataset.manualRequested = "true";
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      });
    }
    stylesheet.addEventListener("load", requestVisibleAds);
    window.addEventListener("resize", requestVisibleAds);
  }

  function start() {
    enhanceNavigation();
    init();
    enhanceContents();
    enhanceBackToTop();
    enhanceRelated();
    enhanceArticleAds();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else start();

  window.MAKHIM_POSTS = POSTS;
})();
