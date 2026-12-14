import type { StoryDefinition } from '../../types/story'

export const sanBongTinhYeu: StoryDefinition = {
  id: 'san-bong-tinh-yeu',
  slug: 'san-bong-tinh-yeu',
  title: 'Sân Bóng Tình Yêu',
  genre: 'Học Đường',
  genreSlug: 'hoc-duong',
  subgenres: ['Học Đường', 'Thanh Xuân Vườn Trường', 'Oan Gia · Tam Giác Tình'],
  accentColor: '#f59e0b',
  glowColor: 'rgba(245, 158, 11, 0.36)',
  coverImage: './covers/san-bong-tinh-yeu.svg',
  protagonist: 'Vũ Hạ',
  protagonistAge: '17 tuổi',
  protagonistSummary:
    'Nữ sinh dịu dàng nhưng hay luống cuống yêu thầm Hội trưởng hội học sinh — để rồi một pha nhét nhầm thư tình màu hồng kèm sữa dâu làm đảo lộn cả năm học cuối cấp.',
  readCountDisplay: '2.749',
  estimatedMinutes: 12,
  totalEndings: 4,
  hook: 'Vũ Hạ yêu thầm Hội trưởng hội học sinh — học bá khối trên với khí chất lạnh lùng êm dịu. Lấy hết can đảm, bạn viết bức thư tình màu hồng kèm hộp sữa dâu định lén nhét vào ngăn bàn anh. Cuống lên vì sợ giám thị, bạn nhét nhầm vào ngăn bàn tên đội trưởng đội bóng rổ lưu manh — kẻ thù không đội trời chung của Hội trưởng. Chiều đó, hắn cầm hộp sữa dâu chặn bạn ở góc hành lang, nụ cười tà mị áp sát: “Gu của nhóc cũng mặn phết nhỉ? Được, ông đây đồng ý làm bạn trai nhóc.”',
  synopsis:
    'Vũ Hạ đã thầm thích Hội trưởng hội học sinh Lục Thiên Minh — chàng học bá khối 12 nổi tiếng điềm đạm, lạnh lùng mà dịu dàng — suốt hơn một năm trời. Lấy hết dũng khí tuổi mười bảy, bạn viết một phong thư màu hồng nhạt kẹp cùng hộp sữa dâu anh hay uống, lén lẻn vào lớp 12A1 giờ ra chơi để đặt vào ngăn bàn. Nào ngờ tiếng bước chân thầy giám thị ngoài hành lang khiến bạn hoảng hốt nhét vội vào ngăn bàn kế bên — bàn của Trần Gia Bách, đội trưởng đội bóng rổ số 10 ngổ ngáo khét tiếng và cũng là kỳ phùng địch thủ của Hội trưởng! Chiều hôm đó, chiếc bóng cao lớn trong bộ áo đấu số 10 chặn kín lối đi ở góc hành lang vắng.',
  openingTip:
    'Một bên là Đội trưởng bóng rổ cà khịa nhưng cực kỳ bênh vực bạn, một bên là Hội trưởng học bá ấm áp đang dần chú ý tới bạn — đừng để sự bối rối che mắt, hãy chọn theo nhịp đập thật sự của trái tim Vũ Hạ!',
  characters: [
    {
      name: 'Vũ Hạ',
      role: 'Bạn nhập vai · Nữ sinh lớp 11B2',
      tagline: 'Nhút nhát lúc tỏ tình nhưng một khi đã quyết tâm thì cực kỳ chân thành và bướng bỉnh.',
      avatarInitials: 'VH',
      accent: '#f59e0b',
    },
    {
      name: 'Trần Gia Bách',
      role: 'Đội trưởng bóng rổ #10 · Lớp 12A1',
      tagline: 'Lưu manh, hay trêu chọc, nụ cười tà mị nhưng luôn có mặt mỗi khi bạn gặp rắc rối.',
      avatarInitials: 'GB',
      accent: '#e84050',
    },
    {
      name: 'Lục Thiên Minh',
      role: 'Hội trưởng Hội học sinh · Học bá khối 12',
      tagline: 'Lạnh lùng êm dịu, gương mẫu toàn trường — và dường như đã nhìn thấy hộp sữa dâu chiều hôm đó.',
      avatarInitials: 'TM',
      accent: '#60b8f0',
    },
  ],
  stats: [
    {
      key: 'courage',
      label: 'Can đảm',
      initial: 45,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'captain',
      label: 'Tình cảm Gia Bách',
      initial: 45,
      min: 0,
      max: 100,
      color: '#f59e0b',
    },
    {
      key: 'president',
      label: 'Tình cảm Hội trưởng',
      initial: 45,
      min: 0,
      max: 100,
      color: '#60b8f0',
    },
  ],
  startNodeId: 'ch1_hallway',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết học đường lãng mạn hài hước "Sân Bóng Tình Yêu". Người chơi nhập vai nữ sinh Vũ Hạ, lỡ nhét nhầm bức thư tình màu hồng + hộp sữa dâu định gửi cho Hội trưởng học bá Lục Thiên Minh sang bàn của đội trưởng bóng rổ lưu manh số 10 Trần Gia Bách. Giữ không khí thanh xuân vườn trường sôi nổi, hài hước, đối thoại duyên dáng và đầy rung động.',
  nodes: {
    ch1_hallway: {
      id: 'ch1_hallway',
      chapter: 1,
      chapterTitle: 'Hộp sữa dâu nhầm chủ',
      location: 'Góc hành lang khu B · Sau tiếng trống tan trường',
      paragraphs: [
        'Nắng cuối chiều đổ dài qua dãy hành lang vắng, mang theo mùi mồ hôi thể thao và tiếng bóng rổ đập thình thịch vọng lên từ sân tập phía dưới. Bạn đang ôm cặp định chuồn nhanh về cổng trường thì một cánh tay rám nắng bất ngờ chống phập lên bức tường ngay trước mặt, khóa kín lối đi.',
        'Trần Gia Bách — đội trưởng đội bóng rổ mặc áo đấu DRAGONS số 10 — cúi đầu nhìn bạn từ trên cao. Trên tay trái hắn lắc lắc đúng hộp sữa dâu màu hồng nhạt bạn mua sáng nay, còn tay phải kẹp chiếc phong bì màu hồng có dán hình dán mèo nhỏ do chính tay bạn nắn nót viết cả đêm qua! Chết tiệt, lúc sáng hoảng sợ thầy giám thị, bạn đã nhét nhầm sang bàn kế bên mất rồi!',
        'Hắn cắm ống hút làm một hơi gần nửa hộp sữa dâu, đôi mắt đào hoa nheo lại cùng nụ cười tà mị áp sát: “Vũ Hạ lớp 11B2, viết thư khen tôi ‘ánh mắt lạnh lùng mà dịu dàng’ cơ đấy? Gu của nhóc cũng mặn phết nhỉ? Được, ông đây rộng lượng đồng ý làm bạn trai nhóc — từ chiều nay ra sân bóng cầm khăn nước cho anh đi.”',
      ],
      briefParagraphs: [
        'Sáng nay cuống lên vì thầy giám thị, bạn lỡ nhét nhầm thư tình màu hồng và hộp sữa dâu định tặng Hội trưởng học bá sang bàn của Trần Gia Bách — đội trưởng bóng rổ lưu manh số 10!',
        'Chiều tan học, hắn chống tay chặn bạn ở góc hành lang, hút rột hộp sữa dâu rồi cười tà mị áp sát: “Gu của nhóc cũng mặn phết nhỉ? Được, ông đây đồng ý làm bạn trai nhóc.”',
      ],
      choices: [
        {
          id: 'sb1_explain',
          text: 'Mặt đỏ bừng nhưng lấy hết can đảm giật lại phong thư: “Anh trả lại đây! Tôi nhét nhầm bàn rồi, bức thư đó là gửi cho Hội trưởng Lục Thiên Minh!”',
          nextNodeId: 'ch2_rival_spark',
          highlight: true,
          effects: { courage: 20, president: 15, captain: 10 },
        },
        {
          id: 'sb1_bluff',
          text: 'Nghĩ bụng nếu nói tên Hội trưởng chắc chắn hắn sẽ mang đi bêu rếu — đành cắn răng giả vờ bình tĩnh mặc cả để đòi lại thư trong im lặng',
          nextNodeId: 'ch2_court_deal',
          effects: { courage: 10, captain: 25 },
        },
        {
          id: 'sb1_escape_president',
          text: 'Lách nhanh qua dưới cánh tay hắn chạy thẳng về phía phòng Hội học sinh để kịp giải thích trước khi tin đồn lan ra cả trường',
          nextNodeId: 'ch2_council_room',
          effects: { president: 25, courage: 10 },
        },
      ],
      customReactions: [
        {
          keywords: ['nham', 'hoi truong', 'tra lai', 'khong phai anh', 'thien minh'],
          response:
            'Nghe bạn buột miệng nhắc tên kẻ thù không đội trời chung Lục Thiên Minh, nụ cười cợt nhả trên mặt Trần Gia Bách khựng lại một nhịp rồi chuyển thành vẻ thách thức đầy lửa.',
          targetNodeId: 'ch2_rival_spark',
          effects: { courage: 20, captain: 10, president: 15 },
        },
        {
          keywords: ['san bong', 'dong y', 'thuong luong', 'doi lai'],
          response:
            'Thấy bạn vừa run vừa cố ra vẻ cứng cỏi mặc cả với mình, Trần Gia Bách bật cười sảng khoái như vừa tìm thấy món bảo bối thú vị nhất năm học.',
          targetNodeId: 'ch2_court_deal',
          effects: { captain: 25, courage: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_rival_spark',
    },

    ch2_rival_spark: {
      id: 'ch2_rival_spark',
      chapter: 2,
      chapterTitle: 'Kỳ phùng địch thủ chạm trán',
      location: 'Cầu thang khu A · Nắng chiều rực rỡ',
      paragraphs: [
        'Vừa nghe hai chữ “Hội trưởng Lục Thiên Minh”, nụ cười cà khịa trên môi Trần Gia Bách thoáng tắt đi đúng nửa giây, sau đó hắn giơ cao phong thư quá đầu bạn khiến bạn nhảy cỡn lên cũng không với tới. “Hừ, tên mọt sách mặt lạnh đó có gì hay chứ? Cả ngày chỉ biết ôm sổ kỷ luật trừ điểm thi đua đội bóng của anh!”',
        '“Trần Gia Bách, cậu đang làm gì học sinh khối 11 vậy?” — Một giọng nói trầm ấm, trong trẻo như nước suối đầu mùa bất ngờ vang lên từ đầu cầu thang. Bạn quay phắt lại: Lục Thiên Minh trong chiếc áo sơ mi trắng phẳng phiu, đeo băng đỏ Hội trưởng hội học sinh đang đứng đó, ánh mắt điềm tĩnh dừng ngay trên phong thư màu hồng trên tay Gia Bách.',
        'Cả bầu không khí bỗng xẹt tia lửa điện! Gia Bách chẳng hề nao núng, một tay vắt quả bóng rổ, tay kia cố tình nhét phong thư vào túi áo đấu rồi khoác hờ lên vai bạn: “Ôi, Hội trưởng tới đúng lúc quá. Không có gì đâu, bạn gái mới của tôi đang ngượng vì viết thư tình sến quá thôi.”',
      ],
      briefParagraphs: [
        'Nghe bạn nói nhét nhầm thư cho Hội trưởng, Gia Bách bực bội giơ cao phong thư trêu chọc đúng lúc Lục Thiên Minh bước tới đầu cầu thang.',
        'Chạm mặt kỳ phùng địch thủ, Gia Bách cố tình cất phong thư vào túi áo đấu rồi cười khiêu khích: “Không có gì, bạn gái mới của tôi đang ngượng vì viết thư tình thôi.”',
      ],
      choices: [
        {
          id: 'sb2a_clarify',
          text: 'Hất tay Gia Bách ra, lấy hết dũng khí nhìn thẳng vào mắt Lục Thiên Minh nói rõ rằng bức thư vốn viết cho anh ấy',
          nextNodeId: 'ch3_library_rain',
          effects: { courage: 25, president: 25 },
        },
        {
          id: 'sb2a_play_along',
          text: 'Sợ bị xấu hổ trước mặt crush ngay lúc này — bạn đành nhéo mạnh vào tay Gia Bách kéo hắn chạy xuống sân bóng để đòi lại thư sau',
          nextNodeId: 'ch3_basketball_practice',
          highlight: true,
          effects: { captain: 25, courage: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_basketball_practice',
    },

    ch2_court_deal: {
      id: 'ch2_court_deal',
      chapter: 2,
      chapterTitle: 'Trợ lý bất đắc dĩ ở sân bóng',
      location: 'Sân bóng rổ ngoài trời · 5 giờ chiều',
      paragraphs: [
        'Để giữ bí mật bức thư không bị tung lên bảng tin trường, bạn đành chấp nhận thỏa thuận “hòa bình” của tên đội trưởng lưu manh: ra sân bóng làm hậu cần tiếp nước cho đội DRAGONS một tuần, đổi lại hắn sẽ trả nguyên vẹn phong thư và ngậm chặt miệng.',
        'Nhưng khi đứng bên đường biên sân bóng, bạn lại nhìn thấy một Trần Gia Bách hoàn toàn khác hẳn lời đồn lưu manh. Trên sân gỗ rực nắng, từng cú dẫn bóng lắt léo và pha úp rổ dứt khoát của chàng trai áo số 10 khiến cả khán đài reo hò không ngớt. Lúc một quả bóng lạc hướng bay thẳng về phía đầu bạn, hắn không ngần ngại lao người bật cao đập văng quả bóng đi, bàn tay hơi trầy xước nhưng vẫn quay lại nhăn răng cười: “Ngơ ngác gì đấy nhóc? Bị anh làm cho mê mẩn rồi à?”',
        'Khi bạn lúi húi dán băng cá nhân lên mu bàn tay nóng rực của hắn, giọng Trần Gia Bách bỗng dịu xuống lạ thường: “Thật ra… ngay từ dòng đầu tiên anh đã biết bức thư này không viết cho anh. Thích Lục Thiên Minh đến thế sao?”',
      ],
      briefParagraphs: [
        'Bạn đành làm trợ lý tiếp nước một tuần ở sân bóng để đổi lại sự im lặng của Gia Bách. Trên sân đấu, hắn bất ngờ lao người chắn một quả bóng lạc cho bạn đến trầy cả tay.',
        'Lúc bạn dán băng cá nhân cho hắn, Gia Bách bỗng hạ giọng dịu dàng khác hẳn mọi ngày: “Anh biết ngay từ đầu thư đó không viết cho anh. Nhóc thích Lục Thiên Minh đến thế sao?”',
      ],
      choices: [
        {
          id: 'sb2b_heart_shift',
          text: 'Ngẩng lên bắt gặp ánh mắt nghiêm túc hiếm thấy của hắn, trái tim bỗng đập loạn: “Thật ra… anh trên sân bóng cũng không lưu manh như lời đồn đâu”',
          nextNodeId: 'ch3_basketball_practice',
          highlight: true,
          effects: { captain: 30, courage: 15 },
        },
        {
          id: 'sb2b_honest_crush',
          text: 'Thành thật thừa nhận mình thích Hội trưởng từ năm lớp 10, nhưng cũng chân thành cảm ơn Gia Bách vì đã không đem bức thư đi trêu chọc',
          nextNodeId: 'ch3_library_rain',
          effects: { courage: 20, president: 15, captain: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_basketball_practice',
    },

    ch2_council_room: {
      id: 'ch2_council_room',
      chapter: 2,
      chapterTitle: 'Trà chiều ở phòng Hội học sinh',
      location: 'Phòng Hội học sinh tầng 3 · Nắng xiên qua rèm',
      paragraphs: [
        'Bạn chạy một mạch lên tầng ba thở hồng hộc, vô tình đụng ngay Lục Thiên Minh đang xếp hồ sơ giải bóng rổ liên trường. Thấy gương mặt đỏ bừng đầy hoảng loạn của bạn, chàng Hội trưởng nổi tiếng lạnh lùng lại mỉm cười rất nhẹ, rút từ tủ lạnh mini ra một hộp sữa dâu y hệt hộp sáng nay đặt lên bàn cho bạn.',
        '“Uống đi cho đỡ mệt, Vũ Hạ,” giọng anh êm dịu khiến tim bạn tan chảy, “hình như em đang chạy trốn Trần Gia Bách à? Cậu ấy trông ngổ ngáo thế thôi chứ tính tình thẳng thắn, không làm khó con gái bao giờ đâu.”',
        'Khoan đã… sao Hội trưởng lại nhớ rõ tên bạn và mua sẵn đúng loại sữa dâu này?! Trước khi bạn kịp hỏi, cửa phòng Hội học sinh bị đẩy bật ra — Trần Gia Bách đứng tựa khung cửa, tay xoay quả bóng rổ, ánh mắt liếc thấy hộp sữa dâu trên bàn liền nhếch mép: “Ồ, xem ra hộp sữa dâu sáng nay có đối thủ cạnh tranh rồi nhỉ, Hội trưởng?”',
      ],
      briefParagraphs: [
        'Chạy lên phòng Hội học sinh, bạn bất ngờ khi Lục Thiên Minh nhớ rõ tên bạn và đưa ngay cho bạn một hộp sữa dâu giống hệt hộp sáng nay.',
        'Ngay lúc đó, Trần Gia Bách xuất hiện ngoài khung cửa, thấy hộp sữa dâu trên bàn liền cười khiêu khích: “Xem ra sáng nay có đối thủ cạnh tranh rồi nhỉ, Hội trưởng?”',
      ],
      choices: [
        {
          id: 'sb2c_ask_president',
          text: 'Lấy hết can đảm hỏi Lục Thiên Minh xem tại sao anh lại nhớ tên mình và để sẵn sữa dâu trong phòng Hội học sinh',
          nextNodeId: 'ch3_library_rain',
          highlight: true,
          effects: { president: 30, courage: 20 },
        },
        {
          id: 'sb2c_step_between',
          text: 'Kéo cả hai chàng trai đang lườm nhau ngồi xuống, đề nghị một cuộc nói chuyện đàng hoàng về lịch tập sân bóng và chuyện hiểu lầm sáng nay',
          nextNodeId: 'ch3_basketball_practice',
          effects: { courage: 25, captain: 15, president: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_library_rain',
    },

    ch3_basketball_practice: {
      id: 'ch3_basketball_practice',
      chapter: 3,
      chapterTitle: 'Dưới ánh đèn sân bóng lúc bảy giờ tối',
      location: 'Sân bóng rổ trường · Trước ngày chung kết liên trường',
      paragraphs: [
        'Một tuần trôi qua nhanh như chớp mắt. Sân bóng rổ trường bỗng trở thành nơi quen thuộc nhất của bạn sau mỗi buổi học. Hóa ra lý do Trần Gia Bách và Lục Thiên Minh hay khắc khẩu không phải vì ghét nhau — mà vì hồi lớp 10 cả hai từng là đồng đội bóng rổ thân thiết cho đến khi Thiên Minh chấn thương đầu gối phải rời đội chuyển sang làm Hội trưởng!',
        'Tối trước trận chung kết giải bóng rổ liên trường, chỉ còn mình bạn và Gia Bách ở lại sân dưới ánh đèn pha vàng rực. Hắn đặt quả bóng vào tay bạn, đứng sát phía sau hướng dẫn bạn giơ cổ tay ném rổ. Hơi ấm từ lồng ngực chàng trai cao mét tám sau lưng khiến vành tai bạn nóng ran.',
        'Bóng xoay một vòng rồi rơi gọn vào lưới — *xoẹt*! Gia Bách cười rạng rỡ xoa đầu bạn, rồi rút chiếc phong bì màu hồng vẫn còn nguyên vẹn nếp gấp đưa trả: “Trả lại cho nhóc đấy. Anh giữ lời hứa rồi nhé. Nhưng Vũ Hạ này… nếu ngày mai anh thắng trận chung kết, nhóc có chịu viết một bức thư mới — lần này ghi đúng tên Trần Gia Bách ở ngoài phong bì không?”',
      ],
      briefParagraphs: [
        'Bạn phát hiện Gia Bách và Thiên Minh từng là đồng đội bóng rổ thân thiết trước khi Thiên Minh gặp chấn thương. Tối trước trận chung kết, dưới ánh đèn pha sân bóng, Gia Bách cầm tay chỉ bạn ném vào rổ.',
        'Hắn trả lại nguyên vẹn phong thư cũ rồi nhìn sâu vào mắt bạn: “Ngày mai nếu anh thắng chung kết, nhóc có chịu viết một bức thư mới — ghi đúng tên Trần Gia Bách không?”',
      ],
      choices: [
        {
          id: 'sb3b_cheer_him',
          text: 'Cầm phong thư lên cười thật tươi: “Không cần đợi anh thắng đâu — ngày mai em sẽ ngồi hàng ghế đầu cổ vũ cho áo số 10!”',
          nextNodeId: 'ch4_final_match',
          highlight: true,
          effects: { captain: 30, courage: 20 },
        },
        {
          id: 'sb3b_reconcile',
          text: 'Giữ chặt lời hứa sẽ đến xem trận đấu, nhưng đồng thời bí mật rủ Lục Thiên Minh tới khán đài để hai người bạn cũ thực sự làm hòa',
          nextNodeId: 'ch4_final_match',
          effects: { captain: 20, president: 20, courage: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_final_match',
    },

    ch3_library_rain: {
      id: 'ch3_library_rain',
      chapter: 3,
      chapterTitle: 'Cơn mưa chiều ngoài cửa kính thư viện',
      location: 'Thư viện trường · Tầng 2 góc cửa sổ',
      paragraphs: [
        'Cơn mưa rào bất chợt gõ lách tách lên ô cửa kính thư viện vắng người. Lục Thiên Minh ngồi đối diện bạn, khẽ đẩy tách ca cao nóng sang trước mặt bạn. Lần đầu tiên lớp vỏ lạnh lùng của chàng Hội trưởng hoàn toàn tan biến, để lộ một nụ cười dịu dàng đến nao lòng.',
        '“Từ hồi học kỳ một năm ngoái, lúc em giúp một bạn lớp dưới nhặt lại tập tranh bị gió thổi bay giữa sân trường, anh đã nhớ tên Vũ Hạ rồi,” anh nói khẽ, đôi mắt trong veo phản chiếu ánh đèn vàng thư viện. “Hộp sữa dâu trong phòng Hội học sinh cũng là vì anh hay thấy em mua ở căng tin. Còn bức thư sáng hôm đó… khi biết em định gửi cho anh, thật ra anh đã vui hơn cả lúc đậu học sinh giỏi quốc gia.”',
        'Tim bạn như tan chảy thành kẹo bông gòn! Thế nhưng ngay lúc bạn nhìn qua cửa sổ mưa, bóng dáng Trần Gia Bách đang đội mưa chạy vòng quanh sân bóng tập ném cho trận chung kết ngày mai lại thoáng hiện ra khiến lòng bạn bỗng khẽ xao động. Ngày mai chính là trận chung kết bóng rổ — và cũng là buổi lễ bế giảng câu lạc bộ của Hội trưởng.',
      ],
      briefParagraphs: [
        'Chiều mưa trong thư viện, Lục Thiên Minh dịu dàng thú nhận anh đã để ý và nhớ tên bạn từ năm ngoái — hộp sữa dâu trong phòng Hội học sinh là anh mua sẵn cho bạn, và anh thực sự rất vui khi biết bức thư vốn viết cho mình.',
        'Nhìn qua cửa sổ mưa thấy bóng Gia Bách vẫn miệt mài tập luyện cho trận chung kết ngày mai, trái tim tuổi mười bảy của bạn đứng trước lựa chọn ngọt ngào nhất thanh xuân.',
      ],
      choices: [
        {
          id: 'sb3l_confess_president',
          text: 'Mỉm cười đưa tay chạm nhẹ lên tách ca cao ấm, hẹn Lục Thiên Minh cùng đi xem trận chung kết bóng rổ ngày mai rồi trả lời anh dưới hoàng hôn',
          nextNodeId: 'ch4_final_match',
          highlight: true,
          effects: { president: 30, courage: 20 },
        },
        {
          id: 'sb3l_bridge_both',
          text: 'Kể cho anh nghe chuyện Gia Bách vẫn luôn giữ vị trí số 11 dự bị trên băng ghế cho người bạn cũ — mong ngày mai cả ba có thể đứng chung một sân bóng',
          nextNodeId: 'ch4_final_match',
          effects: { president: 20, captain: 20, courage: 20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_final_match',
    },

    ch4_final_match: {
      id: 'ch4_final_match',
      chapter: 4,
      chapterTitle: 'Giây cuối cùng trên sân bóng hoàng hôn',
      location: 'Nhà thi đấu trường · Trận chung kết giải liên trường',
      paragraphs: [
        'Tiếng reo hò rung chuyển cả nhà thi đấu! Ba giây cuối cùng của hiệp bốn, tỷ số đang hòa 78–78. Trần Gia Bách nhận đường chuyền phản công, bật cao giữa hai cầu thủ đối phương tung cú ném ba điểm hình vòng cung tuyệt đẹp — *còi kết thúc vang lên*, bóng lọt rổ không chạm vành! Đội DRAGONS vô địch!',
        'Cả khán đài vỡ òa trong mưa pháo giấy. Giữa đám đông hò reo, Gia Bách chạy thẳng về phía hàng ghế đầu, mồ hôi lấm tấm trên vầng trán rạng rỡ, giơ cao chiếc cúp hướng về phía bạn. Ở ngay bậc cầu thang sát đường biên, Lục Thiên Minh cũng mỉm cười vỗ tay nhiệt liệt cho người đồng đội cũ, ánh mắt ấm áp dõi theo bạn.',
        'Trong tay bạn lúc này đang cầm hai hộp sữa dâu mát lạnh và một chiếc phong bì mới tinh — thanh xuân năm 17 tuổi đẹp nhất chính là khoảnh khắc bạn tự tay trao trái tim mình cho người bạn thực sự chọn.',
      ],
      briefParagraphs: [
        '3 giây cuối hiệp bốn, Trần Gia Bách tung cú ném ba điểm tuyệt đẹp giúp đội DRAGONS vô địch trong tiếng reo hò vỡ òa!',
        'Trước mắt bạn là Gia Bách rạng rỡ giơ cao cúp hướng về phía bạn, và Lục Thiên Minh mỉm cười ấm áp bên đường biên. Trên tay bạn là hộp sữa dâu và phong thư mới — bạn sẽ bước về phía ai?',
      ],
      choices: [
        {
          id: 'sb4_pick_captain',
          text: 'Chạy thẳng xuống sân bóng đưa hộp sữa dâu cho Trần Gia Bách, mỉm cười nói: “Chúc mừng nhà vô địch — lần này không nhét nhầm bàn nữa đâu nhé!”',
          nextNodeId: 'end_slam_dunk_love',
          highlight: true,
          requires: { stat: 'captain', min: 70 },
          lockedHint: 'Cần Tình cảm Gia Bách ≥ 70 để mở khóa kết cục Đội Trưởng Bóng Rổ',
        },
        {
          id: 'sb4_pick_president',
          text: 'Bước về phía Lục Thiên Minh bên đường biên, tận tay trao bức thư màu hồng cuối cùng cũng đến đúng người mà bạn đã thầm thích suốt một năm',
          nextNodeId: 'end_council_love',
          requires: { stat: 'president', min: 70 },
          lockedHint: 'Cần Tình cảm Hội trưởng ≥ 70 để mở khóa kết cục Hội Trưởng Học Bá',
        },
        {
          id: 'sb4_trio_truce',
          text: 'Cầm cả hai hộp sữa dâu bước tới giữa hai người, mỉm cười kéo hai kỳ phùng địch thủ đập tay làm hòa trước cả nhà thi đấu',
          nextNodeId: 'end_golden_trio',
          requires: { stat: 'courage', min: 75 },
          lockedHint: 'Cần Can đảm ≥ 75 để mở khóa kết cục Ẩn Thanh Xuân Ba Người',
        },
        {
          id: 'sb4_own_shine',
          text: 'Tặng sữa dâu chúc mừng chiến thắng chung của cả đội rồi nở nụ cười rạng rỡ nhất — tận hưởng tuổi 17 tự do trước khi nghĩ đến chuyện yêu đương',
          nextNodeId: 'end_radiant_youth',
        },
      ],
      defaultCustomTargetNodeId: 'end_radiant_youth',
    },

    end_slam_dunk_love: {
      id: 'end_slam_dunk_love',
      chapter: 5,
      chapterTitle: 'Kết cục · Cú úp rổ trúng tim',
      location: 'Sân bóng rổ trường · Hoàng hôn mùa hạ',
      paragraphs: [
        'Trần Gia Bách ngẩn ra đúng một giây rồi bật cười sảng khoái nhất từ trước đến nay, nhấc bổng bạn xoay một vòng giữa tiếng hò reo trêu chọc vang dội của cả đội bóng! “Cả đội nghe rõ chưa, Vũ Hạ chính thức là của đội trưởng rồi nhé!”',
        'Thì ra nhầm lẫn ngớ ngẩn nhất đầu học kỳ lại trở thành định mệnh ngọt ngào nhất đời bạn. Mùa hè năm ấy, từ sân bóng rổ ngập nắng cho tới góc quán kem sau trường, luôn có chàng trai áo số 10 chạy trước mua sẵn hai hộp sữa dâu mát lạnh chờ cô bạn gái hay đỏ mặt của mình.',
      ],
      briefParagraphs: [
        'Cú nhét nhầm thư năm ấy hóa ra lại là định mệnh ngọt ngào nhất! Trần Gia Bách cười rạng rỡ tuyên bố chủ quyền trước cả đội bóng, mở ra mùa hè thanh xuân rực rỡ bên chàng đội trưởng số 10.',
      ],
      choices: [],
      ending: {
        id: 'sbty_captain',
        code: 'TRUE ENDING · 1/4',
        title: 'Cú Úp Rổ Trúng Tim',
        subtitle: 'Nhầm ngăn bàn, nhưng lại tìm đúng người luôn bảo vệ và làm tim bạn đập rộn ràng nhất.',
        tier: 'true',
        summary:
          'Từ oan gia góc hành lang đến cặp đôi đáng yêu nhất sân bóng — bạn đã chọn chàng đội trưởng bóng rổ nhiệt huyết Trần Gia Bách.',
      },
    },

    end_council_love: {
      id: 'end_council_love',
      chapter: 5,
      chapterTitle: 'Kết cục · Bức thư đến đúng người',
      location: 'Hành lang thư viện · Nắng chiều dịu ngọt',
      paragraphs: [
        'Lục Thiên Minh đón lấy phong thư màu hồng bằng hai tay vô cùng trân trọng, đôi mắt dịu dàng ánh lên niềm vui không giấu nổi. Giữa tiếng vỗ tay rộn rã phía sau, anh khẽ nắm lấy những ngón tay hơi run của bạn: “Cảm ơn em đã không bỏ cuộc vì một lần nhét nhầm bàn, Vũ Hạ. Từ hôm nay, để anh viết thư hồi âm cho em mỗi ngày nhé.”',
        'Phía xa trên sân bóng, Trần Gia Bách nhún vai cười lớn giơ ngón cái chúc phúc cho người bạn cũ. Mối tình thầm kín suốt một năm cuối cùng cũng nở hoa thật đẹp dưới bầu trời xanh trong nhất của tuổi mười bảy.',
      ],
      briefParagraphs: [
        'Bức thư màu hồng cuối cùng cũng đến đúng tay Lục Thiên Minh. Chàng Hội trưởng học bá dịu dàng nắm tay bạn, viết tiếp câu chuyện tình đầu trong trẻo và ngọt ngào nhất.',
      ],
      choices: [],
      ending: {
        id: 'sbty_president',
        code: 'TRUE ENDING · 2/4',
        title: 'Bức Thư Đến Đúng Người',
        subtitle: 'Kiên trì với rung động đầu tiên và nhận lại hồi đáp dịu dàng từ chàng Hội trưởng học bá.',
        tier: 'true',
        summary:
          'Bạn đã dũng cảm vượt qua hiểu lầm để nói ra lòng mình với Lục Thiên Minh, chạm tới mối tình đầu êm dịu như nắng sớm.',
      },
    },

    end_golden_trio: {
      id: 'end_golden_trio',
      chapter: 5,
      chapterTitle: 'Kết cục · Tam giác rực rỡ nhất thanh xuân',
      location: 'Sân bóng rổ trường · Sau giờ tan học',
      paragraphs: [
        'Khoảnh khắc hai bàn tay của Trần Gia Bách và Lục Thiên Minh đập vào nhau *bốp* một tiếng giòn tan trước mặt bạn, nút thắt hai năm trời giữa hai chàng trai nổi bật nhất trường cuối cùng cũng được cởi bỏ hoàn toàn.',
        'Mùa hè năm đó trở thành kỷ niệm không ai quên nổi: buổi sáng Lục Thiên Minh kèm bạn ôn toán trong thư viện, buổi chiều Trần Gia Bách kéo cả hai xuống sân bóng thi ném ba điểm — và cả hai chàng trai vẫn lén thi nhau xem ai mua sữa dâu ngon hơn để lấy lòng Vũ Hạ!',
      ],
      briefParagraphs: [
        'Nhờ sự can đảm của bạn, hai người bạn cũ chính thức làm hòa. Cả ba tạo nên mùa hè thanh xuân rực rỡ nhất với những buổi kèm học sáng, sân bóng chiều và những hộp sữa dâu không bao giờ cạn.',
      ],
      choices: [],
      ending: {
        id: 'sbty_trio',
        code: 'SECRET ENDING · 3/4',
        title: 'Tam Giác Ngọt Ngào',
        subtitle: 'Hàn gắn tình bạn giữa hai kỳ phùng địch thủ và giữ trọn thanh xuân bên cả hai.',
        tier: 'secret',
        summary:
          'Bạn không chỉ tìm thấy niềm vui của riêng mình mà còn trở thành cầu nối đưa hai đồng đội cũ trở về bên nhau trên sân bóng.',
      },
    },

    end_radiant_youth: {
      id: 'end_radiant_youth',
      chapter: 5,
      chapterTitle: 'Kết cục · Thanh xuân rực rỡ của Vũ Hạ',
      location: 'Sân trường ngập hoa phượng · Mùa thi',
      paragraphs: [
        'Sau cú nhét nhầm thư để đời ấy, cô nữ sinh Vũ Hạ nhút nhát ngày nào đã biến mất hoàn toàn. Bạn trở nên tự tin, năng động hơn bao giờ hết, trở thành quản lý truyền thông cho đội bóng rổ kiêm thành viên tích cực của Hội học sinh.',
        'Mùa hè năm lớp 11 khép lại với tiếng cười giòn tan, những tấm ảnh chụp chung rực nắng và trái tim tràn đầy tự tin sẵn sàng cho mọi chân trời mới phía trước.',
      ],
      briefParagraphs: [
        'Từ cô nữ sinh hay luống cuống, bạn trưởng thành rực rỡ và tự tin hơn bao giờ hết — tận hưởng một tuổi 17 sôi nổi, vui tươi và đầy bạn bè thân thiết.',
      ],
      choices: [],
      ending: {
        id: 'sbty_youth',
        code: 'GOOD ENDING · 4/4',
        title: 'Thanh Xuân Rực Rỡ Nhất',
        subtitle: 'Trưởng thành, dũng cảm và tỏa sáng theo cách riêng của Vũ Hạ.',
        tier: 'good',
        summary:
          'Dù chuyện tình cảm còn bỏ ngỏ phía trước, bạn đã thu hoạch được điều quý giá nhất tuổi 17: sự tự tin và những người bạn tuyệt vời.',
      },
    },
  },
}
