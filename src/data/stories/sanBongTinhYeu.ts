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
  estimatedMinutes: 36,
  totalEndings: 6,
  hook: 'Vũ Hạ yêu thầm Hội trưởng hội học sinh — học bá khối trên với khí chất lạnh lùng êm dịu. Lấy hết can đảm, bạn viết bức thư tình màu hồng kèm hộp sữa dâu định lén nhét vào ngăn bàn anh. Cuống lên vì sợ giám thị, bạn nhét nhầm vào ngăn bàn tên đội trưởng đội bóng rổ lưu manh — kẻ thù không đội trời chung của Hội trưởng. Chiều đó, hắn cầm hộp sữa dâu chặn bạn ở góc hành lang, nụ cười tà mị áp sát: “Gu của nhóc cũng mặn phết nhỉ? Được, ông đây đồng ý làm bạn trai nhóc.”',
  synopsis:
    'Vũ Hạ đã thầm thích Hội trưởng hội học sinh Lục Thiên Minh — chàng học bá khối 12 nổi tiếng điềm đạm, lạnh lùng mà dịu dàng — suốt hơn một năm trời. Lấy hết dũng khí tuổi mười bảy, bạn viết một phong thư màu hồng nhạt kẹp cùng hộp sữa dâu anh hay uống, lén lẻn vào lớp 12A1 giờ ra chơi để đặt vào ngăn bàn. Nào ngờ tiếng bước chân thầy giám thị ngoài hành lang khiến bạn hoảng hốt nhét vội vào ngăn bàn kế bên — bàn của Trần Gia Bách, đội trưởng đội bóng rổ số 10 ngổ ngáo khét tiếng và cũng là kỳ phùng địch thủ của Hội trưởng! Từ góc hành lang rực nắng cho đến mùa giải bóng rổ liên trường nghẹt thở, một cú nhầm lẫn ngớ ngẩn mở ra bí mật năm lớp 10 và bản tình ca thanh xuân rực rỡ nhất.',
  openingTip:
    'Một bên là Đội trưởng bóng rổ cà khịa nhưng cực kỳ bênh vực bạn, một bên là Hội trưởng học bá ấm áp đang dần chú ý tới bạn — đừng để sự bối rối che mắt, hãy lắng nghe nhịp đập thật sự của trái tim Vũ Hạ suốt mười lăm chương thanh xuân!',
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
    'Bạn là người dẫn truyện cho tiểu thuyết học đường lãng mạn hài hước "Sân Bóng Tình Yêu". Người chơi nhập vai nữ sinh Vũ Hạ, lỡ nhét nhầm bức thư tình màu hồng + hộp sữa dâu định gửi cho Hội trưởng học bá Lục Thiên Minh sang bàn của đội trưởng bóng rổ lưu manh số 10 Trần Gia Bách. Giữ không khí thanh xuân vườn trường sôi nổi, hài hước, đối thoại duyên dáng, sâu lắng ở bí mật quá khứ số 10 – số 11 và đầy rung động.',
  nodes: {
    ch1_hallway: {
      id: 'ch1_hallway',
      chapter: 1,
      chapterTitle: 'Hộp sữa dâu nhầm chủ',
      location: 'Góc hành lang khu B · Sau tiếng trống tan trường',
      paragraphs: [
        'Nắng cuối chiều đổ dài như mật ong qua dãy hành lang vắng tầng hai, hắt bóng những ô cửa kính vuông vức xuống nền gạch hoa đã hơi bạc màu. Từ sân tập ngoài trời phía dưới, tiếng bóng rổ đập thình thịch xuống mặt sân nhựa đường hòa cùng tiếng còi tập và tiếng hò hét ồn ã của đám con trai đội tuyển. Vũ Hạ ôm chặt chiếc cặp vải ngang ngực, bước chân rón rén như một chú mèo vừa làm vỡ bình hoa, chỉ mong chuồn thật nhanh ra cổng trường trước khi tim mình nhảy khỏi lồng ngực vì chiến tích sáng nay.',
        'Sáng nay, lấy hết toàn bộ dũng khí tích góp suốt ba trăm sáu mươi lăm ngày yêu thầm, bạn đã lẻn vào phòng học lớp 12A1 lúc giờ ra chơi vắng tanh. Trong tay là phong bì màu hồng phấn nắn nót viết kín hai trang giấy thơm cùng hộp sữa dâu lạnh mà Hội trưởng Lục Thiên Minh hay mua ở căng tin. Thế nhưng đúng lúc bạn vừa thò tay vào dãy bàn gần cửa sổ, tiếng đế giày lộp cộp và giọng hắng cổ quen thuộc của thầy giám thị Hùng bỗng vọng tới ngay ngoài cửa! Hoảng hồn như chuột gặp mèo, bạn nhắm mắt nhét đại hộp sữa và phong thư vào ngăn bàn gần nhất rồi ba chân bốn cẳng chạy biến.',
        'Đúng lúc bạn vừa rẽ qua khúc ngoặt cuối hành lang khu B để xuống cầu thang, một cái bóng cao lớn bất ngờ đổ sập xuống che khuất ánh nắng. *Rầm!* Một cánh tay rám nắng săn chắc chống phập lên mảng tường vôi ngay sát bên tai bạn, khóa kín lối thoát. Mùi bạc hà lẫn chút mồ hôi thể thao nồng nhiệt ập tới khiến bạn giật bắn mình, lưng ép sát vào bức tường lạnh ngắt.',
        'Trước mặt bạn là Trần Gia Bách — đội trưởng đội bóng rổ trường nổi tiếng ngổ ngáo, trên người vẫn mặc chiếc áo đấu không tay màu đỏ đen in chữ DRAGONS và số 10 to tướng. Hắn cúi đầu nhìn bạn từ độ cao hơn một cái đầu, mái tóc đen hơi ướt mồ hôi lòa xòa trước trán. Tay trái hắn lắc lắc đúng hộp sữa dâu màu hồng nhạt còn đọng vệt nước đá, còn giữa hai ngón tay phải lại kẹp chiếc phong bì màu hồng dán hình dán mèo nhỏ mà bạn đã thức tới hai giờ sáng để viết! Đầu óc bạn lập tức nổ *đoàng* một tiếng trắng xóa: sáng nay bạn đã nhét lệch đúng một bàn — sang bàn của kẻ thù không đội trời chung với Hội trưởng!',
        'Trần Gia Bách thong thả cắm ống hút, hút một hơi *rột* ngon lành hết gần nửa hộp sữa dâu rồi chép miệng gật gù như đang thẩm định rượu vang thượng hạng. Đôi mắt đào hoa hơi xếch lên nheo lại đầy tinh quái, khóe môi hắn cong thành nụ cười tà mị áp sát xuống ngang tầm mắt bạn: “Vũ Hạ lớp 11B2, nét chữ tròn trịa đáng yêu phết đấy. Lại còn khen anh ‘ánh mắt lạnh lùng mà dịu dàng, mỗi lần bước qua hành lang đều khiến tim em lạc nhịp’ cơ à? Gu của nhóc cũng mặn phết nhỉ? Được thôi, nể hộp sữa dâu mát lạnh này, ông đây rộng lượng đồng ý làm bạn trai nhóc — từ chiều nay ra sân bóng cầm khăn nước cho anh đi.”',
      ],
      briefParagraphs: [
        'Sáng nay cuống lên vì tiếng bước chân thầy giám thị, bạn lỡ tay nhét nhầm bức thư tình màu hồng và hộp sữa dâu định tặng Hội trưởng Lục Thiên Minh sang ngăn bàn kế bên — bàn của đội trưởng bóng rổ số 10 Trần Gia Bách.',
        'Chiều tan trường, hắn chống tay chặn kín góc hành lang khu B, hút một hơi hết nửa hộp sữa dâu rồi giơ phong thư mèo nhỏ ra cười tà mị áp sát: “Gu của nhóc cũng mặn phết nhỉ? Được, ông đây đồng ý làm bạn trai nhóc.”',
      ],
      choices: [
        {
          id: 'sb1_explain',
          text: 'Mặt đỏ bừng đến tận mang tai nhưng vẫn lấy hết can đảm kiễng chân giật thư: “Anh trả lại đây! Tôi nhét nhầm bàn rồi, bức thư đó là gửi cho Hội trưởng Lục Thiên Minh!”',
          nextNodeId: 'ch2_hallway_confess',
          highlight: true,
          effects: { courage: 8, president: 6, captain: 4 },
        },
        {
          id: 'sb1_bargain',
          text: 'Nghĩ bụng nếu lộ tên Hội trưởng chắc chắn tên lưu manh này sẽ đem đi bêu rếu cả khối 12 — cắn răng nuốt ngược hoảng loạn, cố giữ vẻ bình tĩnh đàm phán điều kiện đổi lại phong thư',
          nextNodeId: 'ch2_court_bargain',
          effects: { captain: 9 },
        },
        {
          id: 'sb1_sprint',
          text: 'Nhân lúc hắn còn đang đắc ý hút sữa dâu, bất ngờ cúi rạp người lách qua dưới cánh tay hắn chạy thẳng lên tầng ba hướng về phòng Hội học sinh',
          nextNodeId: 'ch2_council_sprint',
          effects: { president: 9, courage: -3 },
        },
      ],
      customReactions: [
        {
          keywords: ['nham', 'hoi truong', 'thien minh', 'tra lai', 'khong phai'],
          response:
            'Nghe bạn buột miệng nói thẳng tên kẻ thù không đội trời chung Lục Thiên Minh, nụ cười cợt nhả trên mặt Trần Gia Bách khựng lại đúng nửa giây rồi chuyển sang vẻ thách thức rực lửa.',
          targetNodeId: 'ch2_hallway_confess',
          effects: { courage: 8, president: 6, captain: 4 },
        },
        {
          keywords: ['dam phan', 'thuong luong', 'doi lai', 'dong y', 'san bong'],
          response:
            'Thấy cô nhóc lớp dưới vừa run vừa cố trưng ra vẻ mặt nghiêm túc mặc cả với mình, Trần Gia Bách bật cười khẽ đầy thích thú như vừa tìm thấy món bảo bối vui nhất học kỳ.',
          targetNodeId: 'ch2_court_bargain',
          effects: { courage: 4, captain: 9 },
        },
        {
          keywords: ['chay', 'tron', 'lach', 'tang ba', 'phong hoi'],
          response:
            'Cú cúi người lách qua dưới cánh tay của bạn nhanh như một con thỏ rừng khiến Trần Gia Bách sững người bật cười, lập tức sải bước dài đuổi theo lên cầu thang.',
          targetNodeId: 'ch2_council_sprint',
          effects: { president: 9, courage: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_hallway_confess',
    },

    ch2_hallway_confess: {
      id: 'ch2_hallway_confess',
      chapter: 2,
      chapterTitle: 'Cái tên làm bùng lửa',
      location: 'Hành lang khu B hướng về cầu thang khu A · Nắng chiều chói chang',
      paragraphs: [
        'Bốn chữ “Hội trưởng Lục Thiên Minh” vừa bật ra khỏi đôi môi run run của bạn, bầu không khí nghịch ngợm nơi góc hành lang lập tức đóng băng trong tích tắc. Nụ cười cợt nhả trên mặt Trần Gia Bách vụt tắt đúng nửa giây, hàng lông mày rậm khẽ nhíu lại như vừa chạm phải một sợi dây thần kinh cực nhạy cảm. Hắn nghiêng đầu nhìn phong thư màu hồng trên tay, rồi lại nhìn xuống khuôn mặt đang đỏ ửng như trái cà chua chín của bạn.',
        '“Ồ…” Giọng hắn bỗng trầm xuống nửa tông, mang theo chút khàn khàn vừa buồn cười vừa bực bội khó tả. “Hóa ra là viết cho tên mọt sách mặt lạnh suốt ngày kè kè quyển sổ kỷ luật kia à? Bảo sao giọng văn cứ sến sẩm kiểu ‘ánh mắt như mặt hồ mùa thu’! Anh còn đang tự hỏi không biết mình có mọc thêm khí chất nho nhã từ hồi nào chứ.”',
        'Bạn tức muốn bốc khói, hai tay vươn cao lên chộp lấy chiếc phong bì: “Anh đừng có đọc thành tiếng nữa! Đó là lỗi của tôi vì cuống lên sợ thầy giám thị, xin anh trả lại đi, tôi sẽ mua đền anh hẳn một lốc sữa dâu khác!” Thế nhưng lợi thế chiều cao một mét tám ba của đội trưởng bóng rổ lập tức phát huy tác dụng tàn nhẫn. Gia Bách chỉ cần nâng nhẹ cổ tay lên quá đỉnh đầu, bạn có nhón hết mũi giày vải nhảy cẫng lên cũng chỉ với tới ngang khuỷu tay hắn.',
        '“Lốc sữa dâu á? Ông đây thiếu gì tiền mua sữa,” Gia Bách nhếch mép cười gian xảo, vắt quả bóng rổ dưới cánh tay trái rồi lùi từng bước thong thả dọc hành lang khiến bạn phải lật đật chạy theo. “Nghe bảo ở trường này ai nhặt được đồ rơi phải nộp cho Hội học sinh nhỉ? Hay để anh đích thân mang lên nộp cho Lục Thiên Minh, tiện thể đọc luôn đoạn ‘mỗi lần anh chỉnh kính em đều muốn tan chảy’ cho cả phòng Hội nghe cùng nhé?”',
        '“Trần Gia Bách, anh quá đáng vừa thôi!” Bạn vừa xấu hổ vừa cuống quýt chạy đuổi theo hắn về phía ngã rẽ cầu thang khu A, không hề hay biết tiếng bước chân điềm tĩnh quen thuộc đang tiến lại gần ngay bên kia khúc cua — và cả những ánh mắt tò mò của nhóm học sinh trực nhật tầng dưới đang ngước lên nhìn cảnh rượt đuổi kịch tính giữa cô bé lớp 11 và đại ca sân bóng.',
      ],
      briefParagraphs: [
        'Nghe bạn nói thẳng bức thư viết cho Lục Thiên Minh, nụ cười của Gia Bách thoáng khựng lại rồi chuyển sang vẻ trêu chọc bực bội. Hắn giơ cao phong thư quá đầu bạn khiến bạn nhảy cỡn lên vẫn không với tới.',
        'Hắn còn cố tình dọa sẽ mang bức thư lên đọc to trước phòng Hội học sinh, vừa cười vừa lùi bước kéo bạn vào màn rượt đuổi ồn ào dọc hành lang khu A.',
      ],
      choices: [
        {
          id: 'sb2a_grab_jersey',
          text: 'Bất chấp tất cả lao tới túm chặt vạt áo đấu số 10 của hắn ngay đầu cầu thang khu A: “Đứng lại! Anh mà đi thêm một bước nữa tôi sẽ hét lên là anh bắt nạt học sinh lớp dưới đấy!”',
          nextNodeId: 'ch3_stairwell_clash',
          highlight: true,
          effects: { courage: 8, captain: 6 },
        },
        {
          id: 'sb2a_cut_ahead',
          text: 'Bỏ mặc hắn cà khịa, phóng nhanh qua cầu thang phụ chạy thẳng tới phòng Hội học sinh để kịp chặn họng trước khi hắn gây chuyện',
          nextNodeId: 'ch3_council_confront',
          isPenaltyTrap: true,
          effects: { president: 8, courage: 4, captain: -14 },
        },
        {
          id: 'sb2a_hide_corner',
          text: 'Thấy có mấy bạn lớp khác bắt đầu rút điện thoại nhìn ngó, bạn vội kéo tay áo hắn nép vào sau cột hành lang năn nỉ nhỏ giọng kẻo thành trò cười toàn trường',
          nextNodeId: 'ch3_confession_rumor',
          isPenaltyTrap: true,
          effects: { captain: 4, courage: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['tum ao', 'het', 'chan lai', 'dung lai'],
          response:
            'Cú túm vạt áo đấu dứt khoát như con mèo nhỏ xù lông của bạn khiến Gia Bách khựng lại ngay đầu cầu thang — đúng khoảnh khắc định mệnh nhất buổi chiều.',
          targetNodeId: 'ch3_stairwell_clash',
          effects: { courage: 8, captain: 6 },
        },
        {
          keywords: ['chay truoc', 'phong hoi', 'thien minh'],
          response:
            'Bạn rẽ phắt sang cầu thang phụ chạy một mạch lên tầng ba để gặp Lục Thiên Minh trước, bỏ lại tiếng cười giòn tan vang vọng phía sau.',
          targetNodeId: 'ch3_council_confront',
          effects: { president: 8, courage: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_stairwell_clash',
    },

    ch2_court_bargain: {
      id: 'ch2_court_bargain',
      chapter: 2,
      chapterTitle: 'Bản hợp đồng nước chanh muối',
      location: 'Căng tin trường · Góc bàn cuối sát cửa sổ',
      paragraphs: [
        'Bản năng sinh tồn của một nữ sinh hướng nội lập tức kéo còi báo động đỏ trong đầu bạn. Nếu bây giờ khai ra tên Lục Thiên Minh, với độ lầy lội nổi tiếng khắp trường của Trần Gia Bách, chắc chắn chưa đến sáng mai cả khối 12 sẽ biết Vũ Hạ lớp 11B2 viết thư tình sến rện cho Hội trưởng! Bạn hít sâu một hơi, ép đôi tay đang run rẩy của mình hạ xuống, ngẩng cằm nhìn thẳng vào đôi mắt đang cười cợt của hắn: “Đừng ồn ào ở đây. Ra căng tin nói chuyện — anh muốn điều kiện gì mới chịu trả thư và giữ bí mật?”',
        'Trần Gia Bách hơi nhướn mày ngạc nhiên, dường như không ngờ cô nhóc đang đỏ mặt tía tai giây trước lại dám đàm phán ngược với mình. Hắn bật cười thành tiếng, thu cánh tay đang chống tường lại rồi phẩy tay ra hiệu đi trước: “Chà, xem ra nhóc cũng có gan phết đấy. Đi nào, dù sao anh cũng đang khát.”',
        'Mười phút sau, tại chiếc bàn gỗ cuối căng tin vắng vẻ, trước mặt bạn là hai ly nước chanh muối đá và một tờ giấy ăn được Gia Bách rút bút bi trong túi quần ra viết nguệch ngoạc như ký hiệp ước quốc tế. “Điều khoản rất đơn giản,” hắn chống cằm, xoay xoay cây bút điêu luyện giữa mấy ngón tay thon dài. “Giải bóng rổ liên trường sắp khai mạc, bà chị hậu cần năm ngoái của đội DRAGONS vừa chuyển trường rồi. Nhóc ra sân tiếp nước, đếm giờ và ghi bảng điểm tập cho đội anh đúng một tuần. Hết bảy ngày, phong thư mèo nhỏ này nguyên đai nguyên kiện về tay chủ cũ, miệng anh khóa kín như két sắt. Thế nào?”',
        'Bạn nhìn chằm chằm vào dòng chữ xấu như gà bới “Hợp đồng hòa bình giữa Đội trưởng số 10 và Vũ Hạ” trên tờ khăn giấy mà dở khóc dở cười. Nhưng chưa kịp ký, từ cửa căng tin vang lên tiếng huýt sáo ầm ĩ: Quốc Bảo và Tuấn Kiệt — hai tay ném trụ cột của đội DRAGONS — đang bước vào mua nước, mắt tròn xoe nhìn cảnh đội trưởng lừng danh của họ ngồi cực kỳ ngoan ngoãn đối diện một cô nữ sinh xinh xắn, trên bàn còn có hộp sữa dâu màu hồng!',
        '“Ối giời ơi anh Bách!” Quốc Bảo hét toáng lên khiến cả cô bán căng tin cũng phải ngoái lại, “Hóa ra chiều nay anh bỏ khởi động giữa chừng để đi hẹn hò với chị dâu mới đấy à? Em chào chị dâu ạ!” Gia Bách chẳng những không giải thích mà còn cười ha hả vơ lấy hộp sữa dâu rỗng lắc nhẹ, trong khi mặt bạn nóng bừng như sắp nướng chín được trứng gà!',
      ],
      briefParagraphs: [
        'Không dám để lộ tên Hội trưởng, bạn đành kéo Gia Bách ra căng tin đàm phán. Hắn viết vội “hợp đồng” lên tờ khăn giấy: bạn phải làm hậu cần tiếp nước cho đội bóng DRAGONS một tuần để đổi lấy phong thư và sự im lặng.',
        'Đúng lúc đó hai thành viên đội bóng bước vào nhìn thấy cảnh hai người ngồi bên hộp sữa dâu liền hét toáng gọi bạn là “chị dâu mới”, khiến mọi chuyện bắt đầu vượt ngoài tầm kiểm soát.',
      ],
      choices: [
        {
          id: 'sb2b_deny_loud',
          text: 'Đứng phắt dậy xua tay giải thích rối rít với đám Quốc Bảo rằng mình chỉ là hậu cần bất đắc dĩ — rồi giật vội tờ khăn giấy nhét vào cặp',
          nextNodeId: 'ch3_confession_rumor',
          highlight: true,
          effects: { courage: 6, captain: 7 },
        },
        {
          id: 'sb2b_drag_away',
          text: 'Thấy tên lưu manh kia còn đang cười khoái chí không thèm đính chính, bạn giận dữ lôi tay áo hắn đi thẳng lên cầu thang khu A đòi sửa lại điều khoản ngay lập tức',
          nextNodeId: 'ch3_stairwell_clash',
          effects: { captain: 8, courage: 6 },
        },
        {
          id: 'sb2b_check_president',
          text: 'Chợt nhớ ra lịch họp CLB chiều nay của Lục Thiên Minh ở tầng ba, bạn nhanh chóng ký nháy lên tờ khăn giấy rồi vội chạy lên phòng Hội học sinh xem tin đồn đã lan tới đó chưa',
          nextNodeId: 'ch3_council_confront',
          isPenaltyTrap: true,
          effects: { president: 7, courage: 1, captain: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['chi dau', 'giai thich', 'khong phai', 'ngai'],
          response:
            'Càng nhìn bạn luống cuống thanh minh với hai gã đàn em lắm mồm, Trần Gia Bách càng cười ngặt nghẽo — nhưng không ai ngờ trong góc căng tin đã có người lén chụp lại một tấm ảnh mờ.',
          targetNodeId: 'ch3_confession_rumor',
          effects: { courage: 6, captain: 7 },
        },
        {
          keywords: ['keo di', 'gian', 'cau thang', 'doi lai'],
          response:
            'Bạn giận đến quên cả sợ, túm chặt cổ tay Gia Bách lôi đi khỏi căng tin cho đỡ bẽ mặt, nào ngờ lại đâm sầm vào màn chạm trán nảy lửa ngay đầu cầu thang.',
          targetNodeId: 'ch3_stairwell_clash',
          effects: { captain: 8, courage: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_confession_rumor',
    },

    ch2_council_sprint: {
      id: 'ch2_council_sprint',
      chapter: 2,
      chapterTitle: 'Cuộc đào tẩu lên tầng ba',
      location: 'Phòng Hội học sinh tầng 3 · Nắng chiều xiên qua rèm sáo',
      paragraphs: [
        'Tận dụng đúng hai giây Trần Gia Bách đang đắc ý ngửa cổ hút sữa dâu, bạn hít một hơi thật sâu, thu cặp sát người rồi cúi rạp xuống lách vọt qua dưới cánh tay hắn nhanh như một cơn gió! Tiếng “Ê nhóc, chạy đi đâu đấy?!” vang lên đầy ngạc nhiên phía sau lưng, nhưng đôi giày vải trắng của bạn đã gõ lộc cộc hết tốc lực trên bậc cầu thang xi măng hướng thẳng lên tầng ba.',
        'Trong đầu bạn lúc này chỉ có một ý nghĩ duy nhất: phải chạy lên phòng Hội học sinh — nơi duy nhất trong trường mà tên đội trưởng bóng rổ ngổ ngáo kia luôn né tránh vì ghét không khí nghiêm túc. Bạn đẩy nhẹ cánh cửa gỗ sơn trắng ở cuối hành lang tầng ba, thở hồng hộc, hai gò má đỏ ửng vì chạy cầu thang liền ba tầng không nghỉ.',
        'Bên trong căn phòng tràn ngập mùi giấy mới và nắng chiều dịu nhẹ xiên qua lớp rèm sáo ngang, chỉ có một bóng dáng duy nhất đang ngồi bên chiếc bàn dài sắp xếp xấp hồ sơ bìa xanh. Lục Thiên Minh mặc chiếc áo sơ mi trắng phẳng phiu không một nếp nhăn, ống tay áo xắn gọn lên ngang cẳng tay để lộ chiếc đồng hồ dây da đen thanh lịch. Nghe tiếng cửa bật mở, anh ngẩng đầu lên, đôi mắt sau gọng kính mảnh thoáng nét bất ngờ rồi lập tức dịu lại như mặt hồ gặp nắng.',
        '“Vũ Hạ lớp 11B2?” Giọng nói trầm ấm, trong trẻo như tiếng đàn dương cầm vang lên khiến trái tim vừa chạy bộ của bạn lại càng đập loạn nhịp. Lục Thiên Minh đặt cây bút máy xuống, tự nhiên đứng dậy rút hai tờ khăn giấy trên bàn đưa về phía bạn: “Em chạy gì mà thở gấp thế này? Ở hành lang dưới có chuyện gì làm em hoảng sợ à?”',
        'Bạn sững sờ đón lấy tờ khăn giấy, đầu óc còn đang quay cuồng vì câu hỏi lớn hơn cả chuyện bị đuổi bắt: Khoan đã… Hội trưởng khối 12 lạnh lùng ít nói sao lại nhớ vanh vách cả họ tên lẫn lớp của một nữ sinh bình thường như mình?! Thế nhưng trước khi bạn kịp thốt nên lời, một tiếng *cộc cộc* đầy khiêu khích vang lên trên khung cửa gỗ đang mở hé — bóng dáng cao lớn mặc áo đấu số 10 đã đứng tựa vai ngoài hành lang, trên tay xoay tròn quả bóng rổ cam rực.',
      ],
      briefParagraphs: [
        'Bạn lách nhanh qua dưới cánh tay Gia Bách, chạy một mạch lên phòng Hội học sinh tầng ba để trốn. Bất ngờ thay, Lục Thiên Minh đang ngồi một mình xếp hồ sơ lại gọi đúng tên lẫn lớp của bạn bằng giọng cực kỳ dịu dàng.',
        'Khi bạn còn đang ngỡ ngàng đón lấy khăn giấy từ tay anh, tiếng gõ cửa khiêu khích vang lên — Trần Gia Bách đã đuổi tới ngay ngoài khung cửa.',
      ],
      choices: [
        {
          id: 'sb2c_stay_president',
          text: 'Lấy hết bình tĩnh đứng cạnh bàn Lục Thiên Minh, quyết tâm đối mặt với Gia Bách ngay tại phòng Hội học sinh để đòi lại phong thư',
          nextNodeId: 'ch3_council_confront',
          highlight: true,
          effects: { president: 9, courage: 6 },
        },
        {
          id: 'sb2c_rush_out',
          text: 'Hoảng sợ Gia Bách sẽ buột miệng nói chuyện bức thư trước mặt crush — vội cúi chào Hội trưởng rồi lao ra ngoài đẩy Gia Bách xuống cầu thang khu A',
          nextNodeId: 'ch3_stairwell_clash',
          isPenaltyTrap: true,
          effects: { captain: 3, president: 2, courage: -16 },
        },
        {
          id: 'sb2c_pretend_errand',
          text: 'Cố gắng giả vờ mình chỉ lên hỏi lịch cổ vũ giải bóng rổ liên trường, mong cả hai không chạm trán căng thẳng trước mắt các bạn bên ngoài hành lang',
          nextNodeId: 'ch3_confession_rumor',
          effects: { courage: 7, president: 5, captain: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['o lai', 'hoi truong', 'doi mat', 'thien minh'],
          response:
            'Ánh mắt kiên định của bạn khiến Lục Thiên Minh khẽ mỉm cười an tâm; anh bước nhẹ nửa bước chắn trước mặt bạn, ánh nhìn điềm tĩnh hướng thẳng ra khung cửa.',
          targetNodeId: 'ch3_council_confront',
          effects: { president: 9, courage: 6 },
        },
        {
          keywords: ['day ra', 'cau thang', 'ngai', 'giu bi mat'],
          response:
            'Bạn vội vã kéo Gia Bách ra khỏi cửa để giấu chuyện bức thư, nhưng Lục Thiên Minh đã kịp trông thấy chiếc phong bì màu hồng nhạt thò ra từ túi áo đấu của hắn.',
          targetNodeId: 'ch3_stairwell_clash',
          effects: { captain: 6, president: 4, courage: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_council_confront',
    },

    ch3_stairwell_clash: {
      id: 'ch3_stairwell_clash',
      chapter: 3,
      chapterTitle: 'Tia lửa điện ở cầu thang khu A',
      location: 'Chiếu nghỉ cầu thang khu A · Nắng chiều rực rỡ',
      paragraphs: [
        'Chiếu nghỉ cầu thang khu A bỗng chốc biến thành chiến trường không khói súng. Bạn vẫn đang túm chặt vạt áo đấu số 10 cố nhón chân giật lại phong thư màu hồng thì một giọng nói trầm ổn, lạnh nhẹ nhưng đầy uy lực bất ngờ vang lên từ mấy bậc thang phía trên: “Trần Gia Bách. Sau giờ học rồi mà cậu còn định chặn đường học sinh khối 11 ngay giữa cầu thang à?”',
        'Cả bạn lẫn Gia Bách đồng loạt ngước lên. Lục Thiên Minh đứng ngược sáng nắng chiều, chiếc băng đỏ Hội trưởng trên cánh tay áo sơ mi trắng nổi bật đến chói mắt. Ánh mắt sâu thẳm sau gọng kính mảnh lướt qua bàn tay bạn đang nắm vạt áo Gia Bách, rồi dừng chính xác trên góc phong bì màu hồng dán hình mèo nhỏ mà Gia Bách đang kẹp giữa hai ngón tay. Chỉ trong nửa nhịp thở, không khí giữa hai chàng trai nổi tiếng nhất trường lập tức xẹt ra tia lửa điện nghe rõ mồn một!',
        '“Ồ, Hội trưởng Lục tới đúng lúc thật đấy,” Trần Gia Bách chẳng những không buông phong thư mà còn thong thả nhét gọn nó vào túi áo khoác thể thao buộc ngang hông, sau đó bất ngờ vắt cánh tay dài nặng trịch lên vai bạn kéo sát lại nửa bước. “Tôi đâu có chặn đường ai. Bạn gái mới kiêm quản lý độc quyền của đội trưởng số 10 đang giận dỗi vì tôi uống mất nửa hộp sữa dâu của em ấy thôi. Đúng không, Vũ Hạ?”',
        'Ba chữ “bạn gái mới” vang vọng xuống cả hai tầng cầu thang, khiến mấy nhóm học sinh đang đi học thêm về lập tức khựng chân, mắt chữ A mồm chữ O thì thầm xì xào như ong vỡ tổ! Bạn cứng đờ toàn thân như tượng đá, còn sắc mặt điềm tĩnh vốn có của Lục Thiên Minh cũng thoáng trầm xuống vài độ. Anh bước chậm rãi xuống hai bậc thang, dừng ngay trước mặt hai người, giọng vẫn nhẹ nhàng nhưng từng chữ đều sắc như dao gọt bút chì: “Theo nội quy nhà trường, thành viên đội tuyển thể thao phải có mặt đúng giờ tập ở sân, không được lôi kéo học sinh khối dưới khi chưa có đơn đăng ký câu lạc bộ. Còn Vũ Hạ — nếu em cảm thấy bị làm phiền, Hội học sinh luôn sẵn sàng xử lý.”',
        'Một bên là ánh mắt khiêu khích rực lửa đầy trẻ con của Trần Gia Bách, một bên là cái nhìn bình thản mà ẩn chứa sóng ngầm của Lục Thiên Minh, còn bên dưới cầu thang ít nhất mười cặp mắt đang hóng tin sốt dẻo nhất tuần! Bạn biết chắc chỉ tối nay thôi, cả trường sẽ râm ran tin đồn về cô nữ sinh lớp 11B2 đứng giữa hai nam thần đối nghịch nhất khối 12.',
      ],
      briefParagraphs: [
        'Giữa lúc bạn đang giằng co đòi lại phong thư với Gia Bách ở cầu thang khu A, Lục Thiên Minh bước tới nhắc nhở nội quy bằng ánh mắt lạnh băng.',
        'Gia Bách cố tình cất phong thư đi rồi khoác vai bạn tuyên bố trước bao học sinh: “Bạn gái mới kiêm quản lý của số 10 đang dỗi thôi.” Không khí giữa hai kỳ phùng địch thủ bỗng xẹt lửa dữ dội!',
      ],
      choices: [
        {
          id: 'sb3a_shake_off',
          text: 'Hất mạnh cánh tay Gia Bách khỏi vai mình, ngẩng cao đầu nói rõ ràng trước mặt mọi người: “Em không phải bạn gái anh ấy! Em chỉ tạm làm hậu cần cho đội DRAGONS tuần này thôi!”',
          nextNodeId: 'ch4_first_practice',
          isPenaltyTrap: true,
          effects: { courage: 7, president: 6, captain: -16 },
        },
        {
          id: 'sb3a_pinch_drag',
          text: 'Quá xấu hổ nếu Lục Thiên Minh hỏi sâu thêm về phong thư — bạn cắn răng nhéo mạnh vào sườn Gia Bách một cái rồi lôi tuột hắn xuống sân bóng giải quyết riêng',
          nextNodeId: 'ch4_bandage_moment',
          isPenaltyTrap: true,
          effects: { captain: 5, courage: -18 },
        },
        {
          id: 'sb3a_calm_both',
          text: 'Bước lên chắn giữa ánh mắt sắc lẹm của hai chàng trai, mỉm cười gượng nhưng kiên quyết: “Hội trưởng yên tâm, em tự giải quyết được chuyện của mình — và anh Gia Bách, xuống sân tập ngay đi!”',
          nextNodeId: 'ch4_first_practice',
          effects: { courage: 8, captain: 5, president: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['hat tay', 'khong phai', 'dinh chinh', 'hoi truong'],
          response:
            'Lời đính chính dõng dạc của bạn khiến đôi mắt Lục Thiên Minh ánh lên tia dịu dàng khó nhận ra, còn Trần Gia Bách thì chép miệng cười khẩy chịu thua bước xuống sân.',
          targetNodeId: 'ch4_first_practice',
          effects: { courage: 9, president: 6, captain: 3 },
        },
        {
          keywords: ['nheo', 'keo xuong', 'san bong', 'giai quyet'],
          response:
            'Cú nhéo đau điếng của bạn khiến đại ca sân bóng phải suýt xoa kêu oai oái chạy theo bạn xuống sân tập trước ánh mắt đầy suy tư của Hội trưởng.',
          targetNodeId: 'ch4_bandage_moment',
          effects: { captain: 9, courage: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_first_practice',
    },

    ch3_council_confront: {
      id: 'ch3_council_confront',
      chapter: 3,
      chapterTitle: 'Hộp sữa dâu thứ hai trong phòng Hội học sinh',
      location: 'Phòng Hội học sinh tầng 3 · Không khí căng như dây đàn',
      paragraphs: [
        'Căn phòng Hội học sinh vốn nổi tiếng yên tĩnh bỗng trở nên chật chội kỳ lạ khi Trần Gia Bách sải bước tiến vào. Hắn chẳng thèm gõ cửa thêm lần nữa, chỉ xoay quả bóng rổ tít mù trên đầu ngón trỏ rồi kéo một chiếc ghế gỗ ngồi ngược ra trước mặt bàn hồ sơ, ánh mắt sắc bén lướt thẳng về phía Lục Thiên Minh.',
        'Thế nhưng phản ứng của chàng Hội trưởng hoàn toàn nằm ngoài dự đoán của cả hai người. Lục Thiên Minh chẳng hề nổi giận hay đuổi người, anh chỉ điềm nhiên đứng dậy bước tới chiếc tủ lạnh mini đặt trong góc phòng, lấy ra một hộp sữa dâu lạnh màu hồng nhạt y hệt loại bạn mua sáng nay, lau sạch giọt nước đọng bằng khăn giấy rồi nhẹ nhàng đặt trước mặt bạn: “Uống đi cho lại sức, Vũ Hạ. Em chạy cầu thang nhiều dễ bị hụt hơi lắm.”',
        'Vũ Hạ mở to mắt nhìn hộp sữa dâu trên mặt bàn gỗ, tim đập thình thịch đến mức tưởng như cả căn phòng đều nghe thấy. Sao Hội trưởng lại để sẵn đúng thương hiệu sữa dâu bạn thích nhất trong tủ lạnh phòng Hội?! Chưa kịp hỏi, Trần Gia Bách ngồi bên cạnh đã bật cười khẩy một tiếng đầy mỉa mai, gõ nhẹ quả bóng xuống sàn *bốp* một cái rõ to: “Chà chà, xem ra hôm nay Hội trưởng Lục đổi khẩu vị từ trà đen không đường sang sữa dâu hồng ngọt ngào từ bao giờ thế? Hộp sữa dâu sáng nay có đối thủ cạnh tranh rồi nhỉ?”',
        'Lục Thiên Minh khẽ đẩy gọng kính, nụ cười mỉm trên môi vẫn ôn hòa mà chẳng hề có chút lùi bước nào: “Phòng Hội học sinh luôn chuẩn bị đồ uống cho các bạn đến hỗ trợ sự kiện. Còn cậu, Trần Gia Bách — lịch tập chiều nay của đội DRAGONS đã bắt đầu được mười phút rồi, cậu định để cả đội đợi đội trưởng đến bao giờ?”',
        '“Đang chờ hậu cần mới của đội tôi đây,” Gia Bách hất cằm về phía bạn, đôi mắt đào hoa nheo lại chứa đầy vẻ thách thức ngầm nhắm thẳng vào Thiên Minh. “Vũ Hạ đã hứa chiều nay ra sân giúp đội DRAGONS tiếp nước rồi. Hội trưởng không có ý định giữ người của tôi ở lại đây uống sữa đâu nhỉ?” Ngoài hành lang, hai bạn trong ban thư ký Hội học sinh vừa đi ngang qua cửa kính hé mở, nghe lỏm đúng câu “người của tôi” liền giật bắn mình ôm miệng chạy đi loan tin!',
      ],
      briefParagraphs: [
        'Trong phòng Hội học sinh, Lục Thiên Minh bình tĩnh lấy từ tủ lạnh mini ra một hộp sữa dâu y hệt hộp sáng nay đưa cho bạn, khiến Trần Gia Bách lập tức bật cười khiêu khích.',
        'Hai chàng trai đấu khẩu ngầm cực gắt xoay quanh bạn, trong khi Gia Bách cố tình gọi bạn là “người của tôi” đúng lúc thành viên ban thư ký đi ngang nghe thấy!',
      ],
      choices: [
        {
          id: 'sb3b_thank_president',
          text: 'Cầm lấy hộp sữa dâu của Thiên Minh mỉm cười thật chân thành, rồi quay sang Gia Bách nói nhỏ: “Em sẽ ra sân giữ lời hứa, nhưng anh đừng có nói năng lung tung nữa!”',
          nextNodeId: 'ch4_bandage_moment',
          highlight: true,
          effects: { president: 8, captain: 5, courage: 2 },
        },
        {
          id: 'sb3b_question_milk',
          text: 'Đỏ mặt nhưng lấy hết dũng khí hỏi thẳng Lục Thiên Minh vì sao anh nhớ tên mình và chuẩn bị sẵn sữa dâu, bất chấp Gia Bách đang ngồi trố mắt nghe bên cạnh',
          nextNodeId: 'ch4_first_practice',
          isPenaltyTrap: true,
          effects: { president: 9, courage: 6, captain: -14 },
        },
        {
          id: 'sb3b_mediating',
          text: 'Đặt hộp sữa xuống bàn, nghiêm túc nhìn cả hai người đang lườm nhau: “Hội trưởng cho em mượn lịch thi đấu giải liên trường được không? Nếu đã phải làm hậu cần cho DRAGONS, em muốn làm cho ra hồn!”',
          nextNodeId: 'ch4_first_practice',
          effects: { courage: 8, captain: 6, president: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['cam on', 'sua dau', 'hoi truong', 'sao anh biet'],
          response:
            'Lục Thiên Minh khẽ cong khóe môi đáp rằng sẽ kể cho bạn nghe vào một chiều rảnh rỗi ở thư viện, khiến Trần Gia Bách hừ mũi một tiếng rõ to vì bực bội.',
          targetNodeId: 'ch4_first_practice',
          effects: { president: 9, courage: 8 },
        },
        {
          keywords: ['ra san', 'giu loi hua', 'dung noi lung tung'],
          response:
            'Thấy bạn vừa cầm sữa của Thiên Minh vừa chịu giữ lời hứa ra sân tập với mình, Gia Bách tặc lưỡi đứng dậy đi trước, để lại ánh mắt ấm áp của Hội trưởng dõi theo.',
          targetNodeId: 'ch4_bandage_moment',
          effects: { president: 8, captain: 5, courage: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_bandage_moment',
    },

    ch3_confession_rumor: {
      id: 'ch3_confession_rumor',
      chapter: 3,
      chapterTitle: 'Cơn bão trên trang Confession trường',
      location: 'Bảng tin sân trường khu C · Giờ ra chơi sáng hôm sau',
      paragraphs: [
        'Sáng hôm sau vừa bước chân qua cổng trường, Vũ Hạ đã cảm thấy ánh nhìn của hàng loạt học sinh xung quanh kỳ lạ đến mức lạnh sống lưng. Chưa kịp đi tới lớp 11B2, cô bạn thân Minh Châu đã lao từ hành lang ra tóm chặt lấy hai vai bạn lắc điên cuồng, giơ màn hình điện thoại sáng trưng lên sát mũi: “Vũ Hạ ơi là Vũ Hạ! Cậu giấu tớ từ bao giờ thế?! Trang Confession trường tối qua nổ tung gần hai nghìn lượt tương tác rồi này!”',
        'Tim bạn rớt cái *bộp* xuống tận gót giày khi nhìn thấy bài đăng đứng đầu bảng: một tấm ảnh chụp góc nghiêng hơi mờ nhưng đủ rõ nét cảnh Trần Gia Bách chống tay sát tường hành lang khu B, tay cầm hộp sữa dâu màu hồng, còn cô gái tóc buộc đuôi ngựa đứng đối diện đang cúi đầu đỏ mặt không ai khác ngoài bạn! Dòng chú thích giật gân bên dưới viết: *“Chấn động khối 12: Đại ca bóng rổ số 10 cuối cùng cũng có chủ! Nghe đồn cô bạn lớp 11B2 còn lén gửi thư tình và được đích thân Hội trưởng Lục gọi lên phòng hỏi thăm!”*',
        '“Trời ơi, ai rảnh rỗi chụp lén thế này!” Bạn vò đầu bứt tai kéo Minh Châu chạy vội xuống bảng tin khu C xem có bị in lên báo tường không thì đúng lúc đụng mặt hai nhân vật chính còn lại của cơn bão. Trần Gia Bách đứng khoanh tay dưới tán cây bàng, xung quanh là mấy gã bạn trong đội bóng đang cười trêu ầm ĩ. Cách đó chưa đầy năm bước chân, Lục Thiên Minh đang cầm tập thông báo mới dán lên bảng tin, vẻ mặt điềm tĩnh khác hẳn sự náo loạn xung quanh.',
        'Vừa thấy bạn xuất hiện, cả đám học sinh quanh bảng tin lập tức im bặt như có ai bấm nút tắt tiếng. Trần Gia Bách nhếch mép cười ranh mãnh bước tới, giọng cố tình vang đủ cho nửa sân trường nghe: “Ôi, nhân vật chính đến rồi à? Yên tâm đi nhóc, bức ảnh này góc chụp hơi xấu nhưng khí chất anh vẫn đẹp trai chán. Chiều nay nhớ ra sân đúng giờ nhé!”',
        'Ngay lập tức, Lục Thiên Minh xoay người lại. Anh không nhìn Gia Bách mà hướng thẳng ánh mắt dịu dàng về phía bạn, giọng nói trong trẻo cắt ngang mọi tiếng xì xào: “Bài đăng vi phạm quyền riêng tư học sinh đã được Hội học sinh yêu cầu quản trị viên gỡ bỏ cách đây mười phút rồi, Vũ Hạ. Em không cần bận tâm đến những tin đồn vô căn cứ đâu.” Chỉ một câu nói nhẹ nhàng mà sắc bén khiến cả sân trường trầm trồ, còn Trần Gia Bách thì khựng nụ cười, ánh mắt lóe lên tia lửa cạnh tranh rực rỡ!',
      ],
      briefParagraphs: [
        'Sáng hôm sau, bức ảnh chụp lén cảnh Gia Bách chặn bạn cầm sữa dâu bùng nổ trên trang Confession trường, kéo theo tin đồn bạn là “bạn gái mới của đội trưởng số 10”.',
        'Trước bảng tin khu C đông nghịt người, trong khi Gia Bách còn đang cười cợt trêu bạn thì Lục Thiên Minh bình tĩnh thông báo đã yêu cầu gỡ bài viết bảo vệ quyền riêng tư cho bạn — khiến không khí giữa hai chàng trai lập tức căng thẳng.',
      ],
      choices: [
        {
          id: 'sb3c_thank_remove',
          text: 'Thở phào nhẹ nhõm cúi đầu cảm ơn Lục Thiên Minh vì đã ra tay gỡ bài, rồi lườm cháy mặt Gia Bách hẹn chiều nay ra sân tính sổ',
          nextNodeId: 'ch4_first_practice',
          highlight: true,
          effects: { president: 8, courage: 2, captain: 4 },
        },
        {
          id: 'sb3c_face_crowd',
          text: 'Lấy hết can đảm nói lớn giữa sân trường rằng mình chỉ giúp đội DRAGONS làm hậu cần mùa giải liên trường, đồng thời kéo Gia Bách đi kẻo tin đồn càng lan xa',
          nextNodeId: 'ch4_bandage_moment',
          effects: { courage: 9, captain: 7 },
        },
        {
          id: 'sb3c_tease_back',
          text: 'Bực mình vì bị trêu quá đáng, bạn chống nạnh phản pháo lại Gia Bách ngay trước đám đông: “Nếu chiều nay đội anh không thắng tập đối kháng, tôi sẽ tịch thu luôn hộp sữa dâu đấy!”',
          nextNodeId: 'ch4_first_practice',
          effects: { captain: 8, courage: 7 },
        },
      ],
      customReactions: [
        {
          keywords: ['cam on', 'go bai', 'hoi truong', 'thien minh'],
          response:
            'Lục Thiên Minh khẽ gật đầu đáp lại bằng ánh mắt cực kỳ ấm áp, còn Trần Gia Bách thì lầm bầm trong miệng rằng chiều nay nhất định phải cho bạn thấy ai mới là người đáng tin hơn.',
          targetNodeId: 'ch4_first_practice',
          effects: { president: 8, courage: 6, captain: 4 },
        },
        {
          keywords: ['phan phao', 'thach', 'san bong', 'hau can'],
          response:
            'Màn đáp trả không hề lép vế của cô nữ sinh lớp 11B2 khiến cả đội bóng rổ cười ồ cổ vũ, còn Gia Bách thì cười khoái chí gật đầu nhận kèo ngay lập tức.',
          targetNodeId: 'ch4_bandage_moment',
          effects: { captain: 8, courage: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_first_practice',
    },

    ch4_first_practice: {
      id: 'ch4_first_practice',
      chapter: 4,
      chapterTitle: 'Cú lao người trên sân bóng DRAGONS',
      location: 'Sân bóng rổ ngoài trời · 5 giờ chiều rực nắng',
      paragraphs: [
        'Lần đầu tiên bước chân vào khu vực đường biên sân bóng rổ trường với tư cách hậu cần bất đắc dĩ, Vũ Hạ mới nhận ra thế giới này hoàn toàn khác với những gì bạn từng nghe đồn đại. Không còn là chàng trai cà khịa lêu lổng ở hành lang, Trần Gia Bách trên mặt sân rực nắng giống như một con mãnh thú thực thụ đang làm chủ lãnh địa của mình. Chiếc áo đấu đỏ đen số 10 thấm đẫm mồ hôi, từng cú nhồi bóng đảo hướng lắt léo, những pha truyền tín hiệu chiến thuật dứt khoát bằng tay và cú nhảy úp rổ dội vang khung sắt khiến cả nhóm cổ động viên đứng ngoài hàng rào reo hò không ngớt.',
        '“Nước chanh muối và khăn lạnh tới đây rồi ạ!” Bạn khệ nệ bê thùng đá nhựa tới bên băng ghế dự bị, vừa lau trán vừa chăm chú ghi lại tỷ lệ ném phạt vào bảng kẹp giấy. Đúng lúc đội hình dự bị thực hiện một pha chuyền dài sang cánh trái, hậu vệ biên đỡ hụt khiến quả bóng rổ nặng trịch bay vút theo quỹ đạo chệch hẳn khỏi sân — lao thẳng như một viên đạn về phía khuôn mặt bạn khi bạn đang cúi đầu sắp xếp chai nước!',
        '“VŨ HẠ! CẨN THẬN!” Tiếng hét xé gió của Quốc Bảo vang lên muộn mất nửa nhịp. Bạn chỉ kịp ngẩng đầu nhìn thấy mảng da cam khổng lồ phóng to trước mắt, hai chân cứng đờ không kịp né. Đúng trong tích tắc ngàn cân treo sợi tóc, một bóng người cao lớn lao vút qua đường biên nhanh như cắt! Trần Gia Bách dốc toàn lực bật ngang người, dùng tay phải đập mạnh văng quả bóng sang hướng khác, cả thân người hắn mất đà trượt dài xuống nền sân xi măng thô ráp một đoạn ngắn trước khi chống tay lộn vòng đứng dậy.',
        'Cả sân tập lập tức im phăng phắc rồi nhao nhao chạy lại. Bạn đánh rơi cả bảng kẹp giấy, run rẩy lao tới chộp lấy cánh tay phải của hắn: trên mu bàn tay rám nắng là một vệt trầy dài rướm máu lẫn bụi trắng! “Anh bị điên à?! Sao lại lao người ra đỡ kiểu đó, sắp thi đấu giải liên trường rồi mà!” giọng bạn lạc hẳn đi vì lo lắng. Thế nhưng Gia Bách chỉ nhăn răng cười khì, giơ tay trái xoa nhẹ lên đỉnh đầu bạn: “Ngơ ngác gì đấy nhóc? Đầu nhóc nhỏ xíu thế kia ăn nguyên quả bóng vào thì lấy ai ghi bảng điểm cho anh? Bị pha cứu bóng đẹp trai vừa rồi làm cho mê mẩn rồi à?”',
        'Kéo hắn ngồi phịch xuống băng ghế gỗ, bạn mở hộp y tế, cúi đầu cẩn thận chấm nước muối sinh lý rồi dán miếng băng cá nhân màu vàng nhạt lên mu bàn tay nóng hổi của hắn. Khoảng cách gần đến mức bạn nghe rõ nhịp thở vẫn còn gấp gáp và hơi ấm rực cháy tỏa ra từ chàng đội trưởng. Giữa lúc đám đồng đội đã tinh ý tản ra tập tiếp, giọng Trần Gia Bách bỗng hạ xuống dịu nhẹ lạ thường, không còn chút cợt nhả nào: “Vũ Hạ này… thật ra ngay từ dòng đầu tiên hôm qua, anh đã biết bức thư màu hồng đó không viết cho anh rồi. Thích Lục Thiên Minh đến thế sao?”',
      ],
      briefParagraphs: [
        'Ngày đầu ra sân tiếp nước cho đội DRAGONS, bạn bất ngờ trước sự nghiêm túc và tỏa sáng của Gia Bách trên sân đấu. Khi một quả bóng lạc hướng bay thẳng vào mặt bạn, hắn không ngần ngại lao người đập văng bóng đến trầy rướm máu mu bàn tay.',
        'Lúc bạn lúi húi sát trùng và dán băng cá nhân lên bàn tay nóng rực của hắn, giọng Gia Bách bỗng dịu xuống lạ thường: “Ngay từ dòng đầu tiên anh đã biết thư đó không viết cho anh. Thích Lục Thiên Minh đến thế sao?”',
      ],
      choices: [
        {
          id: 'sb4a_heart_flutter',
          text: 'Ngẩng lên bắt gặp ánh mắt nghiêm túc hiếm thấy của hắn, trái tim bỗng lỡ mất một nhịp: “Thật ra… anh trên sân bóng cũng không lưu manh chút nào. Cảm ơn anh đã cứu em.”',
          nextNodeId: 'ch5_library_rain',
          highlight: true,
          effects: { captain: 10, courage: 1 },
        },
        {
          id: 'sb4a_honest_feeling',
          text: 'Mím môi rồi thành thật gật đầu kể mình đã thích Hội trưởng từ năm lớp 10, nhưng cũng chân thành cảm ơn Gia Bách vì đã không đem bức thư đi trêu chọc cả trường',
          nextNodeId: 'ch5_library_rain',
          effects: { courage: 8, president: 6, captain: 5 },
        },
        {
          id: 'sb4a_scold_care',
          text: 'Ấn nhẹ thêm một miếng băng nữa để che giấu đôi tai đang đỏ bừng: “Đừng có hỏi chuyện người khác nữa! Tay anh mà nhiễm trùng không ném rổ được thì đừng trách em!”',
          nextNodeId: 'ch5_library_rain',
          isPenaltyTrap: true,
          effects: { captain: 4, courage: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['cam on', 'khong luu manh', 'lo', 'dau khong'],
          response:
            'Đôi mắt Trần Gia Bách lập tức sáng rực lên như vừa ghi được một cú úp rổ đẹp mắt; hắn khẽ nắm bàn tay vừa được dán băng lại, cười nhẹ: “Nói thế là sau này phải ra sân nhiều hơn đấy nhé.”',
          targetNodeId: 'ch5_library_rain',
          effects: { captain: 10, courage: 5 },
        },
        {
          keywords: ['thich', 'hoi truong', 'thien minh', 'lop 10'],
          response:
            'Nghe bạn thẳng thắn thừa nhận, Gia Bách khẽ cười tự giễu nhưng ánh mắt lại dịu dàng hơn hẳn, dặn bạn về sớm kẻo trời sắp kéo mây mưa.',
          targetNodeId: 'ch5_library_rain',
          effects: { courage: 8, president: 6, captain: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_library_rain',
    },

    ch4_bandage_moment: {
      id: 'ch4_bandage_moment',
      chapter: 4,
      chapterTitle: 'Miếng băng cá nhân hình chú gấu',
      location: 'Ghế đá bên đường biên sân bóng · Hoàng hôn rực đỏ',
      paragraphs: [
        'Dưới ánh hoàng hôn nhuộm đỏ cả một góc sân trường, bạn đứng bên đường biên vừa lẩm bẩm trách bản thân sao lại rơi vào cảnh làm trợ lý cho tên đội trưởng oan gia, vừa không thể rời mắt khỏi trận đấu tập của đội DRAGONS. Khi bước vào trận, toàn bộ vẻ cà khịa thường ngày của Trần Gia Bách biến mất không dấu vết. Hắn hò hét chỉ huy hàng phòng ngự, tung ra những đường chuyền không cần nhìn chuẩn xác đến từng centimet, và luôn là người chạy về đập tay vực dậy tinh thần mỗi khi đồng đội ném trượt.',
        'Trong một tình huống tranh bóng quyết liệt sát biên ngang, cậu em lớp 10 đội dự bị lỡ tay đẩy mạnh quả bóng bật ra ngoài theo hướng bạn đang đứng ôm chồng khăn bông. Chưa kịp né tránh, bạn đã thấy một bóng áo đỏ đen vọt ngang qua trước mặt như tia chớp! Trần Gia Bách giang tay đỡ gọn lực bóng rồi tiện đà xoay người che chắn cho bạn khỏi cú trượt chân của cậu em dự bị — kết quả là cẳng tay phải và mu bàn tay hắn quẹt mạnh xuống cạnh băng ghế sắt trầy xước rướm máu đỏ tươi.',
        '“Anh Gia Bách! Tay anh chảy máu rồi!” Bạn hốt hoảng buông chồng khăn xuống, lôi từ trong cặp ra chiếc hộp sơ cứu nhỏ mà mình luôn mang theo bên người. Đám Quốc Bảo chạy tới định giúp nhưng bị Gia Bách phất tay đuổi ra sân tập tiếp: “Xước tí da ấy mà, đi tập ném ba điểm tiếp đi, lát anh kiểm tra!” Hắn ngồi xuống ghế đá, ngoan ngoãn chìa bàn tay to lớn còn vương mùi bụi phấn ra trước mặt bạn như một chú chó lớn vừa làm việc tốt chờ được thưởng.',
        'Bạn cẩn thận thấm cồn sát trùng, thấy hắn hơi nhíu mày liền vội thổi nhẹ lên vết xước theo phản xạ tự nhiên — rồi tự mình giật nảy người đỏ mặt khi nhận ra bầu không khí bỗng im bặt! Gió chiều lướt qua mái tóc rối của Gia Bách, đôi mắt đen sâu thẳm của hắn đang nhìn chằm chằm vào bạn không chớp. Bạn cuống quýt bóc vội miếng băng cá nhân in hình chú gấu nhỏ trong túi dán lên mu bàn tay hắn cho xong chuyện.',
        'Gia Bách giơ bàn tay rám nắng mang hình chú gấu hồng lên ngắm nghía dưới ánh chiều tà, khóe môi vẽ thành một nụ cười chân thành khác hẳn vẻ tà mị mọi khi. Giọng hắn trầm xuống, dịu dàng đến mức khiến tim bạn rung rinh: “Cảm ơn nhé, bác sĩ nhỏ. Mà Vũ Hạ này… nếu anh nói từ giờ anh không trả phong thư kia chỉ để có cớ gặp em mỗi chiều, em có giận không? Hay trong lòng em vẫn chỉ nhìn về phía phòng Hội học sinh thôi?”',
      ],
      briefParagraphs: [
        'Trên sân bóng hoàng hôn, Gia Bách lao người chắn pha bóng lạc và cạnh ghế sắt cho bạn đến trầy xước cẳng tay và mu bàn tay. Lúc bạn sát trùng rồi vô thức thổi nhẹ lên vết thương, bầu không khí giữa hai người bỗng trở nên ngọt ngào lạ thường.',
        'Ngắm miếng băng cá nhân hình chú gấu trên tay mình, Gia Bách hạ giọng nghiêm túc hỏi bạn có còn chỉ hướng về phía phòng Hội học sinh hay không.',
      ],
      choices: [
        {
          id: 'sb4b_blush_admit',
          text: 'Cúi đầu giấu gò má nóng rực nhưng giọng nói rất thật lòng: “Bức thư anh vẫn phải trả… nhưng nếu anh chịu thôi cà khịa, chiều nào em cũng có thể ra sân xem anh tập.”',
          nextNodeId: 'ch5_library_rain',
          highlight: true,
          effects: { captain: 10, courage: 1 },
        },
        {
          id: 'sb4b_keep_boundary',
          text: 'Hít sâu giữ vững nhịp tim: “Em rất cảm ơn anh hôm nay, nhưng tình cảm không phải trò đùa — em vẫn muốn tự tay nói chuyện rõ ràng với Hội trưởng một lần.”',
          nextNodeId: 'ch5_library_rain',
          isPenaltyTrap: true,
          effects: { president: 8, courage: 5, captain: -16 },
        },
        {
          id: 'sb4b_ask_rivalry',
          text: 'Nhìn miếng băng hình chú gấu rồi mạnh dạn hỏi điều bạn thắc mắc suốt mấy ngày qua: “Tại sao anh với Hội trưởng Lục Thiên Minh lúc nào chạm mặt cũng như muốn đánh nhau vậy?”',
          nextNodeId: 'ch5_library_rain',
          effects: { courage: 8, captain: 5, president: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['ra san', 'xem anh tap', 'dung ca khia'],
          response:
            'Nghe câu hứa đó, Trần Gia Bách cười rạng rỡ như nắng giữa mùa hè, giơ ngón út ra ngoắc tay với bạn rồi dặn mau chạy vào nhà kẻo mây đen đang kéo tới.',
          targetNodeId: 'ch5_library_rain',
          effects: { captain: 10, courage: 6 },
        },
        {
          keywords: ['tai sao', 'ghet nhau', 'thien minh', 'qua khu'],
          response:
            'Câu hỏi bất ngờ của bạn khiến ánh mắt Gia Bách thoáng tối đi một nhịp. Hắn chỉ nhún vai cười nhạt bảo chuyện cũ chẳng có gì đáng kể, nhưng bạn biết chắc phía sau ẩn giấu một bí mật rất lớn.',
          targetNodeId: 'ch5_library_rain',
          effects: { courage: 8, captain: 5, president: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_library_rain',
    },

    ch5_library_rain: {
      id: 'ch5_library_rain',
      chapter: 5,
      chapterTitle: 'Chiều mưa trong thư viện tầng hai',
      location: 'Thư viện trường · Góc cửa sổ tầng 2 nhìn xuống sân bóng',
      paragraphs: [
        'Cơn mưa rào đầu mùa ập xuống bất thình lình ngay khi tiết tự học buổi chiều vừa kết thúc, trút nước rào rào lên những tán phượng xanh mướt và gõ lách tách dồn dập lên khung cửa kính lớn của thư viện tầng hai. Không mang theo ô, Vũ Hạ đành ngồi nép ở chiếc bàn gỗ cuối dãy giá sách văn học, chống cằm ngắm những giọt mưa chảy ngoằn ngoèo xuống mặt sân bóng rổ giờ đã vắng tanh và loang loáng nước.',
        'Đúng lúc bạn đang khẽ rùng mình vì hơi lạnh điều hòa pha lẫn gió mưa, một bóng dáng quen thuộc lặng lẽ dừng lại bên cạnh bàn. Trước mặt bạn nhẹ nhàng xuất hiện một chiếc cốc giấy tỏa hương ca cao nóng ấm áp, và ngay bên cạnh đó là một hộp sữa dâu màu hồng nhạt đã được cắm sẵn ống hút cực kỳ gọn gàng. Bạn ngước lên — Lục Thiên Minh đang đứng đó, áo khoác đồng phục vắt trên cánh tay, mái tóc đen hơi ẩm vài hạt mưa nhỏ, nụ cười dịu dàng trên môi hoàn toàn xóa tan lớp vỏ lạnh lùng thường ngày.',
        '“Trời mưa đột ngột quá, anh đoán em lại quên mang ô nên cầm theo hai thứ này,” Thiên Minh kéo ghế ngồi đối diện bạn, giọng trầm ấm hòa vào tiếng mưa rơi ngoài cửa kính nghe êm ái đến lạ. “Hôm trước ở phòng Hội học sinh, anh vẫn chưa kịp trả lời câu hỏi trong ánh mắt em nhỉ — vì sao anh lại nhớ rõ tên Vũ Hạ lớp 11B2 và biết em thích uống sữa dâu?”',
        'Tim bạn đập mạnh một nhịp, hai bàn tay ôm lấy ly ca cao nóng để giấu đi sự hồi hộp. Lục Thiên Minh chống tay bên mép bàn, ánh mắt trong veo ánh lên sắc vàng dịu của đèn thư viện: “Học kỳ một năm ngoái, một buổi chiều gió lớn giữa sân trường, có một cô bé lớp 10 đã chạy đuổi theo gần nửa sân chỉ để nhặt lại từng tờ tranh vẽ màu nước bị gió thổi bay cho một bạn học sinh bị trẹo chân. Em không để ý, nhưng lúc đó anh đang trực ban trên hành lang tầng hai nhìn xuống. Thẻ tên trên áo em ghi ‘Vũ Hạ’, và sau khi trả lại tranh, em đã ra căng tin mua đúng một hộp sữa dâu để tự thưởng cho mình.”',
        'Bạn hoàn toàn chết lặng, cả lồng ngực như tràn ngập vị ngọt tan chảy của kẹo bông gòn! Thì ra người mình thầm ngưỡng mộ suốt hơn một năm trời không hề vô tình đi ngang qua đời mình! Lục Thiên Minh khẽ nghiêng đầu, giọng nói nhẹ như hơi thở nhưng từng chữ lại vang dội trong tim bạn: “Còn phong thư màu hồng hôm trước Trần Gia Bách cầm… khi nhận ra nét chữ quen thuộc trên bảng đăng ký CLB của em, thật ra anh đã vui hơn cả lúc nghe tin đỗ học sinh giỏi quốc gia. Vũ Hạ, cuối tuần này trường có lịch hội chợ câu lạc bộ và tập huấn — em có muốn cùng anh chuẩn bị một chút không?”',
      ],
      briefParagraphs: [
        'Chiều mưa rào mắc kẹt trong thư viện tầng hai, Lục Thiên Minh mang đến cho bạn ly ca cao nóng và hộp sữa dâu để sẵn từ trước. Anh dịu dàng tiết lộ đã nhớ tên Vũ Hạ từ học kỳ một năm ngoái — lúc bạn chạy khắp sân nhặt tập tranh bị gió thổi bay giúp một bạn bị đau chân.',
        'Chàng Hội trưởng học bá còn thú nhận khi biết bức thư màu hồng vốn định gửi cho anh, anh đã vui hơn cả lúc đậu học sinh giỏi quốc gia, khiến trái tim tuổi mười bảy của bạn rung động dữ dội.',
      ],
      choices: [
        {
          id: 'sb5_club_fair',
          text: 'Mỉm cười rạng rỡ với hai gò má ửng hồng: “Dạ, em đồng ý! Cuối tuần này ở hội chợ Câu lạc bộ, em sẽ phụ trách gian hàng truyền thông cùng Hội học sinh!”',
          nextNodeId: 'ch6_club_festival',
          highlight: true,
          effects: { president: 10, courage: 2 },
        },
        {
          id: 'sb5_training_trip',
          text: 'Khẽ cắn môi nhìn xuống sân bóng ướt mưa, rồi thật thà kể mình đã lỡ nhận lời đi theo hỗ trợ buổi tập huấn cuối tuần của đội DRAGONS và rủ anh cùng đi khảo sát',
          nextNodeId: 'ch6_training_camp',
          effects: { captain: 7, president: 7, courage: 7 },
        },
        {
          id: 'sb5_study_date',
          text: 'Ôm ly ca cao ấm áp, lấy hết can đảm đề nghị buổi ôn thi giữa kỳ cuối tuần ở quán cà phê sách gần trường — nơi bạn cũng bị Gia Bách nài nỉ kéo đi học bù để không bị cấm thi đấu!',
          nextNodeId: 'ch6_study_bet',
          effects: { courage: 8, captain: 6, president: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['hoi cho', 'dong y', 'vui qua', 'thien minh'],
          response:
            'Ánh mắt Lục Thiên Minh cong lên thành vầng trăng khuyết dịu dàng hiếm có; anh rút chiếc ô màu xanh navy trong cặp đưa bạn mang về kẻo cảm lạnh.',
          targetNodeId: 'ch6_club_festival',
          effects: { president: 10, courage: 6 },
        },
        {
          keywords: ['tap huan', 'doi bong', 'di chung', 'gia bach'],
          response:
            'Thiên Minh hơi khựng lại một thoáng khi nghe nhắc đến đội DRAGONS, nhưng rồi anh mỉm cười gật đầu bảo dù sao Hội học sinh cũng cần người khảo sát sân tập huấn cuối tuần.',
          targetNodeId: 'ch6_training_camp',
          effects: { captain: 7, president: 7, courage: 7 },
        },
        {
          keywords: ['on thi', 'hoc bu', 'ca phe sach'],
          response:
            'Nghe bạn nhắc chuyện học bù giữa kỳ, Thiên Minh bật cười nhẹ gật đầu nhận lời làm gia sư — hoàn toàn chưa biết ai sẽ bất ngờ xuất hiện ở chiếc bàn bên cạnh.',
          targetNodeId: 'ch6_study_bet',
          effects: { courage: 8, captain: 6, president: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_club_festival',
    },

    ch6_club_festival: {
      id: 'ch6_club_festival',
      chapter: 6,
      chapterTitle: 'Hội chợ câu lạc bộ và cuộc chiến ngầm',
      location: 'Sân trường chính · Ngày hội CLB mùa thu rực rỡ cờ hoa',
      paragraphs: [
        'Sáng thứ Bảy, sân trường biến thành một lễ hội thu nhỏ rộn rã tiếng nhạc, mùi bắp rang bơ và những dải cờ dây đủ sắc màu phấp phới trong nắng thu trong vắt. Vũ Hạ buộc tóc cao gọn gàng, đeo thẻ tình nguyện viên đứng ở gian hàng Truyền thông & Nước giải khát cùng cô bạn thân Minh Châu. Công việc đang diễn ra suôn sẻ thì hai nhân vật nổi tiếng nhất khối 12 bỗng đồng loạt “tình cờ” xuất hiện trước gian hàng nhỏ bé của bạn như thể đã hẹn giờ trước!',
        '“Nặng thế này mà để con gái bê à?” Trần Gia Bách mặc áo phông trắng khoác ngoài áo khoác đội DRAGONS, chẳng nói chẳng rằng vác phăng cả thùng nước đá nặng hai mươi cân từ tay bạn đặt gọn lên bàn, tiện tay gõ nhẹ vào trán bạn một cái: “Nhóc lùn thế này mà khuân vác nhiều nữa là hết cao luôn đấy. Để đội trưởng lo cho!” Ngay lập tức, Minh Châu đứng bên cạnh bấm bụng cười suýt sặc, giả vờ bận rộn sắp ống hút để nhường sân khấu.',
        'Đúng ba giây sau, một bóng râm mát rượi bất ngờ phủ xuống đỉnh đầu bạn. Lục Thiên Minh bước tới với phong thái điềm đạm chuẩn mực, tay trái khéo léo dựng thêm thanh chống mái bạt che nắng chếch đúng góc bạn đang đứng, tay phải đặt lên bàn một chiếc quạt cầm tay mini đã sạc đầy pin cùng bình trà đào ướp lạnh: “Trời gần trưa nắng gắt rồi, Vũ Hạ. Em ngồi phía trong kiểm danh sách đăng ký đi, phần khuân đồ nặng anh đã điều thêm hai bạn ban hậu cần Hội học sinh qua phụ rồi.”',
        'Thế là màn “chiến tranh lạnh nhưng cực kỳ nhiệt tình” chính thức bùng nổ ngay trước mắt nửa cái sân trường! Gia Bách vừa thấy Thiên Minh bật quạt cho bạn liền lập tức xắn tay áo đứng rao hàng cực sung: “Ai mua hai ly nước chanh tặng ngay một chữ ký đẹp trai của số 10 DRAGONS đây!” khiến đám nữ sinh khối 10 ùa tới mua sạch nửa thùng chỉ trong năm phút. Không chịu kém cạnh, Lục Thiên Minh thong thả lấy bút dạ viết lại tấm bảng thực đơn bằng nét chữ thư pháp đẹp như in, rồi bình tĩnh mở sổ nhắc nhẹ: “Theo quy định hội chợ, gian hàng không được dùng loa phát thanh quá công suất hay gây tụ tập tắc lối đi, Trần Gia Bách.”',
        'Giữa tiếng cười khúc khích của đám bạn lớp 11B2 và hai chàng trai cứ nhìn nhau đầy ẩn ý mỗi khi cùng lúc đưa khăn giấy cho bạn, Vũ Hạ vừa buồn cười đến đau bụng vừa thấy lòng ấm áp lạ kỳ. Đến chiều muộn lúc thu dọn gian hàng, thầy phụ trách thể chất nhờ bạn chạy vào phòng dụng cụ cuối nhà thi đấu cất giúp bộ cọc tiêu và thùng băng keo thể thao của đội bóng — nơi một bí mật bị lãng quên suốt hai năm đang chờ bạn vô tình chạm phải.',
      ],
      briefParagraphs: [
        'Ngày hội CLB mùa thu tưng bừng biến thành “chiến trường ngầm” cực hài hước ngay tại gian hàng của bạn: Gia Bách giành khuân thùng đá và làm mẫu hút khách bán nước, còn Thiên Minh dựng bạt che nắng, mang quạt mini và viết bảng thực đơn cực đẹp.',
        'Cả đám bạn lớp 11B2 cười nghiêng ngả trước màn tranh nhau chăm sóc Vũ Hạ của hai nam thần khối 12. Cuối buổi chiều, khi bạn mang đồ thể thao vào cất trong phòng dụng cụ nhà thi đấu, một bí mật bất ngờ đang chờ sẵn.',
      ],
      choices: [
        {
          id: 'sb6a_tease_captain',
          text: 'Cười tươi dúi vào tay Gia Bách ly nước chanh mát nhất thưởng công khuân đá, rồi chạy nhanh vào phòng dụng cụ thu dọn thùng hồ sơ bóng rổ bị đổ',
          nextNodeId: 'ch7_storage_photo',
          highlight: true,
          effects: { captain: 8, courage: 1 },
        },
        {
          id: 'sb6a_walk_president',
          text: 'Cảm ơn chiếc quạt mini và sự chu đáo của Lục Thiên Minh, hẹn anh đợi ở cổng sau khi bạn vào kho thiết bị cất nốt chồng khăn thi đấu',
          nextNodeId: 'ch7_old_jersey',
          effects: { president: 8, courage: 1 },
        },
        {
          id: 'sb6a_split_fair',
          text: 'Đưa cho mỗi người một chai nước mát kèm lời khen công bằng rồi bật cười bảo cả hai phối hợp bán hàng ăn ý hơn bất kỳ cặp đôi nào trong trường!',
          nextNodeId: 'ch7_storage_photo',
          effects: { courage: 8, captain: 5, president: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['gia bach', 'nuoc chanh', 'khen', 'hai huoc'],
          response:
            'Gia Bách đắc ý nháy mắt với Thiên Minh một cái rồi tu sạch ly nước chanh trong một hơi, hứa sẽ đứng ngoài cửa nhà thi đấu chờ bạn cất đồ xong.',
          targetNodeId: 'ch7_storage_photo',
          effects: { captain: 8, courage: 5 },
        },
        {
          keywords: ['thien minh', 'quat', 'chu dao', 'doi o cong'],
          response:
            'Lục Thiên Minh mỉm cười hiền hòa nhận lời đứng chờ dưới hàng cây trước cổng, không quên dặn bạn cẩn thận các kệ sắt cao trong kho thiết bị.',
          targetNodeId: 'ch7_old_jersey',
          effects: { president: 8, courage: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_storage_photo',
    },

    ch6_training_camp: {
      id: 'ch6_training_camp',
      chapter: 6,
      chapterTitle: 'Chuyến tập huấn cuối tuần ở ngoại ô',
      location: 'Trung tâm thể thao ngoại ô · Nắng sớm tinh khôi',
      paragraphs: [
        'Sáng Chủ nhật, chiếc xe buýt thuê riêng đưa đội bóng rổ DRAGONS cùng hai đại diện ban tổ chức Hội học sinh tới trung tâm thể thao ngoại ô để đấu tập giao hữu chuẩn bị cho giải liên trường. Mới bước xuống xe, gió đồng nội mát rượi hòa cùng mùi cỏ non khiến tinh thần ai nấy đều phơi phới. Bạn vừa khoác chiếc ba lô đựng đầy băng gạc, sổ ghi chép và chai nước lên vai thì dây đeo bên phải đã bị một bàn tay to lớn nhấc bổng lên nhẹ tênh.',
        '“Đi có mấy trăm mét mà mang cả cái nhà theo à?” Trần Gia Bách thản nhiên quàng chiếc ba lô màu kem bé xíu của bạn lên một bên vai rộng của mình — trông sự tương phản giữa chiếc móc khóa thỏ bông đung đưa và thân hình cao lớn mặc áo thể thao của hắn hài hước không tả nổi! “Đưa anh xách cho, nhóc lo đi cho vững kẻo vấp bậc thang lại đổ thừa anh.”',
        'Bạn còn chưa kịp đỏ mặt giằng lại thì Lục Thiên Minh bước song song bên trái bạn, nhẹ nhàng đưa tới một chiếc bình giữ nhiệt màu bạc còn ấm tay cùng chiếc mũ lưỡi trai trắng tinh: “Buổi sáng ngoài này có sương lạnh, trưa lại nắng gắt. Anh pha sẵn trà gừng mật ong loãng để em uống đỡ rát cổ họng lúc ghi chép. Còn ba lô nếu nặng quá, xe đẩy thiết bị của Hội học sinh ở ngay phía sau, không cần phiền đội trưởng bóng rổ tốn sức vai trước trận giao hữu.”',
        '“Ê, vai tôi khỏe lắm, xách thêm mười cái ba lô nữa cũng thừa sức ném ba điểm nhé Hội trưởng!” Gia Bách lập tức quay sang cười khẩy đáp trả. Suốt cả buổi sáng giao hữu, khán đài phụ bên ngoài sân như biến thành chương trình hài độc thoại bất đắc dĩ: mỗi khi Gia Bách ghi điểm là hắn lại quay ra hàng ghế nháy mắt ra hiệu về phía bạn, còn mỗi giờ nghỉ giải lao Thiên Minh lại lặng lẽ dịch ghế tránh nắng giúp bạn và giải thích từng chiến thuật chạy chỗ phòng ngự khu vực chuẩn xác đến bất ngờ — chuẩn đến mức như thể anh từng là một cầu thủ bóng rổ kỳ cựu!',
        'Chi tiết kỳ lạ đó găm thẳng vào tâm trí Vũ Hạ: tại sao một Hội trưởng mọt sách chưa từng thấy cầm bóng lại đọc vị đường chuyền nhanh hơn cả huấn luyện viên? Cuối buổi chiều khi cả đoàn trở về nhà thi đấu trường cất dụng cụ, bạn ôm chồng khăn mới bước vào khu kho thiết bị phía sau — và bắt gặp một chiếc tủ khóa cũ mở hé nắm giữ câu trả lời cho tất cả.',
      ],
      briefParagraphs: [
        'Chuyến tập huấn cuối tuần ở ngoại ô trở nên ngọt ngào và hài hước khi Gia Bách giành đeo chiếc ba lô gắn móc khóa thỏ bông của bạn, còn Thiên Minh chuẩn bị trà gừng mật ong và lặng lẽ che nắng.',
        'Điều khiến bạn sửng sốt nhất là Lục Thiên Minh đọc vị chiến thuật bóng rổ chuẩn xác như một cầu thủ thực thụ. Trở về nhà thi đấu trường cất đồ, bạn vô tình bước tới gần một bí mật cũ bị cất giấu.',
      ],
      choices: [
        {
          id: 'sb6b_ask_tactics',
          text: 'Bày tỏ sự ngưỡng mộ với khả năng đọc trận đấu kỳ lạ của Thiên Minh, rồi bước vào kho thiết bị cất chồng khăn thi đấu',
          nextNodeId: 'ch7_old_jersey',
          highlight: true,
          effects: { president: 8, courage: 2 },
        },
        {
          id: 'sb6b_cheer_captain',
          text: 'Cười tít mắt khen cú úp rổ giao hữu cực đỉnh của Gia Bách, giành lại ba lô thỏ bông rồi vào phòng dụng cụ kiểm lại bóng dự bị',
          nextNodeId: 'ch7_storage_photo',
          effects: { captain: 8, courage: 1 },
        },
        {
          id: 'sb6b_notice_sync',
          text: 'Nhận xét đầy ẩn ý rằng cách Thiên Minh phân tích chiến thuật khớp đến từng bước chạy của Gia Bách trên sân — khiến cả hai chàng trai cùng lúc im bặt một giây!',
          nextNodeId: 'ch7_old_jersey',
          effects: { courage: 9, captain: 5, president: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['chien thuat', 'khop', 'tuyet voi', 'thien minh'],
          response:
            'Nghe bạn khen mình đọc trận đấu chuẩn xác, ánh mắt Lục Thiên Minh thoáng hiện nét hoài niệm xa xăm rồi khẽ cười bảo hồi lớp 10 anh cũng từng xem bóng rổ rất nhiều.',
          targetNodeId: 'ch7_old_jersey',
          effects: { president: 8, courage: 6 },
        },
        {
          keywords: ['ba lo', 'up ro', 'gia bach', 'khen'],
          response:
            'Trần Gia Bách cười sảng khoái xoa đầu bạn trước khi trả lại chiếc ba lô thỏ bông, bảo có bạn ngồi cổ vũ thì cảm giác bóng hôm nay tự dưng tốt lạ thường.',
          targetNodeId: 'ch7_storage_photo',
          effects: { captain: 8, courage: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_old_jersey',
    },

    ch6_study_bet: {
      id: 'ch6_study_bet',
      chapter: 6,
      chapterTitle: 'Cuộc cá cược ôn thi ở quán cà phê sách',
      location: 'Quán cà phê sách góc phố gần trường · Chiều cuối tuần nắng vàng',
      paragraphs: [
        'Quán cà phê sách nằm nép dưới tán hoa giấy bên kia đường đối diện cổng trường vốn là chốn yên tĩnh nhất khu phố — cho đến chiều Chủ nhật hôm nay. Lý do cực kỳ bi hài: giáo viên chủ nhiệm lớp 12A1 vừa tuyên bố nếu Trần Gia Bách không qua nổi bài kiểm tra Toán hình học giữa kỳ vào thứ Hai, hắn sẽ bị đình chỉ tập luyện đúng một tuần trước giải liên trường! Không còn cách nào khác, chàng đội trưởng ngổ ngáo đành mặt dày năn nỉ “hậu cần học giỏi” Vũ Hạ ra quán cà phê sách kèm bài giúp mình.',
        'Trớ trêu thay, bạn vừa mở vở ra chưa đầy năm phút thì chuông gió trên cửa quán khẽ leng keng. Lục Thiên Minh trong chiếc áo len gile màu be nhã nhặn bước vào, tay ôm tập đề cương ôn tập đúng như lời hẹn ở thư viện chiều mưa hôm trước! Bốn ánh mắt chạm nhau giữa mùi cà phê rang xay thơm lừng, còn Vũ Hạ ngồi ở giữa chỉ muốn độn thổ xuống dưới gầm bàn gỗ ngay lập tức.',
        '“Ồ, Hội trưởng cũng tới học bài à?” Gia Bách lập tức ngồi thẳng lưng, cố tỏ ra cực kỳ chăm chỉ dù cây bút trên tay hắn đang quay tít mù. “Tiếc quá, bàn này Vũ Hạ đang kèm tôi giải hình không gian rồi.” Lục Thiên Minh chỉ mỉm cười ôn hòa, kéo ghế ngồi xuống mép bàn đối diện không chút ngại ngùng: “Không sao, bài tập khối 12 có nhiều dạng nâng cao hơn chương trình lớp 11. Để anh hướng dẫn luôn cho cả hai khỏi mất thời gian — nhất là câu tọa độ mà cậu vừa đặt sai dấu trừ ở dòng thứ hai kìa, Trần Gia Bách.”',
        'Thế là hai tiếng đồng hồ sau đó trở thành màn đấu trí học thuật dở khóc dở cười nhất lịch sử trường! Cứ hễ Thiên Minh giảng một cách giải siêu ngắn gọn bằng giọng trầm ấm và đẩy đĩa bánh mousse dâu về phía bạn, thì Gia Bách lại cắn bút vò đầu bứt tai quyết tâm tự giải bằng được câu khó tiếp theo rồi hào hứng khoe với bạn như trẻ con được điểm mười. Mải trêu nhau mà không nhận ra, có những lúc hai chàng trai cùng bật ra một thuật ngữ toán học hay cùng vươn tay đỡ chiếc cốc nước suýt đổ của bạn — sự ăn ý bản năng ấy mượt mà đến mức chính cả hai cũng phải khựng lại tránh ánh mắt nhau!',
        'Khi rời quán quay lại nhà thi đấu trường lấy chiếc áo khoác bạn bỏ quên hôm trước, hình ảnh sự ăn ý kỳ lạ giữa hai kỳ phùng địch thủ cứ quanh quẩn mãi trong đầu bạn. Đẩy cánh cửa phòng dụng cụ thể thao hé mở vào lúc chiều tà, bạn không ngờ mình sắp chạm tay vào mảnh ghép quan trọng nhất của quá khứ.',
      ],
      briefParagraphs: [
        'Buổi ôn thi cuối tuần ở quán cà phê sách biến thành màn đấu trí cực duyên khi Gia Bách bị ép học bù để khỏi bị cấm thi đấu, còn Thiên Minh tới làm gia sư mang theo bánh mousse dâu cho bạn.',
        'Giữa những pha cà khịa hài hước, bạn bất ngờ phát hiện cả hai có sự ăn ý bản năng đến lạ lùng. Chiều muộn quay lại nhà thi đấu lấy đồ bỏ quên, bạn vô tình bước vào phòng dụng cụ chứa đựng bí mật năm lớp 10.',
      ],
      choices: [
        {
          id: 'sb6c_praise_captain',
          text: 'Cười khen Trần Gia Bách hóa ra thông minh hơn lời đồn rất nhiều khi tập trung làm bài, rồi nhanh chân vào phòng dụng cụ tìm áo khoác',
          nextNodeId: 'ch7_storage_photo',
          highlight: true,
          effects: { captain: 8, courage: 1 },
        },
        {
          id: 'sb6c_praise_president',
          text: 'Rạng rỡ cảm ơn Lục Thiên Minh vì cách giảng siêu dễ hiểu và phần bánh mousse dâu, trước khi chạy vào kho thiết bị lấy đồ bỏ quên',
          nextNodeId: 'ch7_old_jersey',
          effects: { president: 8, courage: 1 },
        },
        {
          id: 'sb6c_point_out_sync',
          text: 'Chống cằm cười tinh nghịch bảo cả hai người phối hợp ăn ý như từng chơi chung một đội vậy — khiến cả Gia Bách lẫn Thiên Minh cùng khựng lại!',
          nextNodeId: 'ch7_storage_photo',
          effects: { courage: 9, captain: 6, president: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['an y', 'chung doi', 'hieu nhau', 'hai nguoi'],
          response:
            'Câu nói vô tư của bạn chạm đúng vào vết xước cũ trong lòng cả hai chàng trai; không khí trên bàn thoáng trầm xuống đầy ẩn ý trước khi buổi học kết thúc.',
          targetNodeId: 'ch7_storage_photo',
          effects: { courage: 9, captain: 6, president: 6 },
        },
        {
          keywords: ['banh dau', 'thien minh', 'de hieu', 'cam on'],
          response:
            'Lục Thiên Minh khẽ mỉm cười đưa bạn cuốn vở ghi chú công thức viết tay gọn gàng, hẹn sẽ tiếp tục kèm bạn ôn thi cuối kỳ.',
          targetNodeId: 'ch7_old_jersey',
          effects: { president: 8, courage: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_storage_photo',
    },

    ch7_storage_photo: {
      id: 'ch7_storage_photo',
      chapter: 7,
      chapterTitle: 'Bức ảnh cũ trong phòng dụng cụ',
      location: 'Phòng dụng cụ thể thao · Cuối dãy nhà thi đấu trường',
      paragraphs: [
        'Phòng dụng cụ thể thao nằm cuối hành lang nhà thi đấu yên ắng đến mức nghe rõ tiếng gió lùa qua ô cửa thông gió trên cao. Mùi da bóng rổ cũ hòa cùng mùi bụi gỗ và dầu xoa bóp thể thao tạo nên một không gian tách biệt hẳn với sự ồn ào bên ngoài. Khi bạn nhón chân đặt thùng băng keo y tế lên tầng kệ sắt thứ ba, khuỷu tay bạn vô tình quẹt trúng một chiếc hộp các-tông cũ dán nhãn “Hồ sơ CLB Bóng rổ — Niên khóa hai năm trước”. Chiếc hộp trượt khỏi mép kệ, rơi *bịch* xuống sàn làm giấy tờ bên trong tung tóe khắp nơi.',
        '“Á, chết rồi!” Bạn vội ngồi thụp xuống nhặt từng tờ danh sách thi đấu đã hơi ngả vàng. Nhưng ngay khi ngón tay bạn chạm vào một tấm ảnh cỡ lớn nằm lẫn giữa các tập biên bản, cả người bạn bỗng đông cứng lại tại chỗ. Đôi mắt bạn mở to đầy kinh ngạc trước khung hình rực rỡ nắng hè cách đây đúng hai năm.',
        'Trong bức ảnh chụp dưới bảng tỷ số chiến thắng 68–65 của giải trẻ cấp thành phố, hai cậu nam sinh lớp 10 mặc bộ đồng phục đỏ đen của đội DRAGONS đang khoác vai nhau cười rạng rỡ đến chói mắt. Bên trái là Trần Gia Bách với nụ cười ngạo nghễ quen thuộc trên chiếc áo số 10 — và đứng ngay sát bên phải, tóc ướt đẫm mồ hôi, không đeo kính, tay giơ cao quả bóng rổ với nụ cười tươi rói rạng ngời chưa từng thấy chính là Lục Thiên Minh trong chiếc áo đấu số 11!',
        'Trái tim Vũ Hạ đập thình thịch dồn dập khi bạn lật mặt sau bức ảnh: nét bút lông đen đậm viết phóng khoáng dòng chữ *“Song sát Số 10 & Số 11 — Cúp vô địch liên trường năm lớp 12 nhất định phải cùng nhau nâng nhé!”*. Nằm ngay bên dưới tấm ảnh trong chiếc kẹp nhựa trong suốt là một tờ giấy chứng nhận ra viện từ Khoa Chấn thương Chỉnh hình ghi rõ: *“Bệnh nhân: Lục Thiên Minh — Rách bán phần dây chằng chéo trước gối trái sau va chạm thi đấu, khuyến nghị ngừng vận động cường độ cao ít nhất 18 tháng”* — kẹp chung với lá đơn xin rút khỏi đội tuyển DRAGONS ký tên Lục Thiên Minh đúng một tuần sau ngày chụp ảnh!',
        'Mọi mảnh ghép rời rạc suốt mấy tuần qua bỗng khớp vào nhau như tiếng sét đánh ngang tai! Họ chưa bao giờ là kẻ thù trời sinh. Sự sắc bén trong cách Thiên Minh đọc trận đấu, ánh mắt tối sầm của Gia Bách mỗi khi ai nhắc đến cái tên Hội trưởng, và chiếc ghế số 11 luôn bỏ trống trên băng ghế đội tuyển… tất cả đều bắt nguồn từ tai nạn chấn thương đầu gối hai năm trước! Bạn ôm chặt bức ảnh cũ vào ngực, biết rằng nếu không có ai gỡ nút thắt này, cả hai sẽ mang nỗi tiếc nuối ấy đi qua năm lớp 12 cuối cùng.',
      ],
      briefParagraphs: [
        'Vô tình làm rơi thùng hồ sơ cũ trong phòng dụng cụ thể thao, bạn bàng hoàng phát hiện bức ảnh năm lớp 10: Trần Gia Bách áo số 10 và Lục Thiên Minh áo số 11 từng là cặp đồng đội thân thiết nhất của đội DRAGONS!',
        'Kẹp ngay dưới bức ảnh là giấy ra viện chấn thương rách dây chằng đầu gối trái và đơn xin rời đội của Thiên Minh. Sự thật về mối quan hệ rạn nứt suốt hai năm cuối cùng đã hé lộ.',
      ],
      choices: [
        {
          id: 'sb7a_find_captain',
          text: 'Cất cẩn thận bức ảnh cũ vào sổ tay, bước nhanh lên khán đài nhà thi đấu — nơi Trần Gia Bách thường ngồi lại một mình sau buổi tập để lắng nghe câu chuyện từ phía hắn',
          nextNodeId: 'ch8_bleachers_talk',
          highlight: true,
          effects: { captain: 8, courage: 2 },
        },
        {
          id: 'sb7a_find_president',
          text: 'Lặng lẽ xếp gọn hồ sơ rồi cầm bức ảnh đi tìm Lục Thiên Minh ở phía phòng y tế trường — bạn muốn hiểu vì sao anh lại giấu kín quá khứ đau lòng này suốt hai năm qua',
          nextNodeId: 'ch8_infirmary_eaves',
          effects: { president: 8, courage: 2 },
        },
        {
          id: 'sb7a_resolve_bridge',
          text: 'Nhìn dòng chữ “Hẹn nhau cúp vô địch năm lớp 12” sau tấm ảnh, bạn hít sâu quyết tâm tự mình gỡ nút thắt hiểu lầm — trước hết đi tìm Gia Bách trên khán đài trống!',
          nextNodeId: 'ch8_bleachers_talk',
          effects: { courage: 9, captain: 5, president: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['gia bach', 'khan dai', 'hoi han', 'so 10'],
          response:
            'Bạn siết nhẹ tấm ảnh trong tay, men theo cầu thang dẫn lên hàng ghế khán đài tầng hai nơi ánh hoàng hôn tím đang hắt xuống bóng lưng cô độc của chàng đội trưởng số 10.',
          targetNodeId: 'ch8_bleachers_talk',
          effects: { captain: 8, courage: 7 },
        },
        {
          keywords: ['thien minh', 'phong y te', 'hoi truong', 'so 11'],
          response:
            'Bạn khẽ khép cửa phòng dụng cụ lại, vội vã đi về phía mái hiên phòng y tế nơi bạn vừa thấy bóng áo sơ mi trắng của Lục Thiên Minh ghé qua lấy hồ sơ sức khỏe đội tuyển.',
          targetNodeId: 'ch8_infirmary_eaves',
          effects: { president: 8, courage: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_bleachers_talk',
    },

    ch7_old_jersey: {
      id: 'ch7_old_jersey',
      chapter: 7,
      chapterTitle: 'Chiếc áo số 11 gấp gọn trong tủ khóa',
      location: 'Kho thiết bị & Phòng thay đồ dự bị · Chiều muộn tĩnh lặng',
      paragraphs: [
        'Nắng cuối ngày rọi qua ô cửa sổ chớp hẹp chiếu những vệt sáng đầy bụi mịn xuống dãy tủ khóa sắt màu xanh xám dọc tường kho thiết bị. Khi Vũ Hạ vừa xếp chồng khăn bông sạch lên kệ gỗ, mắt bạn tình cờ bắt gặp cánh cửa của chiếc tủ khóa nằm tận góc trong cùng đang khép hờ không khóa. Sợ chuột hoặc ẩm mốc làm hỏng đồ của câu lạc bộ, bạn bước lại gần định khép kín cửa tủ lại.',
        'Thế nhưng thứ nằm ngay ngắn trên ngăn giữa của chiếc tủ khóa khiến bàn tay bạn bất giác dừng hẳn giữa không trung. Đó là một bộ áo đấu bóng rổ DRAGONS mang số 11 đã hơi bạc màu nhưng được giặt sạch sẽ, gấp phẳng phiu đến từng nếp vải như thể vẫn có người âm thầm chăm chút suốt hai năm trời. Đặt trang trọng ngay trên mặt áo là một tấm ảnh Polaroid viền trắng đã hơi ngả màu thời gian.',
        'Bạn run run cầm tấm ảnh lên dưới luồng nắng xiên và gần như nín thở! Trong bức ảnh chụp tại sân bóng trường năm lớp 10, Trần Gia Bách áo số 10 và một chàng trai đeo băng cổ tay màu đỏ đen áo số 11 đang cụng nắm đấm cười tươi rạng rỡ giữa cơn mưa mồ hôi. Không thể nhầm lẫn được đôi mắt trong veo và đường nét thanh tú ấy — người đứng bên cạnh Gia Bách chính là Lục Thiên Minh! Phía dưới viền ảnh viết dòng chữ nắn nót: *“DRAGONS 10 & 11 — Hẹn nhau trận chung kết liên trường năm lớp 12!”*',
        'Khi bạn khẽ nâng mép chiếc áo số 11 lên, một tập hồ sơ y tế cũ trượt ra khỏi nếp gấp: giấy chẩn đoán chấn thương rách bán phần dây chằng đầu gối trái của Lục Thiên Minh trong giải đấu mùa thu năm lớp 10, kèm lời dặn bác sĩ tuyệt đối tránh va chạm mạnh nếu không muốn ảnh hưởng khả năng đi lại về sau. Bên cạnh là chiếc thẻ đội viên cũ đã cắt góc và tờ biên bản chuyển công tác sang Hội học sinh.',
        'Sống mũi Vũ Hạ bỗng cay xè. Vậy ra chiếc áo số 11 chưa từng bị vứt bỏ, cũng như tình bạn năm mười lăm tuổi của họ chưa từng thực sự chết đi — nó chỉ bị chôn vùi dưới một tai nạn tàn nhẫn và sự im lặng đầy tự tôn của tuổi trẻ! Bạn nhẹ nhàng đặt chiếc áo lại ngay ngắn, mang theo tấm ảnh Polaroid bước ra khỏi kho thiết bị với quyết tâm phải lắng nghe sự thật từ chính người trong cuộc.',
      ],
      briefParagraphs: [
        'Trong chiếc tủ khóa khép hờ ở kho thiết bị, bạn phát hiện chiếc áo đấu DRAGONS số 11 được giặt gấp gọn gàng cùng tấm ảnh Polaroid năm lớp 10: Gia Bách và Thiên Minh cụng nắm đấm hẹn nhau vô địch năm lớp 12.',
        'Giấu dưới lớp áo là biên bản chấn thương dây chằng đầu gối từng buộc Thiên Minh phải rời sân bóng vĩnh viễn. Hóa ra hai kỳ phùng địch thủ từng là đôi bạn thân nhất trường!',
      ],
      choices: [
        {
          id: 'sb7b_talk_president',
          text: 'Cầm tấm ảnh Polaroid chạy về phía mái hiên phòng y tế — nơi Lục Thiên Minh đang ghé kiểm tra danh sách bảo hiểm y tế cho giải đấu để hỏi anh sự thật',
          nextNodeId: 'ch8_infirmary_eaves',
          highlight: true,
          effects: { president: 8, courage: 2 },
        },
        {
          id: 'sb7b_talk_captain',
          text: 'Nhận ra chính Gia Bách là người vẫn lặng lẽ giữ gìn chiếc áo số 11 ấy — bạn bước thẳng lên khán đài trống nhà thi đấu để nói chuyện với chàng đội trưởng',
          nextNodeId: 'ch8_bleachers_talk',
          effects: { captain: 8, courage: 2 },
        },
        {
          id: 'sb7b_keep_hope',
          text: 'Vuốt nhẹ viền ảnh Polaroid tự nhủ sẽ không để giấc mơ năm lớp 12 của hai người đứt gãy — trước tiên hãy đi gặp Lục Thiên Minh dưới mái hiên phòng y tế',
          nextNodeId: 'ch8_infirmary_eaves',
          effects: { courage: 9, captain: 5, president: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['thien minh', 'y te', 'hoi anh', 'so 11'],
          response:
            'Bạn siết chặt tấm ảnh Polaroid chạy nhanh ra khỏi nhà thi đấu, bắt gặp dáng người mảnh khảnh của Lục Thiên Minh đang đứng lặng dưới mái hiên phòng y tế.',
          targetNodeId: 'ch8_infirmary_eaves',
          effects: { president: 8, courage: 7 },
        },
        {
          keywords: ['gia bach', 'giu ao', 'khan dai', 'so 10'],
          response:
            'Bạn chợt hiểu vì sao chiếc áo số 11 lại sạch sẽ phẳng phiu đến vậy — bạn chạy vội lên hàng ghế khán đài tầng hai tìm người vẫn luôn đợi bạn cũ quay về.',
          targetNodeId: 'ch8_bleachers_talk',
          effects: { captain: 8, courage: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_infirmary_eaves',
    },

    ch8_bleachers_talk: {
      id: 'ch8_bleachers_talk',
      chapter: 8,
      chapterTitle: 'Sự thật trên khán đài trống',
      location: 'Khán đài tầng hai nhà thi đấu · Hoàng hôn tím thẫm',
      paragraphs: [
        'Nhà thi đấu lúc sáu giờ chiều trống vắng đến lạ thường, chỉ còn ánh hoàng hôn tím sẫm hắt qua vòm cửa kính cao tít, nhuộm bóng những dãy ghế nhựa xanh dài hun hút. Ở hàng ghế cao nhất nhìn thẳng xuống vòng rổ phía dưới, Trần Gia Bách đang ngồi tựa lưng một mình, hai khuỷu tay tì lên đầu gối, chậm rãi xoay quả bóng rổ giữa lòng bàn tay. Nghe tiếng bước chân quen thuộc, hắn chẳng cần quay lại cũng khẽ cười: “Quên đồ nữa à nhóc? Hay sợ ma dưới hành lang nên mò lên đây tìm anh?”',
        'Bạn không đáp lời trêu chọc như mọi khi mà bước tới ngồi xuống ngay bên cạnh hắn, khẽ đặt tấm ảnh cũ năm lớp 10 lên chiếc ghế trống giữa hai người. Tiếng bóng xoay lập tức khựng bặt. Bóng dáng cao lớn bên cạnh bạn cứng đờ mất vài giây, nụ cười bất cần trên môi Trần Gia Bách tan biến hoàn toàn, thay vào đó là một nét trầm lắng và mệt mỏi mà bạn chưa từng thấy bao giờ trên gương mặt chàng trai mười tám tuổi.',
        '“Em… thấy nó trong phòng dụng cụ rồi à?” Gia Bách khẽ thở hắt ra, ngả đầu ra sau nhìn lên trần nhà thi đấu cao vút, giọng khàn đặc như bị gió chiều làm khô rát. “Hồi lớp 10, Thiên Minh là hậu vệ dẫn bóng giỏi nhất khối. Cậu ta nhìn sân cứ như có mắt sau gáy vậy — anh chỉ cần chạy cắt vào khu vực ba giây là bóng đã bay tới đúng tầm tay. Bọn anh từng thề năm lớp 12 nhất định sẽ mang cúp vô địch liên trường về cho trường.”',
        'Bàn tay to lớn của Gia Bách siết chặt đến nổi gân xanh trên bề mặt da bóng rổ: “Nhưng trong trận tứ kết giải trẻ năm ấy, anh đã quá ham thắng. Anh ném một đường chuyền phản công cực kỳ mạo hiểm sát đường biên dọc khi sân còn ướt mồ hôi. Thiên Minh không ngần ngại lao hết tốc lực cứu đường chuyền đó cho anh… rồi trượt chân va mạnh vào trụ cột rổ. Tiếng dây chằng đầu gối cậu ta rách ra hôm ấy, đến bây giờ anh vẫn còn nghe thấy trong mơ. Một tuần sau, cậu ta gửi đơn rút đội mà thậm chí không gặp mặt anh nói một câu nào, chuyển sang làm Hội trưởng, rồi từ đó hễ gặp nhau là chỉ nói chuyện bằng nội quy và kỷ luật.”',
        'Lần đầu tiên, bạn nhìn thấu phía sau vẻ lưu manh cà khịa của Trần Gia Bách là một trái tim đầy mặc cảm tội lỗi và nỗi cô đơn bị bạn thân bỏ lại phía sau. “Anh hay gây sự với cậu ta chỉ để cậu ta chịu nhìn thẳng vào anh như hồi xưa thôi,” hắn cười chua chát, đôi mắt đen sâu thẳm nhìn sang bạn. “Buồn cười nhỉ? Kể cả chuyện giữ lại chiếc áo số 11… chắc cậu ta cũng chẳng cần nữa rồi.” Giữa không gian tĩnh lặng đầy xúc động ấy, bạn chợt nhận ra ngày mai chính là trận bán kết giải liên trường — nơi cả hai đang phải đối mặt với một cơn sóng ngầm nguy hiểm hơn họ tưởng.',
      ],
      briefParagraphs: [
        'Ngồi bên nhau trên khán đài trống lúc hoàng hôn, trước tấm ảnh cũ năm lớp 10, Gia Bách lần đầu trút bỏ lớp giáp cà khịa. Hắn tự trách mình vì một đường chuyền mạo hiểm năm xưa khiến Thiên Minh lao theo cứu bóng mà đứt dây chằng đầu gối.',
        'Gia Bách đau lòng vì Thiên Minh rời đội sang làm Hội trưởng chẳng nói một lời, nên hắn cứ hay khiêu khích chỉ mong bạn cũ nhìn thẳng vào mình như xưa.',
      ],
      choices: [
        {
          id: 'sb8a_comfort_hand',
          text: 'Dịu dàng đặt tay lên mu bàn tay đang siết chặt của Gia Bách, nhìn thẳng vào mắt hắn: “Đó là tai nạn, không phải lỗi của anh. Và em tin Hội trưởng chưa bao giờ trách anh cả!”',
          nextNodeId: 'ch9_semifinal_trap',
          highlight: true,
          effects: { captain: 10, courage: 2 },
        },
        {
          id: 'sb8a_defend_president',
          text: 'Khẽ kể cho Gia Bách nghe cách Thiên Minh vẫn thuộc làu chiến thuật của đội và âm thầm bảo vệ CLB — khuyên hắn hãy thử nói chuyện thẳng thắn với bạn cũ sau trận bán kết ngày mai',
          nextNodeId: 'ch9_semifinal_trap',
          effects: { courage: 8, president: 7, captain: 6 },
        },
        {
          id: 'sb8a_promise_together',
          text: 'Đứng dậy vỗ nhẹ lên vai chàng đội trưởng đang buồn bã, cười rạng rỡ vực dậy tinh thần: “Ngày mai là bán kết rồi! Anh cứ đánh hết mình đi, chuyện gỡ nút thắt với số 11 cứ để hậu cần Vũ Hạ giúp một tay!”',
          nextNodeId: 'ch9_semifinal_trap',
          effects: { courage: 9, captain: 8 },
        },
      ],
      customReactions: [
        {
          keywords: ['khong phai loi', 'nam tay', 'an ui', 'khong trach'],
          response:
            'Hơi ấm từ bàn tay nhỏ nhắn của bạn khiến đôi vai căng cứng của Trần Gia Bách thả lỏng dần; hắn khẽ tựa trán vào tay mình cười dịu dàng: “Cảm ơn em, Vũ Hạ.”',
          targetNodeId: 'ch9_semifinal_trap',
          effects: { captain: 10, courage: 6 },
        },
        {
          keywords: ['lam hoa', 'noi chuyen', 'thien minh', 'giup'],
          response:
            'Ánh mắt Trần Gia Bách lóe lên tia hy vọng đã tắt suốt hai năm trời; hắn gật đầu thật mạnh rồi nắm chặt quả bóng đứng dậy chuẩn bị cho trận bán kết ngày mai.',
          targetNodeId: 'ch9_semifinal_trap',
          effects: { courage: 8, president: 7, captain: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_semifinal_trap',
    },

    ch8_infirmary_eaves: {
      id: 'ch8_infirmary_eaves',
      chapter: 8,
      chapterTitle: 'Lời thú nhận dưới mái hiên phòng y tế',
      location: 'Mái hiên phòng y tế trường · Gió chiều dịu mát',
      paragraphs: [
        'Dưới mái hiên lát gạch đỏ trước cửa phòng y tế vắng vẻ, bóng cây bằng lăng đung đưa trong gió chiều tạo thành những mảng sáng tối nhảy múa trên nền sân. Lục Thiên Minh đang ngồi trên bậc thềm đá, cẩn thận kiểm tra lại từng tờ giấy chứng nhận sức khỏe và bảo hiểm chấn thương của các cầu thủ DRAGONS trước trận bán kết ngày mai. Khi bạn khẽ gọi tên anh rồi chìa tấm ảnh cũ năm lớp 10 ra trước ánh nắng tà, bàn tay đang lật hồ sơ của chàng Hội trưởng bỗng dừng lại hoàn toàn.',
        'Một khoảng lặng kéo dài đến hàng chục giây. Lục Thiên Minh tháo cặp kính mảnh xuống, khẽ day sống mũi rồi cầm lấy tấm ảnh bằng hai ngón tay vô cùng trân trọng. Đôi mắt anh nhìn vào nụ cười rạng rỡ của hai cậu bé áo số 10 và số 11 thuở nào, hàng mi dài rủ xuống che đi một nỗi buồn sâu thẳm mà suốt hai năm nay chưa một ai trong ngôi trường này từng được chứng kiến.',
        '“Không ngờ cuối cùng người nhìn thấy tấm ảnh này lại là em, Vũ Hạ,” Thiên Minh mỉm cười thật nhẹ, giọng nói trầm êm mà nghe xót xa đến lạ. “Hồi năm lớp 10, khi bác sĩ nói dây chằng gối trái của anh dù mổ phục hồi cũng không thể chịu được cường độ nhảy tranh chấp giải liên trường nữa, điều anh sợ nhất không phải là việc bản thân không thể đánh bóng. Anh sợ Trần Gia Bách sẽ tự dằn vặt cả đời vì đường chuyền hôm đó — và sợ cậu ấy sẽ vì thương anh mà giữ suất đánh chính cho một kẻ chấn thương, tự tay đánh mất giấc mơ vô địch.”',
        'Bạn sững sờ nghe từng lời thú nhận như gỡ bỏ lớp băng dày phủ kín suốt hai mùa giải. Thiên Minh ngước nhìn về phía mái vòm nhà thi đấu xa xa: “Anh rời đội không phải vì ghét cậu ấy. Anh ứng cử vào Hội học sinh, học thuộc từng điều lệ của ban giám hiệu, chỉ vì năm lớp 11 nhà trường từng định cắt ngân sách CLB Bóng rổ do thành tích sụt giảm và hay gây ồn ào. Đóng vai một Hội trưởng lạnh lùng, giữ chặt kỷ luật bề ngoài… là cách duy nhất để anh bảo vệ sân tập và giữ suất thi đấu cho DRAGONS đến tận mùa giải cuối cùng này.”',
        'Nước mắt bạn suýt trào ra trước sự hy sinh thầm lặng đến đau lòng ấy. Một người thì tự trách bản thân và giữ mãi chiếc áo số 11 chờ bạn quay về; một người thì chịu mang tiếng khắc nghiệt để âm thầm che mưa chắn gió cho giấc mơ của bạn thân! “Cậu ấy lúc nào cũng nóng tính bốc đồng,” Thiên Minh khẽ khép tập hồ sơ lại, ánh mắt chợt lộ vẻ lo âu sâu sắc. “Ngày mai là bán kết gặp trường Minh Đức — đội đó nổi tiếng chơi xấu khiêu khích. Anh chỉ sợ Gia Bách không giữ được bình tĩnh…”',
      ],
      briefParagraphs: [
        'Dưới mái hiên phòng y tế, trước tấm ảnh cũ năm lớp 10, Lục Thiên Minh dịu dàng kể sự thật khiến bạn xót xa: anh rời đội không phải vì trách Gia Bách, mà vì sợ vết thương đầu gối của mình sẽ kéo lùi giấc mơ vô địch của bạn thân.',
        'Anh trở thành Hội trưởng lạnh lùng chỉ để âm thầm giữ ngân sách và bảo vệ CLB DRAGONS khỏi bị giải tán. Nhưng anh đang rất lo lắng vì đối thủ trận bán kết ngày mai nổi tiếng chơi xấu khiêu khích.',
      ],
      choices: [
        {
          id: 'sb8b_touch_shoulder',
          text: 'Mắt hoe đỏ nhìn chàng Hội trưởng luôn gánh vác tất cả một mình: “Anh đừng giấu trong lòng nữa… Gia Bách vẫn giữ chiếc áo số 11 sạch tinh trong tủ khóa đợi anh đấy!”',
          nextNodeId: 'ch9_semifinal_trap',
          highlight: true,
          effects: { president: 10, courage: 7, captain: 5 },
        },
        {
          id: 'sb8b_praise_quiet_care',
          text: 'Khẽ nắm lấy góc tay áo sơ mi trắng của anh: “Hóa ra Hội trưởng dịu dàng hơn cả những gì em từng viết trong thư… Từ ngày mai, hãy để em đứng cạnh san sẻ cùng anh nhé.”',
          nextNodeId: 'ch9_semifinal_trap',
          effects: { president: 10, courage: 2 },
        },
        {
          id: 'sb8b_promise_watch',
          text: 'Gật đầu kiên quyết: “Ngày mai ở trận bán kết, em sẽ ngồi sát đường biên theo dõi từng phút! Nếu đội bạn dám giở trò bẩn với DRAGONS, nhất định em sẽ không để yên!”',
          nextNodeId: 'ch9_semifinal_trap',
          effects: { courage: 9, captain: 6, president: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['ao so 11', 'tu khoa', 'doi anh', 'dung giau'],
          response:
            'Nghe tin Gia Bách vẫn giữ gìn chiếc áo số 11 suốt hai năm qua, bàn tay Lục Thiên Minh khẽ run lên; một nụ cười ấm áp thật sự lần đầu nở rộ trong đáy mắt anh.',
          targetNodeId: 'ch9_semifinal_trap',
          effects: { president: 10, courage: 7, captain: 5 },
        },
        {
          keywords: ['san se', 'ben canh', 'diu dang', 'thu tinh'],
          response:
            'Vành tai chàng Hội trưởng học bá thoáng đỏ ửng dưới ánh nắng chiều; anh khẽ gật đầu đầy trân trọng rồi cùng bạn bước ra cổng chuẩn bị cho trận bán kết ngày mai.',
          targetNodeId: 'ch9_semifinal_trap',
          effects: { president: 10, courage: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_semifinal_trap',
    },

    ch9_semifinal_trap: {
      id: 'ch9_semifinal_trap',
      chapter: 9,
      chapterTitle: 'Cái bẫy ở trận bán kết',
      location: 'Nhà thi đấu liên trường · Hiệp 4 trận bán kết nghẹt thở',
      paragraphs: [
        'Trận bán kết giải bóng rổ liên trường giữa DRAGONS và đối thủ truyền kiếp trường Minh Đức nóng rực như một chảo lửa ngay từ tiếng còi khai cuộc! Tiếng trống cổ vũ dội thình thịch, băng rôn tung bay kín bốn mặt khán đài. Dưới sự dẫn dắt máu lửa của đội trưởng số 10 Trần Gia Bách, đội DRAGONS thi đấu bùng nổ, dẫn trước đối thủ 64–59 khi hiệp bốn chỉ còn đúng hai phút cuối cùng. Bạn ngồi sát băng ghế hậu cần, tim đập dồn dập ôm chặt bình nước và khăn lạnh chờ giây phút chiến thắng.',
        'Thế nhưng điều Lục Thiên Minh lo lắng đã xảy ra theo cách bẩn thỉu nhất! Trong một pha tranh chấp bóng dưới rổ ở góc khuất tầm nhìn của trọng tài chính, cầu thủ số 7 cao lớn của trường Minh Đức cố tình giật mạnh cùi chỏ huých thẳng vào mạng sườn của Gia Bách, rồi ghé sát tai hắn buông ra giọng cười độc địa đủ để cả hàng ghế gần đó nghe loáng thoáng: “Nhảy cẩn thận đấy số 10, kẻo lại làm phế thêm một đứa bạn nữa như thằng số 11 gãy chân năm lớp 10 nhé!”',
        'Câu nói ác độc chạm thẳng vào vết thương lòng sâu nhất của Trần Gia Bách! Gương mặt chàng đội trưởng lập tức đỏ bừng giận dữ, ánh mắt tóe lửa lao lên túm lấy cổ áo số 7 gằn giọng: “Mày vừa nói cái gì?!” Chỉ chờ có thế, tên cầu thủ trường Minh Đức liền diễn xuất như diễn viên đoạt giải Oscar — hắn lập tức buông lỏng người ngã ngửa ra sàn trượt dài hai mét, ôm mặt la oai oái như vừa trúng một cú đấm trời giáng! Trọng tài quay sang chỉ kịp thấy cảnh Gia Bách đang đứng giơ tay phía trên đối thủ đang nằm lăn lộn liền thổi còi chói tai: *TOÉT!* Lỗi kỹ thuật nghiêm trọng!',
        'Dù DRAGONS cuối cùng vẫn giữ được chiến thắng sít sao 66–63 để giành vé vào chung kết, nhưng bầu không khí sau trận lập tức rơi thẳng xuống vực sâu! Huấn luyện viên trường Minh Đức làm ầm ĩ đòi kiện lên ban tổ chức vì hành vi “bạo lực sân đấu”. Chưa đầy mười phút sau, thầy Hiệu phó phụ trách kỷ luật với gương mặt giận dữ đã gọi riêng Lục Thiên Minh ra hành lang phòng trọng tài, ngay trước mắt bạn và cả đội bóng đang bàng hoàng.',
        '“Lục Thiên Minh, với tư cách Hội trưởng Hội học sinh kiêm đại diện kỷ luật học sinh, sáng mai lúc 11 giờ trong phiên họp Hội đồng, em phải ký vào biên bản đề xuất đình chỉ thi đấu trận chung kết đối với Trần Gia Bách để giữ thể diện nhà trường!” Giọng thầy Hiệu phó lạnh băng không chút thương lượng. Cả đội DRAGONS chết lặng, Gia Bách siết chặt nắm đấm cắn môi đến bật máu mà không buồn thanh minh, còn Lục Thiên Minh đứng thẳng lưng, bàn tay giấu sau lưng nắm chặt đến trắng bệch các đốt ngón tay. Không thể để cái bẫy hèn hạ này cướp đi trận chung kết cuối cùng của năm lớp 12 được!',
      ],
      briefParagraphs: [
        'Hiệp 4 trận bán kết, cầu thủ trường Minh Đức chơi xấu huých cùi chỏ vào sườn Gia Bách ở góc khuất trọng tài rồi buông lời xúc phạm vết thương năm xưa của Thiên Minh. Gia Bách nổi nóng túm áo đối thủ, liền bị hắn ăn vạ lăn ra sàn ăn lỗi kỹ thuật!',
        'Dù DRAGONS thắng trận, thầy Hiệu phó vẫn lập tức ép Lục Thiên Minh sáng mai phải ký biên bản kỷ luật đình chỉ Gia Bách khỏi trận chung kết! Giấc mơ vô địch đứng bên bờ vực sụp đổ.',
      ],
      choices: [
        {
          id: 'sb9_hunt_footage',
          text: 'Chợt nhớ ra phía khán đài B sát góc sân có máy quay của CLB Nhiếp ảnh và mấy bạn quay vlog! Bạn lập tức chạy đua với thời gian đi thu thập góc quay minh oan cho Gia Bách!',
          nextNodeId: 'ch10_video_hunt',
          highlight: true,
          effects: { courage: 5, captain: 8 },
        },
        {
          id: 'sb9_team_president',
          text: 'Bước thẳng tới đứng cạnh Lục Thiên Minh, nắm nhẹ cổ tay đang lạnh ngắt của anh khẳng định bạn là nhân chứng trực tiếp — cùng anh chuẩn bị hồ sơ điều lệ phản biện ngay trong phiên họp sáng mai!',
          nextNodeId: 'ch10_council_defense',
          effects: { courage: 4, president: 9 },
        },
        {
          id: 'sb9_rally_both',
          text: 'Chạy tới nắm lấy lời chứng của cả đám cổ động viên hàng ghế đầu rồi quay sang nhìn cả Gia Bách lẫn Thiên Minh đầy kiên định: “Đừng ai cúi đầu nhận lỗi oan! Em sẽ tìm bằng chứng đập tan màn ăn vạ này trước 11 giờ trưa mai!”',
          nextNodeId: 'ch10_video_hunt',
          effects: { courage: 10, captain: 6, president: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['tim clip', 'may quay', 'camera', 'bang chung', 'minh oan'],
          response:
            'Ý tưởng tìm lại góc quay khán đài B của bạn như tia sáng xé toạc màn sương đen; cả Gia Bách lẫn Thiên Minh đều sững người nhìn cô nữ sinh lớp 11B2 quả cảm lao đi tìm công bằng.',
          targetNodeId: 'ch10_video_hunt',
          effects: { courage: 10, captain: 8 },
        },
        {
          keywords: ['hoi truong', 'phan bien', 'nhan chung', 'dieu le'],
          response:
            'Ánh mắt kiên cường của bạn tiếp thêm sức mạnh lớn lao cho Lục Thiên Minh; anh khẽ gật đầu đầy tin tưởng, lập tức cùng bạn bắt tay thu thập lời chứng và điều lệ giải đấu.',
          targetNodeId: 'ch10_council_defense',
          effects: { courage: 9, president: 9 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_video_hunt',
    },

    ch10_video_hunt: {
      id: 'ch10_video_hunt',
      chapter: 10,
      chapterTitle: 'Cuộc truy tìm góc quay minh oan',
      location: 'Phòng CLB Báo chí & Hành lang phòng họp Hội đồng · 10 giờ 45 sáng',
      paragraphs: [
        'Cả buổi sáng hôm sau đối với Vũ Hạ là một cuộc chạy marathon nghẹt thở với từng giây đồng hồ! Từ bảy giờ sáng, bạn cùng cô bạn thân Minh Châu đã lục tung toàn bộ nhóm chat khối 10, 11, 12, gõ cửa phòng CLB Nhiếp ảnh và thuyết phục anh chủ nhiệm khó tính cho kiểm tra lại toàn bộ sáu chiếc thẻ nhớ máy quay đặt dọc hai bên khán đài nhà thi đấu hôm qua. Mồ hôi lấm tấm trên trán, đôi mắt bạn căng lên soi từng khung hình tua chậm, tim thắt lại mỗi khi kim đồng hồ nhích dần về mốc mười một giờ.',
        'Mười giờ hai mươi phút — năm chiếc thẻ nhớ đầu tiên đều bị khuất góc bởi bảng rổ hoặc bóng lưng khán giả đứng dậy hò reo! Khi Minh Châu đã bắt đầu nản lòng suýt bật khóc, Vũ Hạ vẫn bướng bỉnh cắm chiếc thẻ nhớ cuối cùng từ máy quay phụ của một cậu em lớp 10 ngồi góc thấp khán đài B vào máy tính. Và rồi — *BINGO!* Trên màn hình hiện lên rõ mồn một từng chuyển động ở tốc độ 0.25x!',
        'Đoạn video chất lượng sắc nét quay trọn vẹn cảnh số 7 trường Minh Đức lén nhìn vị trí trọng tài rồi cố tình vung cùi chỏ đánh nguội cực mạnh vào mạng sườn Trần Gia Bách; thậm chí micro định hướng trên máy quay còn thu loáng thoáng tiếng chửi bới khiêu khích ác ý của hắn! Quan trọng nhất, đoạn clip chứng minh rõ ràng Gia Bách chỉ nắm cổ áo đẩy ra tự vệ chứ tay hắn hoàn toàn chưa từng vung cú đấm nào — tên kia tự chủ động ngã ngửa ra sàn ăn vạ trắng trợn!',
        'Không kịp thở, bạn sao chép ngay đoạn clip vào USB và điện thoại, ôm laptop chạy hết tốc lực dọc hành lang tầng hai lao thẳng tới phòng họp Hội đồng khi đồng hồ điểm đúng 10 giờ 52 phút! Cánh cửa phòng họp bật mở trước ánh mắt kinh ngạc của thầy Hiệu phó, đại diện ban tổ chức giải và Lục Thiên Minh — người đang đứng thẳng tắp kiên quyết từ chối ký vào biên bản kỷ luật khi chưa có bằng chứng đầy đủ. “Thưa thầy! Em là Vũ Hạ lớp 11B2, hậu cần đội DRAGONS! Em mang bằng chứng chứng minh anh Trần Gia Bách hoàn toàn bị gài bẫy ạ!”',
        'Khi đoạn video tua chậm được chiếu sáng trưng trên màn hình máy chiếu phòng họp, cả căn phòng lập tức im phăng phắc rồi vỡ òa trong những tiếng trầm trồ phẫn nộ trước màn ăn vạ trơ trẽn của đối thủ. Lục Thiên Minh lập tức tiếp lời bằng giọng đanh thép, viện dẫn chính xác điều khoản giải đấu buộc hủy bỏ lỗi kỹ thuật oan uổng. Mười lăm phút sau, thầy Hiệu phó chính thức xé bỏ dự thảo đình chỉ thi đấu: Trần Gia Bách và đội DRAGONS được giữ nguyên toàn bộ đội hình bước vào trận chung kết ngày mai! Bước ra khỏi phòng họp, ánh mắt rực sáng đầy tự hào của cả Thiên Minh lẫn Gia Bách đang chờ ngoài hành lang khiến trái tim bạn rung lên dữ dội.',
      ],
      briefParagraphs: [
        'Chạy đua với thời gian suốt cả buổi sáng, bạn kiên trì lọc từng thẻ nhớ máy quay của CLB Nhiếp ảnh và cuối cùng tìm được góc quay cận cảnh 0.25x phơi bày trọn vẹn cú đánh nguội và màn ăn vạ của cầu thủ trường Minh Đức!',
        'Xông thẳng vào phòng họp Hội đồng đúng phút chót phối hợp cùng lập luận sắc bén của Lục Thiên Minh, bạn thành công minh oan và giữ trọn suất đá chung kết cho Trần Gia Bách và đội DRAGONS!',
      ],
      choices: [
        {
          id: 'sb10a_meet_captain_night',
          text: 'Mỉm cười rạng rỡ đập tay với Trần Gia Bách đang đỏ hoe khóe mắt vì xúc động, đồng ý lời hẹn ra sân bóng lúc 7 giờ tối nay để hắn chính thức trả nợ lời hứa!',
          nextNodeId: 'ch11_court_lights',
          highlight: true,
          effects: { captain: 10, courage: 2 },
        },
        {
          id: 'sb10a_walk_president_night',
          text: 'Nhìn thấy ánh mắt dịu dàng đầy cảm phục của Lục Thiên Minh khi thu dọn hồ sơ, bạn nhận lời đi dạo cùng anh dưới hàng cây bằng lăng trước thư viện tối nay',
          nextNodeId: 'ch11_library_trees',
          effects: { president: 10, courage: 2 },
        },
        {
          id: 'sb10a_invite_rooftop',
          text: 'Chớp lấy khoảnh khắc cả hai người đang đứng chung một hành lang, bạn mạnh dạn gửi lời hẹn hoàng hôn trên sân thượng khu A để cả hai đối diện thật lòng trước trận chung kết!',
          nextNodeId: 'ch11_rooftop_truce',
          effects: { courage: 10, captain: 6, president: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['gia bach', 'san bong', '7 gio', 'toi nay'],
          response:
            'Trần Gia Bách cúi đầu cười rạng rỡ xoa rối tóc bạn, thì thầm rằng bảy giờ tối nay nhất định phải ra sân bóng — hắn có thứ cực kỳ quan trọng muốn trả lại cho bạn.',
          targetNodeId: 'ch11_court_lights',
          effects: { captain: 10, courage: 6 },
        },
        {
          keywords: ['thien minh', 'thu vien', 'hang cay', 'di dao'],
          response:
            'Lục Thiên Minh khẽ chạm tay vào chiếc túi áo sơ mi bên ngực trái rồi mỉm cười thật ấm áp, hẹn gặp bạn dưới hàng cây bằng lăng trước thư viện lúc bảy giờ rưỡi tối.',
          targetNodeId: 'ch11_library_trees',
          effects: { president: 10, courage: 6 },
        },
        {
          keywords: ['san thuong', 'ca hai', 'lam hoa', 'hen chung'],
          response:
            'Thấy cô nữ sinh vốn hay rụt rè nay dám đứng ra chủ trì cuộc hẹn giữa hai người, cả Gia Bách lẫn Thiên Minh đều bất ngờ nhưng không ai nỡ từ chối lời đề nghị chân thành của bạn.',
          targetNodeId: 'ch11_rooftop_truce',
          effects: { courage: 10, captain: 6, president: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_court_lights',
    },

    ch10_council_defense: {
      id: 'ch10_council_defense',
      chapter: 10,
      chapterTitle: 'Phiên điều trần nghẹt thở ở phòng Hội đồng',
      location: 'Phòng họp Hội đồng nhà trường · 10 giờ 30 phút sáng',
      paragraphs: [
        'Không khí bên trong phòng họp Hội đồng lúc mười giờ ba mươi sáng đặc quánh áp lực như trước cơn giông. Ngồi dọc chiếc bàn gỗ dài là thầy Hiệu phó nghiêm khắc, huấn luyện viên trưởng và đại diện ban tổ chức giải liên trường. Đứng ở đầu bàn là Lục Thiên Minh — lưng thẳng tắp trong bộ đồng phục chỉnh tề, gương mặt điềm tĩnh không chút nao núng trước áp lực đòi xử phạt nhanh để “làm gương” từ phía ban giám hiệu.',
        'Đêm qua, sau khi bạn kiên quyết đứng ra làm nhân chứng, chính Lục Thiên Minh đã cùng bạn thức đến tận nửa đêm để rà soát từng điều khoản Quy chế thi đấu liên trường, đồng thời thu thập chữ ký xác nhận của mười hai khán giả hàng ghế đầu và một đoạn clip quay bằng điện thoại từ cô bạn cổ động viên trường bạn bắt được góc nghiêng cú huých cùi chỏ cực độc của số 7 trường Minh Đức.',
        '“Thưa thầy Hiệu phó,” giọng Lục Thiên Minh vang lên trầm ổn, sắc bén đến mức không ai có thể ngắt lời. “Theo Điều 14 Quy chế Giải bóng rổ Học sinh Thành phố, mọi án phạt đình chỉ chỉ có hiệu lực khi xác định hành vi tấn công chủ động. Đây là bản tường trình có chữ ký nhân chứng và lời khai trực tiếp của bạn Vũ Hạ lớp 11B2 — người ngồi cách tình huống va chạm chưa đầy ba mét.”',
        'Mọi ánh nhìn lập tức đổ dồn về phía bạn. Trước kia, chỉ cần đứng đọc bài trước lớp là hai đầu gối Vũ Hạ đã run lập cập, nhưng hôm nay nghĩ tới giọt mồ hôi trên sân bóng của cả đội DRAGONS và gánh nặng hai năm trên vai Thiên Minh, bạn hít sâu một hơi, bước lên một bước trình bày mạch lạc từng chi tiết cú đánh nguội và câu nói xúc phạm ác ý của đối thủ, rồi phát đoạn video điện thoại lên màn hình lớn! Giọng nói trong trẻo mà đầy khí phách của cô gái mười bảy tuổi khiến thầy Hiệu phó phải tháo kính nhìn lại bằng ánh mắt nể phục.',
        'Sau hai mươi phút nghị án căng thẳng, phán quyết cuối cùng được tuyên bố: Hủy bỏ hoàn toàn đề xuất kỷ luật, bảo lưu tư cách thi đấu trận chung kết của đội trưởng số 10 Trần Gia Bách và gửi công văn nhắc nhở ngược lại hành vi phi thể thao của trường Minh Đức! Vừa bước ra khỏi cánh cửa phòng họp, bạn thấy cả đội DRAGONS đang đứng chật kín hành lang vỡ òa reo hò, còn Trần Gia Bách đứng đầu hàng nhìn bạn và Thiên Minh bằng ánh mắt chấn động pha lẫn sự biết ơn sâu sắc chưa từng thấy.',
      ],
      briefParagraphs: [
        'Trong phiên họp kỷ luật nghẹt thở trước ban giám hiệu, Lục Thiên Minh bình tĩnh dùng điều lệ giải đấu chắn toàn bộ áp lực, còn Vũ Hạ gạt bỏ sự nhút nhát thường ngày đứng thẳng lưng trình bày bằng chứng nhân chứng và clip điện thoại sắc nét.',
        'Thầy Hiệu phó cuối cùng gật đầu hủy án đình chỉ, giữ nguyên suất đá chung kết cho Trần Gia Bách và đội DRAGONS trong tiếng reo hò vỡ òa ngoài hành lang!',
      ],
      choices: [
        {
          id: 'sb10b_meet_president_night',
          text: 'Mỉm cười thật dịu dàng với Lục Thiên Minh khi cả hai cùng thở phào nhẹ nhõm, vui vẻ nhận lời hẹn đi dạo dưới hàng cây bằng lăng trước thư viện tối nay',
          nextNodeId: 'ch11_library_trees',
          highlight: true,
          effects: { president: 10, courage: 2 },
        },
        {
          id: 'sb10b_meet_captain_night',
          text: 'Thấy Trần Gia Bách ngập ngừng bước tới gửi lời cảm ơn chân thành nhất từ trước đến nay, bạn mỉm cười nhận lời ra sân bóng lúc 7 giờ tối xem hắn tập ném trước chung kết',
          nextNodeId: 'ch11_court_lights',
          effects: { captain: 10, courage: 2 },
        },
        {
          id: 'sb10b_rooftop_meeting',
          text: 'Nhìn thấy sự mềm mỏng hiếm hoi trong ánh mắt hai người bạn cũ khi đứng cạnh nhau, bạn lấy hết can đảm hẹn cả hai lên sân thượng khu A lúc hoàng hôn muộn!',
          nextNodeId: 'ch11_rooftop_truce',
          effects: { courage: 10, captain: 6, president: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['thien minh', 'hang cay', 'thu vien', 'di dao'],
          response:
            'Lục Thiên Minh khẽ mỉm cười đầy ấm áp, nói rằng buổi tối nay dưới hàng cây bằng lăng trước thư viện anh có một món đồ rất cũ muốn cho bạn xem.',
          targetNodeId: 'ch11_library_trees',
          effects: { president: 10, courage: 6 },
        },
        {
          keywords: ['gia bach', 'san bong', '7 gio', 'tap nem'],
          response:
            'Trần Gia Bách gãi đầu hơi ngượng ngùng khác hẳn vẻ cà khịa mọi ngày, khẽ hẹn bạn bảy giờ tối nay ra sân bóng để hắn chính thức trả lại phong thư màu hồng.',
          targetNodeId: 'ch11_court_lights',
          effects: { captain: 10, courage: 6 },
        },
        {
          keywords: ['san thuong', 'ca hai', 'noi chuyen', 'lam hoa'],
          response:
            'Trước lời đề nghị dứt khoát và chân thành của cô nữ sinh vừa cứu cả mùa giải, cả Gia Bách lẫn Thiên Minh đều trầm ngâm rồi khẽ gật đầu đồng ý.',
          targetNodeId: 'ch11_rooftop_truce',
          effects: { courage: 10, captain: 6, president: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_library_trees',
    },

    ch11_court_lights: {
      id: 'ch11_court_lights',
      chapter: 11,
      chapterTitle: 'Đèn pha bảy giờ tối và phong thư hồng',
      location: 'Sân bóng rổ trường · Bảy giờ tối trước ngày chung kết',
      paragraphs: [
        'Bảy giờ tối, cả ngôi trường đã chìm vào màn đêm tĩnh mịch, duy chỉ có bốn trụ đèn pha cao áp quanh sân bóng rổ ngoài trời vẫn tỏa ra thứ ánh sáng vàng rực rỡ như một sân khấu giữa bầu trời đầy sao. Khi bạn bước qua cánh cổng lưới sắt, bóng dáng quen thuộc trong chiếc áo phông đen tập luyện đang dẫn bóng nhịp nhàng dưới bảng rổ. Nghe tiếng bước chân, Trần Gia Bách bật cao ném cú móc rổ chuẩn xác — *xoẹt* — rồi chạy lại đón bạn với nụ cười tươi rói không còn chút mỏi mệt nào sau sóng gió ban sáng.',
        '“Bác sĩ nhỏ kiêm luật sư minh oan tới đúng giờ phết nhỉ!” Hắn tung nhẹ quả bóng rổ qua cho bạn chụp lấy, ánh mắt sáng lấp lánh dưới đèn pha: “Lại đây, làm hậu cần cho DRAGONS mấy tuần rồi mà chưa tự tay ném trúng rổ lần nào thì phí quá. Tối nay đích thân đội trưởng số 10 dạy kèm miễn phí cho nhóc một cú ném phạt lấy may cho ngày mai!”',
        'Bạn đứng vào vạch ném phạt, ôm quả bóng nặng hơn tưởng tượng mà giơ mãi vẫn chệch hướng. Ngay giây sau, một lồng ngực ấm áp tiến sát lại ngay phía sau lưng bạn. Trần Gia Bách nhẹ nhàng đặt bàn tay to lớn phủ lên cổ tay và các ngón tay bạn, điều chỉnh khuỷu tay bạn nâng thẳng góc với vành rổ. Hơi thở nóng hổi cùng hương bạc hà thoang thoảng ngay sát vành tai khiến trái tim Vũ Hạ đập thình thịch như đánh trống hội, cả khuôn mặt nóng ran dưới ánh đèn vàng. “Thả lỏng vai ra… nhìn vào điểm giữa vành rổ… đẩy cổ tay dứt khoát như thế này. Một, hai… ném!”',
        'Quả bóng rời tay vẽ nên một đường vòng cung mềm mại rồi rơi gọn lỏn qua lưới không hề chạm vành — *XOẸT!* Bạn reo lên sung sướng nhảy cẫng lên, quay phắt lại đúng lúc bắt gặp ánh mắt sâu thẳm và dịu dàng đến lạ lùng của Gia Bách đang nhìn mình không rời. Hắn bật cười khẽ, xoa nhẹ lên đỉnh đầu bạn rồi rút từ túi áo khoác ra chiếc phong bì màu hồng dán hình mèo nhỏ vẫn còn nguyên vẹn phẳng phiu từng nếp gấp, đặt trịnh trọng vào lòng bàn tay bạn.',
        '“Trả lại nguyên vẹn cho chủ nhân nhé — anh giữ đúng lời hứa rồi đấy,” giọng Trần Gia Bách bỗng trầm ấm lạ thường giữa tiếng côn trùng rả rích quanh hàng cây sân trường. “Cảm ơn em vì hôm nay đã không bỏ mặc anh, cảm ơn vì đã chạy khắp trường minh oan cho cả đội. Vũ Hạ này… ban đầu đúng là anh chỉ định trêu nhóc thôi, nhưng chẳng biết từ lúc nào, người anh muốn nhìn thấy đầu tiên mỗi khi bước ra sân lại là em. Ngày mai là trận chung kết cuối cùng thời cấp ba… nếu anh mang cúp vô địch về, nhóc có chịu viết một bức thư mới — lần này ghi đúng tên Trần Gia Bách ở ngoài bìa không?”',
      ],
      briefParagraphs: [
        'Bảy giờ tối trước ngày chung kết, dưới ánh đèn pha vàng rực trên sân bóng vắng, Trần Gia Bách đứng sát phía sau cầm tay hướng dẫn bạn ném vào rổ thành công cú ném phạt hoàn hảo.',
        'Hắn trả lại nguyên vẹn phong thư màu hồng năm nào rồi nhìn sâu vào mắt bạn tỏ bày chân thành: “Nếu ngày mai anh thắng chung kết, nhóc có chịu viết một bức thư mới — ghi đúng tên Trần Gia Bách không?”',
      ],
      choices: [
        {
          id: 'sb11a_front_row_promise',
          text: 'Ôm chặt phong thư màu hồng vào ngực, mỉm cười rạng rỡ nhất với đôi mắt long lanh: “Không cần đợi anh thắng đâu — ngày mai em sẽ ngồi hàng ghế đầu cổ vũ cho áo số 10 hết mình!”',
          nextNodeId: 'ch12_final_crisis',
          highlight: true,
          effects: { captain: 10, courage: 2 },
        },
        {
          id: 'sb11a_bring_number11',
          text: 'Cười dịu dàng gật đầu nhận lời đến cổ vũ, nhưng cũng nắm tay hắn dặn nhỏ: “Anh nhớ giữ chỗ bên đường biên nhé — em có linh cảm ngày mai số 11 cũng sẽ tới xem anh thi đấu đấy!”',
          nextNodeId: 'ch12_final_crisis',
          effects: { captain: 7, president: 6, courage: 8 },
        },
        {
          id: 'sb11a_tease_challenge',
          text: 'Cố giấu nhịp tim loạn xạ bằng nụ cười tinh nghịch: “Muốn nhận thư mới thì ngày mai phải vô địch cho thật oai phong đã! Em chờ xem cú ném ba điểm đỉnh nhất của đội trưởng!”',
          nextNodeId: 'ch12_final_crisis',
          isPenaltyTrap: true,
          effects: { captain: 5, courage: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['co vu', 'hang ghe dau', 'so 10', 'dong y'],
          response:
            'Nụ cười rạng rỡ nhất từ đầu năm học nở bung trên gương mặt Trần Gia Bách; hắn giơ nắm đấm cụng nhẹ vào tay bạn như một lời thề chiến thắng không gì lay chuyển nổi.',
          targetNodeId: 'ch12_final_crisis',
          effects: { captain: 10, courage: 6 },
        },
        {
          keywords: ['so 11', 'thien minh', 'lam hoa', 'duong bien'],
          response:
            'Ánh mắt Gia Bách thoáng dao động rồi ánh lên vẻ kiên định rực lửa; hắn khẽ gật đầu đáp rằng nếu Thiên Minh thực sự tới xem, hắn nhất định sẽ không làm cậu bạn cũ thất vọng.',
          targetNodeId: 'ch12_final_crisis',
          effects: { captain: 7, president: 6, courage: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_final_crisis',
    },

    ch11_library_trees: {
      id: 'ch11_library_trees',
      chapter: 11,
      chapterTitle: 'Dưới hàng cây bằng lăng đêm trước chung kết',
      location: 'Con đường hàng cây trước thư viện · Bảy giờ ba mươi tối',
      paragraphs: [
        'Bảy giờ ba mươi tối, dãy đèn đường màu vàng hổ phách dọc con đường lát gạch trước thư viện bật sáng, soi rõ bóng những tán lá bằng lăng khẽ đung đưa trong làn gió đêm dịu mát. Sau một ngày căng thẳng tột độ ở phòng họp Hội đồng, được đi bộ chậm rãi bên cạnh Lục Thiên Minh giữa không gian yên bình đầy hương hoa sữa đầu mùa khiến mọi mệt mỏi trong lòng Vũ Hạ tan biến sạch sẽ.',
        'Khác với vẻ nghiêm nghị chuẩn mực thường thấy trên bục phát biểu, Lục Thiên Minh tối nay khoác chiếc áo sơ mi mở khuy cổ thoải mái, bước chân cố tình đi chậm lại để khớp nhịp với bạn. Anh dừng lại bên chiếc ghế gỗ dưới gốc cây bằng lăng lớn nhất, lấy ra hai hộp sữa dâu mát lạnh còn đọng hơi sương từ túi giấy đặt sang tay bạn rồi khẽ mỉm cười: “Hôm nay em giỏi lắm, Vũ Hạ. Lúc em đứng thẳng lưng đối đáp trước thầy Hiệu phó trong phòng họp, anh thật sự đã ngỡ ngàng — cô bé hay rụt rè hôm nào giờ đã dũng cảm hơn cả chính anh nữa.”',
        'Bạn đỏ mặt nhấp một ngụm sữa dâu ngọt dịu, khẽ lắc đầu bảo nếu không có anh chắn áp lực trước thì mình chẳng thể nào làm nổi. Lục Thiên Minh không phủ nhận, anh lặng lẽ rút từ túi áo khoác bên ngực trái ra một món đồ cũ kỹ được bọc cẩn thận trong chiếc khăn tay sạch sẽ: đó là một chiếc băng cổ tay thể thao màu đỏ đen đã hơi sờn chỉ, trên mặt vải vẫn còn rõ đường thêu số 11 bằng chỉ vàng rực rỡ.',
        '“Hai năm nay, mỗi lần đi ngang qua sân bóng, anh đều tự nhủ mình nên quên nó đi cho đỡ đau lòng,” Thiên Minh khẽ vuốt nhẹ con số 11 trên chiếc băng cổ tay, ánh mắt trong veo ánh lên vẻ thanh thản chưa từng thấy. “Anh nghĩ mình trốn sau chiếc băng đỏ Hội trưởng là cách bảo vệ Gia Bách tốt nhất. Nhưng nhờ có em — nhờ cách em không ngại chạy khắp nơi tìm công bằng cho cậu ấy, và nhờ em kể cho anh biết chiếc áo số 11 vẫn đang nằm trong tủ khóa — anh mới hiểu trốn tránh chưa bao giờ là cách chữa lành vết thương cả.”',
        'Gió đêm thoảng qua làm vài cánh lá khô xoay tròn rơi xuống bên chân hai người. Lục Thiên Minh quay hẳn người sang đối diện bạn, ánh đèn vàng phản chiếu trong đôi mắt ấm áp đến tan chảy của anh khiến tim Vũ Hạ đập nhanh từng hồi: “Ngày mai anh sẽ tới nhà thi đấu xem trận chung kết, không phải với tư cách Hội trưởng trực kỷ luật… mà là người bạn cũ của số 10. Và Vũ Hạ này, sau khi tiếng còi mãn cuộc vang lên, dù kết quả trận đấu thế nào… anh thật sự muốn được nghe câu trả lời từ trái tim em về bức thư màu hồng dang dở hôm ấy.”',
      ],
      briefParagraphs: [
        'Dưới ánh đèn vàng hàng cây bằng lăng trước thư viện tối trước trận chung kết, Lục Thiên Minh đưa bạn hộp sữa dâu mát lạnh và lấy ra chiếc băng cổ tay cũ thêu số 11 mà anh vẫn giữ kín suốt hai năm.',
        'Anh xúc động nói nhờ sự dũng cảm của bạn mà anh quyết định ngày mai sẽ tới nhà thi đấu với tư cách người bạn cũ của Gia Bách — và dịu dàng hẹn bạn câu trả lời thật lòng sau tiếng còi mãn cuộc.',
      ],
      choices: [
        {
          id: 'sb11b_promise_answer',
          text: 'Mỉm cười thật ngọt với đôi mắt long lanh dưới ánh đèn vàng: “Em hứa! Ngày mai sau khi trận đấu kết thúc, em nhất định sẽ tự tay trao câu trả lời cho anh dưới hoàng hôn!”',
          nextNodeId: 'ch12_final_crisis',
          highlight: true,
          effects: { president: 10, courage: 2 },
        },
        {
          id: 'sb11b_encourage_wristband',
          text: 'Chạm nhẹ vào chiếc băng cổ tay thêu số 11, ánh mắt đầy hy vọng: “Ngày mai anh hãy mang theo chiếc băng cổ tay này tới sát đường biên nhé! Gia Bách chắc chắn sẽ rất cần sức mạnh từ đồng đội cũ!”',
          nextNodeId: 'ch12_final_crisis',
          effects: { president: 7, captain: 7, courage: 8 },
        },
        {
          id: 'sb11b_grateful_growth',
          text: 'Cầm hộp sữa dâu cụng nhẹ vào hộp trên tay anh: “Cảm ơn anh vì đã luôn nhớ tên em từ năm ngoái, Hội trưởng. Ngày mai chúng ta hãy cùng chứng kiến khoảnh khắc đẹp nhất tuổi 17 nhé!”',
          nextNodeId: 'ch12_final_crisis',
          effects: { president: 8, courage: 7 },
        },
      ],
      customReactions: [
        {
          keywords: ['tra loi', 'hoang hon', 'em hua', 'thien minh'],
          response:
            'Lục Thiên Minh khẽ cong khóe môi nở nụ cười rạng rỡ nhất mà bạn từng thấy, nói rằng anh sẽ chờ khoảnh khắc ấy bằng tất cả sự kiên nhẫn của mình.',
          targetNodeId: 'ch12_final_crisis',
          effects: { president: 10, courage: 6 },
        },
        {
          keywords: ['bang co tay', 'so 11', 'gia bach', 'duong bien'],
          response:
            'Thiên Minh nắm chặt chiếc băng cổ tay thêu số 11 trong lòng bàn tay, ánh mắt bừng sáng quyết tâm rồi khẽ gật đầu đồng ý trước khi đưa bạn về đến tận cổng trường.',
          targetNodeId: 'ch12_final_crisis',
          effects: { president: 7, captain: 7, courage: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_final_crisis',
    },

    ch11_rooftop_truce: {
      id: 'ch11_rooftop_truce',
      chapter: 11,
      chapterTitle: 'Hoàng hôn muộn trên sân thượng khu A',
      location: 'Sân thượng khu A · Hoàng hôn cam rực rỡ gió lộng',
      paragraphs: [
        'Bầu trời hoàng hôn muộn trên sân thượng khu A rực lên sắc cam pha tím ngoạn mục, gió thu thổi lồng lộng làm tung bay những lọn tóc mai của Vũ Hạ. Đứng dựa vào lan can sắt bên cạnh hai lon nước ngọt và hai hộp sữa dâu mát lạnh bạn chuẩn bị sẵn, bạn hít sâu để trấn an nhịp tim đang đập thình thịch. Quả thực cô nữ sinh lớp 11B2 nhút nhát đầu học kỳ có mơ cũng chẳng dám tưởng tượng có ngày mình lại dám hẹn cùng lúc cả Đội trưởng bóng rổ lẫn Hội trưởng Hội học sinh lên sân thượng nói chuyện ba mặt một lời!',
        'Cánh cửa sắt sân thượng mở ra đúng lúc mặt trời sắp khuất sau dãy nhà cao tầng. Trần Gia Bách bước ra trước với chiếc khăn vắt vai, theo sát ngay phía sau là Lục Thiên Minh tay đút túi quần đồng phục. Thấy mặt nhau, cả hai chàng trai đều khựng lại một giây đầy gượng gạo, nhưng trước ánh mắt kiên quyết mà dịu dàng của bạn, chẳng ai quay lưng bỏ đi. Bạn đặt tấm ảnh năm lớp 10 lên thành lan can giữa hai người: “Em biết hết chuyện năm lớp 10 rồi. Một người thì âm thầm giữ chiếc áo số 11 sạch tinh suốt hai năm, một người thì làm Hội trưởng để giữ ngân sách bảo vệ CLB DRAGONS khỏi bị giải tán — hai anh định giận dỗi trẻ con đến tận lúc tốt nghiệp đại học luôn à?”',
        'Cả sân thượng bỗng lặng ngắt, chỉ còn tiếng gió vi vu thổi qua hàng dây phơi cờ phía xa. Trần Gia Bách sững sờ quay phắt sang nhìn Thiên Minh: “Cậu… cậu làm Hội trưởng năm lớp 11 là để giữ ngân sách cho đội bóng sao?” Lục Thiên Minh hơi quay mặt đi giấu vẻ bối rối hiếm có, giọng khẽ vang trong gió: “Và cậu vẫn giữ chiếc áo số 11 cũ kỹ đó trong tủ khóa à, đồ ngốc?” Một nụ cười vừa ngượng ngùng vừa nhẹ nhõm thoáng qua khóe môi cả hai kỳ phùng địch thủ — lớp băng dày đóng kín suốt hai năm trời vừa rạn vỡ thành từng mảnh nhỏ!',
        'Nhưng chưa kịp để bạn thở phào ăn mừng, không khí bỗng chuyển ngoặt đầy rung động khi cả hai chàng trai cùng lúc quay sang nhìn bạn! Gia Bách bước lên rút từ túi áo ra chiếc phong thư màu hồng nguyên vẹn đặt vào tay bạn, cười rạng rỡ mà đầy sâu lắng: “Trả nhóc phong thư cũ đấy. Nhưng ngày mai nếu anh thắng chung kết, đừng quên anh vẫn đang chờ một bức thư ghi tên Trần Gia Bách nhé.” Ngay sát bên cạnh, Lục Thiên Minh cũng khẽ lấy ra chiếc băng cổ tay thêu số 11 cũ kỹ, ánh mắt êm dịu hướng thẳng về bạn: “Ngày mai anh cũng sẽ xuống đường biên cổ vũ. Còn sau tiếng còi mãn cuộc… anh hy vọng người em bước tới đầu tiên sẽ là anh.”',
        'Đứng giữa hai lời tỏ bày chân thành như ngọn lửa và ánh trăng dưới bầu trời hoàng hôn rực rỡ nhất tuổi mười bảy, Vũ Hạ cảm nhận rõ trái tim mình vừa hồi hộp vừa tràn đầy hạnh phúc. Ngày mai là trận chung kết định mệnh — tất cả những gì đẹp nhất của mùa thu năm ấy đang chờ phía trước!',
      ],
      briefParagraphs: [
        'Lấy hết dũng khí hẹn cả Gia Bách lẫn Thiên Minh lên sân thượng khu A lúc hoàng hôn, bạn thẳng thắn phơi bày sự thật năm lớp 10 khiến cả hai sững sờ nhận ra sự âm thầm bảo vệ dành cho nhau — lớp băng hai năm chính thức rạn vỡ!',
        'Ngay sau đó, cả Gia Bách lẫn Thiên Minh đều đồng loạt bày tỏ tình cảm chân thành với bạn, hẹn nghe câu trả lời của trái tim Vũ Hạ ngay sau trận chung kết ngày mai.',
      ],
      choices: [
        {
          id: 'sb11c_cheer_both_all',
          text: 'Cười rạng rỡ giơ cao hai hộp sữa dâu giữa gió hoàng hôn: “Cả hai anh đều phải hứa ngày mai cùng nhau mang cúp vô địch về trước đã! Còn câu trả lời của em… hãy đợi mưa pháo giấy sau tiếng còi mãn cuộc!”',
          nextNodeId: 'ch12_final_crisis',
          highlight: true,
          effects: { courage: 10, captain: 7, president: 7 },
        },
        {
          id: 'sb11c_smile_captain',
          text: 'Vuốt nhẹ phong thư màu hồng vừa nhận lại từ tay Gia Bách, nháy mắt đầy tinh nghịch với chàng đội trưởng số 10: “Anh lo mà tập trung ghi điểm đi nhé, em sẽ ngồi hàng ghế đầu chấm điểm đấy!”',
          nextNodeId: 'ch12_final_crisis',
          effects: { captain: 10, courage: 2 },
        },
        {
          id: 'sb11c_smile_president',
          text: 'Nhìn chiếc băng cổ tay số 11 trên tay Lục Thiên Minh với ánh mắt đầy xúc động: “Thấy anh chịu bước xuống đường biên ngày mai chính là điều khiến em vui nhất đấy, Hội trưởng ạ.”',
          nextNodeId: 'ch12_final_crisis',
          effects: { president: 10, courage: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['ca hai', 'vo dich', 'phao giay', 'lam hoa'],
          response:
            'Cả Trần Gia Bách lẫn Lục Thiên Minh đều bật cười bất lực trước sự lanh lợi của cô nữ sinh lớp 11B2, nhưng trong ánh mắt họ giờ đây chỉ còn lại ngọn lửa quyết tâm rực cháy cho trận chung kết.',
          targetNodeId: 'ch12_final_crisis',
          effects: { courage: 10, captain: 7, president: 7 },
        },
        {
          keywords: ['gia bach', 'so 10', 'phong thu'],
          response:
            'Trần Gia Bách đắc ý vỗ ngực bảo ngày mai nhất định sẽ mang về chiếc cúp sáng loáng nhất cho bạn, khiến Thiên Minh đứng bên cạnh chỉ lắc đầu cười nhẹ đầy tự tin.',
          targetNodeId: 'ch12_final_crisis',
          effects: { captain: 10, courage: 6 },
        },
        {
          keywords: ['thien minh', 'so 11', 'duong bien'],
          response:
            'Ánh mắt Lục Thiên Minh dịu xuống như làn nước mùa thu khi nghe câu nói của bạn; anh khẽ gật đầu nắm chặt chiếc băng cổ tay cũ trong lòng bàn tay.',
          targetNodeId: 'ch12_final_crisis',
          effects: { president: 10, courage: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_final_crisis',
    },

    ch12_final_crisis: {
      id: 'ch12_final_crisis',
      chapter: 12,
      chapterTitle: 'Hiệp ba nghẹt thở giữa chảo lửa',
      location: 'Nhà thi đấu trung tâm · Cuối hiệp 3 trận chung kết liên trường',
      paragraphs: [
        'Ngày chung kết giải bóng rổ liên trường cuối cùng cũng đến! Nhà thi đấu trung tâm sức chứa hai nghìn chỗ ngồi không còn lấy một khoảng trống. Bốn phía khán đài rợp sắc đỏ đen của trường bạn đối đầu với biển cờ xanh dương của đương kim vô địch trường Bắc Nam. Tiếng trống dồn dập, tiếng giày thể thao rít chói tai trên mặt sàn gỗ bóng loáng và âm thanh hò reo vang dội đến mức gần như làm rung chuyển cả mái vòm kính phía trên.',
        'Thế nhưng thực lực của đương kim vô địch trường Bắc Nam thực sự đáng gờm ngoài sức tưởng tượng! Họ sở hữu đội hình đồng đều cao lớn và tung ra chiến thuật kèm đôi siêu rát khóa chặt mọi hướng đột phá của Trần Gia Bách ngay từ giữa sân. Mỗi khi bóng vừa tới tay số 10, lập tức hai cầu thủ áo xanh áp sát chặn đường chuyền lẫn góc ném. Hết hiệp một, rồi hiệp hai, điểm số dần bị nới rộng. Đến phút thứ bảy của hiệp ba, bảng điện tử đỏ rực hiện lên con số nghẹt thở: **52 – 64**, DRAGONS đang bị dẫn sâu tới 12 điểm!',
        'Tai họa tiếp tục giáng xuống ở tình huống tranh bóng bật bảng cuối hiệp ba! Dốc hết sức bật cao nhất có thể để giành bóng trước trung phong cao mét chín của đối thủ, Trần Gia Bách tiếp đất hơi lệch trọng tâm. *Ực!* Một cơn co rút dữ dội bất ngờ giật nhói dọc bắp chân phải khiến hắn loạng choạng khuỵu một gối xuống sàn gỗ, gương mặt tuấn tú nhăn lại đầy đau đớn! Tiếng còi hội ý vang lên đúng lúc cả khán đài trường bạn ồ lên lo lắng tột độ.',
        'Bạn lao vọt từ băng ghế hậu cần mang theo bình xịt lạnh và túi chườm đá chạy tới quỳ bên cạnh Trần Gia Bách. Mồ hôi chảy thành dòng qua hàng lông mày sắc nét của hắn, hơi thở nặng nề dồn dập. Huấn luyện viên nhìn bảng điểm chênh lệch 12 điểm và đôi chân đang run vì chuột rút của cậu học trò chủ lực mà thở dài định ra hiệu thay người dự bị vào giữ sức. Quốc Bảo và Tuấn Kiệt gục đầu xuống khăn bông, tinh thần toàn đội rõ ràng đã chạm đáy tuyệt vọng — ai cũng cảm thấy giấc mơ vô địch năm lớp 12 đang tuột khỏi tầm tay.',
        '“Không! Em đá tiếp được! Chỉ là chuột rút nhẹ thôi, cho em hai phút giãn cơ là ổn!” Gia Bách cắn chặt răng đấm mạnh xuống sàn gỗ, giọng khàn đặc nhưng ánh mắt vẫn cháy rực không chịu khuất phục. Bạn vừa nhanh tay xịt lạnh và xoa bóp giãn cơ bắp chân cho hắn vừa cảm nhận rõ sự bất lực đang bủa vây băng ghế đội tuyển. Chỉ còn đúng mười phút hiệp bốn, bị dẫn 12 điểm trước nhà đương kim vô địch, và đội trưởng số 10 đang đơn độc gánh cả đội trên vai… Đúng lúc bạn ngước mắt nhìn về phía lối đi khán đài tìm kiếm một phép màu, tiếng còi chuẩn bị bước vào hiệp bốn đã vang lên chói gắt!',
      ],
      briefParagraphs: [
        'Trận chung kết liên trường diễn ra cực kỳ khốc liệt! Bị trường Bắc Nam dùng chiến thuật kèm đôi khóa chặt, DRAGONS rơi vào thế bị dẫn sâu tới 12 điểm (52–64) ở cuối hiệp ba.',
        'Tệ hơn nữa, Trần Gia Bách bị chuột rút bắp chân sau pha tranh bóng trên không khiến cả đội xuống tinh thần tột độ. Trong tiếng còi hội ý căng như dây đàn, bạn quỳ bên băng ghế xịt lạnh cho hắn giữa bầu không khí nghẹt thở.',
      ],
      choices: [
        {
          id: 'sb12_fire_up_captain',
          text: 'Dùng hết sức xoa giãn cơ cho Gia Bách rồi áp hai tay lên má hắn bắt hắn nhìn thẳng vào mắt mình: “Nghe em nói đây số 10! Đừng gánh một mình nữa — tin vào đồng đội đi, cả khán đài vẫn đang tin anh!”',
          nextNodeId: 'ch13_buzzer_beater',
          highlight: true,
          effects: { captain: 9, courage: 3 },
        },
        {
          id: 'sb12_scan_for_president',
          text: 'Băng bó nhanh cổ chân cho Gia Bách rồi chạy vọt ra sát cầu thang đường biên gọi lớn tìm Lục Thiên Minh — chỉ có cái đầu lạnh của số 11 mới phá được thế kèm đôi của trường Bắc Nam lúc này!',
          nextNodeId: 'ch13_buzzer_beater',
          isPenaltyTrap: true,
          effects: { president: 9, courage: 3, captain: -16 },
        },
        {
          id: 'sb12_rally_whole_team',
          text: 'Đứng phắt dậy giữa vòng tròn đội bóng đang ủ rũ, đập tay thật mạnh lên bảng chiến thuật hô lớn: “Mười hai điểm chỉ là bốn cú ném ba điểm thôi! DRAGONS không được phép bỏ cuộc ở phút cuối đâu!”',
          nextNodeId: 'ch13_buzzer_beater',
          effects: { courage: 10, captain: 6, president: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['tin anh', 'dung bo cuoc', 'co len', 'gia bach'],
          response:
            'Đôi mắt mệt mỏi của Trần Gia Bách lập tức bừng sáng trước sự mạnh mẽ của bạn; hắn hít sâu đứng bật dậy thử nhún chân — đúng lúc một bóng áo sơ mi trắng quen thuộc xuất hiện ở lối vào đường biên!',
          targetNodeId: 'ch13_buzzer_beater',
          effects: { captain: 9, courage: 8 },
        },
        {
          keywords: ['thien minh', 'so 11', 'chien thuat', 'pha kem doi'],
          response:
            'Như nghe thấy tiếng gọi từ tận đáy lòng bạn, ngay đầu cầu thang sát đường biên, Lục Thiên Minh đã bước xuống với ánh mắt sắc bén như hai năm trước!',
          targetNodeId: 'ch13_buzzer_beater',
          effects: { president: 9, courage: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_buzzer_beater',
    },

    ch13_buzzer_beater: {
      id: 'ch13_buzzer_beater',
      chapter: 13,
      chapterTitle: 'Chiếc băng cổ tay số 11 và cú ném giây cuối',
      location: 'Nhà thi đấu trung tâm · Hiệp 4 lịch sử',
      paragraphs: [
        'Đúng khoảnh khắc năm cầu thủ DRAGONS chuẩn bị bước trở lại sàn gỗ trong tâm thế nặng nề nhất, từ lối đi bậc thang sát đường biên vang lên tiếng bước chân trầm ổn. Cả hàng ghế đầu lẫn khu vực huấn luyện đồng loạt sững sờ ngoái lại: Lục Thiên Minh không đeo băng đỏ Hội trưởng, áo sơ mi trắng xắn gọn lên khuỷu tay, bước thẳng tới ngay sát vạch biên sân đấu! Trước ánh nhìn kinh ngạc của hàng nghìn khán giả, chàng học bá lạnh lùng ném một vật nhỏ màu đỏ đen vẽ thành đường vòng cung bay thẳng tới tay Trần Gia Bách.',
        'Trần Gia Bách theo phản xạ chụp gọn món đồ giữa không trung — và cả thân người hắn chấn động mạnh khi nhận ra chiếc băng cổ tay cũ thêu con số **11** bằng chỉ vàng rực rỡ! Lục Thiên Minh đứng bên đường biên, khóe môi vẽ thành nụ cười tự tin chói lòa như mùa hè năm lớp 10, giọng anh vang rõ vượt qua tiếng ồn ào của khán đài: “Trần Gia Bách! Trường Bắc Nam đang dùng kèm đôi bọc lót ở cánh phải, để hổng hoàn toàn khoảng trống chạy cắt góc 45 độ bên trái! Kéo Quốc Bảo lên chắn màn chắn giả rồi đột phá chuyền ngược ra ngoài — cậu từng hứa sẽ mang cúp vô địch năm lớp 12 về cho cả phần của tôi mà, số 10!”',
        'Trong khoảnh khắc kỳ diệu ấy, hai năm hiểu lầm và tự trách tan biến thành khói bụi! Nụ cười ngạo nghễ rực lửa quen thuộc lập tức bùng cháy trở lại trên gương mặt Trần Gia Bách. Hắn lồng chặt chiếc băng cổ tay số 11 vào cổ tay phải, giơ nắm đấm cụng vào không khí hướng về phía Thiên Minh: “Nghe rõ rồi, hậu vệ số 11! Ngồi đó mà xem tao san phẳng bọn nó!” Cả đội DRAGONS như được tiêm liều thuốc kích thích tinh thần cực mạnh, hò reo vang dội tràn vào hiệp bốn!',
        'Mười phút hiệp bốn trở thành màn lội ngược dòng điên rồ nhất lịch sử giải liên trường! Đúng như Thiên Minh đọc vị, pha chạy chỗ cắt mặt giả kéo giãn hoàn toàn hàng thủ trường Bắc Nam! Gia Bách như rồng cuộn mây — khi thì đột phá kiến tạo như đặt cho Tuấn Kiệt ném rổ, khi thì tung liên tiếp hai cú ném ba điểm cháy lưới từ góc 45 độ! Khoảng cách 12 điểm bị bào mòn nghẹt thở: 60–68… 68–72… 75–76… và khi đồng hồ đếm ngược chỉ còn **7 giây cuối cùng**, tỷ số đang hòa **78–78**, bóng trong tay đội bạn vừa bị Quốc Bảo xuất thần cướp được!',
        '“GIA BÁCH!!” Bóng được phất dài sang phần sân đối phương khi đồng hồ đỏ lừ nhảy số **3… 2…**! Cả nhà thi đấu nín thở đứng bật dậy như một làn sóng khổng lồ! Trần Gia Bách đón bóng ngoài vạch ba điểm, dù hai hậu vệ áo xanh lao tới chắn kín tầm nhìn và bắp chân phải vẫn nhói đau, hắn vẫn tung người bật cao tột độ, cổ tay phải mang chiếc băng số 11 vẩy một cú dứt khoát hoàn hảo đúng lúc tiếng còi mãn cuộc rú vang chói tai! *RÈÈÈÈÈ —!* Cả thế giới như quay chậm lại… Quả bóng cam xoay tròn tuyệt đẹp trên không trung, rơi thẳng xuống giữa lòng rổ không hề chạm vành — **XOẸT!! 81–78!! BUZZER-BEATER!! DRAGONS CHÍNH THỨC VÔ ĐỊCH!!**',
      ],
      briefParagraphs: [
        'Đầu hiệp 4, Lục Thiên Minh bất ngờ bước xuống đường biên ném chiếc băng cổ tay cũ thêu số 11 cho Trần Gia Bách và chỉ thẳng lỗ hổng chiến thuật của trường Bắc Nam! Nút thắt hai năm vỡ tan, Gia Bách đeo băng số 11 bứt tốc ngoạn mục cùng đồng đội gỡ hòa 78–78.',
        'Ba giây cuối cùng, nhận đường chuyền phản công, Gia Bách bật cao tung cú ném 3 điểm buzzer-beater xuyên thẳng lưới không chạm vành ngay khi còi mãn cuộc vang lên — đưa DRAGONS lên ngôi vô địch chấn động cả nhà thi đấu!',
      ],
      choices: [
        {
          id: 'sb13_scream_captain',
          text: 'Hòa vào tiếng hò reo vỡ òa nhảy cẫng lên vỗ tay đến đỏ rát cả lòng bàn tay, ánh mắt ngập tràn nước mắt hạnh phúc hướng thẳng về chàng đội trưởng số 10 đang chạy điên cuồng khắp sân!',
          nextNodeId: 'ch14_confetti_choice',
          highlight: true,
          effects: { captain: 8, courage: 1 },
        },
        {
          id: 'sb13_smile_president',
          text: 'Quay sang nhìn Lục Thiên Minh bên đường biên đang mỉm cười vỗ tay nhiệt liệt với đôi mắt ánh lên niềm tự hào rực rỡ — trái tim bạn rung lên vì khoảnh khắc anh được sống lại giấc mơ năm xưa!',
          nextNodeId: 'ch14_confetti_choice',
          effects: { president: 8, courage: 1 },
        },
        {
          id: 'sb13_cherish_miracle',
          text: 'Ôm hai hộp sữa dâu mát lạnh và phong thư mới tinh trong tay, bạn mỉm cười rạng rỡ khi chứng kiến phép màu tuyệt vời nhất khi Số 10 và Số 11 cuối cùng lại kề vai chiến thắng!',
          nextNodeId: 'ch14_confetti_choice',
          effects: { courage: 8, captain: 5, president: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['vo dich', 'tuyet voi', 'gia bach', 'chay xuong'],
          response:
            'Tiếng pháo giấy nổ giòn tan khắp vòm trần nhà thi đấu khi cả đội DRAGONS tung hô Trần Gia Bách lên không trung, ánh mắt hắn lập tức tìm kiếm bóng dáng quen thuộc của bạn ở hàng ghế đầu.',
          targetNodeId: 'ch14_confetti_choice',
          effects: { captain: 8, courage: 5 },
        },
        {
          keywords: ['thien minh', 'so 11', 'tu hao', 'cam dong'],
          response:
            'Giữa cơn mưa pháo giấy lấp lánh, Lục Thiên Minh bắt gặp ánh mắt hạnh phúc của bạn và khẽ gật đầu đầy dịu dàng như lời cảm ơn sâu sắc nhất.',
          targetNodeId: 'ch14_confetti_choice',
          effects: { president: 8, courage: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_confetti_choice',
    },

    ch14_confetti_choice: {
      id: 'ch14_confetti_choice',
      chapter: 14,
      chapterTitle: 'Mưa pháo giấy dưới hoàng hôn tuổi mười bảy',
      location: 'Nhà thi đấu trung tâm · Mưa pháo giấy nhuộm nắng hoàng hôn',
      paragraphs: [
        'Nắng hoàng hôn cuối chiều tràn qua khung vòm kính khổng lồ của nhà thi đấu, nhuộm vàng rực cơn mưa pháo giấy kim tuyến đang rơi lả tả như tuyết mùa hạ. Dưới sân gỗ, lễ trao cúp vừa khép lại trong tiếng hò reo khản cổ, những cái ôm siết chặt và vô số ánh đèn flash nhấp nháy không ngớt. Cả năm học tưởng chừng bình lặng của cô nữ sinh lớp 11B2 Vũ Hạ đã hóa thành một cuốn phim thanh xuân rực rỡ, sôi nổi và đầy ắp nhịp đập tuổi trẻ — tất cả chỉ bắt đầu từ một hộp sữa dâu và phong thư màu hồng nhét nhầm ngăn bàn.',
        'Vũ Hạ bước xuống bậc thang cuối cùng tiến gần mặt sân gỗ. Trong chiếc túi vải đeo bên hông là chiếc phong bì màu hồng nhạt mới tinh bạn đã thức suốt đêm qua viết lại bằng cả trái tim mình — lần này hoàn toàn không còn chút luống cuống hay sợ sệt nào nữa. Còn trên hai bàn tay bạn là hai hộp sữa dâu mát lạnh còn đọng những giọt sương trong veo.',
        'Phía trước mặt bạn, giữa vòng vây hò reo của đồng đội, Trần Gia Bách tóc ướt đẫm mồ hôi, cổ tay phải vẫn đeo chặt chiếc băng thêu số 11, đang giơ cao chiếc cúp vô địch lấp lánh ánh vàng. Bắt gặp bóng dáng bạn, hắn lập tức tách khỏi đám đông chạy thẳng về phía hàng ghế đầu, nụ cười rạng rỡ tột độ trên gương mặt rám nắng như ôm trọn cả mặt trời mùa hạ: “Vũ Hạ! Anh làm được rồi! Cúp vô địch của nhóc đây rồi!”',
        'Cách đó chỉ vài bước chân ngay sát bậc thang đường biên, Lục Thiên Minh đứng ngược sáng hoàng hôn, ánh nắng viền vàng mái tóc đen và bờ vai áo sơ mi trắng thanh lịch. Không còn khoảng cách lạnh lùng xa vời ngày nào, anh mỉm cười vỗ tay chúc mừng người đồng đội cũ rồi dịu dàng hướng trọn ánh mắt trong veo ấm áp về phía bạn — chờ đợi trong sự trân trọng tuyệt đối.',
        'Cả nhà thi đấu vẫn rộn rã tiếng cười nói, pháo giấy vàng rơi nhẹ lên vai áo đồng phục của bạn. Trái tim năm mười bảy tuổi đang đập những nhịp rộn ràng nhất cuộc đời. Giờ phút này, không còn thầy giám thị, không còn hiểu lầm hay sự nhút nhát cản đường — bạn sẽ cất bước về phía ai để viết nên trang kết rực rỡ nhất cho thanh xuân của chính mình?',
      ],
      briefParagraphs: [
        'Mưa pháo giấy vàng rực phủ kín nhà thi đấu dưới ánh hoàng hôn. Trần Gia Bách rạng rỡ giơ cao chiếc cúp vô địch chạy về phía bạn, trong khi Lục Thiên Minh đứng mỉm cười ấm áp đầy trân trọng bên đường biên.',
        'Trên tay Vũ Hạ là hai hộp sữa dâu mát lạnh và một phong thư mới tinh viết bằng cả trái tim. Khoảnh khắc đẹp nhất tuổi mười bảy đã điểm — bạn sẽ chọn con đường nào?',
      ],
      choices: [
        {
          id: 'sb14_pick_captain',
          text: 'Chạy thẳng xuống sân bóng đưa hộp sữa dâu và phong thư mới cho Trần Gia Bách, cười thật rạng rỡ: “Chúc mừng nhà vô địch số 10 — lần này ghi đúng tên anh rồi nhé!”',
          nextNodeId: 'end_slam_dunk_love',
          highlight: true,
          requires: { stat: 'captain', min: 70 },
          lockedHint: 'Cần Tình cảm Gia Bách ≥ 70 để mở khóa kết cục Đội Trưởng Bóng Rổ',
        },
        {
          id: 'sb14_pick_president',
          text: 'Bước về phía Lục Thiên Minh bên đường biên, mỉm cười đặt phong thư màu hồng vào tay anh: “Bức thư này cuối cùng cũng đến đúng người em yêu thích suốt một năm rồi, Hội trưởng ạ.”',
          nextNodeId: 'end_council_love',
          requires: { stat: 'president', min: 70 },
          lockedHint: 'Cần Tình cảm Hội trưởng ≥ 70 để mở khóa kết cục Hội Trưởng Học Bá',
        },
        {
          id: 'sb14_trio_truce',
          text: 'Cầm cả hai hộp sữa dâu bước thẳng vào giữa hai người, cười tinh nghịch kéo tay Gia Bách và Thiên Minh đập vào nhau thật kêu để chính thức hàn gắn bộ đôi số 10 – số 11 trước cả nhà thi đấu!',
          nextNodeId: 'end_golden_trio',
          requires: { stat: 'courage', min: 75 },
          lockedHint: 'Cần Can đảm ≥ 75 để mở khóa kết cục Ẩn Thanh Xuân Ba Người',
        },
        {
          id: 'sb14_own_shine',
          text: 'Tặng hai hộp sữa dâu chúc mừng chiến thắng chung của cả hai chàng trai rồi mỉm cười thật tự tin — chọn tận hưởng tuổi 17 tự do, trưởng thành và tỏa sáng rực rỡ theo cách của riêng Vũ Hạ',
          nextNodeId: 'end_radiant_youth',
        },
      ],
      customReactions: [
        {
          keywords: ['gia bach', 'so 10', 'doi truong', 'san bong'],
          response:
            'Trái tim bạn thôi thúc bước chân chạy thẳng xuống mặt sân gỗ rực nắng về phía chàng đội trưởng số 10 luôn che chở cho bạn.',
          targetNodeId: 'end_slam_dunk_love',
        },
        {
          keywords: ['thien minh', 'hoi truong', 'so 11', 'thu tinh'],
          response:
            'Bạn mỉm cười dịu dàng bước về phía chàng Hội trưởng học bá đứng bên đường biên, nơi rung động đầu tiên của tuổi mười bảy cuối cùng cũng cập bến.',
          targetNodeId: 'end_council_love',
        },
        {
          keywords: ['ca hai', 'han gan', 'ba nguoi', 'lam hoa'],
          response:
            'Với nụ cười dũng cảm nhất thanh xuân, bạn bước vào giữa hai chàng trai để biến mùa hè năm ấy thành kỷ niệm rực rỡ của bộ ba không thể tách rời.',
          targetNodeId: 'end_golden_trio',
        },
        {
          keywords: ['tu do', 'tuoi 17', 'ban than', 'truong thanh'],
          response:
            'Bạn mỉm cười thanh thản trao đi lời chúc mừng chân thành nhất, sẵn sàng mở ra chân trời tuổi mười bảy tự tin và tự do thuộc về riêng mình.',
          targetNodeId: 'end_radiant_youth',
        },
      ],
      defaultCustomTargetNodeId: 'end_radiant_youth',
    },

    end_slam_dunk_love: {
      id: 'end_slam_dunk_love',
      chapter: 15,
      chapterTitle: 'Kết cục · Cú úp rổ trúng tim',
      location: 'Sân bóng rổ trường · Hoàng hôn mùa hạ rực rỡ',
      paragraphs: [
        'Bạn lao thẳng xuống mặt sân gỗ loang lổ ánh nắng chiều, dừng lại ngay trước mặt chàng đội trưởng vẫn còn thở dốc vì xúc động. Khi bạn dúi hộp sữa dâu mát lạnh cùng chiếc phong bì màu hồng có ghi dòng chữ nắn nót “Gửi đội trưởng số 10 Trần Gia Bách” vào tay hắn, Trần Gia Bách ngẩn người ra đúng hai giây không tin nổi vào mắt mình. Rồi một nụ cười rạng rỡ, sảng khoái nhất từ trước đến nay bùng lên trên gương mặt hắn! Chẳng thèm giữ hình tượng gì nữa, chàng trai mét tám cúi xuống nhấc bổng bạn lên xoay trọn một vòng giữa cơn mưa pháo giấy trong tiếng huýt sáo trêu chọc nổ tung trời của cả đội DRAGONS!',
        '“CẢ ĐỘI NGHE RÕ CHƯA?!” Gia Bách đặt bạn xuống, một tay vẫn ôm chặt chiếc cúp vàng, tay kia nắm gọn lấy bàn tay nhỏ nhắn đang run nhẹ của bạn giơ cao trước hàng nghìn khán giả. “Vũ Hạ lớp 11B2 chính thức là bạn gái độc quyền của đội trưởng số 10 rồi nhé — lần này có cả thư tình ký tên đàng hoàng, cấm ai bảo tôi tự nhận bừa nữa!” Cả nhà thi đấu ồ lên cười ầm ĩ, còn Quốc Bảo và Tuấn Kiệt thì đua nhau hô “Chị dâu muôn năm!” khiến bạn đỏ mặt tía tai chỉ muốn giấu mặt vào vai áo đấu đẫm mồ hôi của hắn.',
        'Đứng cách đó vài bước bên đường biên, Lục Thiên Minh khẽ mỉm cười đầy bao dung và thanh thản. Anh bước tới vỗ mạnh lên vai Gia Bách một cái rõ kêu, nói nhỏ đủ cho ba người nghe: “Cậu mà làm Vũ Hạ buồn một ngày nào, Hội học sinh sẽ trừ sạch điểm thi đua của cậu đấy, số 10.” Gia Bách cười ha hả cụng nắm đấm lại với người bạn cũ, ánh mắt hai chàng trai sau hai năm xa cách cuối cùng lại sáng trong không chút gợn mây.',
        'Hóa ra cú nhét nhầm ngăn bàn ngớ ngẩn nhất đầu học kỳ lại là màn sắp đặt ngọt ngào nhất của số phận. Từ cô nữ sinh chỉ biết nấp sau hành lang lén nhìn người ta, bạn tìm thấy một chàng trai nhiệt huyết sẵn sàng lao người đỡ bóng cho bạn, luôn pha trò làm bạn cười và chẳng bao giờ ngại hét cho cả thế giới biết hắn thích bạn nhiều đến nhường nào.',
        'Mùa hè năm ấy kéo dài trong nắng vàng rực rỡ và tiếng ve râm ran khắp tán phượng. Mỗi buổi chiều tan học, từ sân bóng rổ ngoài trời cho tới quán kem nhỏ cuối con phố quen, lúc nào người ta cũng thấy chàng đội trưởng áo số 10 chạy trước mua sẵn hai hộp sữa dâu mát lạnh, nghiêng đầu cười tinh quái chờ cô bạn gái hay đỏ mặt của mình — để cùng nhau viết tiếp những mùa giải mới thật ngọt ngào của tuổi thanh xuân.',
      ],
      briefParagraphs: [
        'Bạn chạy xuống sân bóng trao hộp sữa dâu và phong thư mới ghi rõ tên Trần Gia Bách! Chàng đội trưởng vỡ òa sung sướng nhấc bổng bạn xoay một vòng giữa cơn mưa pháo giấy và tuyên bố chủ quyền trước cả đội DRAGONS.',
        'Bên đường biên, Lục Thiên Minh mỉm cười chúc phúc và cụng nắm đấm làm hòa với người bạn cũ. Cú nhét nhầm bàn ngớ ngẩn ngày nào hóa ra lại là định mệnh ngọt ngào nhất đời bạn.',
        'Mùa hè năm ấy rực rỡ nắng vàng với sân bóng sau giờ học, quán kem cuối phố và chàng trai số 10 luôn chạy trước mua sẵn sữa dâu chờ cô bạn gái của mình.',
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
      chapter: 15,
      chapterTitle: 'Kết cục · Bức thư đến đúng người',
      location: 'Hành lang thư viện tầng hai · Nắng chiều dịu ngọt',
      paragraphs: [
        'Giữa cơn mưa pháo giấy rực rỡ và tiếng reo hò vẫn còn vang dội khắp khán đài, bạn hít một hơi thật sâu rồi mỉm cười sải bước về phía bậc thang đường biên nơi Lục Thiên Minh đang đứng. Khi bạn dừng lại trước mặt anh, hai tay hơi run nâng chiếc phong bì màu hồng phấn cùng hộp sữa dâu mát lạnh lên, đôi mắt trong veo sau gọng kính mảnh của chàng Hội trưởng thoáng sững sờ rồi lập tức bừng sáng dịu dàng hơn bất kỳ ánh nắng hoàng hôn nào.',
        'Lục Thiên Minh đón lấy phong thư bằng cả hai tay vô cùng nâng niu, như thể đó là báu vật quý giá hơn mọi tấm bằng khen học sinh giỏi anh từng nhận. Giữa bao ánh mắt tò mò pha lẫn trầm trồ của các bạn học sinh xung quanh, chàng học bá vốn nổi tiếng giữ khoảng cách bỗng bước tới nửa bước, khẽ nắm trọn những ngón tay mềm mại của bạn trong lòng bàn tay ấm áp của anh: “Cảm ơn em đã không bỏ cuộc vì một lần nhét nhầm bàn, Vũ Hạ. Bức thư này anh đã đợi từ học kỳ một năm ngoái rồi… Từ hôm nay, để anh viết thư hồi âm cho em mỗi ngày nhé.”',
        'Phía dưới sân gỗ, Trần Gia Bách thấy cảnh tượng ấy liền huýt sáo một tiếng dài đầy phóng khoáng. Hắn hơi nhún vai cười lớn giơ ngón cái hướng về phía hai người, rồi ném trả lại chiếc băng cổ tay số 11 về phía Thiên Minh gọi vang: “Thắng giải liên trường rồi nên tôi nhường chiến thắng ở ngoài sân cho cậu đấy, Hội trưởng! Đối xử tốt với bác sĩ nhỏ của đội bóng vào nhé!” Câu nói hào sảng của Gia Bách khiến cả bạn lẫn Thiên Minh cùng bật cười nhẹ nhõm — tình bạn giữa số 10 và số 11 từ khoảnh khắc đó cũng chính thức hồi sinh vẹn nguyên.',
        'Chiều hôm sau, góc bàn quen thuộc bên ô cửa sổ thư viện tầng hai lại đón hai người bạn quen thuộc. Lục Thiên Minh không còn ngồi một mình lặng lẽ giữa chồng hồ sơ nữa; bên cạnh tập đề cương ôn thi đại học của anh luôn có một chỗ trống dành riêng cho cô nữ sinh lớp 11B2, cùng hai hộp sữa dâu lạnh và những mẩu giấy ghi chú vẽ hình chú mèo nhỏ anh lén kẹp vào vở bài tập mỗi khi bạn ngủ gục.',
        'Mối tình thầm kín được ấp ủ suốt hơn một năm trời cuối cùng cũng vượt qua mọi ngại ngùng và hiểu lầm để nở hoa thật êm dịu dưới bầu trời xanh trong nhất tuổi mười bảy. Hóa ra hạnh phúc ngọt ngào nhất thanh xuân không gì sánh bằng việc phát hiện ra người mình lặng lẽ dõi theo bấy lâu nay… thực ra cũng đã sớm hướng ánh mắt dịu dàng về phía mình từ rất lâu rồi.',
      ],
      briefParagraphs: [
        'Bạn bước về phía Lục Thiên Minh bên đường biên, tận tay trao bức thư màu hồng và hộp sữa dâu cuối cùng cũng đến đúng chủ nhân. Chàng Hội trưởng đón lấy vô cùng trân trọng, dịu dàng nắm tay bạn hẹn sẽ viết thư hồi âm mỗi ngày.',
        'Dưới sân bóng, Trần Gia Bách cười lớn hào sảng giơ ngón cái chúc phúc cho người bạn cũ, khép lại hai năm hiểu lầm giữa số 10 và số 11.',
        'Từ đó, góc cửa sổ thư viện tầng hai luôn ngập tràn nắng dịu, sữa dâu mát lạnh và mối tình đầu trong trẻo ngọt ngào nhất tuổi mười bảy.',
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
      chapter: 15,
      chapterTitle: 'Kết cục · Tam giác rực rỡ nhất thanh xuân',
      location: 'Sân bóng rổ trường · Hoàng hôn mùa hè rộn tiếng cười',
      paragraphs: [
        'Không rẽ sang trái cũng chẳng nghiêng về phải, Vũ Hạ nở nụ cười rạng rỡ và táo bạo nhất tuổi mười bảy, cầm hai hộp sữa dâu bước thẳng vào khoảng trống giữa Trần Gia Bách và Lục Thiên Minh! Trước ánh mắt ngỡ ngàng của cả hai chàng trai lẫn hàng trăm cổ động viên quanh sân, bạn đặt vào tay mỗi người một hộp sữa dâu rồi tinh nghịch kéo cổ tay phải đeo băng số 11 của Gia Bách cùng bàn tay của Thiên Minh đặt sát lại nhau: “Nào, nhà vô địch số 10 và quân sư số 11! Hôm nay không có Hội trưởng hay kẻ thù gì hết — đập tay làm hòa trước cả nhà thi đấu đi, không là em tịch thu luôn cả hai hộp sữa dâu bây giờ!”',
        'Gia Bách khựng lại nửa giây rồi bật cười ha hả vỗ đùi cái *đét*, còn Lục Thiên Minh cũng không nhịn được mà bật cười thành tiếng tháo bỏ hoàn toàn vẻ điềm tĩnh thường ngày. Khoảnh khắc hai bàn tay của Trần Gia Bách và Lục Thiên Minh vung lên đập mạnh vào nhau *BỐP!* một tiếng giòn tan ngay trước mặt bạn, nút thắt hai năm trời giữa hai chàng trai nổi bật nhất trường cuối cùng cũng tan biến hoàn toàn! Cả đội DRAGONS và ban thư ký Hội học sinh đứng xung quanh đồng loạt vỗ tay reo hò ầm ĩ như vừa chứng kiến kỳ tích thứ hai trong ngày.',
        '“Cậu vẫn chuyền cái kiểu đọc suy nghĩ đó giỏi phết đấy, Thiên Minh,” Gia Bách quàng vai người bạn cũ kéo lại chụp một tấm ảnh kỷ niệm cùng bạn và chiếc cúp vô địch. “Hè này đầu gối ổn hơn rồi thì ra sân tập ném phạt nhẹ nhàng với bọn tôi đi — để Vũ Hạ làm trọng tài!” Thiên Minh đẩy gọng kính cười dịu dàng liếc nhìn bạn: “Được thôi. Nhưng với điều kiện điểm Toán cuối kỳ của cậu phải trên tám phẩy, không thì tôi lại cắt giờ sân tập đấy.”',
        'Mùa hè năm lớp 11 nối tiếp sang năm cuối cấp trở thành chuỗi ngày thanh xuân rực rỡ đến mức không ai trong trường có thể quên nổi. Buổi sáng ở góc cửa sổ thư viện tầng hai, Lục Thiên Minh kiên nhẫn kèm bạn và Gia Bách ôn thi — thỉnh thoảng gõ nhẹ cây bút lên đầu cậu bạn thân mỗi khi hắn giải nhầm dấu trừ. Buổi chiều nắng tắt, Gia Bách lại kéo cả hai xuống sân bóng thi ném phạt tính điểm, tiếng cười giòn tan vang khắp sân trường ngập hoa phượng đỏ.',
        'Và tất nhiên, cuộc cạnh tranh ngầm đáng yêu nhất trường vẫn chưa hề dừng lại: hai anh chàng nam thần nay tuy đã kề vai sát cánh làm bạn thân như xưa, nhưng vẫn lén thi nhau xem ai mua được loại sữa dâu thơm ngon nhất, ai giữ được vị trí đứng sát bên cạnh Vũ Hạ lâu hơn — biến mỗi ngày đến trường của bạn thành một bản hòa ca thanh xuân vừa ngọt ngào, vừa hài hước không bao giờ cạn!',
      ],
      briefParagraphs: [
        'Bạn dũng cảm cầm hai hộp sữa dâu bước vào giữa, kéo tay Gia Bách và Thiên Minh đập tay làm hòa *bốp* một tiếng giòn tan trước sự reo hò của cả nhà thi đấu! Nút thắt hai năm giữa số 10 và số 11 chính thức được cởi bỏ hoàn toàn.',
        'Từ đó, mùa hè thanh xuân của ba người trở thành huyền thoại khắp trường: sáng ôn thi cùng Hội trưởng trong thư viện, chiều ra sân bóng thi ném rổ cùng đội trưởng số 10.',
        'Dù đã là bạn thân như xưa, cả hai chàng trai vẫn âm thầm thi nhau xem ai mua sữa dâu ngon hơn để lấy lòng cô gái rực rỡ nhất trong lòng họ — Vũ Hạ!',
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
      chapter: 15,
      chapterTitle: 'Kết cục · Thanh xuân rực rỡ của Vũ Hạ',
      location: 'Sân trường ngập hoa phượng đỏ · Mùa hè rực nắng',
      paragraphs: [
        'Giữa cơn mưa pháo giấy lấp lánh ánh hoàng hôn, Vũ Hạ mỉm cười thật thanh thản và rạng rỡ. Bạn lần lượt trao hai hộp sữa dâu mát lạnh chúc mừng chiến thắng chung đầy cảm xúc của cả Trần Gia Bách lẫn Lục Thiên Minh, còn chiếc phong thư mới trong túi, bạn khẽ giữ lại cho riêng mình như một kỷ vật đánh dấu ngày trưởng thành. Nhìn vào ánh mắt ấm áp của hai chàng trai đang đứng cạnh nhau sau khi đã gỡ bỏ khúc mắc hai năm, bạn chợt nhận ra điều quý giá nhất mình tìm thấy suốt hành trình vừa qua không nhất thiết phải là một lời hẹn ước vội vàng.',
        '“Cảm ơn hai anh vì đã cho em một mùa giải đáng nhớ nhất đời học sinh!” Bạn cười tươi như nắng sớm, đôi mắt lấp lánh sự tự tin hoàn toàn khác hẳn cô bé nhút nhát từng hoảng hốt nhét nhầm thư vì tiếng giày thầy giám thị ngày nào. Cả Gia Bách lẫn Thiên Minh đều thoáng bất ngờ trước vẻ chững chạc tỏa sáng ấy, rồi cùng mỉm cười đầy trân trọng tôn trọng lựa chọn của bạn — bảo rằng dù sau này bạn đi đến chân trời nào, họ vẫn luôn là những người bạn đồng hành tin cậy nhất phía sau.',
        'Những tháng tiếp theo chứng kiến một Vũ Hạ hoàn toàn lột xác khiến cả khối 11 lẫn khối 12 đều phải trầm trồ. Không còn trốn sau góc hành lang mỗi khi hồi hộp, bạn chính thức trở thành Trưởng ban Truyền thông kiêm quản lý đội bóng rổ DRAGONS mùa giải mới, đồng thời được Lục Thiên Minh tin tưởng đề cử vào ban điều hành cốt cán của Hội học sinh cho năm học lớp 12 sắp tới!',
        'Từ những bài viết phỏng vấn thể thao sắc sảo, các đoạn video highlight trận đấu triệu lượt xem trên trang trường cho tới những buổi thuyết trình tự tin trước hàng trăm học sinh trong lễ chào cờ, cái tên Vũ Hạ giờ đây tỏa sáng bằng chính tài năng, bản lĩnh và sự chân thành của bản thân bạn. Cô bạn thân Minh Châu lúc nào cũng đùa rằng hộp sữa dâu năm ấy chắc chắn chứa phép màu biến chú mèo nhỏ nhút nhát thành nữ chính rực rỡ nhất trường.',
        'Chiều mùa hạ cuối cùng của năm lớp 11, đứng dưới tán phượng nở đỏ rực cả một góc trời, gió thổi nhẹ làm tung bay tà áo dài trắng tinh khôi. Trên tay là chiếc máy ảnh và tấm ảnh chụp chung rạng rỡ cùng đội DRAGONS và Hội học sinh, Vũ Hạ mỉm cười hít căng lồng ngực hương nắng mới. Chuyện tình yêu hãy cứ để thời gian dịu dàng viết tiếp — bởi ngay lúc này, tuổi mười bảy tự do và kiêu hãnh của chính bạn đã là món quà đẹp nhất rồi.',
      ],
      briefParagraphs: [
        'Bạn tặng hai hộp sữa dâu chúc mừng chiến thắng chung của cả Gia Bách lẫn Thiên Minh, chọn giữ lại trái tim tự do để trưởng thành và tỏa sáng rực rỡ theo cách của riêng mình.',
        'Cô nữ sinh hay luống cuống ngày nào hoàn toàn biến mất: Vũ Hạ tự tin trở thành Trưởng ban Truyền thông của đội bóng rổ DRAGONS kiêm thành viên nòng cốt của Hội học sinh.',
        'Mùa hè tuổi mười bảy khép lại dưới tán phượng đỏ ngập nắng với thật nhiều bạn bè trân quý và một trái tim đầy bản lĩnh sẵn sàng cho mọi chân trời mới phía trước.',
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
  statCollapseEndings: [
    {
      statKey: 'courage',
      threshold: 15,
      chapterTitle: 'Kết cục Buồn · Lời tỏ tình chưa kịp nói',
      location: 'Sân trường khu B · Chiều lễ bế giảng ngập hoa phượng',
      paragraphs: [
        'Hết lần này đến lần khác trốn chạy vì ngại ngùng, né tránh những khoảnh khắc cần thẳng thắn đối diện và giấu kín cảm xúc thật sau những câu nói lấp lửng — sự rụt rè đã dần dựng lên một bức tường vô hình tách Vũ Hạ khỏi cả hai chàng trai rực rỡ nhất năm lớp 12. Tin đồn trên sân trường lắng xuống rất nhanh, kéo theo cả những lần chạm mặt ồn ào mà ấm áp bên hành lang khu B cũng thưa dần rồi biến mất hẳn.',
        'Trần Gia Bách sau nhiều lần bị bạn lảng tránh cũng thôi không còn đứng chặn góc cầu thang trêu chọc mỗi chiều tan học nữa; hắn chỉ khẽ gật đầu chào từ xa rồi quay lại vùi đầu vào lịch tập luyện căng thẳng cùng đội DRAGONS. Còn Lục Thiên Minh, dù vẫn giữ vẻ ôn hòa lịch thiệp mỗi khi gặp bạn trước cửa thư viện, cũng chưa một lần nhận được tín hiệu đủ rõ ràng để bước qua ranh giới giữa Hội trưởng và cô nữ sinh lớp dưới.',
        'Ngày bế giảng cuối năm học đến nhanh như một cơn mưa rào đầu hạ. Sân trường rực đỏ hoa phượng và rộn vang tiếng chụp ảnh kỷ yếu của khối 12. Bạn đứng nép sau hàng cột hành lang tầng hai quen thuộc, trong túi áo đồng phục vẫn nằm yên chiếc phong bì màu hồng dán hình mèo nhỏ đã hơi quăn mép vì cầm lên đặt xuống suốt cả học kỳ — bức thư mà cuối cùng bạn chẳng đủ dũng khí để trao tận tay bất kỳ ai.',
        'Nhìn bóng dáng hai chàng trai khối 12 hòa vào dòng người chuẩn bị bước sang cánh cổng đại học xa xăm, một giọt nước mắt nóng hổi bất giác lăn dài trên gò má bạn. Hóa ra điều tiếc nuối nhất của tuổi mười bảy chưa bao giờ là bị từ chối — mà là đứng trước cơ hội rực rỡ nhất thanh xuân nhưng lại tự tay đánh rơi nó chỉ vì không dám nói ra một lời thật lòng.',
      ],
      briefParagraphs: [
        'Quá nhiều lần trốn chạy, lảng tránh và thiếu dũng khí đối diện cảm xúc thật đã khiến bạn đánh mất cơ hội gần gũi với cả Trần Gia Bách lẫn Lục Thiên Minh.',
        'Ngày bế giảng khối 12 dưới tán phượng đỏ, bạn đứng lặng lẽ sau cột hành lang tầng hai ôm chiếc phong bì hồng chưa từng gửi đi — ôm trọn nỗi tiếc nuối của một lời tỏ tình tuổi mười bảy mãi mãi chưa kịp cất thành tiếng.',
      ],
      ending: {
        id: 'sbty_sad_missed',
        code: 'SAD ENDING · 5/6',
        title: 'Lời Tỏ Tình Chưa Kịp Nói',
        subtitle: 'Sự rụt rè và trốn chạy khiến tuổi mười bảy khép lại cùng bức thư tình chưa bao giờ được trao đi.',
        tier: 'sad',
        summary:
          'Thiếu can đảm đã khiến bạn lỡ nhịp với cả hai chàng trai trong năm học cuối cùng của họ. Hãy thử dũng cảm nói lên lòng mình ở lượt chơi tiếp theo.',
      },
    },
    {
      statKey: 'captain',
      threshold: 15,
      chapterTitle: 'Kết cục Buồn · Khán đài trống lặng',
      location: 'Sân bóng rổ trường · Chiều muộn không một tiếng bóng',
      paragraphs: [
        'Hết lần này đến lần khác lạnh lùng đẩy Trần Gia Bách ra xa, phủi bỏ sự bảo vệ vụng về của hắn trước đám đông và để những lời nói vô tình chạm đúng vào vết thương tự ti năm lớp 10 — cuối cùng nụ cười ngổ ngáo tưởng chừng không gì dập tắt nổi của chàng đội trưởng số 10 cũng hoàn toàn tắt lịm. Từ bao giờ, không còn tiếng giày thể thao chạy đuổi theo bạn dọc hành lang, cũng chẳng còn ai cố tình pha trò chọc bạn đỏ mặt sau mỗi buổi tập.',
        'Một buổi chiều nắng nhạt trước thềm vòng loại giải liên trường, bạn tìm thấy chiếc phong bì màu hồng dán hình mèo nhỏ nằm ngay ngắn trong ngăn bàn lớp 11B2 của mình — nguyên vẹn, sạch sẽ, kèm theo một hộp sữa dâu lạnh và mẩu giấy ghi vội bằng nét chữ mạnh mẽ quen thuộc: “Trả lại cho nhóc đúng hẹn. Chuyện hậu cần coi như xong, đừng bận tâm đến tên lưu manh sân bóng này nữa.”',
        'Ngày đội DRAGONS thi đấu trận quyết định, bạn bước vào nhà thi đấu khi tiếng còi mãn cuộc vừa vang lên. Ánh đèn pha hắt xuống mặt sân gỗ lạnh lẽo; Trần Gia Bách khoác chiếc khăn bông lên đầu, lặng lẽ đi thẳng vào đường hầm phòng thay đồ mà không hề ngoái lên hàng ghế khán đài nơi bạn đang đứng. Trong khoảnh khắc ánh mắt hai người sượt qua nhau rồi quay đi như hai người xa lạ, ngực bạn bỗng thắt lại một cơn đau âm ỉ khó gọi tên.',
        'Cả nhà thi đấu dần vãn người, để lại khoảng khán đài trống lặng và mùi sàn gỗ buồn bã dưới ánh hoàng hôn sắp tắt. Bạn siết chặt hộp sữa dâu đã hết lạnh trong lòng bàn tay, bỗng nhận ra sự ồn ào rực rỡ mà mình từng xua đuổi ngày nào hóa ra mới là thanh âm ấm áp nhất của tuổi thanh xuân — chỉ tiếc rằng khi hiểu ra, số 10 đã chẳng còn đứng đó chờ bạn nữa rồi.',
      ],
      briefParagraphs: [
        'Những lần lạnh lùng đẩy Trần Gia Bách ra xa và vô tình làm tổn thương lòng tự tôn của hắn đã khiến chàng đội trưởng số 10 lặng lẽ trả lại phong thư màu hồng rồi rút khỏi cuộc sống của bạn.',
        'Ngồi một mình trên khán đài trống lặng sau tiếng còi mãn cuộc, nhìn bóng lưng số 10 đi thẳng vào đường hầm như người xa lạ, bạn mới đau nhói nhận ra mình đã đánh mất ánh nắng rực rỡ nhất thanh xuân.',
      ],
      ending: {
        id: 'sbty_sad_estranged',
        code: 'SAD ENDING · 6/6',
        title: 'Khán Đài Trống Lặng',
        subtitle: 'Khoảng cách và tổn thương tích tụ khiến Trần Gia Bách lặng lẽ quay lưng rời khỏi thế giới của bạn.',
        tier: 'sad',
        summary:
          'Sự lạnh nhạt kéo dài đã làm cạn kiệt tình cảm của đội trưởng số 10. Hãy thử thấu hiểu và đứng về phía Gia Bách ở lượt chơi lại để giữ trọn thanh âm rực rỡ trên sân bóng.',
      },
    },
  ],
}
