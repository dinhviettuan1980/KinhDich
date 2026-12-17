"""Bản dịch nội dung tư liệu (en/ko/ja). Khóa lấy trực tiếp từ content.py để không lệch chữ.

Quy ước: tên riêng giữ tiếng Việt; bản ko/ja kèm chữ Hán ở lần nhắc đầu.
"""
from .content import CENTRAL_INTRO, CENTRAL_SECTIONS, HERITAGE, MAIN_DEITIES, RELATIONS

_H = {h[1]: h[5] for h in HERITAGE}
_D = {d[0]: d[4] for d in MAIN_DEITIES}
_S = {s[0]: s[2] for s in CENTRAL_SECTIONS}
_R = {(r[0], r[1]): r[2] for r in RELATIONS}


def _e(en: str, ko: str, ja: str) -> dict[str, str]:
    return {"en": en, "ko": ko, "ja": ja}


CONTENT: dict[str, dict[str, str]] = {
    # ---------- Vị thần ----------
    _D["trieu-viet-vuong"]: _e(
        "The hero who carried on Lý Nam Đế's cause of the Vạn Xuân state, using the Dạ Trạch marshes as his base of resistance against the Liang army (6th century). The Triệu Việt Vương Temple in Triệu Việt Vương commune (Hưng Yên) is the central shrine of the network.",
        "이남제(李南帝)의 만춘국(萬春國) 대업을 이어받아 야택(夜澤, Dạ Trạch) 늪지를 거점으로 양(梁)나라 군대에 맞서 싸운 영웅입니다(6세기). 흥옌성 찌에우비엣브엉(Triệu Việt Vương) 사의 조월왕(趙越王) 사당이 네트워크의 중심 사당입니다.",
        "李南帝（リー・ナム・デー）の萬春国の大業を継ぎ、夜沢（ダートラック）の沼沢地を拠点に梁軍と戦った英雄（6世紀）。フンイエン省チエウ・ヴィエト・ヴオン社の趙越王廟がネットワークの中心となる祀所です。",
    ),
    _D["ly-nam-de"]: _e(
        "Leader of the uprising of 542 against Liang domination; in 544 he took the throne as emperor and named the country Vạn Xuân.",
        "542년 양(梁)나라의 지배에 맞서 봉기를 이끌었고, 544년 황제에 즉위하여 국호를 만춘(萬春, Vạn Xuân)이라 하였습니다.",
        "542年に梁の支配に対する蜂起を指導し、544年に皇帝に即位して国号を萬春（ヴァンスアン）と定めました。",
    ),
    _D["chu-dong-tu-tien-dung"]: _e(
        "One of the Four Immortals of Vietnamese belief. According to legend, Chử Đồng Tử appeared at the Dạ Trạch marsh and gave a dragon claw to Triệu Quang Phục. The Dạ Trạch – Đa Hòa area (Khoái Châu) has many shrines dedicated to them.",
        "베트남 신앙의 사불사(四不死) 중 하나입니다. 전설에 따르면 저동자(褚童子, Chử Đồng Tử)가 야택 늪에 나타나 조광복(趙光復, Triệu Quang Phục)에게 용의 발톱을 주었다고 합니다. 야택–다화(多和, Khoái Châu) 지역에 여러 사당이 있습니다.",
        "ベトナム信仰の「四不死」の一つ。伝説では、褚童子（チュー・ドン・トゥー）が夜沢に現れ、趙光復（チエウ・クアン・フック）に龍の爪を授けたとされます。夜沢–多和（コアイチャウ）一帯に多くの祀所があります。",
    ),
    # ---------- Quan hệ ----------
    _R[("trieu-viet-vuong", "ly-nam-de")]: _e(
        "Left General under Lý Nam Đế; entrusted with command of the army and continued the Vạn Xuân resistance.",
        "이남제의 좌장군(左將軍)으로, 병권을 이어받아 만춘국의 항전을 계속하였습니다.",
        "李南帝の左将軍。兵権を託され、萬春の抗戦を継承しました。",
    ),
    _R[("ly-nam-de", "trieu-viet-vuong")]: _e(
        "The king who handed military command to Left General Triệu Quang Phục (around 546).",
        "좌장군 조광복(趙光復)에게 병권을 넘겨준 임금입니다(546년경).",
        "左将軍・趙光復に兵権を託した君主（546年頃）。",
    ),
    _R[("trieu-viet-vuong", "chu-dong-tu-tien-dung")]: _e(
        "Legend: Chử Đồng Tử, riding a dragon, appeared in the middle of the Dạ Trạch marsh and gave him a dragon claw.",
        "전설: 저동자가 용을 타고 야택 늪 한가운데 나타나 그에게 용의 발톱을 주었습니다.",
        "伝説：褚童子が龍に乗って夜沢の中に現れ、龍の爪を授けました。",
    ),
    _R[("chu-dong-tu-tien-dung", "trieu-viet-vuong")]: _e(
        "Legend of the dragon claw given at the Dạ Trạch marsh.",
        "야택 늪에서 용의 발톱을 준 전설.",
        "夜沢で龍の爪を授けた伝説。",
    ),
    # ---------- Kho di sản ----------
    _H["tvv-than-the"]: _e(
        "Triệu Việt Vương's real name was Triệu Quang Phục, son of Grand Tutor Triệu Túc, from Chu Diên district. Father and son followed Lý Bí in the uprising against Liang domination (542). After Lý Bí took the throne (544), Triệu Quang Phục served as Left General.\n\n"
        "When the Liang army under Chen Baxian (Trần Bá Tiên) attacked, Lý Nam Đế withdrew and handed military command to Triệu Quang Phục. When Lý Nam Đế died in 548, he took the title Triệu Việt Vương and continued the resistance to defend the Vạn Xuân state.",
        "조월왕(趙越王)의 본명은 조광복(趙光復)으로, 주연(朱鳶, Chu Diên) 현 사람인 태부(太傅) 조숙(趙肅)의 아들입니다. 부자는 양나라의 지배에 맞선 이비(李賁, Lý Bí)의 봉기(542)에 참여하였습니다. 이비가 즉위한 뒤(544) 조광복은 좌장군을 맡았습니다.\n\n"
        "진패선(陳霸先)이 이끄는 양군이 공격하자 이남제는 군을 물리고 병권을 조광복에게 넘겼습니다. 548년 이남제가 세상을 떠나자 그는 조월왕이라 칭하고 만춘국을 지키는 항전을 이어갔습니다.",
        "趙越王の本名は趙光復（チエウ・クアン・フック）で、朱鳶県の人、太傅・趙粛の子です。父子は梁の支配に対する李賁（リー・ビー）の蜂起（542年）に従いました。李賁の即位（544年）後、趙光復は左将軍となりました。\n\n"
        "陳霸先率いる梁軍が攻撃すると、李南帝は退却して兵権を趙光復に託しました。548年に李南帝が没すると、趙光復は趙越王と称し、萬春国を守る抗戦を続けました。",
    ),
    _H["tvv-cong-trang"]: _e(
        "He led his army to the Dạ Trạch marsh (today's Khoái Châu area, Hưng Yên) – a vast swamp thick with reeds, with a raised island in the middle as a base. By day the troops hid; by night they raided in dugout canoes, until the Liang army was exhausted and short of supplies.\n\n"
        "In 550, when Chen Baxian returned north, he counter-attacked; the Liang general Yang Chan (Dương Sàn) was killed and the Liang army collapsed. Triệu Việt Vương retook the citadel of Long Biên and restored the independence of the Vạn Xuân state.\n\n"
        "Significance: one of the earliest examples in the nation's history of using marshland terrain so that the few could defeat the many.",
        "그는 군을 이끌고 야택 늪(오늘날 흥옌성 코아이쩌우 지역)으로 들어갔습니다. 갈대가 무성한 넓은 늪지로, 가운데 높은 땅이 있어 거점이 되었습니다. 낮에는 군을 숨기고 밤에는 통나무배로 기습하니 양군은 지치고 군량이 떨어졌습니다.\n\n"
        "550년 진패선이 본국으로 돌아간 틈을 타 반격하여 양나라 장수 양참(楊瀺)이 전사하고 양군은 무너졌습니다. 조월왕은 용편성(龍編城, Long Biên)을 되찾고 만춘국의 자주를 회복하였습니다.\n\n"
        "의의: 늪지 지형을 이용해 적은 병력으로 많은 적을 이긴, 민족사에서 가장 이른 사례 가운데 하나입니다.",
        "趙光復は軍を夜沢（現在のフンイエン省コアイチャウ一帯）へ移しました。葦が生い茂る広大な沼沢地で、中央の高台が拠点となりました。昼は兵を隠し、夜は丸木舟で奇襲を重ね、梁軍は疲弊し兵糧も尽きました。\n\n"
        "550年、陳霸先が帰国した機に反撃し、梁の将・楊瀺が戦死して梁軍は崩壊しました。趙越王は龍編城を奪還し、萬春国の自主を回復しました。\n\n"
        "意義：沼沢地の地形を生かして寡兵で大軍を破った、民族史上最も早い例の一つです。",
    ),
    _H["tvv-mong-rong"]: _e(
        "Legend has it that while Triệu Quang Phục was camped at the Dạ Trạch marsh, he set up an altar to pray. The deity Chử Đồng Tử appeared riding a golden dragon and gave him a dragon claw, telling him to fix it on his helmet and he would win every battle. From then on he was honoured as Dạ Trạch Vương (King of Dạ Trạch).\n\n"
        "Note: this is a legend, recorded by the old chronicles as folklore; it is not a verified event of official history.",
        "전하는 바에 따르면, 조광복이 야택 늪에 주둔할 때 제단을 쌓고 기도하였습니다. 저동자 신이 황룡을 타고 나타나 용의 발톱 하나를 주며 투구에 꽂으면 싸울 때마다 이길 것이라 일렀습니다. 이후 그는 야택왕(夜澤王)으로 추앙되었습니다.\n\n"
        "참고: 이는 옛 사서가 전설로 기록한 이야기이며, 검증된 정사(正史)의 사건이 아닙니다.",
        "伝承によれば、趙光復が夜沢に駐屯していたとき、壇を設けて祈りました。褚童子の神が黄龍に乗って現れ、龍の爪を一つ授けて「兜に挿せば戦うたびに勝つ」と告げました。以後、彼は夜沢王と尊ばれました。\n\n"
        "注：これは古い史書が伝説として記した話であり、検証された正史の出来事ではありません。",
    ),
    _H["tvv-nha-lang-cao-nuong"]: _e(
        "As the old chronicles record the legend: Lý Phật Tử (of the Lý clan) contested the land with his army; the two sides made peace and divided the territory at Quân Thần islet. Lý Phật Tử's son Nhã Lang married Triệu Việt Vương's daughter Cảo Nương, then swapped the dragon claw. In 571 Lý Phật Tử launched a surprise attack; Triệu Việt Vương was defeated, fled to the Đại Nha estuary and threw himself into the sea. People in many places built temples to worship him.\n\n"
        "The motif of a 'son-in-law swapping a treasure' is close to the story of Mỵ Châu – Trọng Thủy; it should be read as a sacred legend, distinct from official history.",
        "옛 사서가 전설로 기록한 바에 따르면: 이불자(李佛子, 이씨 가문)가 군을 이끌고 다투다 양측이 화친하여 군신(君臣) 모래톱에서 땅을 나누었습니다. 이불자의 아들 아랑(雅郎)이 조월왕의 딸 고낭(杲娘)과 혼인한 뒤 용의 발톱을 바꿔치기하였습니다. 571년 이불자가 기습하자 조월왕은 패하여 대아(大鴉) 하구까지 달아나 바다에 몸을 던졌습니다. 여러 지역의 백성이 사당을 세워 그를 모셨습니다.\n\n"
        "'사위가 보물을 바꿔치기한다'는 모티프는 미주(媚珠)–중시(仲始) 이야기와 비슷하며, 정사와 구분하여 신적(神蹟)으로 읽어야 합니다.",
        "古い史書が伝説として記すところでは、李仏子（李氏の一族）が兵を率いて争い、両者は和睦して君臣洲で領地を分けました。李仏子の子・雅郎は趙越王の娘・杲娘を娶り、龍の爪をすり替えました。571年に李仏子が急襲し、趙越王は敗れて大鴉の河口まで逃れ、海に身を投じました。各地の人々が廟を建てて彼を祀りました。\n\n"
        "「婿が宝をすり替える」という筋は媚珠–仲始の物語に近く、正史とは区別して神蹟として読むべきものです。",
    ),
    _H["lnd-tieu-su"]: _e(
        "Lý Bí rose up in 542 and drove out the Liang governor Xiao Zi (Tiêu Tư). In spring 544 he took the throne as Lý Nam Đế and named the country Vạn Xuân. In 545 the Liang sent Yang Piao and Chen Baxian to attack; Lý Nam Đế withdrew to Điển Triệt lake and then to Khuất Lão cave, handing military command to Left General Triệu Quang Phục. Lý Nam Đế died in 548.",
        "이비(李賁)는 542년 봉기하여 양나라 자사 소자(蕭諮)를 몰아냈습니다. 544년 봄 즉위하여 이남제라 칭하고 국호를 만춘이라 하였습니다. 545년 양나라가 양표(楊瞟)와 진패선을 보내 공격하자 이남제는 전철호(典澈湖), 이어 굴료동(屈獠洞)으로 물러나 좌장군 조광복에게 병권을 넘겼습니다. 548년 이남제가 세상을 떠났습니다.",
        "李賁は542年に蜂起し、梁の刺史・蕭諮を追放しました。544年春に即位して李南帝と称し、国号を萬春としました。545年、梁は楊瞟と陳霸先を派遣して攻撃し、李南帝は典澈湖、次いで屈獠洞へ退き、左将軍・趙光復に兵権を託しました。548年に李南帝は没しました。",
    ),
    _H["tvv-lnd-lien-he"]: _e(
        "A king–general relationship and a successor: Triệu Quang Phục was Lý Nam Đế's Left General, given military command when Lý Nam Đế withdrew to Khuất Lão; after Lý Nam Đế's death (548) he proclaimed himself king and kept the Vạn Xuân state until 571. That is why, in the Linh Địa Việt network, shrines to Lý Nam Đế are linked with shrines to Triệu Việt Vương.\n\n"
        "After Triệu Việt Vương, Lý Phật Tử (of the Lý clan) took power – known in the histories as Later Lý Nam Đế.",
        "임금과 장수, 그리고 계승자의 관계: 조광복은 이남제의 좌장군으로, 이남제가 굴료로 물러날 때 병권을 받았습니다. 이남제가 죽은 뒤(548) 왕을 칭하고 571년까지 만춘국을 지켰습니다. 그래서 린디아비엣(Linh Địa Việt) 네트워크에서는 이남제 사당과 조월왕 사당이 서로 연결됩니다.\n\n"
        "조월왕 이후에는 이불자(李佛子)가 권력을 잡았으며, 사서에서는 후이남제(後李南帝)라 부릅니다.",
        "君主と将軍、そして後継者の関係：趙光復は李南帝の左将軍で、李南帝が屈獠へ退いた際に兵権を託されました。李南帝の死後（548年）王を称し、571年まで萬春国を守りました。そのため、リン・ディア・ヴィエトのネットワークでは李南帝の祀所と趙越王の祀所が結び付けられています。\n\n"
        "趙越王の後は李仏子（李氏の一族）が権力を握り、史書では後李南帝と呼ばれます。",
    ),
    _H["cdt-tien-dung"]: _e(
        "The legend tells of Chử Đồng Tử, a poor young man, who met Princess Tiên Dung (daughter of a Hùng King) on a riverbank; they married, studied the Way and became immortals. Chử Đồng Tử is honoured as one of the Four Immortals. The Dạ Trạch – Đa Hòa area (Khoái Châu, Hưng Yên) has shrines to them; the dragon-claw legend links Chử Đồng Tử with Triệu Việt Vương.",
        "전설에 따르면 가난한 청년 저동자가 강가 모래톱에서 웅왕(雄王)의 딸 선용(仙容, Tiên Dung) 공주를 만나 부부가 되고, 도를 닦아 신선이 되었습니다. 저동자는 사불사의 하나로 추앙됩니다. 야택–다화(흥옌성 코아이쩌우) 지역에 사당이 있으며, 용의 발톱 전설이 저동자와 조월왕을 이어 줍니다.",
        "伝説では、貧しい若者・褚童子が川辺で雄王の娘・仙容（ティエンズン）姫と出会い夫婦となり、道を修めて仙人となりました。褚童子は「四不死」の一つと尊ばれます。夜沢–多和（フンイエン省コアイチャウ）一帯に祀所があり、龍の爪の伝説が褚童子と趙越王を結び付けています。",
    ),
    _H["sac-phong-khung"]: _e(
        "No verified digitised copy yet.\n\n"
        "Record template for each royal decree: year issued (reign title – Gregorian year), dynasty, honorific titles conferred, place kept, photo of the original, transliteration, translation, reader, reviewer.\n\n"
        "The temple / site management board provides photos of the decrees → a Hán Nôm specialist reads them → a review board verifies → publication.",
        "아직 검증된 디지털 사본이 없습니다.\n\n"
        "칙봉(勅封) 문서별 기록 틀: 반포 연도(연호–서기), 왕조, 봉증된 미칭(美稱), 소장처, 원본 사진, 음독, 번역, 판독자, 검증자.\n\n"
        "사당/유적 관리위원회가 칙봉 사진 제공 → 한놈(漢喃) 전문가 판독 → 심의위원회 검증 → 공개.",
        "検証済みのデジタル版はまだありません。\n\n"
        "勅封文書ごとの記録項目：下賜年（年号–西暦）、王朝、贈られた美称、所蔵先、原本写真、音読、訳、判読者、審査者。\n\n"
        "廟・遺跡管理委員会が勅封の写真を提供 → 漢喃の専門家が判読 → 審査会が検証 → 公開。",
    ),
    _H["van-bia-khung"]: _e(
        "No verified text yet. Record template: stele inscriptions (date, location, dimensions, rubbings), ritual eulogies, parallel sentences, horizontal plaques – with transliteration, translation and source.",
        "아직 검증된 문헌이 없습니다. 기록 틀: 비문(연대, 위치, 크기, 탁본), 제문(祭文), 대련(對聯), 편액(扁額) – 음독, 번역, 출처 포함.",
        "検証済みの文献はまだありません。記録項目：碑文（年代・位置・寸法・拓本）、祭文、対聯、扁額 – 音読・訳・出典を添えて。",
    ),
    _H["nghi-le-le-ky"]: _e(
        "By common custom at temples and communal houses, incense is offered on the 1st and 15th of every lunar month. Opening hours, offerings and specific practice are set by each temple – see the shrine's announcements.",
        "사당과 정(亭)의 일반적인 관례에 따라 매달 음력 초하루와 보름에 분향 의례가 있습니다. 개방 시간, 제물과 구체적 방식은 각 사당이 정하므로 해당 사당의 공지를 확인하십시오.",
        "廟や亭の一般的な慣習では、毎月旧暦の1日と15日に焼香の儀があります。開門時間・供物・具体的な作法は各廟が定めます。祀所のお知らせをご覧ください。",
    ),
    _H["nghi-le-dang-le-tu-xa"]: _e(
        "Process: Register → Temple confirms (cost of offerings and time set by the temple) → Temple performs the ritual → Completion notice. The platform does not hold donations; the cost of offerings, donations and the platform fee (if any) are kept separate. The platform makes no promise about spiritual outcomes.",
        "절차: 신청 → 사당 확인(제물 비용과 시간은 사당이 안내) → 사당이 거행 → 완료 안내. 플랫폼은 공덕금을 보관하지 않으며, 제물 비용·공덕금·플랫폼 수수료(있는 경우)는 분리됩니다. 플랫폼은 영적 결과를 약속하지 않습니다.",
        "手順：申し込み → 廟が確認（供物の費用と日時は廟が案内）→ 廟が執行 → 完了のお知らせ。プラットフォームは寄進金を預かりません。供物の費用・寄進・プラットフォーム手数料（ある場合）は区別されます。霊的な結果は約束しません。",
    ),
    _H["anh-cong-den"]: _e(
        "Photos of the temple gate, front and side views. Photos provided by a user; usage rights must be confirmed before wide publication.",
        "사당 정문의 정면 및 측면 사진. 사용자가 제공한 사진이며, 널리 공개하기 전에 사용 권한을 확인해야 합니다.",
        "廟の門の正面と斜めからの写真。利用者提供の写真で、広く公開する前に使用権の確認が必要です。",
    ),
    _H["anh-le-hoi"]: _e(
        "Photos of a festival procession and the inner sanctuary. Origin, location and usage rights need to be confirmed.",
        "제례 행렬과 후궁(後宮, 안쪽 성소) 사진. 출처, 촬영 장소, 사용 권한 확인이 필요합니다.",
        "祭礼の行列と後宮（奥の聖所）の写真。出所・撮影場所・使用権の確認が必要です。",
    ),
    _H["anh-ly-nam-de"]: _e(
        "Illustrative photos of a temple and a statue of Lý Nam Đế; the exact location has not been identified.",
        "이남제 사당 전경과 신상의 예시 사진이며, 정확한 촬영 장소는 확인되지 않았습니다.",
        "李南帝を祀る廟の全景と像の参考写真。撮影場所は特定されていません。",
    ),
    # ---------- Điểm thờ trung tâm ----------
    CENTRAL_INTRO: _e(
        "The Triệu Việt Vương Temple (Yên Vĩnh hamlet, former Dạ Trạch commune, former Khoái Châu district; now Triệu Việt Vương commune, Hưng Yên province) is the central shrine of the network, tied to the Dạ Trạch marshes – his base of resistance in the 6th century.",
        "조월왕 사당(옛 코아이쩌우 현 옛 야택 사 옌빈 마을, 현 흥옌성 찌에우비엣브엉 사)은 네트워크의 중심 사당으로, 6세기 그의 항전 거점이던 야택 늪 지역과 이어져 있습니다.",
        "趙越王廟（旧コアイチャウ県・旧夜沢社イエンヴィン村、現フンイエン省チエウ・ヴィエト・ヴオン社）はネットワークの中心となる祀所で、6世紀に彼が抗戦の拠点とした夜沢の沼沢地と結び付いています。",
    ),
    _S["lich-su"]: _e(
        "Awaiting the site management board's heritage dossier (year founded, restorations, ranking decisions).",
        "유적 관리위원회가 유적 문서(창건 연도, 중수 내역, 지정 결정)를 제공하기를 기다리고 있습니다.",
        "遺跡管理委員会からの遺跡資料（創建年、修復歴、指定の決定）を待っています。",
    ),
    _S["than-tho"]: _e(
        "Main deity: the Holy Triệu Việt Vương. Co-worshipped deities: awaiting the temple's confirmation.",
        "주신: 성(聖) 조월왕. 배향 신위: 사당의 확인을 기다리는 중입니다.",
        "主神：聖・趙越王。配祀の神々：廟の確認待ちです。",
    ),
    _S["kien-truc"]: _e(
        "Three-bay temple gate, red tile roof, upturned eaves; a horizontal plaque in Chinese characters over the gate (see photos). Sacred legends and royal decrees: see the Heritage Archive.",
        "세 칸의 정문, 붉은 기와지붕, 위로 휜 처마 끝, 문 위의 한자 편액(사진 참조). 신적과 칙봉은 유산 자료실을 보십시오.",
        "三間の門、赤い瓦屋根、反り上がった軒先、門上の漢字の扁額（写真参照）。神蹟と勅封は遺産アーカイブをご覧ください。",
    ),
    _S["ban-quan-ly"]: _e(
        "Management portal: Triệu Việt Vương Commune People's Committee (pilot). Contact details of the management board and temple keeper: awaiting the temple's announcement.",
        "관리 포털: 찌에우비엣브엉 사 인민위원회(시범). 관리위원회와 사당지기 연락처: 사당의 공지를 기다리는 중입니다.",
        "管理ポータル：チエウ・ヴィエト・ヴオン社人民委員会（試行）。管理委員会と廟守の連絡先：廟の公表待ちです。",
    ),
}

