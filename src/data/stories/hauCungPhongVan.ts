import type { StoryDefinition } from '../../types/story'

export const hauCungPhongVan: StoryDefinition = {
  id: 'hau-cung-phong-van',
  slug: 'hau-cung-phong-van',
  title: 'Hậu Cung Phong Vân',
  genre: 'Cung Đấu · Cổ Trang',
  genreSlug: 'cung-dau',
  subgenres: ['Cung Đấu', 'Trọng Sinh', 'Nữ Cường'],
  accentColor: '#e06840',
  glowColor: 'rgba(224, 104, 64, 0.36)',
  coverImage: './covers/hau-cung-phong-van.svg',
  protagonist: 'Thẩm Chiêu Nghi',
  protagonistAge: '20 tuổi',
  protagonistSummary:
    'Thứ nữ phủ Tể tướng từng chết oan trong lãnh cung giá lạnh, sống lại đúng đêm tuyển tú đầu tiên với trí nhớ sắc bén về mọi âm mưu chốn tử cấm thành.',
  readCountDisplay: '7.340',
  estimatedMinutes: 13,
  totalEndings: 4,
  hook: 'Kiếp trước, một chén trà an thần của Quý phi đẩy bạn vào lãnh cung suốt năm năm, gia tộc họ Thẩm bị tru di trong một đêm tuyết đỏ. Mở mắt trở lại đúng đêm tuyển tú trước điện Càn Thanh, Hoàng đế Tiêu Huyền Dạ ném cho bạn nhành hoa đào: “Thẩm thị, trẫm nghe nói nàng biết nhìn thấu lòng người?”',
  synopsis:
    'Thẩm Chiêu Nghi, 20 tuổi, thứ nữ phủ Tể tướng vốn hiền lành tin người. Kiếp trước, bước vào hậu cung với tấm lòng trong sáng, cô bị Liễu Quý phi gài bẫy hạ độc Hoàng hậu rồi đày vào lãnh cung; trước khi nhắm mắt còn nghe tin cả phủ Tể tướng bị khép tội mưu phản. Sống lại đúng đêm tuyển tú năm Cảnh Hòa thứ ba, dưới ánh đèn lồng đỏ rực trước điện Càn Thanh, Liễu Quý phi đang mỉm cười trao cho bạn chính chén trà hương đào năm xưa — còn vị Hoàng đế trẻ tuổi đa nghi Tiêu Huyền Dạ lại đang trầm mặc quan sát từng cử chỉ nhỏ nhất của bạn từ trên cao.',
  openingTip:
    'Trong hậu cung, kẻ nóng vội phản kích sẽ chết đầu tiên. Dùng sự điềm tĩnh mượn lực đả lực, tranh thủ ánh mắt của Hoàng đế và xây dựng thế lực riêng trước khi bão triều chính ập tới.',
  characters: [
    {
      name: 'Thẩm Chiêu Nghi',
      role: 'Bạn nhập vai · Thứ nữ phủ Tể tướng',
      tagline: 'Nụ cười dịu dàng như nước mùa thu, nhưng từng nước cờ đều tính trước ba bước.',
      avatarInitials: 'CN',
      accent: '#e06840',
    },
    {
      name: 'Tiêu Huyền Dạ',
      role: 'Hoàng đế triều Đại Cảnh',
      tagline: 'Đa nghi, tâm cơ thâm sâu, chưa từng trao chân tình cho bất kỳ phi tần nào.',
      avatarInitials: 'HD',
      accent: '#f0c040',
    },
    {
      name: 'Liễu Quý phi',
      role: 'Độc sủng hậu cung · Thế lực ngoại thích',
      tagline: 'Xinh đẹp lộng lẫy nhưng ẩn sau tay áo gấm là hàng chục âm mưu đoạt vị.',
      avatarInitials: 'QP',
      accent: '#e86080',
    },
  ],
  stats: [
    {
      key: 'scheme',
      label: 'Mưu lược',
      initial: 55,
      min: 0,
      max: 100,
      color: '#e06840',
    },
    {
      key: 'favor',
      label: 'Thánh sủng',
      initial: 40,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'influence',
      label: 'Nhân tâm',
      initial: 35,
      min: 0,
      max: 100,
      color: '#b088f0',
    },
  ],
  startNodeId: 'ch1_selection',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết cung đấu trọng sinh cổ trang "Hậu Cung Phong Vân". Nhân vật chính là Thẩm Chiêu Nghi (người chơi nhập vai), đối đầu với Liễu Quý phi nham hiểm và Hoàng đế đa nghi Tiêu Huyền Dạ trong tử cấm thành hoa lệ nhưng đầy cạm bẫy. Văn phong cổ trang tao nhã, thâm trầm, đối thoại đầy ẩn ý.',
  nodes: {
    ch1_selection: {
      id: 'ch1_selection',
      chapter: 1,
      chapterTitle: 'Chén trà hương đào đêm tuyển tú',
      location: 'Hành lang ngọc điện Càn Thanh · Đêm xuân',
      paragraphs: [
        'Cánh hoa đào rơi lả tả dưới ánh đèn lồng đỏ thẫm phản chiếu trên nền gạch lưu ly. Trước mặt bạn, Liễu Quý phi khoác phượng bào đỏ rực mỉm cười hiền hòa, đích thân sai cung nữ dâng tới một chén trà sứ trắng bốc khói thơm ngát: “Thẩm muội muội lần đầu nhập cung chắc hẳn mỏi mệt. Uống chén trà đào hoa này cho ấm giọng trước khi diện thánh nhé.”',
        'Một cơn ớn lạnh chạy dọc sống lưng bạn. Kiếp trước, bạn đã cảm kích uống cạn chén trà này — để rồi nửa canh giờ sau khi diện thánh bỗng mất giọng nói lắp, làm rơi ngọc bội giữa điện bị chê là thất nghi, và từ đó trở thành con cờ mặc cho Liễu Quý phi chà đạp! Hương thơm ngọt thanh kia thực chất trộn lẫn một liều nhỏ bột Cấm Thanh Thảo làm tê cuống họng.',
        'Phía sau rèm châu điện Càn Thanh, bóng dáng cao lớn mặc long bào đen thêu kim long của Hoàng đế Tiêu Huyền Dạ đang đứng lặng quan sát toàn bộ hành lang. Đôi mắt phượng sâu thẳm của ngài thoáng lóe lên một tia hứng thú khi thấy bạn đứng yên không hề vội nhận chén trà.',
      ],
      briefParagraphs: [
        'Đêm tuyển tú sống lại, Liễu Quý phi mỉm cười ban cho bạn chén trà đào hoa — thứ trà pha bột làm tê cuống họng từng hủy hoại buổi diện thánh của bạn ở kiếp trước.',
        'Phía sau rèm châu điện Càn Thanh, Hoàng đế Tiêu Huyền Dạ đang lặng lẽ quan sát xem bạn sẽ ứng phó ra sao.',
      ],
      choices: [
        {
          id: 'p1_turn_table',
          text: 'Cúi người hành lễ cung kính, cố ý khẽ trượt tay làm chén trà đổ xuống nhành hoa mẫu đơn bên cạnh rồi kinh ngạc chỉ ra cánh hoa lập tức héo đen',
          nextNodeId: 'ch2_emperor_notice',
          highlight: true,
          effects: { scheme: 20, favor: 20, influence: 10 },
        },
        {
          id: 'p1_graceful_dodge',
          text: 'Dùng lễ nghi khéo léo từ chối: nói mình đang mang bệnh hàn từ phủ nên không dám phụ tấm lòng Quý phi, hẹn sau buổi diện thánh sẽ tự tay dâng trà tạ lễ',
          nextNodeId: 'ch2_quiet_alliance',
          effects: { scheme: 15, influence: 20 },
        },
        {
          id: 'p1_bold_step',
          text: 'Nhận chén trà nhưng không uống, mỉm cười bước thẳng qua rèm châu dâng ngược lên tâu Hoàng đế rằng đây là danh trà Quý phi đặc biệt chuẩn bị',
          nextNodeId: 'ch2_emperor_notice',
          effects: { scheme: 25, favor: 15 },
        },
      ],
      customReactions: [
        {
          keywords: ['do', 'hoa', 'doc', 'vach mat', 'phep'],
          response:
            'Động tác tinh tế không một vết xước của bạn lập tức khiến nụ cười đoan trang trên môi Liễu Quý phi cứng đờ.',
          targetNodeId: 'ch2_emperor_notice',
          effects: { scheme: 20, favor: 20 },
        },
        {
          keywords: ['tu choi', 'le', 'benh', 'kheo leo'],
          response:
            'Lời đối đáp nhu mì mà sắc bén của bạn khiến Liễu Quý phi chẳng thể bắt bẻ nửa câu, còn các tú nữ xung quanh âm thầm thán phục.',
          targetNodeId: 'ch2_quiet_alliance',
          effects: { scheme: 15, influence: 20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_emperor_notice',
    },

    ch2_emperor_notice: {
      id: 'ch2_emperor_notice',
      chapter: 2,
      chapterTitle: 'Ván cờ trong Ngự Thư Phòng',
      location: 'Ngự Thư Phòng · Ba ngày sau nhập cung',
      paragraphs: [
        'Màn ứng biến sắc sảo đêm tuyển tú khiến Liễu Quý phi phải vội vàng đẩy tội cho một tiểu cung nữ sơ suất pha nhầm thảo dược, còn bạn được phong thẳng làm Chiêu Nghi — ban ngự tại Thanh Lan Cung. Nhưng sự ưu ái quá nhanh ấy cũng đồng nghĩa với việc bạn đã lọt thẳng vào tầm ngắm của cả hậu cung.',
        'Đêm thứ ba, tổng quản thái giám truyền chỉ gọi bạn vào Ngự Thư Phòng chầu mực. Trên án gỗ tử đàn bày sẵn một bàn cờ vây đang dang dở. Tiêu Huyền Dạ không mặc triều phục nặng nề, chỉ khoác trường bào huyền sắc, ánh mắt sắc bén như muốn nhìn thấu tâm can bạn: “Thẩm Chiêu Nghi, phụ thân nàng là Tể tướng nắm nửa triều văn quan, còn nàng lại khéo léo bẻ gãy nanh vuốt của Liễu thị ngay đêm đầu tiên. Nói trẫm nghe — nàng muốn ân sủng, hay muốn bảo vệ nhà họ Thẩm?”',
        'Bầu không khí căng như dây cung. Một câu trả lời giả dối sẽ lập tức khiến vị hoàng đế đa nghi này đóng chặt cánh cửa tín nhiệm.',
      ],
      briefParagraphs: [
        'Nhờ pha ứng biến đêm tuyển tú, bạn được phong Chiêu Nghi và triệu vào Ngự Thư Phòng chầu mực. Trước bàn cờ vây, Hoàng đế Tiêu Huyền Dạ nhìn thẳng vào mắt bạn chất vấn: “Nàng muốn ân sủng, hay muốn bảo vệ phủ Tể tướng?”',
      ],
      choices: [
        {
          id: 'p2a_honest',
          text: 'Đặt một quân cờ trắng phá thế vây giữa bàn, đáp thẳng thắn: “Thần thiếp vừa muốn nhà họ Thẩm bình an, vừa muốn nhìn thấy bệ hạ không phải cô độc giữa triều đình”',
          nextNodeId: 'ch3_midautumn_trap',
          highlight: true,
          effects: { favor: 25, scheme: 15 },
        },
        {
          id: 'p2a_politics',
          text: 'Khéo léo nhắc đến vụ thất thoát lương thảo miền Bắc do huynh trưởng Liễu Quý phi quản lý — chứng tỏ giá trị đồng minh chính trị của bạn',
          nextNodeId: 'ch3_court_secret',
          effects: { scheme: 25, favor: 15 },
        },
        {
          id: 'p2a_humble',
          text: 'Khiêm nhường thu mình, chỉ nói phận nữ nhi hậu cung không dám bàn triều chính mà chỉ cầu một góc bình yên trong Thanh Lan Cung',
          nextNodeId: 'ch3_midautumn_trap',
          effects: { influence: 15, scheme: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_midautumn_trap',
    },

    ch2_quiet_alliance: {
      id: 'ch2_quiet_alliance',
      chapter: 2,
      chapterTitle: 'Người bạn trong bóng tối hậu cung',
      location: 'Vườn mai Phượng Nghi Cung · Buổi sớm',
      paragraphs: [
        'Khéo léo tránh được mũi dùi đầu tiên của Liễu Quý phi, bạn giữ vị trí khiêm tốn nhưng sớm nhận ra một đồng minh bị tất cả lãng quên: Hoàng hậu đương triều — người vốn mang bệnh yếu ớt và bị Liễu thị cô lập suốt ba năm qua. Kiếp trước, chính vì bạn không kịp liên kết với Hoàng hậu nên cả hai lần lượt rơi vào bẫy.',
        'Sáng sớm trong vườn mai vắng, bạn tự tay mang tới phương thuốc giải độc mãn tính đã ghi nhớ từ kiếp trước dâng lên Hoàng hậu. Nhìn vị mẫu nghi thiên hạ tiều tụy sau lớp rèm lụa bỗng sáng bừng ánh mắt khi nghe bạn phân tích loại hương liệu gây suy nhược trong lư trầm của bà, bạn biết ván cờ đã đổi chiều.',
        '“Thẩm muội muội,” Hoàng hậu khẽ nắm lấy tay bạn, trao cho bạn một miếng lệnh bài phượng hoàng nhỏ, “tiệc Trung thu sắp tới, Liễu Quý phi chắc chắn sẽ bày kế vu oan cho phủ Tể tướng thông đồng giặc ngoài. Có lệnh bài này, muội có thể điều động ám vệ cũ của bản cung.”',
      ],
      briefParagraphs: [
        'Không vội lộ tài, bạn tìm đến liên minh cùng Hoàng hậu đang bị cô lập và chỉ ra hương trầm gây bệnh mãn tính do Liễu thị âm thầm sắp đặt.',
        'Cảm kích trước tầm nhìn của bạn, Hoàng hậu trao lệnh bài phượng hoàng cho phép điều động ám vệ chuẩn bị đối phó âm mưu vu oan phủ Tể tướng tại tiệc Trung thu.',
      ],
      choices: [
        {
          id: 'p2b_investigate',
          text: 'Dùng lệnh bài phượng hoàng cho người mật thám sổ sách lương thảo giả của anh trai Liễu Quý phi trước tiệc Trung thu',
          nextNodeId: 'ch3_court_secret',
          highlight: true,
          effects: { scheme: 25, influence: 20 },
        },
        {
          id: 'p2b_prepare_banquet',
          text: 'Âm thầm bố trí nhân chứng và ngự y tâm phúc ngay trong cung để đón lõng màn kịch vu oan của Liễu Quý phi tại yến tiệc',
          nextNodeId: 'ch3_midautumn_trap',
          effects: { influence: 25, scheme: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_court_secret',
    },

    ch3_midautumn_trap: {
      id: 'ch3_midautumn_trap',
      chapter: 3,
      chapterTitle: 'Yến tiệc Trung thu rực lửa',
      location: 'Điện Thái Hòa · Đêm rằm tháng Tám',
      paragraphs: [
        'Đêm Trung thu, đèn hoa đăng thắp sáng như ban ngày khắp điện Thái Hòa. Đúng như ký ức kiếp trước, khi rượu đã qua ba tuần, Liễu Quý phi đột ngột ôm ngực ho ra một ngụm máu tươi giữa yến tiệc! Ngay lập tức, tâm phúc của ả lục soát hộp điểm tâm do Thanh Lan Cung của bạn tiến dâng và hét lên: “Trong bánh hoa quế có trộn độc Hạc Đỉnh Hồng! Thẩm Chiêu Nghi mưu hại Quý phi!”',
        'Cả đại điện náo loạn, hàng chục ánh mắt chờ đợi bạn quỳ xuống kêu oan vô vọng. Tiêu Huyền Dạ ngồi trên long ỷ, sắc mặt lạnh như băng nhưng đầu ngón tay đặt trên tay vịn vẫn chưa hề ra lệnh bắt người — ngài đang chờ xem bạn sẽ lật ngược thế cờ bằng cách nào.',
        'Bạn thong thả đứng dậy, nụ cười bình thản đến kỳ lạ: “Quý phi nương nương trúng độc mà môi vẫn hồng, mạch vẫn đều — e rằng thứ vừa phun ra chỉ là nước sơn dương trộn chu sa ngậm sẵn dưới lưỡi. Hơn nữa, trước khi dâng hộp bánh hoa quế này lên, thần thiếp đã xin Thái y viện niêm phong mẫu lưu kèm chữ ký của chính quản sự cung Quý phi!”',
      ],
      briefParagraphs: [
        'Tại tiệc Trung thu, Liễu Quý phi giả vờ thổ huyết vu oan bánh hoa quế của bạn có độc. Trước sự chờ đợi của Hoàng đế, bạn bình tĩnh vạch trần trò ngậm chu sa và đưa ra biên bản niêm phong mẫu bánh có chữ ký chính người của Liễu cung.',
      ],
      choices: [
        {
          id: 'p3m_finish_her',
          text: 'Thừa thắng xông lên, dâng luôn chứng cứ Liễu thị tham ô lương thảo miền Bắc khiến phe ngoại thích không kịp trở tay',
          nextNodeId: 'ch4_throne_choice',
          highlight: true,
          effects: { scheme: 25, favor: 20, influence: 15 },
        },
        {
          id: 'p3m_mercy_play',
          text: 'Tỏ vẻ khoan dung xin Hoàng đế chỉ giáng chức chứ không giết ngay — vừa ghi điểm nhân hậu với Thái hậu, vừa giữ Liễu thị làm mồi nhử bắt trọn dây rễ triều đình',
          nextNodeId: 'ch4_throne_choice',
          effects: { influence: 25, scheme: 20, favor: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_throne_choice',
    },

    ch3_court_secret: {
      id: 'ch3_court_secret',
      chapter: 3,
      chapterTitle: 'Sổ mật lương thảo và bức huyết thư',
      location: 'Hồ sen sau Ngự Hoa Viên · Nửa đêm',
      paragraphs: [
        'Nhờ mạng lưới mật thám bạn bố trí, cuốn sổ mật ghi rõ đường dây bán lương thảo quân đội cho giặc biên ải của Trấn Quốc Công — anh trai Liễu Quý phi — đã nằm gọn trong tay bạn. Nguy hiểm hơn, phe Liễu thị phát hiện bị lộ nên định ngay trong đêm Trung thu điều cấm vệ quân giả tạo mật thư vu oan phủ Tể tướng của cha bạn làm phản!',
        'Giữa đình bát giác trên hồ sen tối mịt, Tiêu Huyền Dạ bất ngờ xuất hiện một mình dưới chiếc ô giấy dầu. Ngài cầm cuốn sổ mật bạn vừa dâng, ánh mắt băng giá bao năm bỗng dịu lại một cách khó tin: “Thẩm Chiêu Nghi, nàng không chỉ cứu nhà họ Thẩm — nàng vừa cứu ba vạn tướng sĩ biên ải của trẫm. Từ nay về sau, hậu cung hay tiền triều, nàng muốn trẫm đứng về phía nào?”',
      ],
      briefParagraphs: [
        'Bạn đoạt được sổ mật tham ô quân lương của anh trai Liễu Quý phi, chặn đứng âm mưu đổ tội phản quốc lên phủ Tể tướng. Giữa hồ sen đêm mưa, Hoàng đế Tiêu Huyền Dạ xúc động cầm tay bạn: “Nàng vừa cứu cả ba vạn tướng sĩ biên ải. Từ nay nàng muốn trẫm đứng về phía nào?”',
      ],
      choices: [
        {
          id: 'p3c_together',
          text: 'Nắm chặt tay ngài giữa mưa đêm: “Thần thiếp không cần thiên vị — chỉ cần bệ hạ cho phép thần thiếp đứng ngang vai bình định triều cương”',
          nextNodeId: 'ch4_throne_choice',
          highlight: true,
          effects: { favor: 30, scheme: 20 },
        },
        {
          id: 'p3c_people',
          text: 'Xin Hoàng đế ban lệnh mở kho cứu tế dân nghèo miền Bắc và bảo vệ Hoàng hậu đang lâm bệnh — thu phục trọn vẹn nhân tâm trong ngoài hoàng thành',
          nextNodeId: 'ch4_throne_choice',
          effects: { influence: 30, favor: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_throne_choice',
    },

    ch4_throne_choice: {
      id: 'ch4_throne_choice',
      chapter: 4,
      chapterTitle: 'Ánh bình minh trên Tử Cấm Thành',
      location: 'Thềm ngọc Điện Phượng Nghi · Mùa xuân năm sau',
      paragraphs: [
        'Bão tố qua đi. Thế lực ngoại thích họ Liễu sụp đổ hoàn toàn, Liễu Quý phi bị phế truất đày vào chính căn lãnh cung lạnh lẽo từng giam cầm bạn ở kiếp trước. Phủ Tể tướng được minh oan và trọng thưởng, biên ải miền Bắc vững vàng bình yên.',
        'Sáng xuân nắng ấm, hoa đào trước điện Càn Thanh lại nở rộ như đêm đầu tiên bạn sống lại. Tiêu Huyền Dạ đứng cạnh bạn trên bậc thềm ngọc nhìn xuống toàn bộ hoàng thành tráng lệ, đưa ra chiếc phượng ấn bằng bạch ngọc khắc chín con chim phượng: “Hoàng hậu đã xin xuất gia tĩnh dưỡng tại chùa Hương Sơn, đích thân tiến cử nàng. Nhưng trẫm nhớ lời nàng từng nói — chiếc lồng son này không trói được cánh phượng hoàng. Chiêu Nghi, nàng chọn điều gì cho phần đời còn lại?”',
      ],
      briefParagraphs: [
        'Phe Liễu thị sụp đổ hoàn toàn, phủ Tể tướng bình an vững chắc. Giữa mùa xuân hoa đào nở rộ, Tiêu Huyền Dạ trao chiếc phượng ấn bạch ngọc trước mặt bạn — để chính bạn chọn con đường cho phần đời còn lại.',
      ],
      choices: [
        {
          id: 'p4_empress',
          text: 'Đón lấy phượng ấn bằng cả hai tay, cùng Tiêu Huyền Dạ xây dựng một hậu cung thanh liêm và triều đại thái bình thịnh trị',
          nextNodeId: 'end_true_empress',
          highlight: true,
          requires: { stat: 'favor', min: 70 },
          lockedHint: 'Cần Thánh sủng ≥ 70 để mở khóa kết cục Mẫu Nghi Thiên Hạ',
        },
        {
          id: 'p4_female_emperor',
          text: 'Mỉm cười tiếp nhận quyền nhiếp chính khi Hoàng đế ngự giá thân chinh — từng bước trở thành nữ chủ nhân tối cao ghi danh sử sách',
          nextNodeId: 'end_sovereign_queen',
          requires: { stat: 'scheme', min: 80 },
          lockedHint: 'Cần Mưu lược ≥ 80 để mở khóa kết cục ẩn Nữ Đế Lâm Triều',
        },
        {
          id: 'p4_beloved',
          text: 'Nhận phượng ấn nhưng ra một điều kiện duy nhất: bãi bỏ tuyển tú ba năm một lần, chỉ giữ một tấm chân tình trọn đời bên nhau',
          nextNodeId: 'end_eternal_love',
          requires: { stat: 'influence', min: 65 },
          lockedHint: 'Cần Nhân tâm ≥ 65 để thuyết phục triều đình bãi bỏ tuyển tú',
        },
        {
          id: 'p4_freedom',
          text: 'Nhẹ nhàng đặt lại phượng ấn, xin một đạo thánh chỉ giả bệnh xuất cung — rời khỏi bốn bức tường son để du ngoạn giang nam tự do',
          nextNodeId: 'end_free_phoenix',
        },
      ],
      defaultCustomTargetNodeId: 'end_free_phoenix',
    },

    end_true_empress: {
      id: 'end_true_empress',
      chapter: 5,
      chapterTitle: 'Kết cục · Mẫu Nghi Thiên Hạ',
      location: 'Đại lễ Sách phong Hoàng hậu · Điện Thái Hòa',
      paragraphs: [
        'Tiếng chuông lễ vang vọng khắp kinh thành trong ngày đại lễ sách phong. Khoác lên mình bộ phượng bào thêu chỉ vàng rực rỡ, bạn bước qua trăm bậc thềm đá cẩm thạch đến nắm lấy bàn tay ấm áp của Tiêu Huyền Dạ trước hàng nghìn văn võ bá quan cúi đầu tung hô.',
        'Lãnh cung năm xưa đã được lệnh phá bỏ để xây thành vườn dược thảo cứu trợ dân nghèo. Sử sách Đại Cảnh mãi ghi chép về vị Thẩm Hoàng hậu trí dũng song toàn — người không chỉ lật ngược vận mệnh của chính mình mà còn mở ra ba mươi năm thịnh thế an bình.',
      ],
      briefParagraphs: [
        'Bạn chính thức đăng ngôi Mẫu Nghi Thiên Hạ bên Tiêu Huyền Dạ, xóa bỏ lãnh cung tàn khốc năm xưa và cùng ngài mở ra ba mươi năm thái bình thịnh trị.',
      ],
      choices: [],
      ending: {
        id: 'hcpv_empress',
        code: 'TRUE ENDING · 1/4',
        title: 'Mẫu Nghi Thiên Hạ',
        subtitle: 'Trí tuệ, nhân tâm và thánh sủng viên mãn trên đỉnh cao hậu cung.',
        tier: 'true',
        summary:
          'Bạn đã bảo vệ trọn vẹn gia tộc, trừng trị kẻ ác và bước lên ngôi vị Hoàng hậu được cả triều đình lẫn bách tính kính phục.',
      },
    },

    end_sovereign_queen: {
      id: 'end_sovereign_queen',
      chapter: 5,
      chapterTitle: 'Kết cục · Phượng Hoàng Lâm Triều',
      location: 'Ngự Điện Càn Thanh · Mười năm sau',
      paragraphs: [
        'Không cam phận đứng sau rèm châu, bạn dùng chính mưu lược kinh thiên động địa của mình chỉnh đốn lại khoa cử, mở đường giao thương hàng hải và trọng dụng hiền tài không phân xuất thân. Cả triều thần từ kinh ngạc dần chuyển sang tâm phục khẩu phục.',
        'Đứng trên bậc cao nhất của điện Thái Hòa đón ánh mặt trời rực rỡ, bên dưới là thiên hạ thái bình no ấm — không còn ai gọi bạn là thứ nữ phủ Tể tướng nữa, mà kính cẩn xưng tụng vị Nữ Đế duy nhất trong lịch sử Đại Cảnh.',
      ],
      briefParagraphs: [
        'Bằng mưu lược đỉnh cao, bạn vượt qua mọi khuôn phép hậu cung để đứng trên đỉnh quyền lực tối thượng — trở thành vị Nữ Đế kiệt xuất ghi danh muôn đời.',
      ],
      choices: [],
      ending: {
        id: 'hcpv_sovereign',
        code: 'SECRET POWER ENDING · 2/4',
        title: 'Phượng Hoàng Lâm Triều',
        subtitle: 'Phá vỡ mọi giới hạn của chốn thâm cung để trực tiếp viết lại lịch sử.',
        tier: 'secret',
        summary:
          'Mưu lược sắc bén vượt bậc đưa bạn từ một tú nữ suýt bị hãm hại trở thành người cầm trịch vận mệnh cả giang sơn.',
      },
    },

    end_eternal_love: {
      id: 'end_eternal_love',
      chapter: 5,
      chapterTitle: 'Kết cục · Nhất Sinh Nhất Thế',
      location: 'Vườn đào Thanh Lan Cung · Mùa xuân',
      paragraphs: [
        'Trước mặt toàn bộ quần thần, Tiêu Huyền Dạ công bố thánh chỉ chưa từng có tiền lệ: bãi bỏ lệ tuyển tú, giải tán hậu cung để các cung nữ tự do về quê đoàn tụ, chỉ giữ duy nhất một vị Hoàng hậu bên cạnh suốt đời.',
        'Đêm hoa đăng dưới tán đào rực rỡ, ngài tự tay cài lại chiếc trâm phượng lên tóc bạn, khẽ cười: “Kiếp này, ngai vàng là của thiên hạ, còn trái tim trẫm chỉ thuộc về một mình Thẩm Chiêu Nghi.”',
      ],
      briefParagraphs: [
        'Tiêu Huyền Dạ phá lệ bãi bỏ tuyển tú, giữ trọn lời thề nhất sinh nhất thế chỉ một mình bạn giữa sắc hoa đào rực rỡ.',
      ],
      choices: [],
      ending: {
        id: 'hcpv_love',
        code: 'ROMANTIC ENDING · 3/4',
        title: 'Nhất Sinh Nhất Thế',
        subtitle: 'Biến trái tim vị hoàng đế đa nghi nhất trở thành bến đỗ duy nhất của đời mình.',
        tier: 'good',
        summary:
          'Bạn không chỉ thắng trong cuộc chiến cung đấu mà còn chạm tới chân tình hiếm có nhất chốn hoàng cung.',
      },
    },

    end_free_phoenix: {
      id: 'end_free_phoenix',
      chapter: 5,
      chapterTitle: 'Kết cục · Cánh Phượng Rời Lồng Son',
      location: 'Sông nước Giang Nam · Thuyền hoa buổi sớm',
      paragraphs: [
        'Bạn hiểu rõ hơn ai hết sự lạnh lẽo phía sau những bức tường son gác tía. Khi gia tộc đã bình an và kẻ thù đã trả giá, bạn mỉm cười trao lại phượng ấn, mang theo một túi bạc cùng tấm lệnh bài thông hành bước ra khỏi cổng cung lúc sương sớm chưa tan.',
        'Nửa năm sau trên chiếc thuyền gỗ lướt nhẹ giữa dòng sông Giang Nam lộng gió, bạn mở một trà quán nhỏ ngắm mây trời tự tại. Đôi khi có vị khách áo đen ghé qua uống một chén trà đào hoa rồi để lại một cành hoa tươi — bầu trời rộng lớn này cuối cùng đã hoàn toàn thuộc về bạn.',
      ],
      briefParagraphs: [
        'Hoàn thành tâm nguyện bảo vệ gia tộc, bạn buông bỏ phượng ấn rời khỏi lồng son hoàng cung, sống đời tự do thanh thản giữa sông nước Giang Nam.',
      ],
      choices: [],
      ending: {
        id: 'hcpv_freedom',
        code: 'FREEDOM ENDING · 4/4',
        title: 'Thoát Khỏi Lồng Son',
        subtitle: 'Trả xong ân oán kiếp trước, mở cánh bay về phía bầu trời tự do.',
        tier: 'good',
        summary:
          'Bạn chọn buông bỏ quyền lực hoàng cung sau khi bảo vệ gia đình, tận hưởng cuộc sống tự do không còn mưu toan.',
      },
    },
  },
}