# Từ khóa đa ngữ cho Trợ lý / tìm tư liệu (khớp cụm trong câu hỏi đã bỏ dấu, chữ thường).
KEYWORDS: dict[str, list[str]] = {
    "tvv-than-the": ["who was", "biography", "life", "background", "left general", "Trieu Quang Phuc",
                     "생애", "누구", "출신", "조광복", "좌장군", "조월왕은",
                     "生涯", "誰", "出自", "趙光復", "左将軍", "どんな人"],
    "tvv-cong-trang": ["achievement", "contribution", "merit", "victory", "Long Bien", "Dạ Trạch", "Da Trach", "marsh", "Liang", "550",
                       "공적", "업적", "공로", "승리", "야택", "용편", "양나라",
                       "功績", "業績", "勝利", "夜沢", "龍編", "梁軍"],
    "tvv-mong-rong": ["dragon claw", "dragon", "legend", "helmet", "Chu Dong Tu",
                      "용의 발톱", "용 발톱", "전설", "저동자", "야택왕",
                      "龍の爪", "竜の爪", "伝説", "褚童子", "夜沢王"],
    "tvv-nha-lang-cao-nuong": ["Nha Lang", "Cao Nuong", "Ly Phat Tu", "Dai Nha", "571", "death", "died",
                               "아랑", "고낭", "이불자", "대아", "최후", "죽음",
                               "雅郎", "杲娘", "李仏子", "大鴉", "最期", "死"],
    "tvv-lnd-lien-he": ["relationship", "related", "connection", "link", "successor",
                        "관계", "연관", "계승",
                        "関係", "つながり", "継承"],
    "lnd-tieu-su": ["Ly Nam De", "Ly Bi", "Van Xuan", "544", "emperor",
                    "이남제", "이비", "만춘", "황제",
                    "李南帝", "李賁", "萬春", "万春", "皇帝"],
    "cdt-tien-dung": ["Chu Dong Tu", "Tien Dung", "four immortals", "immortal", "princess",
                      "저동자", "선용", "사불사", "신선", "공주",
                      "褚童子", "仙容", "四不死", "仙人", "姫"],
    "sac-phong-khung": ["royal decree", "decree", "dynasty", "Han Nom",
                        "칙봉", "왕조", "한놈", "칙서",
                        "勅封", "王朝", "漢喃", "勅書"],
    "van-bia-khung": ["stele", "inscription", "eulogy", "plaque",
                      "비문", "제문", "편액", "대련",
                      "碑文", "祭文", "扁額", "対聯"],
    "nghi-le-le-ky": ["full moon", "first day", "15th", "offering", "opening hours", "what to offer",
                      "보름", "초하루", "제물", "개방 시간",
                      "満月", "1日", "十五日", "供物", "開門"],
    "nghi-le-dang-le-tu-xa": ["remote offering", "register", "how to", "process", "cost", "payment", "online",
                              "원격", "신청", "절차", "비용", "결제",
                              "遠隔", "申し込み", "手順", "費用", "支払"],
    "anh-cong-den": ["photo", "gate", "architecture", "사진", "정문", "건축", "写真", "門", "建築"],
    "anh-le-hoi": ["festival", "procession", "축제", "행렬", "祭り", "祭礼", "行列"],
    "anh-ly-nam-de": ["statue", "신상", "동상", "像"],
}
