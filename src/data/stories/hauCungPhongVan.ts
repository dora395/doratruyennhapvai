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
  estimatedMinutes: 38,
  totalEndings: 6,
  hook: 'Kiếp trước, một chén trà an thần của Quý phi đẩy bạn vào lãnh cung suốt năm năm, gia tộc họ Thẩm bị tru di trong một đêm tuyết đỏ. Mở mắt trở lại đúng đêm tuyển tú trước điện Càn Thanh, Hoàng đế Tiêu Huyền Dạ ném cho bạn nhành hoa đào: “Thẩm thị, trẫm nghe nói nàng biết nhìn thấu lòng người?”',
  synopsis:
    'Thẩm Chiêu Nghi, 20 tuổi, thứ nữ phủ Tể tướng vốn hiền lành tin người. Kiếp trước, bước vào hậu cung với tấm lòng trong sáng, cô bị Liễu Quý phi gài bẫy hạ độc Hoàng hậu rồi đày vào lãnh cung; trước khi nhắm mắt còn nghe tin cả phủ Tể tướng bị khép tội mưu phản trong một đêm tuyết đỏ. Sống lại đúng đêm tuyển tú năm Cảnh Hòa thứ ba, dưới ánh đèn lồng đỏ rực trước điện Càn Thanh, Liễu Quý phi đang mỉm cười trao cho bạn chính chén trà hương đào năm xưa — còn vị Hoàng đế trẻ tuổi đa nghi Tiêu Huyền Dạ lại đang trầm mặc quan sát từng cử chỉ nhỏ nhất của bạn từ sau rèm châu.',
  openingTip:
    'Trong hậu cung, kẻ nóng vội phản kích sẽ chết đầu tiên. Dùng sự điềm tĩnh mượn lực đả lực, tranh thủ ánh mắt của Hoàng đế, kết giao đồng minh bị lãng quên và nắm lấy bằng chứng triều chính trước khi đêm tuyết đỏ ập tới.',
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
    {
      name: 'Tống Hoàng hậu',
      role: 'Chính cung đương triều · Phượng Nghi Cung',
      tagline: 'Ba năm mang bệnh bị cô lập, nhưng trong tay vẫn giữ tàn dư ám vệ Hoàng thất.',
      avatarInitials: 'HH',
      accent: '#b088f0',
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
    // =========================================================================
    // CHƯƠNG 1 — MỞ MÀN TRỌNG SINH
    // =========================================================================
    ch1_selection: {
      id: 'ch1_selection',
      chapter: 1,
      chapterTitle: 'Chén trà hương đào đêm tuyển tú',
      location: 'Hành lang ngọc điện Càn Thanh · Đêm xuân năm Cảnh Hòa thứ ba',
      paragraphs: [
        'Gió xuân thổi qua mái ngói lưu ly, cuốn từng cánh hoa đào lả tả rơi xuống nền đá bạch ngọc ướt đẫm ánh đèn lồng đỏ thẫm. Mùi son phấn ngọt gắt hòa cùng hương trầm ấm nóng xộc thẳng vào sống mũi, đánh tan cảm giác lạnh buốt thấu xương của căn lãnh cung đổ nát trong ký ức cuối cùng. Bạn cúi xuống nhìn đôi bàn tay trắng trẻo nguyên vẹn, không còn một vết sẹo bỏng than nào của năm năm tù đày — tim đập dồn dập mà đầu óc lại sáng trong như gương băng.',
        'Trước mặt bạn, Liễu Quý phi khoác phượng bào đỏ thẫm thêu kim tuyến lộng lẫy đang mỉm cười đoan trang. Trên búi tóc mây của ả, cây trâm bộ diêu chín đuôi khẽ rung rinh theo từng cái nghiêng đầu đầy vẻ thân tình. Ả vẫy tay, một cung nữ mặc áo lục liền bưng tới chén trà sứ trắng mỏng như vỏ trứng còn bốc khói mờ ảo: “Thẩm muội muội xuất thân phủ Tể tướng, từ nhỏ đã quen khuê phòng ấm áp. Đêm xuân gió lớn, uống chén trà đào hoa này cho ấm giọng trước khi bước vào diện thánh nhé.”',
        'Một luồng hàn khí chạy dọc sống lưng bạn, nhưng khóe môi vẫn giữ nguyên nét nhu mì như nước mùa thu. Kiếp trước, chính vì cảm kích tấm lòng giả tạo ấy mà bạn đã uống cạn chén trà này. Nửa canh giờ sau, ngay khi đứng trước long án trả lời thánh hỏi, cuống họng bạn đột ngột tê cứng không thốt nên lời, tay run rẩy làm vỡ ngọc bội ngự ban giữa đại điện bị khép tội thất nghi. Hương đào thanh ngọt kia thực chất trộn một liều nhỏ bột Cấm Thanh Thảo — thứ thảo dược không gây chết người nhưng đủ khiến một tú nữ danh môn trở thành trò cười khắp kinh thành.',
        'Cách hành lang chỉ một lớp rèm châu lung linh ánh nến, bên trong điện Càn Thanh lặng ngắt như tờ. Sau hàng hạt châu bằng thủy tinh trong suốt, bóng dáng cao lớn khoác trường bào huyền sắc thêu kim long của Hoàng đế Tiêu Huyền Dạ đang đứng chắp tay sau lưng. Ánh mắt phượng thâm trầm, lạnh lẽo như vực sâu của bậc đế vương trẻ tuổi xuyên qua màn châu, dừng đúng trên chén trà nóng hổi và đôi tay đang buông thõng trong ống tay áo của bạn.',
        'Bốn phía hành lang, hơn hai mươi tú nữ danh môn đều nín thở dõi theo. Một số kẻ đã sớm nhìn ra Liễu Quý phi cố ý thị uy với con gái phủ Tể tướng, nhưng không ai dám ho he nửa lời. Tiếng chuông báo giờ diện thánh sắp gióng lên hồi thứ ba — chỉ còn vài nhịp thở để bạn quyết định số phận của nước cờ mở màn kiếp này.',
      ],
      briefParagraphs: [
        'Sống lại đúng đêm tuyển tú năm Cảnh Hòa thứ ba, bạn đứng trước điện Càn Thanh còn chưa kịp định thần đã thấy Liễu Quý phi mỉm cười ban cho chén trà đào hoa — chính thứ trà pha bột Cấm Thanh Thảo làm tê cuống họng từng hủy hoại buổi diện thánh của bạn ở kiếp trước.',
        'Sau lớp rèm châu điện Càn Thanh, Hoàng đế Tiêu Huyền Dạ đang lặng lẽ quan sát từng cử chỉ của bạn. Tiếng chuông diện thánh sắp vang lên, cả hành lang nín thở chờ xem thứ nữ phủ Tể tướng sẽ đón hay tránh lưỡi dao bọc mật đầu tiên này.',
      ],
      choices: [
        {
          id: 'p1_turn_table',
          text: 'Cúi người hành lễ cung kính, cố ý khẽ trượt chân làm chén trà đổ thẳng xuống chậu mẫu đơn quý bên cạnh rồi kinh ngạc chỉ ra cánh hoa lập tức héo đen',
          nextNodeId: 'ch2_peony_spill',
          highlight: true,
          effects: { scheme: 6, favor: 5, influence: 2 },
        },
        {
          id: 'p1_graceful_dodge',
          text: 'Dùng lễ nghi chuẩn mực khéo léo từ chối: thưa mình đang uống thuốc điều trị chứng hàn nên kiêng hoa đào, hẹn sau buổi diện thánh sẽ tự tay dâng trà tạ lễ',
          nextNodeId: 'ch2_graceful_decline',
          effects: { scheme: 4, influence: 6 },
        },
        {
          id: 'p1_bold_step',
          text: 'Hai tay nhận lấy chén trà nhưng không uống, mỉm cười bước thẳng qua rèm châu dâng ngược lên tâu Hoàng đế rằng đây là danh trà Quý phi đặc chế dâng ngự tiền',
          nextNodeId: 'ch2_emperor_offering',
          effects: { scheme: 7, favor: 6, influence: -2 },
        },
      ],
      customReactions: [
        {
          keywords: ['do', 'hoa', 'mau don', 'doc', 'vach mat'],
          response:
            'Cổ tay bạn nghiêng đi đúng một phân không ai bắt bẻ nổi — dòng trà nóng đổ xuống chậu mẫu đơn đỏ rực, và ngay trước mắt chúng tú nữ, cánh hoa bắt đầu sẫm đen lại.',
          targetNodeId: 'ch2_peony_spill',
          effects: { scheme: 6, favor: 5 },
        },
        {
          keywords: ['tu choi', 'le nghi', 'benh', 'kheo leo', 'tranh'],
          response:
            'Lời đối đáp nhu mì mà kín kẽ của bạn khiến Liễu Quý phi không thể bắt lỗi nửa câu, còn ánh nhìn sau rèm châu khẽ trầm xuống đầy suy tư.',
          targetNodeId: 'ch2_graceful_decline',
          effects: { scheme: 4, influence: 6 },
        },
        {
          keywords: ['dang', 'hoang de', 'rem chau', 'ngu tien', 'uong thu'],
          response:
            'Bước chân bình thản vượt qua rèm châu của bạn khiến nụ cười đoan trang trên môi Liễu Quý phi lập tức đông cứng như tượng đá.',
          targetNodeId: 'ch2_emperor_offering',
          effects: { scheme: 7, favor: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_peony_spill',
      defaultCustomReaction:
        'Giữa ánh nhìn dò xét từ bốn phía, bạn giữ nét mặt điềm nhiên như nước lặng, xoay chuyển tình thế theo cách không ai ngờ tới.',
    },

    // =========================================================================
    // CHƯƠNG 2 — PHÁ GIẢI CHÉN TRÀ ĐỘC (3 NHÁNH)
    // =========================================================================
    ch2_peony_spill: {
      id: 'ch2_peony_spill',
      chapter: 2,
      chapterTitle: 'Cánh mẫu đơn héo đen',
      location: 'Tiền sảnh điện Càn Thanh · Canh hai',
      paragraphs: [
        'Bạn khẽ khụy gối hành đại lễ, ống tay áo lụa hồng nhạt lướt qua mép khay gỗ sơn son đúng khoảnh khắc đón lấy chén trà. Chỉ một tiếng “choang” thanh thúy vang lên, chén sứ trắng trượt khỏi đầu ngón tay, trút trọn dòng nước trà nóng hổi vào chậu mẫu đơn Diêu Hoàng đặt sát chân cột ngọc. Vẻ mặt bạn lập tức hiện lên nét hốt hoảng vừa đủ: “Thần nữ tay chân vụng về, xin Quý phi nương nương thứ tội!”',
        'Liễu Quý phi còn chưa kịp mỉm cười trách phạt thì một tú nữ đứng sát bên đã thất thanh kêu khẽ: “Kìa... sao cánh hoa mẫu đơn lại chuyển màu đen thế kia?” Chỉ trong vài nhịp thở, những cánh hoa vàng rực rỡ dính nước trà bỗng xoăn tít lại, nổi lên những đường gân tím đen khô quắt như bị lửa đốt. Bột Cấm Thanh Thảo gặp nhựa mẫu đơn tươi lập tức phản ứng đổi sắc — bí mật dược lý này kiếp trước bạn phải trả bằng năm năm đọc sạch sách thuốc cũ trong lãnh cung mới biết được.',
        'Sắc mặt Liễu Quý phi thoáng trắng bệch trong chớp mắt, nhưng ả quả nhiên là bậc lão luyện chốn thâm cung. Chỉ nửa giây sau, ánh mắt phượng của ả đã lạnh băng quay phắt sang tiểu cung nữ bưng trà đang run như cầy sấy: “Lớn mật! Xuân Đào, ngươi dám pha nhầm thảo dược vào trà bổn cung ban cho Thẩm tiểu thư sao? Người đâu, kéo con tiện tỳ này ra đánh ba mươi trượng!”',
        'Từ sau rèm châu điện Càn Thanh, một giọng nam trầm thấp vang lên cắt ngang tiếng thét kêu oan của Xuân Đào: “Dừng tay.” Rèm châu được thái giám vén cao, Tiêu Huyền Dạ chậm rãi bước ra dưới ánh đuốc, ánh mắt đen nhánh dừng lại trên chậu hoa héo rồi chuyển sang gương mặt bình tĩnh đến kỳ lạ của bạn: “Thẩm thị, mẫu đơn Diêu Hoàng là cống phẩm tiến cung, mà mạng một tiểu cung nữ cũng ở ngay trước mắt nàng. Nàng nói xem, đêm nay nên xử thế nào cho phải?”',
        'Xuân Đào quỳ rạp dưới đất, trán đập xuống nền đá rướm máu. Bạn biết rõ cô bé này chỉ là con tốt thí Liễu Quý phi đẩy ra thế mạng — một lựa chọn lúc này sẽ định đoạt ấn tượng đầu tiên của cả Hoàng đế lẫn hậu cung về con người bạn.',
      ],
      briefParagraphs: [
        'Chén trà đổ vào chậu mẫu đơn Diêu Hoàng khiến cánh hoa lập tức chuyển tím đen vì phản ứng với bột Cấm Thanh Thảo. Liễu Quý phi nhanh chóng đẩy hết tội sang tiểu cung nữ Xuân Đào và ra lệnh đánh ba mươi trượng diệt khẩu.',
        'Tiêu Huyền Dạ bất ngờ vén rèm bước ra, ánh mắt thâm trầm giao quyền phán xử cho chính bạn trước mặt đông đảo tú nữ và Quý phi.',
      ],
      choices: [
        {
          id: 'p2a_spare_maid',
          text: 'Quỳ xuống xin tha mạng cho Xuân Đào: “Tiểu cung nữ không đủ gan lớn như vậy, xin bệ hạ giao Thái y viện nghiệm trà để tránh oan uổng người vô tội”',
          nextNodeId: 'ch3_bamboo_oath',
          highlight: true,
          effects: { influence: 8, favor: 4 },
        },
        {
          id: 'p2a_press_gui_fei',
          text: 'Mỉm cười ôn hòa nhìn Liễu Quý phi: “Thần nữ chỉ lo kẻ đứng sau Xuân Đào muốn mượn tay Quý phi gây hiềm khích giữa phủ Tể tướng và Trường Xuân Cung”',
          nextNodeId: 'ch3_maid_purge',
          effects: { scheme: 7, favor: 5 },
        },
        {
          id: 'p2a_calm_withdraw',
          text: 'Thu lại vẻ sắc bén, tâu rằng đêm tuyển tú cốt ở hòa khí, xin chỉ phạt Xuân Đào ra Giặt Y Cục lao dịch để sớm hoàn thành đại lễ diện thánh',
          nextNodeId: 'ch3_maid_purge',
          isPenaltyTrap: true,
          effects: { scheme: -16, favor: -8 },
        },
      ],
      customReactions: [
        {
          keywords: ['tha', 'cuu', 'xuan dao', 'oan', 'thai y'],
          response:
            'Lời xin tha dịu dàng mà sắc như dao của bạn vừa cứu mạng Xuân Đào, vừa khéo léo đóng đinh dấu hỏi lớn lên đầu Trường Xuân Cung.',
          targetNodeId: 'ch3_bamboo_oath',
          effects: { influence: 7, favor: 4 },
        },
        {
          keywords: ['lieu quy phi', 'ke dung sau', 'dieu tra', 'vu oan'],
          response:
            'Một câu nói nửa thật nửa đùa chạm đúng tử huyệt khiến Tiêu Huyền Dạ khẽ nhếch môi, ban thẳng phong hiệu Chiêu Nghi cho bạn ngay trong đêm.',
          targetNodeId: 'ch3_maid_purge',
          effects: { scheme: 7, favor: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_maid_purge',
      defaultCustomReaction:
        'Tiêu Huyền Dạ nhìn bạn hồi lâu rồi hạ chỉ phong bạn làm Thẩm Chiêu Nghi, ban ngự tại Thanh Lan Cung — đẩy bạn thẳng lên đầu sóng ngọn gió.',
    },

    ch2_graceful_decline: {
      id: 'ch2_graceful_decline',
      chapter: 2,
      chapterTitle: 'Lễ nghi như nước mùa thu',
      location: 'Hành lang điện Càn Thanh · Canh hai',
      paragraphs: [
        'Bạn không hề tỏ ra kinh sợ, chỉ khẽ nâng vạt áo cúi đầu thi lễ chuẩn mực như sách giáo huấn của nữ quan phủ Tể tướng. Giọng nói trong trẻo, thong thả vang lên giữa hành lang yên tĩnh: “Đa tạ Quý phi nương nương thương xót. Chỉ là thần nữ từ nhỏ thể chất hàn lãnh, trước khi vào cung gia mẫu đã mời lang trung kê đơn kỵ tuyệt đối hương đào tươi kẻo xung khắc dược tính. Nương nương ban ân, thần nữ không dám phụ, nhưng càng không dám để thân thể thất nghi trước long nhan. Xin phép sau buổi diện thánh sẽ tự tay dâng trà tạ lỗi tại Trường Xuân Cung.”',
        'Một lời vừa trọn hiếu đạo với gia mẫu, vừa giữ trọn tôn kính với Hoàng đế, lại nâng cao tấm lòng của Quý phi khiến Liễu thị cứng họng không thể ép uống. Đôi mắt phượng trang điểm sắc sảo của ả nheo lại trong tích tắc rồi lập tức hóa thành nụ cười dịu dàng: “Thẩm muội muội quả nhiên hiểu lễ nghĩa. Đã vậy, bổn cung nào dám làm khó.”',
        'Trong buổi diện thánh ngay sau đó, giọng nói êm ái và phong thái đoan trang của bạn khi đối đáp chuyện sách sử khiến Hoàng đế Tiêu Huyền Dạ vài lần gõ nhẹ đốt ngón tay lên án ngọc. Ngài nhìn bạn rất lâu rồi chậm rãi ném xuống một nhành hoa đào tươi: “Thẩm thị giữ lễ không rối, phong làm Chiêu Nghi.” Không quá ồn ào phô trương, nhưng đủ để các tú nữ khác phải âm thầm dè chừng.',
        'Thế nhưng ngay khi lui ra khỏi chính điện, nội giám truyền chỉ của Liễu Quý phi đã lạnh lùng thông báo nơi ở của bạn là Thanh Lan Cung — tòa cung điện nằm ở góc Tây Bắc xa điện Càn Thanh nhất, vốn bỏ trống suốt hai năm nay. Mấy vị tú nữ đứng gần khẽ trao nhau ánh nhìn thương hại: ai cũng hiểu đó là đòn dằn mặt âm thầm của chủ nhân Trường Xuân Cung.',
        'Bạn đón lấy thẻ bài gỗ đàn hương của Thanh Lan Cung, đầu ngón tay vuốt nhẹ lớp bụi mỏng mà khóe môi thoáng cong lên. Xa điện Càn Thanh đồng nghĩa với ít tai mắt hơn — đây lại chính là mảnh đất tốt nhất để bạn dựng nên thành lũy đầu tiên cho mình.',
      ],
      briefParagraphs: [
        'Nhờ lý do kỵ hương đào chặt chẽ về cả lễ lẫn tình, bạn tránh được chén trà độc mà không khiến Liễu Quý phi có cớ bắt lỗi. Trong buổi diện thánh, bạn giữ phong thái điềm đạm và được Tiêu Huyền Dạ phong làm Chiêu Nghi.',
        'Để trả đũa ngầm, Liễu Quý phi phân bạn tới Thanh Lan Cung hẻo lánh tận góc Tây Bắc — nhưng với ký ức kiếp trước, bạn biết sự vắng vẻ này lại là lá chắn hoàn hảo để âm thầm xây dựng thế lực.',
      ],
      choices: [
        {
          id: 'p2b_gift_eunuch',
          text: 'Tiện tay thưởng cho tiểu thái giám dẫn đường một chiếc túi gấm thêu tinh xảo kèm bạc vụn, khéo léo dò hỏi danh sách cung nữ vừa được điều về Thanh Lan Cung',
          nextNodeId: 'ch3_bamboo_oath',
          highlight: true,
          effects: { influence: 7, scheme: 5 },
        },
        {
          id: 'p2b_observe_palace',
          text: 'Không tỏ lộ cảm xúc, lặng lẽ ghi nhớ toàn bộ các lối rẽ, trạm gác cấm vệ và những gương mặt cung nữ có ánh mắt bất thường đang chờ sẵn trước cổng Thanh Lan Cung',
          nextNodeId: 'ch3_maid_purge',
          effects: { scheme: 7, favor: 3 },
        },
        {
          id: 'p2b_send_flower',
          text: 'Nhờ nội giám kính cẩn chuyển lại nhành hoa đào Hoàng đế ban cho đặt vào bình ngọc mang theo, cố ý để tin đồn Thánh thượng ưu ái lan nhẹ khắp hậu cung',
          nextNodeId: 'ch3_maid_purge',
          isPenaltyTrap: true,
          effects: { favor: -14, scheme: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['thuong', 'bac', 'thai giam', 'do hoi', 'cung nu'],
          response:
            'Tiểu thái giám mừng rỡ nhận thưởng, hạ giọng tiết lộ rằng quản sự vừa được điều sang Thanh Lan Cung vốn là người cũ ở bếp trà Trường Xuân Cung.',
          targetNodeId: 'ch3_bamboo_oath',
          effects: { influence: 7, scheme: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_bamboo_oath',
      defaultCustomReaction:
        'Bạn điềm tĩnh tiến về phía Thanh Lan Cung dưới ánh trăng mờ, trong lòng đã sớm vẽ xong bàn cờ ngày mai.',
    },

    ch2_emperor_offering: {
      id: 'ch2_emperor_offering',
      chapter: 2,
      chapterTitle: 'Dâng trà ngang rèm châu',
      location: 'Chính điện Càn Thanh · Canh hai',
      paragraphs: [
        'Bạn nâng niu chén trà sứ trắng bằng cả hai tay, mỉm cười rạng rỡ như hoa xuân rồi bất ngờ xoay người bước thẳng về phía rèm châu trước sự ngỡ ngàng của hàng chục đôi mắt. Giọng bạn vang vọng trong đại điện: “Quý phi nương nương dốc lòng chuẩn bị danh trà đào hoa thượng hạng, thần nữ thân phận hèn mọn sao dám hưởng trước Thánh thượng? Xin dâng chén trà thơm đầu xuân này lên bệ hạ thưởng thức trước!”',
        'Rèm châu rung lên lách cách khi bạn quỳ xuống cách long án năm bước. Phía sau lưng, tiếng hít khí lạnh khe khẽ của Liễu Quý phi không thoát khỏi tai bạn. Nếu ả dám để Hoàng đế uống chén trà có Cấm Thanh Thảo, đó là tội khi quân phạm thượng tru di cửu tộc; còn nếu ả vội vàng ngăn lại, khác nào tự thừa nhận trong trà có quỷ!',
        '“Khoan đã!” Quả nhiên, Liễu Quý phi gần như đánh mất vẻ đoan trang thường ngày, vội bước nhanh vào điện quỳ sụp xuống: “Bệ hạ, trà đào hoa tính hàn, vốn chỉ hợp thể chất nữ nhi, long thể tôn quý sao có thể dùng bừa? Hơn nữa... vừa nãy gió lớn sợ trà đã nguội, để thần thiếp sai người pha ấm Long Tỉnh mới dâng ngài!”',
        'Trên cao, Tiêu Huyền Dạ tựa khuỷu tay lên tay vịn chạm rồng, đầu ngón tay gõ nhịp chầm chậm. Ngài không nhìn Liễu Quý phi, mà ánh mắt sắc như chim ưng ghim thẳng vào đỉnh đầu bạn hồi lâu rồi bỗng bật cười khẽ — một tiếng cười lạnh lẽo mà đầy hứng thú: “Thẩm thị, gan nàng còn lớn hơn cả phụ thân nàng trên triều đấy. Giỏi lắm. Truyền chỉ: Thẩm Chiêu Nghi ứng đối nhanh nhạy, ban ngự Thanh Lan Cung, thưởng một bộ trà cụ bạch ngọc.”',
        'Khi đứng dậy lui ra, bạn chạm phải ánh mắt rực lửa căm hận của Liễu Quý phi lướt qua như lưỡi dao tẩm độc. Một bước cờ táo bạo này đã giúp bạn lập tức khắc tên vào tâm trí bậc đế vương, nhưng cũng đồng nghĩa với việc từ sáng mai, Thanh Lan Cung sẽ không có lấy một ngày yên bình.',
      ],
      briefParagraphs: [
        'Bạn táo bạo bưng thẳng chén trà độc vượt qua rèm châu dâng lên Hoàng đế Tiêu Huyền Dạ, buộc Liễu Quý phi phải cuống cuồng lao vào ngăn cản vì sợ phạm tội khi quân.',
        'Tiêu Huyền Dạ nhìn thấu màn gậy ông đập lưng ông đầy bản lĩnh ấy, bật cười lạnh phong thẳng bạn làm Chiêu Nghi — nhưng Liễu Quý phi cũng từ giây phút này xem bạn là kẻ thù không đội trời chung.',
      ],
      choices: [
        {
          id: 'p2c_bow_emperor',
          text: 'Ngẩng đầu nhìn thẳng vào mắt Tiêu Huyền Dạ một khoảnh khắc trước khi tạ ơn, để ngài thấy sự điềm tĩnh không hề run sợ trước uy quyền thiên tử',
          nextNodeId: 'ch3_maid_purge',
          highlight: true,
          effects: { favor: 7, scheme: 5 },
        },
        {
          id: 'p2c_comfort_maids',
          text: 'Lui khỏi điện liền quay sang đỡ tiểu cung nữ bưng trà đang run rẩy đứng dậy, khẽ nhắc cô bé cẩn thận giữ mạng trong Trường Xuân Cung',
          nextNodeId: 'ch3_bamboo_oath',
          effects: { influence: 8, favor: 3 },
        },
        {
          id: 'p2c_inspect_gift',
          text: 'Cung kính nhận bộ trà cụ bạch ngọc ngự ban, cố ý để đại nội tổng quản hộ tống mình về tận cửa Thanh Lan Cung nhằm thị uy với đám nô tài hai lòng',
          nextNodeId: 'ch3_maid_purge',
          isPenaltyTrap: true,
          effects: { favor: -14, influence: -8 },
        },
      ],
      customReactions: [
        {
          keywords: ['nhin', 'hoang de', 'mat', 'binh tinh'],
          response:
            'Khoảnh khắc bốn mắt giao nhau giữa ánh đèn rực rỡ, Tiêu Huyền Dạ thoáng khựng lại — ngài chưa từng thấy một tú nữ hai mươi tuổi nào sở hữu ánh nhìn sâu thẳm đến thế.',
          targetNodeId: 'ch3_maid_purge',
          effects: { favor: 7, scheme: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_maid_purge',
      defaultCustomReaction:
        'Trở về Thanh Lan Cung ngay trong đêm, bạn biết lưỡi gươm đã tuốt khỏi vỏ và trận chiến thực sự mới chỉ bắt đầu.',
    },

    // =========================================================================
    // CHƯƠNG 3 — THANH LAN CUNG & THU PHỤC THANH TRÚC (2 NHÁNH)
    // =========================================================================
    ch3_maid_purge: {
      id: 'ch3_maid_purge',
      chapter: 3,
      chapterTitle: 'Thanh lọc Thanh Lan Cung',
      location: 'Chính điện Thanh Lan Cung · Sáng hôm sau',
      paragraphs: [
        'Nắng sớm vừa rọi qua khung cửa gỗ chạm hoa lan thì không khí trong Thanh Lan Cung đã nồng nặc mùi bất ổn. Đứng đầu hàng cung nữ hành lễ là Hoa Cô Cô — một ma ma trạc bốn mươi tuổi, ánh mắt sắc lẻm lúc nào cũng lén liếc về phía hòm trang sức bạn mang từ phủ Tể tướng vào. Trong khi đó, quỳ tít ngoài bậc đá lạnh lẽo lại là một tiểu cung nữ gầy gò chừng mười sáu tuổi, mu bàn tay còn hằn rõ vết roi đỏ tấy.',
        'Bạn chậm rãi nâng chén nước súc miệng bằng trà xanh, liếc qua chiếc gối thêu uyên ương mới tinh đặt trên giường chạm. Đêm qua lúc giả vờ ngủ say, bạn đã ngửi thấy một mùi ngọt hắc rất nhẹ tỏa ra từ lớp bông nhồi bên trong — đó là bột An Thần Thảo quá liều, dùng lâu ngày sẽ khiến tinh thần mụ mị, sắc mặt tiều tụy mất hết thần thái trước mặt Hoàng đế. Và kẻ duy nhất ra vào phòng ngủ trước giờ tý chính là Hoa Cô Cô.',
        '“Hoa Cô Cô,” bạn mỉm cười hiền hòa, ra hiệu cho tất cả cung nữ cùng tiến lại gần giường, “đêm qua ta ngủ rất ngon, chiếc gối này thơm lạ lắm. Nghe nói cô cô vốn là người am hiểu hương liệu ở Nội Vụ Phủ, vậy cô cô tháo đường chỉ ra xem thử bên trong là loại hoa khô nào mà công hiệu đến thế, để ta tiện đường dâng tặng Trường Xuân Cung một đôi?”',
        'Sắc mặt Hoa Cô Cô thoáng biến đổi, nhưng ả lập tức quỳ rạp viện cớ gối đã dùng qua không tiện tháo, rồi bất ngờ chỉ tay ra ngoài bậc thềm đổ riệt cho tiểu cung nữ gầy gò kia: “Chắc chắn là con nha đầu Thanh Trúc giặt phơi cẩu thả làm ẩm mốc ruột gối! Nô tỳ lập tức lôi nó ra phạt quỳ!”',
        'Tiểu cung nữ tên Thanh Trúc cắn chặt môi đến bật máu chứ không chịu nhận tội oan, đôi mắt đen láy bướng bỉnh ánh lên tia sáng quen thuộc khiến tim bạn khẽ thắt lại. Kiếp trước, khi bạn bị đày vào lãnh cung, chính cô bé thầm lặng này từng lén ném bánh bao nóng qua khe tường giúp bạn cầm cự qua hai mùa đông khắc nghiệt — trước khi bị người của Liễu Quý phi phát hiện đánh chết ngoài giếng cạn.',
      ],
      briefParagraphs: [
        'Sáng đầu tiên tại Thanh Lan Cung, bạn phát hiện chưởng sự Hoa Cô Cô do Liễu Quý phi cài vào đã lén nhồi bột An Thần Thảo quá liều vào gối để làm suy nhược tinh thần bạn.',
        'Khi bị bạn gặng hỏi, Hoa Cô Cô vội đổ tội cho tiểu cung nữ Thanh Trúc — người từng liều mạng giúp bạn ở kiếp trước. Đã đến lúc lập uy và thu phục tâm phúc đầu tiên.',
      ],
      choices: [
        {
          id: 'p3a_expose_hoa',
          text: 'Tự tay cầm kéo rạch thẳng đường chỉ gối trước mặt mọi người, lôi ra gói bột bọc giấy dầu có dấu ấn riêng của nhà thuốc Trường Xuân Cung rồi áp giải Hoa Cô Cô lên Nội Vụ Phủ',
          nextNodeId: 'ch4_go_match',
          isPenaltyTrap: true,
          effects: { scheme: -18, influence: 4 },
        },
        {
          id: 'p3a_keep_spy',
          text: 'Mượn cớ tha tội để giữ Hoa Cô Cô ở lại nhưng giáng xuống làm tạp dịch ngoài sân, phong Thanh Trúc làm đại cung nữ cận thân và cố tình tuồn tin giả qua miệng Hoa Cô Cô',
          nextNodeId: 'ch4_ink_counsel',
          highlight: true,
          effects: { scheme: 8, influence: 4 },
        },
        {
          id: 'p3a_heal_thanhtruc',
          text: 'Đích thân lấy lọ cao trị thương gia truyền bôi lên tay Thanh Trúc trước mặt cả cung, tuyên bố từ nay Thanh Lan Cung chỉ trọng lòng trung chứ không nhìn mặt kẻ chống lưng',
          nextNodeId: 'ch4_go_match',
          effects: { influence: 8, favor: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['rach goi', 'vach tran', 'hoa co co', 'noi vu phu'],
          response:
            'Gói bột giấy dầu rơi lả tả giữa sàn gạch trước ánh mắt kinh hoàng của cả cung. Chỉ trong một buổi sáng, toàn bộ Thanh Lan Cung không còn kẻ nào dám nuôi ý hai lòng.',
          targetNodeId: 'ch4_go_match',
          effects: { scheme: 6, influence: 6 },
        },
        {
          keywords: ['thanh truc', 'tri thuong', 'thu phuc', 'tam phuc'],
          response:
            'Thanh Trúc nhìn lọ cao mát lạnh trên vết roi rướm máu, nước mắt rưng rưng dập đầu ba cái thề sống chết trung thành với bạn.',
          targetNodeId: 'ch4_ink_counsel',
          effects: { influence: 8, scheme: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_go_match',
      defaultCustomReaction:
        'Chỉ sau một buổi sáng, Thanh Lan Cung đã thay chủ đổi lòng, còn Thanh Trúc trở thành cánh tay phải đắc lực nhất bên cạnh bạn.',
    },

    ch3_bamboo_oath: {
      id: 'ch3_bamboo_oath',
      chapter: 3,
      chapterTitle: 'Lời thề dưới khóm trúc xanh',
      location: 'Hậu viện Thanh Lan Cung · Chạng vạng',
      paragraphs: [
        'Bạn không vội đánh rắn động cỏ. Suốt cả ngày đầu tiên, bạn giả vờ như một tiểu thư khuê các yếu đuối, để mặc quản sự Hoa Cô Cô sai khiến khắp Thanh Lan Cung, chỉ lặng lẽ đánh tráo chén trà tối và quan sát xem ai là người thực sự đáng tin giữa bức tường son đầy tai mắt này.',
        'Khi bóng tối phủ xuống khóm trúc xanh phía hậu viện, bạn nghe thấy tiếng nức nở rất khẽ bị kìm nén sau gốc đá thái hồ. Dưới ánh trăng non, một tiểu cung nữ nhỏ nhắn đang cắn răng tự rửa vết bầm tím trên cổ tay bằng nước giếng lạnh ngắt. Nhận ra dáng vẻ gầy gò kiên cường ấy, sống mũi bạn chợt cay cay — đó là Thanh Trúc, cô bé từng chia nửa chiếc bánh khô cho bạn giữa mùa đông lãnh cung ở kiếp trước.',
        'Bạn bước tới, đặt lọ cao bạch ngọc mát lạnh vào lòng bàn tay lạnh cóng của cô bé. Thanh Trúc giật mình ngẩng lên, ánh mắt vừa cảnh giác vừa bất ngờ: “Nô tỳ... nô tỳ chỉ lỡ làm đổ nước sôi khi Hoa Cô Cô bảo lén trộn thuốc vào nước tắm của nương nương nên bị đánh. Nương nương, xin người cẩn thận, nước tắm tối nay có mùi rất lạ!”',
        'Thì ra ngay cả ở kiếp này, tấm lòng ngay thẳng của cô bé vẫn không hề thay đổi. Bạn khẽ ngồi xuống ngang tầm mắt Thanh Trúc, hạ giọng kể rõ thân phận của Hoa Cô Cô và nhẹ nhàng hỏi về gia cảnh của em. Đôi mắt Thanh Trúc đỏ hoe: cha em vốn là một viên thư lại nhỏ ở kho lương phủ Bắc Bình, hai năm trước vì phát hiện sổ sách sai lệch nên bị vu oan tham ô rồi mất mạng trong ngục — kẻ ký lệnh bắt người năm đó chính là thuộc hạ của Trấn Quốc Công Liễu Hoằng!',
        'Một sợi dây định mệnh vừa khít nối liền hậu cung với tiền triều. Bạn nắm lấy bàn tay nhỏ bé đang run lên vì phẫn hận của Thanh Trúc: “Từ đêm nay, em theo ta. Ta không chỉ giúp em sống yên ổn trong cung này, mà còn cùng em đòi lại công bằng cho phụ thân em.” Dưới rặng trúc xào xạc gió đêm, Thanh Trúc dập đầu ba cái không một tiếng động — và từ giây phút ấy, bạn có được người tâm phúc trung thành nhất chốn tử cấm thành.',
      ],
      briefParagraphs: [
        'Giả vờ nhu nhược để ru ngủ nội gián Hoa Cô Cô, bạn lặng lẽ ra hậu viện trị thương cho tiểu cung nữ Thanh Trúc — người vừa liều mình làm đổ chậu nước tắm bị hạ dược định hãm hại bạn.',
        'Qua lời Thanh Trúc, bạn phát hiện cha cô bé từng là thư lại kho lương bị phe Trấn Quốc Công Liễu Hoằng vu oan hại chết. Hai chủ tớ lập lời thề dưới khóm trúc xanh, biến Thanh Lan Cung thành căn cứ bí mật đầu tiên.',
      ],
      choices: [
        {
          id: 'p3b_double_agent',
          text: 'Dặn Thanh Trúc giữ kín thân phận, cố ý để Hoa Cô Cô thấy bạn mệt mỏi ho khan nhằm tuồn tin giả rằng bạn đã trúng kế về Trường Xuân Cung',
          nextNodeId: 'ch4_ink_counsel',
          highlight: true,
          effects: { scheme: 7, influence: 5 },
        },
        {
          id: 'p3b_record_clue',
          text: 'Yêu cầu Thanh Trúc ghi chép lại mọi tên quan lại và ký hiệu kho lương năm xưa cha cô bé từng nhắc tới, cất kỹ vào hộp gỗ hai đáy',
          nextNodeId: 'ch4_ink_counsel',
          effects: { scheme: 6, favor: 3, influence: 4 },
        },
        {
          id: 'p3b_promote_openly',
          text: 'Sáng hôm sau bất ngờ thăng Thanh Trúc làm đại cung nữ quản việc trà nước, đồng thời dùng chứng cứ thuốc lạ ép Hoa Cô Cô phải đổi phe hoặc chịu tội',
          nextNodeId: 'ch4_go_match',
          isPenaltyTrap: true,
          effects: { scheme: -18, favor: -6 },
        },
      ],
      customReactions: [
        {
          keywords: ['tin gia', 'gia benh', 'hoa co co', 'ke'],
          response:
            'Kế tương kế tựu kế hoàn mỹ đến mức hai ngày sau Liễu Quý phi vẫn đắc ý tưởng bạn đã bị thuốc làm cho hao mòn nhan sắc.',
          targetNodeId: 'ch4_ink_counsel',
          effects: { scheme: 7, influence: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_ink_counsel',
      defaultCustomReaction:
        'Thanh Trúc lau khô nước mắt, ánh nhìn trở nên kiên định lạ thường — bóng tối Thanh Lan Cung nay đã có ngọn đèn đầu tiên.',
    },

    // =========================================================================
    // CHƯƠNG 4 — ĐÊM CHẦU MỰC TẠI NGỰ THƯ PHÒNG (2 NHÁNH)
    // =========================================================================
    ch4_go_match: {
      id: 'ch4_go_match',
      chapter: 4,
      chapterTitle: 'Ván cờ vây nơi Ngự Thư Phòng',
      location: 'Ngự Thư Phòng · Canh ba, ba ngày sau nhập cung',
      paragraphs: [
        'Mưa phùn lất phất bên ngoài cửa sổ chạm hoa văn mây cuộn. Đêm thứ ba sau khi nhập cung, tổng quản thái giám Tào Công Công đích thân mang đèn lồng tới truyền khẩu dụ: Hoàng đế triệu Thẩm Chiêu Nghi vào Ngự Thư Phòng chầu mực. Tin tức này vừa truyền ra, ánh đèn bên Trường Xuân Cung lập tức sáng rực suốt đêm không tắt.',
        'Trong Ngự Thư Phòng nồng nàn mùi mực Tùng Yên và gỗ tử đàn. Tiêu Huyền Dạ không mặc long bào nặng nề mà chỉ khoác trường bào màu mực thêu rồng ẩn, mái tóc đen buộc gọn bằng trâm ngọc trắng. Trước mặt ngài không phải tấu chương mà là một bàn cờ vây bằng đá vân mây đang rơi vào thế giằng co hiểm hóc — quân đen dày đặc vây kín bốn góc, còn mấy quân trắng giữa bàn trông như chỉ mành treo chuông.',
        'Ngài không bảo bạn mài mực ngay, mà đẩy hộp cờ quân trắng sang phía bạn, giọng nói trầm ấm nhưng ẩn giấu lưỡi dao thử lòng: “Thẩm Chiêu Nghi, phụ thân nàng làm Tể tướng mười năm, nắm nửa triều văn quan; còn nàng mới nhập cung ba ngày đã dọn sạch tai mắt trong Thanh Lan Cung, lại khiến Liễu Quý phi ăn quả đắng ngay đêm tuyển tú. Ngồi xuống đi. Đi một nước cho trẫm xem — nàng muốn ân sủng của trẫm, hay nàng chỉ đang thay nhà họ Thẩm dò đường trong hậu cung?”',
        'Tiếng mưa gõ lách tách lên mái ngói như đếm từng nhịp tim. Bạn nhìn kỹ thế cờ trên bàn: quân đen tựa như thế lực ngoại thích họ Liễu và các lão thần lâu năm đang bóp nghẹt quyền lực hoàng đế, còn quân trắng lẻ loi giữa bàn chính là bản thân Tiêu Huyền Dạ — vị quân vương trẻ tuổi mới đăng cơ ba năm, mang tiếng đa nghi tàn nhẫn nhưng thực chất cô độc giữa vòng vây lang sói.',
        'Đầu ngón tay bạn chạm vào quân cờ bằng bạch ngọc lạnh buốt. Một lời giả dối tâng bốc sẽ lập tức khiến ngài chán ghét đẩy ra xa; còn nói quá thẳng lại dễ phạm kỵ húy quân thần. Đây chính là lần đầu tiên hai người thật sự đo độ sâu tâm cơ của nhau.',
      ],
      briefParagraphs: [
        'Đêm thứ ba nhập cung, Tiêu Huyền Dạ triệu bạn vào Ngự Thư Phòng chầu mực trước một bàn cờ vây đang bị quân đen vây khốn.',
        'Hoàng đế thẳng thừng chất vấn xem bạn muốn ân sủng hay đang làm tai mắt cho phủ Tể tướng. Nhìn thế cờ cô độc của ngài, bạn hiểu câu trả lời đêm nay sẽ định đoạt vị trí của mình trong lòng bậc đế vương.',
      ],
      choices: [
        {
          id: 'p4a_cut_center',
          text: 'Đặt quân trắng phá thẳng mắt sống giữa vòng vây đen, đáp thẳng thắn: “Thần thiếp vừa muốn bảo vệ phủ Tể tướng, vừa không đành lòng nhìn bệ hạ đánh ván cờ này một mình”',
          nextNodeId: 'ch5_phoenix_garden',
          highlight: true,
          effects: { favor: 8, scheme: 5 },
        },
        {
          id: 'p4a_sacrifice_edge',
          text: 'Cố ý bỏ một góc cờ nhỏ để đổi lấy đại thế toàn cục, ung dung nói: “Quân cờ biết bỏ lợi nhỏ mới giữ được giang sơn — nhà họ Thẩm trung với Đại Cảnh, không phải phe đảng”',
          nextNodeId: 'ch5_phoenix_garden',
          effects: { scheme: 8, favor: 4 },
        },
        {
          id: 'p4a_humble_tea',
          text: 'Đặt quân cờ xuống một nước hòa hoãn rồi cúi đầu dâng chén trà ấm: “Phận nữ nhi không dám bàn triều chính, chỉ mong Ngự Thư Phòng bớt đi vài phần lạnh lẽo lúc canh khuya”',
          nextNodeId: 'ch5_phoenix_garden',
          isPenaltyTrap: true,
          effects: { favor: -16, scheme: -8 },
        },
      ],
      customReactions: [
        {
          keywords: ['mot minh', 'co doc', 'bao ve', 'thang than', 'pha vay'],
          response:
            'Đôi mắt phượng sâu thẳm của Tiêu Huyền Dạ thoáng dao động khi thấy nước cờ phá vây sắc bén ấy. Hồi lâu sau, ngài khẽ cười: “Nàng đúng là kẻ đầu tiên dám nói trẫm cô độc.”',
          targetNodeId: 'ch5_phoenix_garden',
          effects: { favor: 8, scheme: 5 },
        },
        {
          keywords: ['giang son', 'trung', 'bo loi nho', 'the co'],
          response:
            'Tiêu Huyền Dạ gật nhẹ đầu, đầu ngón tay đặt lên quân cờ bạn vừa đánh: “Tâm thế ấy không giống khuê nữ tầm thường. Để trẫm xem nàng giữ được sự tỉnh táo này bao lâu.”',
          targetNodeId: 'ch5_phoenix_garden',
          effects: { scheme: 8, favor: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_phoenix_garden',
      defaultCustomReaction:
        'Canh tư tan chầu mực, Tiêu Huyền Dạ đích thân khoác thêm chiếc áo choàng lông cáo lên vai bạn giữa mưa xuân — một cử chỉ đủ khiến cả hậu cung chấn động.',
    },

    ch4_ink_counsel: {
      id: 'ch4_ink_counsel',
      chapter: 4,
      chapterTitle: 'Ánh nến trên tấu chương biên ải',
      location: 'Ngự Thư Phòng · Canh ba',
      paragraphs: [
        'Bầu không khí trong Ngự Thư Phòng đặc quánh hương trầm và hơi lạnh của đêm xuân. Hoàng đế Tiêu Huyền Dạ triệu bạn đến chầu mực nhưng suốt nửa canh giờ chỉ lặng lẽ phê duyệt từng chồng tấu chương cao quá đầu, dường như hoàn toàn quên mất sự hiện diện của một vị Chiêu Nghi mới nhập cung.',
        'Bạn kiên nhẫn xoay thỏi mực cổ trên nghiên đá Đoan Khê, cổ tay uyển chuyển không phát ra lấy một tiếng động thừa. Nhưng khóe mắt bạn vô tình lướt qua bản đồ vận lương biên ải miền Bắc đang trải rộng góc án thư — nơi ba tuyến đường kho lương đều được đánh dấu son đỏ bởi Trấn Quốc Công Liễu Hoằng. Ký ức về lời Thanh Trúc kể dưới khóm trúc và ký ức trận đại bại thiếu lương năm Cảnh Hòa thứ năm kiếp trước lập tức va vào nhau chói lòa.',
        'Đúng lúc Tiêu Huyền Dạ ngừng bút xoa nhẹ vầng trán nhíu chặt vì mệt mỏi, ánh mắt sắc lạnh của ngài chợt bắt gặp tầm nhìn của bạn đang dừng trên bản đồ phương Bắc. “Hậu cung không được can dự triều chính,” giọng ngài hạ thấp như tiếng sấm rền xa, “nhưng trẫm lại tò mò — con gái Tể tướng nhìn thấy điều gì trên tấm bản đồ này mà hơi thở vừa khựng lại nửa nhịp?”',
        'Ánh nến lay động hắt bóng hai người dài ra trên vách gỗ tử đàn. Bạn nhận ra sau vẻ ngoài tàn nhẫn lạnh lùng ấy là một vị quân vương đã thức trắng nhiều đêm liền vì nỗi lo biên ải và sự bức bách của phe ngoại thích. Ngài đang cố ý để bản đồ ở đó — vừa là một cái bẫy thử lòng, vừa là một tiếng thở dài không biết chia sẻ cùng ai.',
        'Bạn đặt thỏi mực xuống nghiên đá, hai tay khẽ lồng trong tay áo. Trả lời thế nào để vừa không phạm tội can chính, vừa gieo hạt giống hoài nghi đầu tiên vào vụ quân lương của nhà họ Liễu?',
      ],
      briefParagraphs: [
        'Được triệu vào Ngự Thư Phòng chầu mực lúc canh ba, bạn vô tình nhìn thấy bản đồ vận lương biên ải do Trấn Quốc Công Liễu Hoằng phụ trách — trùng khớp với manh mối cha Thanh Trúc để lại và thảm họa kiếp trước.',
        'Tiêu Huyền Dạ tinh mắt nhận ra ánh nhìn của bạn liền lạnh giọng thử lòng. Đây là cơ hội hiếm có để vừa chạm tới nỗi lo sâu kín của bậc đế vương, vừa gieo mũi tên đầu tiên nhắm vào ngoại thích.',
      ],
      choices: [
        {
          id: 'p4b_granary_hint',
          text: 'Mượn chuyện nội trợ khéo léo ví von: “Thần thiếp không hiểu binh pháp, chỉ biết gạo mới thu hoạch ở Bắc Bình nếu đi đường thủy mùa mưa rất dễ mốc hỏng nếu kho trạm không được kiểm tra chéo”',
          nextNodeId: 'ch5_phoenix_garden',
          highlight: true,
          effects: { scheme: 8, favor: 5 },
        },
        {
          id: 'p4b_comfort_ruler',
          text: 'Bước tới rót một chén trà hoa cúc ấm đặt cạnh nghiên mực, khẽ nói: “Bệ hạ lo cho ba vạn tướng sĩ ngoài ải, nhưng cũng xin giữ lấy long thể kẻo kẻ gian trong triều đắc ý”',
          nextNodeId: 'ch5_phoenix_garden',
          effects: { favor: 8, influence: 4 },
        },
        {
          id: 'p4b_stay_cautious',
          text: 'Quỳ xuống nhận lỗi thất lễ rồi nhắc nhẹ rằng Hoàng hậu nương nương ở Phượng Nghi Cung xưa nay am hiểu việc tề gia, cầu xin ngày mai được qua vấn an học hỏi quy củ',
          nextNodeId: 'ch5_phoenix_garden',
          isPenaltyTrap: true,
          effects: { favor: -16, influence: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['gao', 'luong', 'moc', 'kiem tra', 'duong thuy'],
          response:
            'Bàn tay cầm bút chu sa của Tiêu Huyền Dạ khựng lại trên không trung. Ngài ngẩng lên nhìn bạn thật sâu, ánh mắt lần đầu tiên ánh lên tia tán thưởng khó giấu.',
          targetNodeId: 'ch5_phoenix_garden',
          effects: { scheme: 8, favor: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_phoenix_garden',
      defaultCustomReaction:
        'Rời khỏi Ngự Thư Phòng khi sương đêm đã đặc quánh, bạn biết hạt giống đầu tiên đã rơi đúng vào mảnh đất màu mỡ nhất.',
    },

    // =========================================================================
    // CHƯƠNG 5 — ACT I MIDPOINT: PHƯỢNG NGHI CUNG & LỆNH BÀI ÁM VỆ
    // =========================================================================
    ch5_phoenix_garden: {
      id: 'ch5_phoenix_garden',
      chapter: 5,
      chapterTitle: 'Hương trầm trong vườn mai Phượng Nghi',
      location: 'Vườn mai Phượng Nghi Cung · Buổi sớm mù sương',
      paragraphs: [
        'Sáng sớm mù sương, khi hầu hết các phi tần còn đang chen chúc bên Trường Xuân Cung nịnh bợ Liễu Quý phi, bạn lại cùng Thanh Trúc xách một giỏ mơ xanh ướp mật đi về phía Phượng Nghi Cung vắng lặng. Bậc thềm ngọc ở chính cung phủ đầy cánh mai trắng rụng chưa kịp quét, tỏa ra vẻ tiêu điều lạnh lẽo đến xót xa. Kiếp trước, chính vì bạn nghe lời xúi giục tránh xa Hoàng hậu mang bệnh nên cả hai lần lượt bị Liễu thị bẻ gãy từng người một.',
        'Trong chính điện đóng kín cửa sổ, Tống Hoàng hậu tựa mình trên trường kỷ, khuôn mặt thanh tú tái nhợt như giấy tuyên, thỉnh thoảng lại ho khan từng cơn nặng nhọc. Giữa phòng, một chiếc lư đồng chạm hình phượng hoàng đang tỏa ra làn khói xanh mảnh mai mang mùi hương ngọt dịu lạ thường. Bà nhìn bạn qua lớp màn lụa mỏng, giọng nói yếu ớt mà vẫn giữ cốt cách mẫu nghi: “Thẩm Chiêu Nghi mới được Thánh sủng, không đi Trường Xuân Cung mà lại tới chốn lạnh lẽo này làm gì?”',
        'Bạn không vội trả lời, chỉ xin phép bước lại gần lư hương, khẽ dùng chiếc kẹp bạc gẩy lên một mẩu trầm đen nhỏ còn chưa cháy hết rồi đặt vào đĩa nước trà trong. Tức thì, mặt nước nổi lên một lớp váng màu tím nhạt! Bạn quỳ xuống dâng lên phương thuốc giải độc mãn tính đã chép sẵn từ đêm qua: “Khởi bẩm Hoàng hậu nương nương, trong Tuyết Long Hương ngài dùng suốt ba năm nay bị kẻ gian nghiền trộn thêm nhựa hoa Mạn Đà La khô. Mỗi ngày một chút không đủ làm Thái y bắt ra mạch độc, nhưng ba năm cộng dồn đủ khiến tâm mạch suy kiệt, không thể thụ thai và dần mất quyền chưởng quản lục cung.”',
        'Không gian trong Phượng Nghi Cung như đông đặc lại. Tống Hoàng hậu bật thẳng người dậy, vén mạnh bức màn lụa ra, đôi mắt từng u ám bỗng sáng rực như lưỡi kiếm vừa tuốt khỏi vỏ! Ba năm qua bà cứ tưởng mình thực sự bệnh nặng vô phương cứu chữa, cam chịu giao dần ấn quản lý hậu cung vào tay Liễu Quý phi — nào ngờ tất cả chỉ là một màn đầu độc tinh vi ngay dưới mũi mình.',
        'Hồi lâu sau, Tống Hoàng hậu chậm rãi nắm lấy đôi tay bạn, bàn tay bà vẫn còn lạnh nhưng lực siết lại kiên quyết đến kinh người. Bà rút từ dưới đệm gấm ra một miếng lệnh bài bằng hắc ngọc chạm hình chim phượng đang tung cánh: “Thẩm muội muội, ân cứu mạng này bổn cung khắc cốt ghi tâm. Đầu hạ sắp tới Thái hậu sẽ tổ chức hội thưởng hoa — Liễu thị chắc chắn sẽ mượn cơ hội đó diệt trừ muội trước khi muội kịp lớn mạnh. Cầm lấy lệnh bài này: tuy bổn cung bị cô lập, nhưng một đội ám vệ trung thành năm xưa của phủ họ Tống vẫn còn ẩn mình quanh hoàng thành. Từ hôm nay, Phượng Nghi Cung và Thanh Lan Cung cùng chung một chiến tuyến!”',
      ],
      briefParagraphs: [
        'Thay vì tới nịnh bợ Trường Xuân Cung, bạn tìm đến thăm Tống Hoàng hậu đang mang bệnh bị cô lập và vạch trần lư trầm Tuyết Long Hương suốt ba năm qua bị trộn nhựa Mạn Đà La gây suy nhược mãn tính.',
        'Bừng tỉnh khỏi màn đầu độc tinh vi của Liễu Quý phi, Tống Hoàng hậu cảm kích trao cho bạn lệnh bài phượng hoàng hắc ngọc — chìa khóa điều động đội ám vệ bí mật để đón đầu âm mưu của Liễu thị tại hội thưởng hoa đầu hạ.',
      ],
      choices: [
        {
          id: 'p5_trap_thanhlan',
          text: 'Dùng lệnh bài phượng hoàng cho ám vệ bí mật canh gác ngay bên ngoài Thanh Lan Cung — đón lõng kẻ Liễu Quý phi phái tới giấu vật cấm trước hội thưởng hoa',
          nextNodeId: 'ch6_curse_doll',
          highlight: true,
          effects: { scheme: 7, influence: 5 },
        },
        {
          id: 'p5_banquet_plan',
          text: 'Nhờ Hoàng hậu âm thầm chỉnh lại thứ tự tiết mục tại hội thưởng hoa đầu hạ, chuẩn bị một màn tài nghệ đánh thẳng vào tính hiếu thắng của Liễu Quý phi trước mặt Thái hậu',
          nextNodeId: 'ch6_flower_banquet',
          effects: { favor: 6, scheme: 6 },
        },
        {
          id: 'p5_visit_dowager',
          text: 'Xin Hoàng hậu cho mượn bộ kinh Phật chép tay cổ và phương trà an thần, đích thân tới Từ Ninh Cung bái kiến Thái hậu trước để xây dựng tấm khiên vững chắc',
          nextNodeId: 'ch6_tuni_temple',
          effects: { influence: 8, favor: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['am ve', 'canh gac', 'thanh lan cung', 'don long', 'vat cam'],
          response:
            'Ám vệ Phượng Nghi Cung lập tức lặng lẽ giăng lưới quanh Thanh Lan Cung — chỉ hai đêm sau đã tóm gọn cái bóng đen lẻn vào phòng ngủ của bạn.',
          targetNodeId: 'ch6_curse_doll',
          effects: { scheme: 7, influence: 5 },
        },
        {
          keywords: ['thai hau', 'tu ninh cung', 'kinh phat', 'bau vat'],
          response:
            'Tống Hoàng hậu gật đầu khen ngợi: “Đánh vào lòng kính Phật của Thái hậu trước khi bão tới — muội quả thực tính xa hơn bổn cung nhiều bước.”',
          targetNodeId: 'ch6_tuni_temple',
          effects: { influence: 8, favor: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_curse_doll',
      defaultCustomReaction:
        'Nắm chặt miếng lệnh bài hắc ngọc ấm nóng trong tay áo, bạn bước ra khỏi vườn mai — từ giây phút này, bạn không còn đơn độc chống lại cả hậu cung nữa.',
    },

    // =========================================================================
    // CHƯƠNG 6 — HỘI THƯỞNG HOA ĐẦU HẠ & BẪY BÚP BÊ NGUYỀN RỦA (3 NHÁNH)
    // =========================================================================
    ch6_curse_doll: {
      id: 'ch6_curse_doll',
      chapter: 6,
      chapterTitle: 'Con rối gỗ đào dưới gối gấm',
      location: 'Thanh Lan Cung · Giữa buổi yến thưởng hoa đầu hạ',
      paragraphs: [
        'Hội thưởng hoa đầu hạ tại Ngự Hoa Viên vừa khai tiệc chưa đầy hai tuần trà thì một tiểu thái giám hớt hải chạy tới quỳ sụp trước ghế phượng của Thái hậu, gào lên rằng vừa thấy cung nữ Thanh Lan Cung lén chôn thứ tà vật gần hồ sen. Lập tức, Liễu Quý phi giả vờ kinh hãi đứng phắt dậy: “Yểm bùa trong hoàng cung là tội đại nghịch bất đạo! Xin Thái hậu đích thân dẫn chư vị tỷ muội tới Thanh Lan Cung lục soát cho rõ thực hư, tránh oan uổng Thẩm muội muội!”',
        'Thái hậu nhíu mày đầy vẻ nghiêm nghị, Tiêu Huyền Dạ cũng vừa bãi triều bước tới với sắc mặt lạnh băng. Cả đoàn người rầm rộ kéo vào Thanh Lan Cung. Chỉ mới bước vào nội thất, ma ma thân tín của Liễu Quý phi đã như thuộc đường từ trước, xông thẳng tới lật tung chiếc gối gấm trên giường bạn rồi kêu thét lên: “Thưa Thái hậu, tìm thấy rồi! Một túi vải đỏ khâu kín đặt ngay dưới gối!”',
        'Liễu Quý phi che miệng, đáy mắt không giấu nổi tia đắc ý tàn độc: “Trời đất ơi, nghe nói thứ tà thuật dùng búp bê gỗ đào khắc bát tự Hoàng đế cắm kim bạc chính là bọc trong vải đỏ như thế này! Thẩm Chiêu Nghi, ngươi còn gì để chối cãi không?”',
        'Bạn vẫn đứng thẳng lưng, nụ cười trên môi thanh thản đến lạ kỳ: “Quý phi nương nương chưa mở túi vải mà đã biết rõ bên trong có búp bê gỗ đào khắc bát tự và kim bạc, thật khiến thần thiếp bội phục tài tiên tri. Xin Thái hậu cứ sai người mở ra ngay tại đây.”',
        'Lão ma ma run tay cắt chỉ chiếc túi vải đỏ — và cả căn phòng bỗng chìm vào sự im lặng đến nghẹt thở. Bên trong hoàn toàn không có con rối nguyền rủa nào, mà chỉ có một nắm thảo dược an thần quý hiếm cùng tấm lụa vàng chép tay bài kinh Dược Sư cầu chúc Thái hậu trường thọ, phía dưới còn đóng dấu chu sa của Tống Hoàng hậu! Hóa ra đêm qua ám vệ Phượng Nghi Cung đã bắt sống kẻ đột nhập giấu búp bê, để bạn ung dung đánh tráo ngay trước mũi Trường Xuân Cung — và đẩy ngược mũi dao hoài nghi sang chính kẻ “biết quá rõ” thứ đáng lẽ phải nằm trong túi!',
      ],
      briefParagraphs: [
        'Giữa hội thưởng hoa, Liễu Quý phi dẫn Thái hậu và Hoàng đế ập vào lục soát Thanh Lan Cung, chắc mẩm sẽ lôi ra con rối gỗ đào nguyền rủa Hoàng đế dưới gối bạn.',
        'Nhờ ám vệ đánh tráo từ đêm trước, chiếc túi vải đỏ mở ra chỉ toàn kinh Phật cầu phúc cho Thái hậu — còn câu nói lỡ miệng miêu tả chính xác con rối chưa từng thấy của Liễu Quý phi lập tức khiến cả Thái hậu lẫn Hoàng đế sầm mặt nghi ngờ.',
      ],
      choices: [
        {
          id: 'p6a_bring_culprit',
          text: 'Ra hiệu cho Thanh Trúc áp giải tên tiểu thái giám đột nhập đêm qua cùng chính con rối gỗ đào thật bị tịch thu ra đối chất, dồn Liễu Quý phi vào chân tường',
          nextNodeId: 'ch7_father_letter',
          isPenaltyTrap: true,
          effects: { favor: -15, scheme: -10 },
        },
        {
          id: 'p6a_forgive_gracefully',
          text: 'Chủ động quỳ xuống xin Thái hậu bỏ qua sự nhầm lẫn của Quý phi để giữ hòa khí hội thưởng hoa — thu trọn hảo cảm của Thái hậu trong khi vẫn để Hoàng đế ghi hận Liễu thị',
          nextNodeId: 'ch7_granary_trail',
          highlight: true,
          effects: { influence: 8, favor: 5 },
        },
        {
          id: 'p6a_ask_reward',
          text: 'Nhân lúc Thái hậu cảm động trước bài kinh chép tay, xin ân chuẩn cho phép người nhà phủ Tể tướng gửi trà thảo dược quê nhà vào cung mỗi tháng một lần',
          nextNodeId: 'ch7_father_letter',
          effects: { scheme: 6, influence: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['doi chat', 'bat song', 'con roi', 'vach mat'],
          response:
            'Tên thái giám bị trói gô lập tức khai nhận nhận bạc từ người của Trường Xuân Cung. Thái hậu giận dữ phạt Liễu Quý phi chép kinh sám hối nửa tháng và tước bớt quyền lục cung.',
          targetNodeId: 'ch7_father_letter',
          effects: { scheme: 7, favor: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_father_letter',
      defaultCustomReaction:
        'Trận đòn vu oan sụp đổ thảm hại khiến uy thế của Liễu Quý phi lung lay dữ dội, còn tên tuổi Thẩm Chiêu Nghi vang khắp lục cung.',
    },

    ch6_flower_banquet: {
      id: 'ch6_flower_banquet',
      chapter: 6,
      chapterTitle: 'Khúc đàn phá trận tại Ngự Hoa Viên',
      location: 'Đình Thưởng Hoa Ngự Hoa Viên · Đầu hạ',
      paragraphs: [
        'Hội thưởng hoa đầu hạ rực rỡ sắc hải đường và thược dược. Thái hậu ngồi trên chủ vị, bên cạnh là Tiêu Huyền Dạ và Tống Hoàng hậu vừa dần hồi phục sắc mặt. Theo đúng kế hoạch của Liễu Quý phi, ngay sau màn ca múa khai tiệc, ả sẽ mượn cớ đi thay y phục để cho người lén giấu búp bê yểm bùa vào Thanh Lan Cung rồi dựng màn kịch lục soát bất ngờ.',
        'Thế nhưng ngay khi Liễu Quý phi vừa định đứng dậy rời tiệc, Tống Hoàng hậu đã mỉm cười ra hiệu đổi thứ tự tiết mục, mời Thẩm Chiêu Nghi lên dâng khúc đàn cổ cầm “Hải Đường Dạ Vũ” trước. Bạn thong thả ngồi sau cây đàn thất huyền, đầu ngón tay mảnh mai lướt trên dây tơ: tiếng đàn lúc đầu trong trẻo như mưa rơi trên lá, nhưng đến đoạn cao trào bỗng chuyển sang âm điệu dồn dập sắc bén tựa tiếng binh đao vạch trần bóng tối.',
        'Vừa dứt khúc đàn, giữa tiếng vỗ tay tán thưởng của Thái hậu, bạn ung dung ứng khẩu bốn câu thơ vịnh hoa hải đường — trong đó có hai câu ẩn ý sắc như dao: “Tường son đâu dễ che hồn quỷ / Gỗ đào nào thắng nổi lòng ngay”. Sắc mặt Liễu Quý phi tức thì biến sắc vì tưởng mật kế đã bị lộ, vội vàng ra hiệu sai tâm phúc đốt cháy giai đoạn, lập tức hô hoán tố cáo bạn dùng thuật yểm bùa ngay giữa đình!',
        'Nhưng chính sự hấp tấp ấy lại là cái bẫy bạn giăng sẵn. Bởi vì Liễu Quý phi bị giữ chân tại tiệc sớm hơn nửa canh giờ, tên tay sai của ả còn chưa kịp bỏ con rối vào Thanh Lan Cung — trái lại, hắn vừa bị ám vệ Phượng Nghi Cung bắt quả tang đang ôm khư khư con rối gỗ đào ngay sát bờ tường ngoài hậu viện!',
        'Khi cấm vệ quân áp giải kẻ lạ mặt cùng tang vật vào giữa đình Thưởng Hoa trước mặt Thái hậu và Hoàng đế, tiếng nhạc ngừng bặt. Liễu Quý phi đứng chết trân giữa nắng hạ, đôi tay run lên trong ống tay áo gấm khi nhận ra mình vừa bị một khúc đàn của thứ nữ phủ Tể tướng dắt mũi hoàn hảo.',
      ],
      briefParagraphs: [
        'Nhờ Hoàng hậu đổi thứ tự tiết mục, bạn dâng khúc đàn và bài thơ ẩn ý khiến Liễu Quý phi hoảng loạn tưởng kế hoạch lộ tẩy nên vội vàng hô hoán lục soát Thanh Lan Cung quá sớm.',
        'Tay sai của ả chưa kịp giấu vật chứng đã bị ám vệ bắt quả tang ngay ngoài bờ tường cùng con rối gỗ đào trên tay, khiến màn vu oan nổ tung ngay trước mặt Thái hậu và Tiêu Huyền Dạ.',
      ],
      choices: [
        {
          id: 'p6b_emperor_praise',
          text: 'Cúi đầu hành lễ nhìn về phía Tiêu Huyền Dạ: “Thần thiếp đàn khúc này chỉ mong Ngự Hoa Viên luôn giữ được vẻ thanh tịnh, không vẩn bụi bẩn tà thuật”',
          nextNodeId: 'ch7_father_letter',
          highlight: true,
          effects: { favor: 9, influence: 3 },
        },
        {
          id: 'p6b_shield_empress',
          text: 'Khéo léo quy công bắt gian cho sự anh minh và chu toàn của Tống Hoàng hậu, giúp chính cung lấy lại một phần quyền chưởng quản lục cung ngay trước mặt Thái hậu',
          nextNodeId: 'ch7_granary_trail',
          effects: { influence: 8, scheme: 5 },
        },
        {
          id: 'p6b_trace_wood',
          text: 'Chậm rãi chỉ ra thớ gỗ đào đỏ trên con rối là loại gỗ tiến cống từ phương Bắc, vốn chỉ có trong kho phủ ngoại thích — gieo nghi ngờ thẳng tới Trấn Quốc Công',
          nextNodeId: 'ch7_granary_trail',
          isPenaltyTrap: true,
          effects: { scheme: -18, favor: -8 },
        },
      ],
      customReactions: [
        {
          keywords: ['hoang hau', 'cong', 'chinh cung', 'quyen'],
          response:
            'Thái hậu hài lòng gật đầu, lập tức phục hồi một nửa quyền quản lý nội vụ cho Phượng Nghi Cung. Tống Hoàng hậu nhìn bạn bằng ánh mắt vừa cảm kích vừa nể phục.',
          targetNodeId: 'ch7_granary_trail',
          effects: { influence: 8, scheme: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_granary_trail',
      defaultCustomReaction:
        'Khúc đàn đầu hạ đã bẻ gãy hoàn toàn đòn đánh ác hiểm của Liễu Quý phi — nhưng bạn biết kẻ bị thương nặng nhất luôn phản công điên cuồng nhất.',
    },

    ch6_tuni_temple: {
      id: 'ch6_tuni_temple',
      chapter: 6,
      chapterTitle: 'Hương khói Từ Ninh Cung',
      location: 'Phật đường Từ Ninh Cung · Sáng sớm đầu hạ',
      paragraphs: [
        'Một canh giờ trước khi hội thưởng hoa khai mạc, bạn không chọn trang điểm lộng lẫy mà khoác bộ cung trang màu nguyệt bạch thanh nhã, một mình bước vào Phật đường tĩnh lặng của Từ Ninh Cung. Khói trầm nhẹ nhàng cuộn quanh tượng Quan Âm bạch ngọc. Thái hậu đang nhắm mắt lần tràng hạt, vầng trán hơi nhăn lại vì cơn đau đầu kinh niên mỗi khi trời chuyển hạ.',
        'Bạn nhẹ nhàng dâng lên bộ kinh cổ mượn từ Phượng Nghi Cung cùng ấm trà cúc tuyết pha thêm vài lát bạch chỉ. Vừa ngửi thấy mùi trà thanh mát, Thái hậu mở mắt đánh giá bạn thật kỹ: “Con gái nhà họ Thẩm quả nhiên khác với đám tiểu cô nương chỉ biết tranh sắc ở Ngự Hoa Viên. Nói ai gia nghe, sáng sớm đã tới đây, con cầu điều gì?”',
        'Bạn quỳ thẳng lưng trên bồ đoàn, giọng điềm tĩnh không hề giấu giếm: “Thần thiếp không cầu ân sủng, chỉ cầu Thái hậu chứng giám một chữ Công Bằng. Hôm nay hội thưởng hoa đông người tạp nham, nếu chẳng may có kẻ lợi dụng tà thuật hãm hại nhau làm vấy bẩn chốn cung cấm, xin Thái hậu đừng vội tin lời một phía mà hãy sai ma ma thân tín bên người tự mình kiểm tra trước.”',
        'Ánh mắt lão luyện của bậc mẫu nghi tiền triều chợt lóe sáng. Thái hậu sống qua hai đời đế vương, chỉ nghe nửa câu đã hiểu trong hậu cung sắp có sóng gió nhắm vào vị Chiêu Nghi trẻ tuổi này. Bà nhấp một ngụm trà ấm, cơn nhức đầu dịu đi trông thấy, khẽ đặt tay lên mu bàn tay bạn: “Được. Tràng hạt trầm hương này ai gia ban cho con đeo bên người. Hôm nay ai dám giở trò quỷ trước mặt Phật tổ, ai gia sẽ tự tay làm chủ.”',
        'Quả nhiên, hai canh giờ sau khi Liễu Quý phi dẫn người hô hoán phát hiện búp bê nguyền rủa ở Thanh Lan Cung, ma ma thân tín do chính Thái hậu phái đi giám sát từ sớm đã bước ra làm chứng toàn bộ quá trình kẻ gian bên Trường Xuân Cung lén lút giấu đồ! Không cần bạn cất lời biện bạch một câu, cơn giận của Thái hậu đã giáng thẳng xuống đầu Liễu Quý phi, phạt cấm túc bảy ngày và bắt quỳ chép kinh sám hối.',
      ],
      briefParagraphs: [
        'Đi trước một bước vào Từ Ninh Cung dâng kinh và trà trị chứng đau đầu, bạn giành được lòng tin cùng chiếc tràng hạt hộ thân của Thái hậu trước khi hội thưởng hoa bắt đầu.',
        'Khi Liễu Quý phi tung đòn vu oan búp bê nguyền rủa, ma ma thân tín của Thái hậu đã phục sẵn từ trước lập tức bắt quả tang kẻ gài bẫy — khiến Liễu Quý phi tự rước nhục và bị phạt sám hối.',
      ],
      choices: [
        {
          id: 'p6c_dowager_shield',
          text: 'Kính cẩn tạ ơn Thái hậu và xin phép mỗi tuần đều tới Từ Ninh Cung chép kinh thỉnh an — củng cố tấm lá chắn kiên cố nhất hậu cung',
          nextNodeId: 'ch7_father_letter',
          highlight: true,
          effects: { influence: 8, favor: 4 },
        },
        {
          id: 'p6c_use_dowager_order',
          text: 'Nhân lệnh thanh tra nội vụ của Thái hậu, khéo léo yêu cầu rà soát lại danh sách thái giám ra vào cổng Tây — mở đường truy vết liên lạc giữa Liễu cung và phủ Trấn Quốc Công',
          nextNodeId: 'ch7_granary_trail',
          effects: { scheme: 8, influence: 4 },
        },
        {
          id: 'p6c_report_emperor',
          text: 'Chuyển toàn bộ biên bản lời khai của kẻ gài bẫy sang Ngự Thư Phòng kèm một bức thư ngắn dặn Hoàng đế giữ gìn long thể trước âm mưu ẩn giấu',
          nextNodeId: 'ch7_father_letter',
          effects: { favor: 7, scheme: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['cong tay', 'ra soat', 'tran quoc cong', 'lien lac'],
          response:
            'Cuộc rà soát theo lệnh Thái hậu vô tình chặn được một mật tín gửi ra ngoài thành, hé lộ manh mối đầu tiên về những chuyến xe lương bí ẩn.',
          targetNodeId: 'ch7_granary_trail',
          effects: { scheme: 8, influence: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_granary_trail',
      defaultCustomReaction:
        'Chiếc tràng hạt trầm hương của Thái hậu trên cổ tay bạn trở thành lời cảnh cáo không lời khiến cả lục cung phải kiêng nể ba phần.',
    },

    // =========================================================================
    // CHƯƠNG 7 — MẬT THƯ TỪ PHỦ TỂ TƯỚNG & QUÂN LƯƠNG MIỀN BẮC (2 NHÁNH)
    // =========================================================================
    ch7_father_letter: {
      id: 'ch7_father_letter',
      chapter: 7,
      chapterTitle: 'Bức mật thư giấu trong hộp trà quê',
      location: 'Thư phòng Thanh Lan Cung · Chiều mưa đầu thu',
      paragraphs: [
        'Mưa thu bắt đầu rơi lả tả trên những tàu chuối xanh thẫm ngoài sân Thanh Lan Cung. Nhờ ân chuẩn của Thái hậu, hộp trà Long Tỉnh mùa mới từ phủ Tể tướng được đưa vào cung mà không bị Nội Vụ Phủ làm khó. Sau khi đóng chặt cửa gỗ và bảo Thanh Trúc canh gác ngoài hiên, bạn mở lớp giấy bọc thứ hai dưới đáy hộp trà: một tờ giấy tuyên trắng tinh thoảng mùi phèn chua rất nhẹ.',
        'Bạn hơ nhẹ tờ giấy trên ngọn đèn dầu đậu phộng. Từng dòng chữ cứng cáp quen thuộc của phụ thân — Thẩm Tể tướng — dần hiện lên rõ mồn một, khiến trái tim bạn thắt lại đau nhói. Không phải lời hỏi thăm thông thường, mà là lời cảnh báo khẩn cấp nhuốm màu sinh tử: trong hai tháng qua, Trấn Quốc Công Liễu Hoằng — anh trai ruột của Liễu Quý phi — đã cấu kết với quan vận lương miền Bắc bớt xén gần bốn phần mười quân lương, tráo gạo cũ ẩm mốc để bán gạo tốt ra biên ải thu lợi hàng chục vạn lượng bạc!',
        'Nghiêm trọng hơn, hai vị Ngự sử trẻ tuổi vốn thân cận với phủ Tể tướng vừa thu thập được manh mối chuẩn bị dâng sớ đàn hặc thì cả hai lần lượt “gặp tai nạn” ngã ngựa bỏ mạng trên đường vào kinh. Dòng chữ cuối cùng của phụ thân run nhẹ: “Con gái, thế lực họ Liễu đã hóa điên. Trên triều cha tạm thời chưa đủ sổ sách gốc để hạ gục Trấn Quốc Công; nếu không tìm ra cuốn sổ mật cất tại kinh thành trước mùa đông, e rằng nhà họ Thẩm sẽ là mục tiêu bị diệt khẩu tiếp theo.”',
        'Ngọn lửa đèn dầu bùng nhẹ khi bạn đốt cháy tờ mật thư trong chiếc bát đồng, nhìn tro đen bay lả tả như tuyết đen. Mọi mảnh ghép của kiếp trước cuối cùng đã khớp lại hoàn hảo! Kiếp trước, nhà họ Thẩm bị tru di trong đêm tuyết đỏ không phải vì tội mưu phản nào cả — mà chính vì phụ thân bạn chạm tay vào vụ tham ô quân lương tày trời này nên bị anh em nhà họ Liễu ra tay vu oan diệt khẩu trước!',
        'Tiếng sấm rền vang ngoài chân trời. Trong hậu cung là Liễu Quý phi rình rập, ngoài triều đình là Trấn Quốc Công nắm binh quyền và kho lương. Bạn phải hành động trước khi mùa thu khép lại.',
      ],
      briefParagraphs: [
        'Hơ tờ giấy ẩn mực trong hộp trà từ phủ Tể tướng lên đèn dầu, bạn đọc được mật thư khẩn của phụ thân: Trấn Quốc Công Liễu Hoằng đang bớt xén gần nửa quân lương miền Bắc và đã ám sát hai vị Ngự sử định tố cáo.',
        'Mọi bí ẩn kiếp trước bừng sáng — nhà họ Thẩm từng bị tru di chính để bịt đầu mối vụ tham ô này. Bạn phải tìm ra cuốn sổ mật quân lương trước khi anh em họ Liễu ra tay.',
      ],
      choices: [
        {
          id: 'p7a_deploy_shadows',
          text: 'Dùng lệnh bài phượng hoàng điều động ám vệ bám sát quản gia phủ Trấn Quốc Công, lần theo dấu vết ngôi biệt viện bí mật nơi cất giữ cuốn sổ mật gốc',
          nextNodeId: 'ch8_lotus_rain',
          highlight: true,
          effects: { scheme: 8, influence: 4 },
        },
        {
          id: 'p7a_signal_emperor',
          text: 'Chép lại sơ đồ vận lương bị thất thoát vào một bức tranh thủy mặc ẩn mật mã, tìm cơ hội gặp riêng Tiêu Huyền Dạ để dò xem ngài đã nắm được bao nhiêu phần sự thật',
          nextNodeId: 'ch8_shared_umbrella',
          effects: { favor: 7, scheme: 6 },
        },
        {
          id: 'p7a_warn_empress',
          text: 'Sang Phượng Nghi Cung bàn bạc cùng Tống Hoàng hậu, nhờ mạng lưới thương nhân nhà họ Tống ở miền Bắc bí mật gom chứng cứ gạo mốc và bảo vệ nhân chứng',
          nextNodeId: 'ch8_lotus_rain',
          effects: { influence: 9, favor: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['am ve', 'so mat', 'biet vien', 'theo doi'],
          response:
            'Ám vệ Phượng Nghi Cung lập tức tản ra khắp kinh thành, phát hiện mỗi đêm mùng một quản gia phủ Trấn Quốc Công đều lén tới một biệt viện kín cổng ở thành Tây.',
          targetNodeId: 'ch8_lotus_rain',
          effects: { scheme: 8, influence: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_lotus_rain',
      defaultCustomReaction:
        'Tro tàn của bức mật thư nguội lạnh trong bát đồng — cuộc chiến này không còn là chuyện tranh sủng nữa, mà là sinh tử của cả gia tộc và ba vạn tướng sĩ biên ải.',
    },

    ch7_granary_trail: {
      id: 'ch7_granary_trail',
      chapter: 7,
      chapterTitle: 'Dấu ấn kho lương sau Thái Y Viện',
      location: 'Hành lang vắng sau Thái Y Viện · Hoàng hôn',
      paragraphs: [
        'Hoàng hôn nhuộm đỏ những bức tường cung rêu phong phía sau Thái Y Viện. Lấy cớ sang lĩnh thuốc bổ cho Tống Hoàng hậu, bạn cùng Thanh Trúc men theo con ngõ nhỏ đầy bóng cây cổ thụ — nơi đội ám vệ Phượng Nghi Cung vừa báo tin đã chặn được một mật tín cực kỳ quan trọng liên quan tới phủ Trấn Quốc Công.',
        'Ẩn sau bức bình phong đá, một ám vệ mặc trang phục thái giám hạ cấp nhanh chóng trao cho bạn nửa mảnh hóa đơn vận lương cháy xém và một bức mật thư bọc sáp từ phủ Thẩm Tể tướng gửi gấp vào. Ám vệ hạ giọng báo cáo: “Khởi bẩm Chiêu Nghi nương nương, ba hôm trước một viên chủ sự kho lương từ Bắc Bình liều chết chạy vào kinh định tố cáo Trấn Quốc Công bớt xén quân lương bán ra ngoài biên ải. Trên đường tới phủ Tể tướng, ông ta bị thích khách truy sát trọng thương, chỉ kịp gửi nửa mảnh hóa đơn có ấn riêng họ Liễu này rồi trốn vào một trà lâu ở khu chợ Tây.”',
        'Bạn mở tờ giấy cháy xém ra: con số hai mươi vạn thạch lương thảo bị đổi thành gạo mốc nổi bật bên cạnh dấu triện hình đầu hổ đặc trưng của phủ Trấn Quốc Công Liễu Hoằng. Thanh Trúc đứng cạnh bỗng siết chặt nắm tay, đôi mắt đỏ ngầu: “Nương nương, dấu triện này... năm xưa lúc phụ thân nô tỳ bị bắt, chính trên lệnh bài cũng có hình đầu hổ này!”',
        'Ngay lúc ấy, phía đầu hành lang vang lên tiếng bước chân gấp gáp của nhóm thái giám Trường Xuân Cung đi tuần tra. Bạn lập tức thu mảnh hóa đơn vào tay áo, bình tĩnh giả vờ cúi xuống nhặt một cành thảo dược khô dưới gốc tường. Đám người kia lướt qua với ánh nhìn dò xét rồi khuất dạng sau khúc quanh, nhưng mồ hôi lạnh đã thấm ướt lưng áo Thanh Trúc.',
        'Chứng cứ đã lộ diện, nhân chứng sống vẫn còn thoi thóp ngoài kinh thành, và phủ Tể tướng của cha bạn đang đứng trước mũi dùi của một kẻ sẵn sàng giết cả quan ngự sử để bịt miệng. Bạn biết mình cần một đồng minh có quyền lực đủ lớn để lật đổ Trấn Quốc Công — và người duy nhất đó chính là vị đế vương đang ngồi trong điện Càn Thanh.',
      ],
      briefParagraphs: [
        'Sau Thái Y Viện, ám vệ giao cho bạn mật thư của phụ thân cùng nửa mảnh hóa đơn cháy xém chứng minh Trấn Quốc Công Liễu Hoằng bớt xén hai mươi vạn thạch quân lương miền Bắc.',
        'Viên chủ sự kho lương duy nhất giữ bí mật đang bị thương trốn ngoài kinh thành trước sự truy sát của thích khách họ Liễu. Thanh Trúc nhận ra dấu triện đầu hổ từng hại chết cha mình — cuộc đối đầu quyết định đã cận kề.',
      ],
      choices: [
        {
          id: 'p7b_protect_witness',
          text: 'Lập tức sai ám vệ mang ngân lượng và thuốc trị thương bí mật bảo vệ viên chủ sự kho lương ngoài thành, tuyệt đối không để rơi vào tay sát thủ họ Liễu',
          nextNodeId: 'ch8_shared_umbrella',
          highlight: true,
          effects: { influence: 9, favor: 3 },
        },
        {
          id: 'p7b_keep_half_proof',
          text: 'Cất giữ nửa mảnh hóa đơn cháy xém làm át chủ bài, quyết định đêm nay mượn cớ dạo hồ sen để trực tiếp thăm dò thái độ của Tiêu Huyền Dạ về phe ngoại thích',
          nextNodeId: 'ch8_lotus_rain',
          effects: { favor: 7, scheme: 6 },
        },
        {
          id: 'p7b_alert_father',
          text: 'Gửi mật tín hồi âm cho phủ Tể tướng nhắc phụ thân tăng cường hộ vệ ban đêm và tuyệt đối giữ bí mật mọi ấn tín phủ đường kẻo bị gài bẫy phản quốc',
          nextNodeId: 'ch8_shared_umbrella',
          effects: { scheme: 8, influence: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['bao ve', 'nhan chung', 'chu su', 'am ve'],
          response:
            'Ám vệ lập tức xuất cung trong đêm, kịp thời chặn đứng đợt truy lùng đầu tiên của sát thủ phủ Trấn Quốc Công quanh khu chợ Tây.',
          targetNodeId: 'ch8_shared_umbrella',
          effects: { influence: 7, scheme: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_shared_umbrella',
      defaultCustomReaction:
        'Mảnh hóa đơn cháy xém nóng rẫy trong ống tay áo — bạn bước ra khỏi hành lang vắng đúng lúc mây đen đầu thu bắt đầu kéo kín bầu trời hoàng thành.',
    },

    // =========================================================================
    // CHƯƠNG 8 — CƠN MƯA ĐÊM ĐÌNH BÁT GIÁC: RUNG ĐỘNG CỦA ĐẾ VƯƠNG (2 NHÁNH)
    // =========================================================================
    ch8_lotus_rain: {
      id: 'ch8_lotus_rain',
      chapter: 8,
      chapterTitle: 'Vết sẹo dưới màn mưa hồ sen',
      location: 'Đình bát giác giữa hồ sen · Nửa đêm',
      paragraphs: [
        'Cơn mưa đầu thu bất ngờ đổ sập xuống hoàng thành, gõ lên hàng nghìn chiếc lá sen tàn thành bản nhạc rào rạt bất tận. Không ngủ được vì nỗi lo phủ Tể tướng, bạn mang theo chiếc đèn lồng giấy dầu bước ra đình bát giác giữa hồ để hóng gió — nhưng vừa đặt chân lên bậc gỗ đã khựng lại: dưới ánh đèn vàng leo lét, một bóng người cao lớn đang đứng quay lưng ra mặt hồ tối mịt, vạt áo huyền bào ướt sũng một nửa.',
        'Là Tiêu Huyền Dạ. Ngài không mang theo bất kỳ thị vệ nào, tay cầm bầu rượu trắng uống cạn từng ngụm lạnh lẽo. Nghe tiếng bước chân nhẹ như mèo của bạn, ngài không quay lại mà chỉ khẽ cười tự giễu: “Hậu cung ba nghìn giai lệ, thấy mưa là sợ ướt son phấn, sao Thẩm Chiêu Nghi lại chạy ra giữa hồ nửa đêm thế này?”',
        'Khi ngài xoay người lại, cổ áo trường bào hơi xộc xệch để lộ một vết sẹo kiếm dài sâu hoắm vắt ngang xương quai xanh — vết thương cũ vẫn thường nhức buốt mỗi khi trở gió đầu thu. Bạn bất giác đưa tay lấy chiếc khăn lụa ấm và lọ cao gừng luôn mang bên mình tiến tới, giọng dịu xuống hẳn: “Đêm chính biến năm Cảnh Hòa nguyên niên... bệ hạ bị thích khách đâm ngay ngoài cổng Càn Thanh, vết thương này vốn sợ nhất gió lạnh và rượu mạnh.”',
        'Tiêu Huyền Dạ đột nhiên bắt chặt lấy cổ tay bạn, lực tay nóng rực khiến chiếc khăn lụa rơi xuống mặt bàn đá. Đôi mắt phượng vốn luôn lạnh như băng tuyết nay dâng lên tầng sóng cuộn ngầm đầy phức tạp: “Trẫm đăng cơ năm mười chín tuổi, kẻ muốn lấy mạng trẫm là hoàng thúc, kẻ muốn khống chế triều đình là ngoại thích. Ba năm qua, mỗi người tiến lại gần trẫm đều đeo một chiếc mặt nạ. Thẩm Chiêu Nghi — rốt cuộc nàng nhìn thấu trẫm đến mức nào? Và trong lòng nàng... có nửa phần thật lòng nào dành cho Tiêu Huyền Dạ, chứ không phải ngôi vị Hoàng đế không?”',
        'Mưa đêm hắt từng giọt lạnh buốt qua mái đình, nhưng khoảng cách giữa hai người chỉ còn gang tấc. Lớp giáp sắt đa nghi bao năm của vị đế vương lần đầu tiên nứt vỡ ngay trước mắt bạn — và nhịp tim của chính bạn cũng bất ngờ lỡ đi một nhịp giữa ký ức máu lửa hai kiếp người.',
      ],
      briefParagraphs: [
        'Giữa cơn mưa đêm tầm tã tại đình bát giác hồ sen, bạn bắt gặp Tiêu Huyền Dạ uống rượu một mình không thị vệ, cổ áo để lộ vết sẹo sâu từ đêm chính biến năm đăng cơ.',
        'Lần đầu tiên hạ thấp toàn bộ phòng bị, vị quân vương đa nghi nắm chặt cổ tay bạn chất vấn: trong lòng bạn liệu có nửa phần chân tình nào dành cho con người thật của ngài hay tất cả chỉ là mưu tính.',
      ],
      choices: [
        {
          id: 'p8a_touch_scar',
          text: 'Không rút tay ra mà khẽ đặt lòng bàn tay ấm áp lên gần vết sẹo trước ngực ngài: “Ban đầu thần thiếp chỉ muốn sống sót và bảo vệ gia tộc — nhưng đêm nay, thần thiếp thực sự đau lòng cho Tiêu Huyền Dạ”',
          nextNodeId: 'ch9_midautumn_banquet',
          highlight: true,
          effects: { favor: 9, influence: 3 },
        },
        {
          id: 'p8a_equal_oath',
          text: 'Nhìn thẳng vào mắt ngài giữa màn mưa: “Chân tình chốn hoàng cung quá xa xỉ, nhưng nếu bệ hạ dám trao lưng cho thần thiếp, thần thiếp nguyện làm thanh kiếm sáng nhất bên cạnh ngài dẹp sạch ngoại thích”',
          nextNodeId: 'ch9_midautumn_banquet',
          effects: { scheme: 7, favor: 7 },
        },
        {
          id: 'p8a_pour_ginger',
          text: 'Lặng lẽ rút bầu rượu lạnh khỏi tay ngài thay bằng chén trà gừng ấm: “Bệ hạ chưa cần tin lời nói đêm nay — hãy chờ xem tiệc Trung thu sắp tới, ai là người thực sự đứng về phía Đại Cảnh”',
          nextNodeId: 'ch9_midautumn_banquet',
          isPenaltyTrap: true,
          effects: { favor: -18, scheme: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['dau long', 'vet seo', 'that long', 'yeu', 'chan tinh'],
          response:
            'Tiêu Huyền Dạ khựng người một giây rồi kéo bạn vào lòng dưới mái đình mưa rơi, cằm tì nhẹ lên mái tóc thơm mùi hoa lan: “Nếu đã nói ra câu này, cả đời nàng đừng hòng rút lại.”',
          targetNodeId: 'ch9_midautumn_banquet',
          effects: { favor: 9, influence: 3 },
        },
        {
          keywords: ['thanh kiem', 'ngoai thich', 'dong minh', 'trao lung'],
          response:
            'Ánh mắt Tiêu Huyền Dạ bùng lên tia sáng rực rỡ hiếm thấy. Ngài siết chặt tay bạn, trầm giọng đáp: “Tốt. Đêm Trung thu này, trẫm chờ xem nàng xuất kiếm.”',
          targetNodeId: 'ch9_midautumn_banquet',
          effects: { scheme: 7, favor: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_midautumn_banquet',
      defaultCustomReaction:
        'Cơn mưa đêm dần tạnh, hai bóng người sóng vai trở về dưới một tán ô giấy dầu — giữa hai trái tim vốn đầy phòng bị đã bén lên một ngọn lửa không thể dập tắt.',
    },

    ch8_shared_umbrella: {
      id: 'ch8_shared_umbrella',
      chapter: 8,
      chapterTitle: 'Chiếc ô giấy dầu và lời ước hẹn',
      location: 'Cầu đá Ngự Hoa Viên · Đêm mưa thu',
      paragraphs: [
        'Mưa thu nặng hạt rơi lộp bộp trên mặt hồ sen đen kịt. Biết Tiêu Huyền Dạ sau khi xem tấu chương biên ải thường một mình đi dạo cầu đá phía Tây giải khuây, bạn cầm chiếc ô giấy dầu rộng và hộp trà gừng mật ong bước tới. Quả nhiên, dưới mái hiên cầu đá mờ hơi nước, vị đế vương trẻ tuổi đang đứng lặng, vai áo ướt lạnh mà đôi mắt vẫn đau đáu hướng về phía bầu trời phương Bắc.',
        'Bạn bước tới nghiêng tán ô che ngang đầu ngài, không nói lời thừa thãi mà chỉ mở nắp bình sứ rót ra làn khói gừng thơm ấm. Tiêu Huyền Dạ hơi sững sờ khi nhìn thấy gương mặt thanh tú không son phấn của bạn trong ánh đèn lồng mờ ảo, bờ môi mỏng khẽ cong lên: “Thẩm Chiêu Nghi, nàng luôn xuất hiện đúng lúc trẫm không muốn gặp ai nhất — lại khiến trẫm chẳng nỡ đuổi đi.”',
        'Hai người sóng vai đứng trên cầu đá nhìn mưa rơi vỡ mặt hồ. Trong khoảnh khắc tĩnh lặng hiếm hoi không có quần thần hay phi tần xung quanh, Tiêu Huyền Dạ lần đầu trầm giọng nhắc về đêm chính biến ba năm trước — cái đêm ngài phải tự tay chém đứt mọi mềm yếu mới giữ được ngai vàng, để rồi đổi lại một tòa tử cấm thành rộng lớn mà không tìm nổi một người dám nói thật.',
        '“Trẫm biết Trấn Quốc Công đang động tay vào quân lương miền Bắc,” giọng ngài bỗng hạ thấp như lưỡi kiếm lướt qua mặt băng, “nhưng lão nắm nửa cấm vệ kinh thành và mấy vị tướng cũ ngoài biên ải. Không có sổ mật gốc và nhân chứng cứng, đánh rắn không chết sẽ khiến biên cương đại loạn.”',
        'Tim bạn đập mạnh một nhịp — hóa ra vị hoàng đế này chưa từng mù quáng trước thế lực nhà họ Liễu như bề ngoài! Ngài quay sang nhìn sâu vào mắt bạn, bàn tay ấm áp khẽ nắm lấy bàn tay lạnh vì cầm cán ô của bạn: “Chiêu Nghi, yến tiệc Trung thu chỉ còn ba ngày nữa. Liễu Quý phi chắc chắn sẽ tung đòn chí mạng trước. Nàng có dám cùng trẫm đánh canh bạc lớn nhất triều Cảnh Hòa này không?”',
      ],
      briefParagraphs: [
        'Bạn mang ô và trà gừng tìm thấy Tiêu Huyền Dạ đứng một mình dưới mưa trên cầu đá Ngự Hoa Viên. Lần đầu gỡ bỏ lớp mặt nạ lạnh lùng, ngài thổ lộ nỗi cô độc từ đêm chính biến và thừa nhận đã biết Trấn Quốc Công tham ô quân lương nhưng còn thiếu sổ mật gốc.',
        'Nắm lấy tay bạn dưới tán ô giấy dầu, Tiêu Huyền Dạ hỏi liệu bạn có dám cùng ngài đánh canh bạc lớn nhất triều đại bắt đầu từ yến tiệc Trung thu ba ngày tới hay không.',
      ],
      choices: [
        {
          id: 'p8b_show_half_proof',
          text: 'Lấy ra nửa mảnh hóa đơn cháy xém có ấn đầu hổ trao tận tay ngài: “Thần thiếp đã tìm ra nhân chứng sống — đêm Trung thu thần thiếp sẽ giữ chân Liễu Quý phi, còn sổ mật xin bệ hạ hỗ trợ phong tỏa cửa thành”',
          nextNodeId: 'ch9_midautumn_banquet',
          highlight: true,
          effects: { scheme: 8, favor: 7 },
        },
        {
          id: 'p8b_personal_vow',
          text: 'Nghiêng ô che hẳn sang phía vai ngài, mỉm cười dịu dàng: “Giang sơn của bệ hạ thần thiếp nguyện cùng gánh một vai, chỉ mong khi sóng yên biển lặng, ngài đừng quên đêm mưa trên cầu đá này”',
          nextNodeId: 'ch9_midautumn_banquet',
          effects: { favor: 9, influence: 4 },
        },
        {
          id: 'p8b_protect_people',
          text: 'Gật đầu đồng ý liên thủ nhưng xin ngài hứa một điều: “Ngay khi phá án quân lương, xin bệ hạ mở kho cứu tế cho dân nghèo và gia quyến binh sĩ miền Bắc đang chịu đói rét”',
          nextNodeId: 'ch9_midautumn_banquet',
          effects: { influence: 8, favor: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['hoa don', 'nhan chung', 'trao', 'canh bac'],
          response:
            'Nhìn thấy dấu triện đầu hổ trên mảnh giấy cháy xém, ánh mắt Tiêu Huyền Dạ sáng rực như sao đêm. Ngài rút chiếc ngọc bội long văn bên hông buộc chặt vào tay áo bạn làm tín vật điều binh.',
          targetNodeId: 'ch9_midautumn_banquet',
          effects: { scheme: 8, favor: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_midautumn_banquet',
      defaultCustomReaction:
        'Dưới tán ô giấy dầu giữa mưa đêm, hai bàn tay nắm chặt không chỉ kết nên một liên minh chính trị — mà còn ràng buộc hai số phận vào chung một cơn bão.',
    },

    // =========================================================================
    // CHƯƠNG 9 — ACT II TWIST: YẾN TIỆC TRUNG THU RỰC LỬA
    // =========================================================================
    ch9_midautumn_banquet: {
      id: 'ch9_midautumn_banquet',
      chapter: 9,
      chapterTitle: 'Chu sa nhuộm đỏ điện Thái Hòa',
      location: 'Điện Thái Hòa · Đêm rằm tháng Tám',
      paragraphs: [
        'Đêm rằm tháng Tám, ánh đèn hoa đăng rực sáng khắp điện Thái Hòa tựa dải ngân hà sa xuống nhân gian. Văn võ bá quan, hoàng thân quốc thích cùng toàn bộ phi tần lục cung tề tựu đông đủ. Trên hàng ghế võ tướng, Trấn Quốc Công Liễu Hoằng mặc áo giáp lễ phục màu đỏ thẫm, thỉnh thoảng lại trao đổi ánh mắt lạnh lẽo đầy tự tin với em gái là Liễu Quý phi ngồi phía trên.',
        'Đúng như ký ức đẫm máu của kiếp trước, khi rượu đã qua ba tuần và nhạc lễ vừa chuyển sang khúc Nghê Thường, bạn dâng lên hộp bánh hoa quế do chính Thanh Lan Cung chuẩn bị theo lệ Trung thu. Liễu Quý phi mỉm cười đoan trang gắp một miếng bánh đưa lên môi thưởng thức — nhưng chỉ sau ba nhịp thở, ả đột ngột kêu thét một tiếng chói tai, hai tay ôm chặt ngực rồi gục xuống án gỗ, phun ra một ngụm máu đỏ tươi bắn tung tóe lên nền đá bạch ngọc!',
        'Cả đại điện Thái Hòa lập tức nổ tung trong tiếng la hét hỗn loạn! Ngay tích tắc đó, ma ma tâm phúc của Trường Xuân Cung đã như chuẩn bị sẵn kịch bản, lao tới hất tung hộp bánh hoa quế, cắm cây trâm bạc vào rồi gào thét vang trời: “Trâm bạc đen kịt rồi! Trong bánh hoa quế có trộn kịch độc Hạc Đỉnh Hồng! Thẩm Chiêu Nghi ghen ghét Quý phi, dám hạ độc mưu sát giữa yến tiệc Hoàng gia!”',
        'Trấn Quốc Công Liễu Hoằng lập tức đập mạnh bàn đứng phắt dậy, giọng rền vang ép sát về phía long ỷ: “Bệ hạ! Độc phụ nhà họ Thẩm dám mưu hại Quý phi trước mặt bá quan văn võ — sau lưng chắc chắn có kẻ chủ mưu! Thần xin bệ hạ lập tức bắt giam Thẩm Chiêu Nghi và phong tỏa phủ Thẩm Tể tướng để tra xét!” Phía bên hàng văn quan, sắc mặt phụ thân bạn trắng bệch nhưng vẫn cố giữ bình tĩnh đứng ra định biện bạch.',
        'Mọi ánh mắt khắp điện Thái Hòa đều đổ dồn vào bạn như hàng trăm mũi tên chờ ngày hành quyết. Trên cao, Thái hậu kinh hãi siết chặt tràng hạt, Tống Hoàng hậu nheo mắt sẵn sàng ra hiệu, còn Tiêu Huyền Dạ ngồi bất động trên long ỷ, sắc mặt lạnh như hàn băng nhưng bàn tay đặt trên tay vịn chạm rồng vẫn chưa hề phất lệnh bắt người — ngài đang chờ bạn tung ra lưỡi kiếm đã mài suốt bao tháng qua.',
      ],
      briefParagraphs: [
        'Đêm Trung thu tại điện Thái Hòa, đúng như ác mộng kiếp trước, Liễu Quý phi ăn bánh hoa quế của Thanh Lan Cung rồi đột ngột thổ huyết đỏ sàn. Tâm phúc thử trâm bạc hóa đen liền gào thét vu cáo bạn hạ độc Hạc Đỉnh Hồng.',
        'Trấn Quốc Công Liễu Hoằng thừa cơ đứng dậy đòi bắt giam bạn và phong tỏa ngay phủ Tể tướng. Giữa đại điện náo loạn, Tiêu Huyền Dạ ngồi bất động trên long ỷ chờ xem bạn lật ngược thế cờ ra sao.',
      ],
      choices: [
        {
          id: 'p9_seal_record',
          text: 'Thong thả đứng dậy chỉ thẳng vào đôi môi hồng hào của Liễu Quý phi, vạch trần trò ngậm chu sa trộn nước sơn dương và trình ra biên bản niêm phong mẫu lưu của Thái y viện!',
          nextNodeId: 'ch10_seal_reversal',
          highlight: true,
          effects: { scheme: 8, favor: 5 },
        },
        {
          id: 'p9_call_witness',
          text: 'Cúi đầu xin Hoàng đế lập tức triệu Viện phán Thái y viện cùng tiểu cung nữ Xuân Đào — kẻ từng bị Liễu Quý phi đẩy chịu tội đêm tuyển tú — lên đối chất giữa điện!',
          nextNodeId: 'ch10_physician_testimony',
          effects: { influence: 9, favor: 4 },
        },
        {
          id: 'p9_bait_duke',
          text: 'Bình tĩnh nhìn thẳng Trấn Quốc Công mỉm cười lạnh lẽo: “Quý phi mới ho một ngụm mà Quốc Công đã vội đòi phong tỏa phủ Tể tướng — e rằng kịch bản này viết sẵn từ trước rồi chăng?”',
          nextNodeId: 'ch10_seal_reversal',
          isPenaltyTrap: true,
          effects: { scheme: -20, favor: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['chu sa', 'niem phong', 'thai y vien', 'mau luu', 'gia'],
          response:
            'Giọng nói trong trẻo mà lạnh như dao của bạn cắt ngang mọi tiếng ồn giữa điện Thái Hòa — toàn bộ văn võ bá quan đều sững sờ quay sang nhìn sắc mặt bất thường của Liễu Quý phi.',
          targetNodeId: 'ch10_seal_reversal',
          effects: { scheme: 8, favor: 5 },
        },
        {
          keywords: ['xuan dao', 'nhan chung', 'thai y', 'doi chat'],
          response:
            'Cánh cửa điện Thái Hòa bật mở, Viện phán Thái y viện cùng tiểu cung nữ từng bị Trường Xuân Cung diệt khẩu bước thẳng vào giữa ánh đèn rực rỡ!',
          targetNodeId: 'ch10_physician_testimony',
          effects: { influence: 8, scheme: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_seal_reversal',
      defaultCustomReaction:
        'Giữa cơn bão vu oan tưởng như nuốt chửng cả nhà họ Thẩm, bạn chậm rãi bước ra giữa đại điện — bình thản như người đang xem một vở kịch tồi.',
    },

    // =========================================================================
    // CHƯƠNG 10 — LẬT NGƯỢC VÁN CỜ TẠI ĐIỆN THÁI HÒA (2 NHÁNH)
    // =========================================================================
    ch10_seal_reversal: {
      id: 'ch10_seal_reversal',
      chapter: 10,
      chapterTitle: 'Biên bản niêm phong phá nát màn kịch',
      location: 'Điện Thái Hòa · Đêm rằm tháng Tám',
      paragraphs: [
        'Bạn chậm rãi bước ra giữa đại điện, tà váy lụa màu thiên thanh quét nhẹ qua nền đá không chút vội vàng. Giọng bạn vang rõ đến tận hàng ghế cuối cùng: “Khởi bẩm bệ hạ, Thái hậu. Người trúng kịch độc Hạc Đỉnh Hồng trong vòng ba hơi thở sẽ môi tím tái, đồng tử giãn rộng, đầu ngón tay thâm đen. Xin mọi người nhìn kỹ xem — Quý phi nương nương vừa phun máu đầy sàn nhưng sắc môi vẫn đỏ mọng, hơi thở vẫn đều, e rằng thứ vừa nhổ ra chỉ là nước sơn dương trộn bột chu sa ngậm sẵn dưới lớp màng mỏng trong miệng!”',
        'Liễu Quý phi giật bắn người định giả vờ ngất xỉu, nhưng Tống Hoàng hậu đã nhanh tay ra hiệu cho hai ma ma lão luyện tiến tới đỡ — tiện thể dùng khăn trắng thấm vệt máu trên khóe miệng ả rồi nhúng vào chén giấm thanh. Trước sự kinh ngạc của hàng trăm đôi mắt, vệt đỏ lập tức tách thành cặn bột khoáng màu đỏ son lắng dưới đáy chén, hoàn toàn không tan như máu thật!',
        'Chưa dừng lại ở đó, bạn quay sang Thanh Trúc đón lấy một chiếc hộp gỗ sơn đen còn nguyên dấu sáp đỏ dâng cao quá đầu: “Còn về chiếc bánh làm đen trâm bạc — thần thiếp biết Thanh Lan Cung vốn nhiều kẻ dòm ngó, nên ngay từ chiều khi bánh hoa quế vừa ra lò đã thỉnh Viện phán Thái y viện nghiệm độc và niêm phong một hộp mẫu lưu, phía trên còn có chính dấu điểm chỉ xác nhận của quản sự Trường Xuân Cung khi nhận chuyển bánh vào điện! Vậy kẻ tráo miếng bánh có bột lưu huỳnh kia vào khay — rốt cuộc là người của cung nào?”',
        'Tiêu Huyền Dạ đứng phắt dậy từ long ỷ, ánh mắt lạnh lẽo như lưỡi đao quét thẳng xuống Liễu Quý phi đang run bần bật dưới sàn: “Giỏi cho một màn tự biên tự diễn trước mặt trẫm và tổ tông! Truyền chỉ: Liễu thị tâm địa hiểm độc, vu hãm cung phi, lập tức tước phong hiệu Quý phi xuống làm Thứ nhân, giam lỏng tại Trường Xuân Cung chờ xét xử! Mọi kẻ hầu hạ trong vụ bánh hoa quế đều áp giải vào Thiên Lao!”',
        'Bầu không khí điện Thái Hòa đảo chiều hoàn toàn, phụ thân bạn âm thầm thở phào nhẹ nhõm. Thế nhưng khi cấm vệ quân kéo Liễu thị đang gào khóc thảm thiết rời khỏi đại điện, bạn chợt chạm phải ánh mắt đỏ ngầu đầy sát khí của Trấn Quốc Công Liễu Hoằng. Lão không hề hoảng sợ mà khẽ siết chặt chuôi kiếm bên hông rồi cáo bệnh lui sớm — một linh cảm lạnh buốt mách bảo bạn rằng con thú bị dồn vào đường cùng sắp tung ra đòn phản công điên cuồng nhất.',
      ],
      briefParagraphs: [
        'Bạn vạch trần trò ngậm chu sa giả thổ huyết bằng chén giấm thanh tách cặn ngay giữa điện Thái Hòa, đồng thời tung ra hộp mẫu lưu bánh hoa quế niêm phong bởi Thái y viện có chữ ký chính người Trường Xuân Cung.',
        'Tiêu Huyền Dạ nổi giận phế truất Liễu Quý phi xuống làm Thứ nhân giam lỏng chờ xét xử. Tuy nhiên, ánh mắt sát khí của Trấn Quốc Công khi vội vã rời tiệc báo hiệu lão sắp đánh canh bạc liều mạng để xóa sổ chứng cứ quân lương và trả thù phủ Tể tướng.',
      ],
      choices: [
        {
          id: 'p10a_raid_suburb',
          text: 'Không để Trấn Quốc Công kịp tiêu hủy sổ sách, lập tức dùng lệnh bài phượng hoàng điều động ám vệ ngay trong đêm đột kích biệt viện thành Tây đoạt cuốn sổ mật gốc!',
          nextNodeId: 'ch11_suburb_raid',
          highlight: true,
          effects: { scheme: 8, favor: 4 },
        },
        {
          id: 'p10a_guard_gate',
          text: 'Dùng ngọc bội ngự ban của Tiêu Huyền Dạ đích thân cải trang ra cổng Tây Hoàng Thành đón đầu đợt vận chuyển tài liệu khẩn của ám vệ trước khi Cấm vệ phản bội chặn đường',
          nextNodeId: 'ch11_guard_bluff',
          effects: { favor: 7, scheme: 6 },
        },
        {
          id: 'p10a_save_clerk',
          text: 'Lo ngại Trấn Quốc Công sẽ diệt khẩu nhân chứng trước tiên, lập tức sai người phối hợp cùng Thanh Trúc tiến thẳng tới Lầu Tụ Hiền giải cứu viên chủ sự kho lương!',
          nextNodeId: 'ch11_teahouse_witness',
          effects: { influence: 9, favor: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['biet vien', 'so mat', 'dot kich', 'thanh tay'],
          response:
            'Ám vệ Phượng Nghi Cung lập tức xuất phát ngay trong đêm Trung thu, xé màn sương lao thẳng về phía biệt viện bí mật của Trấn Quốc Công.',
          targetNodeId: 'ch11_suburb_raid',
          effects: { scheme: 8, favor: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_suburb_raid',
      defaultCustomReaction:
        'Chiến thắng tại điện Thái Hòa mới chỉ chém đứt một cánh tay của nhà họ Liễu — đêm nay mới là cuộc chạy đua sinh tử thực sự bên ngoài bức tường hoàng cung.',
    },

    ch10_physician_testimony: {
      id: 'ch10_physician_testimony',
      chapter: 10,
      chapterTitle: 'Lời khai của lão Thái y và cú lật bàn',
      location: 'Điện Thái Hòa · Đêm rằm tháng Tám',
      paragraphs: [
        'Trước tiếng gào thét đòi phong tỏa phủ Tể tướng của Trấn Quốc Công, bạn chỉ khẽ cúi đầu về phía long ỷ: “Bệ hạ, lời một phía khó định đúng sai. Xin bệ hạ cho phép gọi hai nhân chứng đang đứng chờ ngoài bậc thềm điện Thái Hòa — một là Viện phán Thái y viện, hai là tiểu cung nữ Xuân Đào vốn từng hầu hạ thân cận bên Trường Xuân Cung.”',
        'Nghe hai chữ “Xuân Đào”, thân hình đang giả vờ co giật trên sàn của Liễu Quý phi bỗng cứng đờ như bị sét đánh! Ả cứ tưởng tiểu cung nữ bị đẩy ra chịu tội đêm tuyển tú ấy đã bị người của mình bí mật thủ tiêu ở Giặt Y Cục từ lâu — nào ngờ bạn đã sớm nhờ Tống Hoàng hậu đánh tráo giấu cô bé suốt mấy tháng qua!',
        'Viện phán Thái y viện bước vào, chỉ cần bắt mạch một nhịp và đưa khăn thấm vệt đỏ dưới sàn lên ngửi đã cung kính tâu rõ: “Khởi bẩm bệ hạ, mạch tượng Quý phi hoàn toàn bình thường, hoàn toàn không có dấu hiệu trúng độc Hạc Đỉnh Hồng! Thứ phun ra chỉ là bột chu sa pha mật sơn dương, còn trên bánh hoa quế chỉ bị rắc bột lưu huỳnh làm đen bạc để hù dọa!” Tiếp đó, Xuân Đào quỳ sụp dâng lên lá thư viết tay của ma ma Trường Xuân Cung sai mua chu sa và bột lưu huỳnh từ ba ngày trước.',
        'Thái hậu giận dữ đập mạnh tay xuống ghế phượng: “Đủ rồi! Đúng là làm ô uế hoàng gia!” Tiêu Huyền Dạ lạnh lùng hạ chỉ tước phong hiệu, giam lỏng Liễu thị tại Trường Xuân Cung chờ định tội, đồng thời ban thưởng cho sự cơ trí của bạn và biểu dương sự trung trực của phủ Tể tướng trước toàn triều.',
        'Nhưng ngay lúc yến tiệc tan trong bầu không khí nặng trĩu, Thanh Trúc vội vàng luồn vào tay bạn một mảnh giấy nhỏ từ ám vệ: Trấn Quốc Công Liễu Hoằng vừa rời điện liền phóng ngựa thẳng ra thành Tây, còn một đội cấm vệ tâm phúc của lão đã bắt đầu di chuyển khả nghi quanh khu chợ Tây và cổng phủ Tể tướng! Bão tố thực sự đang kéo tới ngay trong đêm nay.',
      ],
      briefParagraphs: [
        'Viện phán Thái y viện vạch trần trò ngậm chu sa giả độc, còn tiểu cung nữ Xuân Đào được bạn cứu sống từ đêm tuyển tú bước ra trình bằng chứng Trường Xuân Cung tự mua chu sa và lưu huỳnh gài bẫy.',
        'Liễu Quý phi bị phế giam lỏng chờ xét xử — nhưng ám vệ cấp báo Trấn Quốc Công đã lập tức điều động thuộc hạ và cấm vệ phản bội hòng tiêu hủy sổ mật và diệt khẩu nhân chứng ngay trong đêm.',
      ],
      choices: [
        {
          id: 'p10b_save_clerk',
          text: 'Dùng lệnh bài phượng hoàng dẫn ám vệ và Thanh Trúc tốc hành tới Lầu Tụ Hiền, cướp lại viên chủ sự kho lương từ tay sát thủ phủ Trấn Quốc Công',
          nextNodeId: 'ch11_teahouse_witness',
          highlight: true,
          effects: { influence: 9, favor: 4 },
        },
        {
          id: 'p10b_raid_suburb',
          text: 'Chặn đứng nguồn gốc tội chứng: điều động ám vệ tinh nhuệ nhất lập tức đột nhập biệt viện thành Tây đoạt cuốn sổ mật quân lương trước khi Trấn Quốc Công kịp đốt hủy',
          nextNodeId: 'ch11_suburb_raid',
          effects: { scheme: 8, favor: 5 },
        },
        {
          id: 'p10b_guard_gate',
          text: 'Tận dụng tín vật của Hoàng đế lập tức trấn giữ cổng Tây Hoàng Thành, bẻ gãy mưu đồ phong tỏa tin tức của Phó thống lĩnh Cấm vệ bị mua chuộc',
          nextNodeId: 'ch11_guard_bluff',
          effects: { favor: 7, scheme: 5, influence: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['lau tu hien', 'cuu', 'nhan chung', 'chu su'],
          response:
            'Hiểu rõ mạng người quý hơn vàng, bạn lập tức triển khai kế hoạch giải cứu viên chủ sự kho lương giữa cơn mưa gió đêm Trung thu.',
          targetNodeId: 'ch11_teahouse_witness',
          effects: { influence: 8, scheme: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_teahouse_witness',
      defaultCustomReaction:
        'Ánh trăng rằm bị mây đen che khuất — bạn khoác áo choàng đen bước vào màn đêm, quyết không để nhà họ Liễu có cơ hội lật bàn.',
    },

    // =========================================================================
    // CHƯƠNG 11 — TRUY ĐOẠT SỔ MẬT & NHÂN CHỨNG GIỮA ĐÊM (3 NHÁNH)
    // =========================================================================
    ch11_suburb_raid: {
      id: 'ch11_suburb_raid',
      chapter: 11,
      chapterTitle: 'Đột kích biệt viện thành Tây',
      location: 'Biệt viện bí mật ngoại ô thành Tây · Canh tư',
      paragraphs: [
        'Sương đêm đặc quánh phủ kín rừng trúc hoang bên ngoài biệt viện thành Tây của Trấn Quốc Công. Khoác bộ y phục xanh sẫm gọn gàng, bạn đứng trên gò đất cao cùng Thanh Trúc quan sát hàng đuốc sáng rực bên trong sân viện. Mùi khói giấy cháy thoang thoảng theo gió đêm bay ra khiến tim bạn thắt lại — Trấn Quốc Công quả nhiên đã hạ lệnh đốt hủy sổ sách!',
        '“Không được đánh chính diện,” bạn hạ giọng ra lệnh cho thủ lĩnh ám vệ Phượng Nghi Cung, “phía sau gian kho củi có một giếng cạn thông ra vườn sau. Hai người phóng hỏa nhẹ ở chuồng ngựa phía Đông kéo toàn bộ hộ vệ về đó; ta và Thanh Trúc cùng ba ám vệ lẻn vào thư phòng chính đoạt cuốn sổ bìa da đen trước khi lửa bén tới!”',
        'Kế điệu hổ ly sơn lập tức phát huy tác dụng. Tiếng ngựa hí kinh hoàng cùng tiếng hô cứu hỏa vang lên ầm ĩ từ sân Đông, kéo sạch đám gia đinh cầm đao rời khỏi thư phòng. Cửa sổ gỗ bật mở không một tiếng động — bên trong, tên quản gia phủ Trấn Quốc Công đang hối hả ném từng tập sổ phụ vào chậu than hồng, còn trên chiếc rương sắt mở nắp chính là cuốn sổ mật quân lương gốc đóng triện đỏ chói!',
        'Tên quản gia hoảng hốt vung dao găm lao tới nhưng lập tức bị ám vệ khống chế trong chớp mắt. Bạn nhanh tay giật cuốn sổ mật ra khỏi rương sắt ngay khi tàn lửa vừa liếm tới góc bìa, đồng thời phát hiện dưới đáy rương còn kẹp một bức mật thư chưa đóng dấu — nét chữ cố tình bắt chước chữ viết của phụ thân bạn, ghi chuyện cấu kết với giặc Bắc Địch! Thì ra lão Trấn Quốc Công đã chuẩn bị sẵn đòn vu oan tru di phủ Tể tướng!',
        'Tiếng tù và báo động đột ngột vang rền ngoài cổng lớn — hàng chục kỵ binh mặc giáp Cấm vệ quân bị mua chuộc đang ập tới bao vây biệt viện! Mùi khói và tiếng vó ngựa dồn dập khiến mặt đất rung chuyển.',
      ],
      briefParagraphs: [
        'Bạn chỉ huy ám vệ dùng kế điệu hổ ly sơn đột nhập biệt viện thành Tây ngay lúc quản gia nhà họ Liễu đang đốt hủy tang chứng. Không chỉ đoạt được cuốn sổ mật quân lương gốc, bạn còn tìm thấy bản nháp mật thư giả vu oan phủ Tể tướng thông địch.',
        'Đúng lúc đó, tiếng vó ngựa của Cấm vệ quân bị Trấn Quốc Công mua chuộc vang rền bên ngoài, vây chặt biệt viện trong vòng vây tử địa.',
      ],
      choices: [
        {
          id: 'p11a_burn_decoy',
          text: 'Ném một cuốn sổ trắng giả vào lửa để đánh lạc hướng, chia hai ngả đưa sổ mật thật giao ám vệ luồn đường thủy về cung còn mình cùng Thanh Trúc phá vây bằng xe ngựa của phủ Tể tướng',
          nextNodeId: 'ch12_red_snow',
          highlight: true,
          effects: { scheme: 8, influence: 4 },
        },
        {
          id: 'p11a_capture_steward',
          text: 'Bắt sống luôn tên quản gia mang theo làm nhân chứng sống, dùng pháo hiệu mật báo cho đội thị vệ ngầm của Tiêu Huyền Dạ ứng cứu phá vòng vây',
          nextNodeId: 'ch12_red_snow',
          effects: { favor: 7, scheme: 6 },
        },
        {
          id: 'p11a_take_draft',
          text: 'Giữ chặt cả cuốn sổ mật lẫn bản nháp mật thư giả mạo nét chữ cha mình trong ngực áo, đích thân dẫn ám vệ vượt tường sau chạy thẳng về phía kinh thành báo động',
          nextNodeId: 'ch12_red_snow',
          isPenaltyTrap: true,
          effects: { scheme: -18, favor: -10 },
        },
      ],
      customReactions: [
        {
          keywords: ['phao hieu', 'hoang de', 'bat song', 'quan gia'],
          response:
            'Ánh pháo hiệu xanh vút lên giữa màn đêm, chỉ nửa khắc sau tiếng vó ngựa long vệ của Tiêu Huyền Dạ đã xé toạc vòng vây ngoài cổng biệt viện.',
          targetNodeId: 'ch12_red_snow',
          effects: { favor: 7, scheme: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_red_snow',
      defaultCustomReaction:
        'Cuốn sổ mật quân lương nóng rẫy trong tay áo, nhưng bầu trời kinh thành phía xa bất ngờ bừng sáng ánh đuốc đỏ rực — và những bông tuyết đầu mùa bắt đầu rơi.',
    },

    ch11_guard_bluff: {
      id: 'ch11_guard_bluff',
      chapter: 11,
      chapterTitle: 'Đấu trí tại cổng Tây Hoàng Thành',
      location: 'Cổng Tây Hoàng Thành · Rạng sáng mù sương',
      paragraphs: [
        'Sương lạnh đầu đông buốt giá phủ kín con đường đá dẫn vào cổng Tây Hoàng Thành. Chiếc xe ngựa chở hòm thuốc của Phượng Nghi Cung — nơi giấu cuốn sổ mật quân lương vừa được ám vệ đoạt từ biệt viện — vừa lăn bánh tới chân thành thì hàng chục ngọn giáo sáng loáng đột ngột hạ xuống chắn ngang lối đi.',
        'Bước ra từ bóng tối là Phó thống lĩnh Cấm vệ quân Mã Kiệt — kẻ vốn là tâm phúc do Trấn Quốc Công nâng đỡ. Hắn cầm đuốc soi thẳng vào rèm xe, giọng đầy vẻ ngạo mạn giả lả: “Đêm khuya nhận lệnh mật truy bắt thích khách ngoại thích, bất kể xe ngựa cung nào cũng phải dỡ toàn bộ hòm rương kiểm tra! Mời người trong xe bước xuống!”',
        'Trong xe, Thanh Trúc siết chặt chiếc hộp sắt giấu sổ mật dưới lớp thảo dược khô, hơi thở gần như ngừng lại. Nếu để Mã Kiệt lục soát, cuốn sổ mật chắc chắn bị tiêu hủy tại chỗ, thậm chí cả chủ tớ bạn cũng sẽ bị vu oan là thích khách rồi chém giết không để lại dấu vết.',
        'Bạn không hề hoảng loạn, thong thả vén rèm bước xuống bậc xe, để ánh đuốc chiếu rõ gương mặt điềm tĩnh cùng chiếc ngọc bội long văn ngự ban của Tiêu Huyền Dạ đeo lủng lẳng bên hông: “Mã Phó thống lĩnh thật tận tụy. Chỉ không biết lệnh mật truy bắt thích khách này là do bệ hạ ban xuống, hay do Trấn Quốc Công tự tiện điều động cấm vệ hoàng thành lúc canh năm? Nếu ngươi dám đụng vào hòm thuốc ngự ban cho Thái hậu và chiếc ngọc bội này, sáng mai lên điện Kim Loan, đầu trên cổ ngươi liệu có giữ nổi không?”',
        'Mã Kiệt thoáng biến sắc khi nhận ra ngọc bội tùy thân của Hoàng đế, nhưng ánh mắt hắn vẫn dao động đầy sát khí vì đã nhận quá nhiều bạc của Trấn Quốc Công. Đám lính cầm giáo vây chặt hơn nửa bước — chỉ một sơ hở nhỏ lúc này cũng đủ biến cổng Tây thành biển máu.',
      ],
      briefParagraphs: [
        'Đưa cuốn sổ mật quân lương về tới cổng Tây Hoàng Thành, xe ngựa của bạn bị Phó thống lĩnh Cấm vệ quân Mã Kiệt — tâm phúc của Trấn Quốc Công — dẫn quân chặn đường đòi lục soát hòm thuốc.',
        'Bạn bình tĩnh bước xuống trưng ra ngọc bội ngự ban của Tiêu Huyền Dạ áp đảo uy thế, nhưng ánh mắt liều lĩnh của Mã Kiệt cho thấy hắn đang tính toán giết người diệt khẩu ngay tại chân thành.',
      ],
      choices: [
        {
          id: 'p11b_divide_soldiers',
          text: 'Hướng thẳng về phía hàng chục binh sĩ Cấm vệ phía sau lớn tiếng vạch trần việc Trấn Quốc Công bớt xén lương thảo của chính đồng đội họ ngoài biên ải, làm lung lay quân tâm ngay tại chỗ!',
          nextNodeId: 'ch12_red_snow',
          highlight: true,
          effects: { influence: 8, scheme: 6 },
        },
        {
          id: 'p11b_emperor_decree',
          text: 'Bình thản giơ cao ngọc bội long văn ra lệnh bắt ngược Mã Kiệt tội cản trở mật chỉ Hoàng đế, đánh cược vào nỗi sợ uy quyền thiên tử của đám đội trưởng Cấm vệ',
          nextNodeId: 'ch12_red_snow',
          isPenaltyTrap: true,
          effects: { scheme: -18, favor: -14 },
        },
        {
          id: 'p11b_feint_ambush',
          text: 'Mỉm cười chỉ lên chòi canh tối đen trên mặt thành — nơi chỉ có vài ám vệ nhưng cố ý giương cung tạo thế phục kích lớn — khiến Mã Kiệt tưởng Tiêu Huyền Dạ đã giăng lưới sẵn mà vội vàng nhường đường',
          nextNodeId: 'ch12_red_snow',
          effects: { scheme: 8, favor: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['binh si', 'quan luong', 'dong doi', 'lung lay'],
          response:
            'Lời nói sắc bén chạm đúng nỗi uất ức của những người lính có anh em ở biên ải khiến hàng giáo trước mặt đồng loạt hạ xuống — Mã Kiệt tái mặt không dám động thủ!',
          targetNodeId: 'ch12_red_snow',
          effects: { influence: 8, scheme: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_red_snow',
      defaultCustomReaction:
        'Xe ngựa lăn bánh vượt qua cổng Tây trong gang tấc — nhưng ngay khi trở vào nội thành, tin dữ kinh hoàng từ phủ Tể tướng đã ập đến như sét đánh.',
    },

    ch11_teahouse_witness: {
      id: 'ch11_teahouse_witness',
      chapter: 11,
      chapterTitle: 'Đêm giông ở Lầu Tụ Hiền',
      location: 'Mật thất tầng áp mái Lầu Tụ Hiền · Chợ Tây kinh thành',
      paragraphs: [
        'Mưa gió đêm khuya quất rát mặt dọc những mái ngói san sát khu chợ Tây. Dưới ánh chớp lóe lên giữa bầu trời đen kịt, bạn cùng Thanh Trúc và nhóm ám vệ Phượng Nghi Cung luồn qua con hẻm nhỏ phía sau Lầu Tụ Hiền — nơi viên chủ sự kho lương Bắc Bình tên Lục Minh đang ẩn náu trong căn gác xép đầy mùi thuốc bắc.',
        'Vừa đẩy cánh cửa gỗ mục bước vào, bạn thấy một người đàn ông trung niên vai quấn băng trắng thấm máu đang ôm chặt chiếc bọc vải dầu, ánh mắt đầy cảnh giác chĩa con dao cùn về phía cửa. Nhưng ngay khi Thanh Trúc tháo mũ nón gọi khẽ hai tiếng “Lục thúc thúc”, người đàn ông ấy bỗng sững sờ bật khóc nức nở — ông chính là đồng liêu thân thiết nhất năm xưa của cha Thanh Trúc!',
        '“Tiểu Trúc... thúc cuối cùng cũng giữ được mạng để mang thứ này tới kinh thành!” Lục Minh run rẩy mở bọc vải dầu, trao vào tay bạn không chỉ bản sao đối chiếu từng chuyến lương bị Trấn Quốc Công đánh tráo, mà còn cả danh sách mười hai viên tướng bị ép ký nhận gạo mốc cùng dấu tay huyết thư của binh sĩ biên ải!',
        'Bỗng dưng tiếng kính vỡ và tiếng đao kiếm chạm nhau chát chúa vang lên từ tầng dưới — sát thủ áo đen của phủ Trấn Quốc Công đã lần ra mùi thuốc bắc và đang xông thẳng lên cầu thang gỗ! Khói mê bắt đầu bị thổi qua khe cửa, còn tiếng bước chân nặng nề ngày một áp sát.',
        'Bạn lập tức nhúng khăn tay vào ấm trà lạnh bịt miệng cho Lục Minh và Thanh Trúc, mắt đảo nhanh qua cửa sổ áp mái nối sang mái ngói nhà bên cạnh. Nếu nhân chứng sống này bỏ mạng đêm nay, công sức bao tháng qua sẽ đổ sông đổ bể!',
      ],
      briefParagraphs: [
        'Giữa đêm giông ở Lầu Tụ Hiền, bạn và Thanh Trúc gặp được Lục Minh — đồng liêu cũ của cha Thanh Trúc, người đang giữ bản đối chiếu sổ mật quân lương và bức huyết thư của binh sĩ biên ải.',
        'Ngay lúc đó, sát thủ áo đen của Trấn Quốc Công ập tới phóng khói mê bao vây tầng áp mái. Bạn phải đưa bằng được cả nhân chứng sống lẫn cuốn sổ mật thoát khỏi vòng vây.',
      ],
      choices: [
        {
          id: 'p11c_roof_escape',
          text: 'Cố ý hất đổ tủ chén tạo tiếng động về hướng cửa chính đánh lừa sát thủ, cùng ám vệ cõng Lục Minh vượt cửa sổ áp mái rút thẳng về hầm bí mật của Phượng Nghi Cung',
          nextNodeId: 'ch12_red_snow',
          highlight: true,
          effects: { scheme: 7, influence: 6 },
        },
        {
          id: 'p11c_public_alarm',
          text: 'Châm lửa đốt chiếc đèn lồng báo cháy treo ngoài hiên Lầu Tụ Hiền, hô hoán đánh thức cả khu phố và đội tuần tra Ngũ Thành Binh Mã Ti khiến sát thủ không dám lộ diện diệt khẩu',
          nextNodeId: 'ch12_red_snow',
          isPenaltyTrap: true,
          effects: { scheme: -18, favor: -12 },
        },
        {
          id: 'p11c_emperor_signal',
          text: 'Dùng ống lệnh pháo hiệu mật của Tiêu Huyền Dạ bắn thẳng lên trời mưa, giữ chặt cầu thang gỗ câu giờ chờ Long Vệ ập tới tóm gọn toàn bộ sát thủ làm bằng chứng sống!',
          nextNodeId: 'ch12_red_snow',
          effects: { favor: 8, scheme: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['ho hoan', 'tuan tra', 'bao chay', 'pho'],
          response:
            'Tiếng chiêng báo động vang khắp khu chợ Tây, đèn nhà dân bật sáng hàng loạt buộc đám sát thủ áo đen phải cay đắng rút lui trong bóng tối.',
          targetNodeId: 'ch12_red_snow',
          effects: { influence: 8, favor: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_red_snow',
      defaultCustomReaction:
        'Thoát khỏi Lầu Tụ Hiền khi trời đã chuyển lạnh cắt da, bạn nhìn lên bầu trời đỏ ánh lửa phía phủ Tể tướng — những bông tuyết đầu mùa bắt đầu rơi xuống như điềm báo ác mộng kiếp trước.',
    },

    // =========================================================================
    // CHƯƠNG 12 — ACT III CRISIS: ĐÊM TUYẾT ĐỎ
    // =========================================================================
    ch12_red_snow: {
      id: 'ch12_red_snow',
      chapter: 12,
      chapterTitle: 'Đêm tuyết đỏ phủ Tể tướng',
      location: 'Thanh Lan Cung & Cổng phủ Thẩm Tể tướng · Canh năm tuyết rơi',
      paragraphs: [
        'Tuyết đầu mùa bất ngờ rơi trắng trời kinh thành ngay sau cơn giông lạnh giá. Ánh đuốc bập bùng ngoài tường cung nhuộm những bông tuyết trắng tinh thành một màu đỏ rực rợn người — hệt như đêm tuyết đỏ năm Cảnh Hòa thứ năm từng ám ảnh từng giấc ngủ của bạn suốt hai kiếp người! Cánh cổng Thanh Lan Cung bất ngờ bị một đội cấm vệ lạ mặt đóng chặt từ bên ngoài, viện cớ có lệnh điều tra dư đảng Trường Xuân Cung.',
        'Thanh Trúc thở hổn hển luồn từ lối mật đạo sau vườn vào, sắc mặt tái mét: “Nương nương, nguy rồi! Trấn Quốc Công biết Liễu Quý phi không cứu được nữa nên quyết định lật bàn trong đêm! Lão ta dùng bức mật thư giả có con dấu phủ Tể tướng cấu kết Bắc Địch dâng gấp cho mấy vị lão thần võ tướng, nửa đêm tự ý dẫn quân bao vây kín phủ Thẩm Tể tướng rồi! Sáng mai vừa điểm trống thiết triều, lão sẽ ép bá quan dâng sớ xin tru di cả nhà họ Thẩm để tiện tay diệt luôn nương nương!”',
        'Trong khoảnh khắc, cảm giác tuyệt vọng lạnh buốt của kiếp trước ùa về như muốn bóp nghẹt lồng ngực bạn — ngày ấy bạn bất lực quỳ trên nền tuyết lãnh cung nghe tiếng trống hành quyết cha và các huynh trưởng. Nhưng lần này bạn không còn là cô thứ nữ ngây thơ tay không tấc sắt nữa! Trong tay áo bạn lúc này có cuốn sổ mật quân lương gốc, có nhân chứng sống Lục Minh đang được ám vệ bảo vệ, và có Tống Hoàng hậu sẵn sàng mở đường.',
        'Bầu trời phương Đông chỉ còn chưa đầy một canh giờ nữa sẽ hửng sáng. Tiếng trống báo giờ đại triều ở điện Kim Loan sắp gióng lên. Thanh Lan Cung đang bị cấm vệ phe họ Liễu phong tỏa gắt gao, phủ Tể tướng đứng trước bờ vực máu chảy thành sông, còn Tiêu Huyền Dạ đang một mình đối mặt với sức ép của hàng chục võ tướng ngoại thích trên điện.',
        'Bạn khoác lên mình chiếc áo choàng trắng viền lông cáo, siết chặt cuốn sổ mật quân lương vào ngực. Kiếp trước nhà họ Thẩm chết trong tuyết đỏ — kiếp này, chính bạn sẽ khiến tuyết đỏ hôm nay nhuộm máu thế lực họ Liễu!',
      ],
      briefParagraphs: [
        'Tuyết đầu mùa nhuộm đỏ ánh đuốc — ác mộng kiếp trước tái hiện! Trấn Quốc Công liều mạng dùng mật thư giả thông địch nửa đêm bao vây phủ Thẩm Tể tướng, đồng thời cho cấm vệ phản bội phong tỏa Thanh Lan Cung chờ giờ thiết triều ép tru di cả tộc họ Thẩm.',
        'Nắm chặt cuốn sổ mật quân lương và nhân chứng sống trong tay, chỉ còn một canh giờ trước trống đại triều điện Kim Loan — bạn phải chọn cách phá vòng vây quyết định sinh tử của cả gia tộc.',
      ],
      choices: [
        {
          id: 'p12_charge_hall',
          text: 'Dùng lệnh bài phượng hoàng cùng Tống Hoàng hậu mở mật đạo Phượng Nghi Cung, bất chấp cung quy hậu cung không được lên triều, đích thân ôm sổ mật và dẫn nhân chứng xông thẳng lên điện Kim Loan!',
          nextNodeId: 'ch13_golden_hall_charge',
          isPenaltyTrap: true,
          effects: { favor: -16, scheme: 6, influence: 6 },
        },
        {
          id: 'p12_pincer_emperor',
          text: 'Sai ám vệ mang mật tín kèm ấn ngọc long văn báo trước cho Tiêu Huyền Dạ bố trí Long Vệ bao vây ngoài điện, cố tình để Trấn Quốc Công đắc ý đọc xong thư giả rồi mới đồng loạt phản công!',
          nextNodeId: 'ch13_emperor_pincer',
          highlight: true,
          effects: { favor: 8, scheme: 7 },
        },
        {
          id: 'p12_rally_dowager',
          text: 'Trước khi lên điện Kim Loan, rẽ qua Từ Ninh Cung đánh thức Thái hậu và cho người rải bản sao tội trạng bớt xén quân lương tới phủ các vị lão thần thanh liêm, tạo thế công phẫn khắp triều đình!',
          nextNodeId: 'ch13_golden_hall_charge',
          effects: { influence: 9, favor: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['xong len', 'dien kim loan', 'mat dao', 'nhan chung'],
          response:
            'Cánh cửa mật đạo sau Phượng Nghi Cung bật mở giữa màn tuyết bay. Tống Hoàng hậu đích thân khoác áo choàng cho bạn: “Đi đi, hôm nay cả hai chúng ta sẽ đòi lại công bằng cho Đại Cảnh!”',
          targetNodeId: 'ch13_golden_hall_charge',
          effects: { scheme: 7, influence: 6 },
        },
        {
          keywords: ['hoang de', 'long ve', 'mat tin', 'bao vay', 'giap cong'],
          response:
            'Ám vệ mang tín vật long văn vượt tuyết luồn thẳng vào hậu điện Càn Thanh — chỉ một khắc sau, ánh đèn hiệu màu đỏ đáp lời từ đỉnh điện báo tin Tiêu Huyền Dạ đã sẵn sàng khép lưới!',
          targetNodeId: 'ch13_emperor_pincer',
          effects: { favor: 8, scheme: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_golden_hall_charge',
      defaultCustomReaction:
        'Giữa màn tuyết trắng nhuộm đỏ ánh đuốc, bước chân bạn không hề run rẩy — giờ phút định đoạt vận mệnh hai kiếp người cuối cùng đã điểm.',
    },

    // =========================================================================
    // CHƯƠNG 13 — CLIMAX: ĐẠI CHIẾN ĐIỆN KIM LOAN (2 NHÁNH)
    // =========================================================================
    ch13_golden_hall_charge: {
      id: 'ch13_golden_hall_charge',
      chapter: 13,
      chapterTitle: 'Huyết thư và sổ mật nơi điện Kim Loan',
      location: 'Điện Kim Loan · Rạng sáng đại triều',
      paragraphs: [
        'Trống đại triều vang rền giữa màn tuyết rơi nặng hạt. Bên trong điện Kim Loan, bầu không khí căng thẳng đến mức tưởng như không khí cũng đông cứng. Trấn Quốc Công Liễu Hoằng mặc giáp trụ uy nghiêm quỳ một gối, giơ cao bức mật thư giả có đóng dấu phủ Tể tướng gào lớn: “Bệ hạ! Chứng cứ thông đồng Bắc Địch đã rõ rành rành! Xin bệ hạ hạ chỉ bắt giam Thẩm Tể tướng, tịch biên phủ họ Thẩm và phế truất yêu nữ Thẩm Chiêu Nghi để yên lòng ba quân!” Hàng chục võ tướng phe họ Liễu đồng loạt quỳ rạp hô vang ép cung.',
        'Phụ thân bạn đứng thẳng lưng giữa đại điện, râu tóc bạc phơ mà khí tiết không hề khuất phục. Trên long ỷ, Tiêu Huyền Dạ nheo đôi mắt phượng lạnh lẽo chưa kịp cất tiếng thì cánh cửa lớn nặng nghìn cân của điện Kim Loan bỗng bật tung trong gió tuyết! Cả trăm văn võ bá quan đồng loạt ngoái đầu kinh hãi: một nữ tử khoác áo choàng trắng tinh điểm bông tuyết, tóc cài cây trâm phượng bạc của Hoàng hậu, hiên ngang bước qua hàng kích sáng loáng tiến thẳng vào trung tâm đại điện!',
        '“Lớn mật! Phi tần hậu cung nào dám phá lễ xông lên điện Kim Loan?” Trấn Quốc Công gầm lên định phất tay gọi cấm vệ kéo bạn ra. Nhưng giọng bạn vang lên trong trẻo mà sắc lạnh như tiếng chuông đồng đập tan mọi ồn ào: “Trấn Quốc Công sợ nghe sự thật đến mức không dám để thần thiếp dâng cuốn sổ mật quân lương bị bớt xén hai mươi vạn thạch từ biệt viện thành Tây của ngài lên bệ hạ sao?”',
        'Bạn giơ cao cuốn sổ mật bìa da cháy góc cùng bức huyết thư đầy dấu tay đỏ thẫm của tướng sĩ biên ải, đồng thời ra hiệu cho Lục Minh — viên chủ sự kho lương với vết thương vẫn còn thấm máu — cùng đội ám vệ bước thẳng lên trước long án! Tiếp sau đó, Tống Hoàng hậu và nội giám Từ Ninh Cung mang ý chỉ của Thái hậu cũng đồng loạt xuất hiện ngay bậc thềm ngọc: “Bệ hạ, bức thư tố cáo phủ Tể tướng kia là giả — ngay cả bản nháp tập chép nét chữ Thẩm Tể tướng cũng vừa bị thu giữ trong chính mật thất của phủ Trấn Quốc Công!”',
        'Sắc mặt Trấn Quốc Công Liễu Hoằng trong chớp mắt xám ngoét như tro tàn! Tiêu Huyền Dạ bật đứng dậy khỏi long ỷ, giọng thiên tử vang rền chấn động mái điện: “Long Vệ đâu! Lập tức tước binh quyền Trấn Quốc Công Liễu Hoằng, bắt giam toàn bộ phản thần liên quan vụ quân lương, giải vây phủ Thẩm Tể tướng ngay lập tức!” Khi tiếng giáp sắt của Long Vệ trung thành tràn vào khống chế hoàn toàn phe ngoại thích, ánh mắt Tiêu Huyền Dạ xuyên qua làn tuyết sáng sớm khóa chặt lấy bạn — trong đó rực cháy niềm tự hào, kính trọng và một thứ tình cảm sâu nặng không còn che giấu.',
      ],
      briefParagraphs: [
        'Giữa lúc Trấn Quốc Công ép bá quan luận tội tru di nhà họ Thẩm trên điện Kim Loan, bạn khoác áo trắng giữa gió tuyết phá lệ xông thẳng vào đại điện cùng cuốn sổ mật quân lương, huyết thư biên ải và nhân chứng sống Lục Minh.',
        'Với sự yểm trợ của Hoàng hậu và ý chỉ Thái hậu, toàn bộ âm mưu làm giả mật thư bị phơi bày. Tiêu Huyền Dạ hạ lệnh Long Vệ bắt sống Trấn Quốc Công, giải vây phủ Tể tướng và bẻ gãy triệt để thế lực ngoại thích họ Liễu.',
      ],
      choices: [
        {
          id: 'p13a_bow_ruler',
          text: 'Dâng cuốn sổ mật bằng cả hai tay lên bậc thềm ngọc, nhìn thẳng vào mắt Tiêu Huyền Dạ mỉm cười nhẹ nhõm: “Thần thiếp đã giữ đúng lời hứa đêm mưa — không để bệ hạ đánh ván cờ này một mình”',
          nextNodeId: 'ch14_throne_choice',
          highlight: true,
          effects: { favor: 9, influence: 3 },
        },
        {
          id: 'p13a_demand_reform',
          text: 'Cúi đầu tâu thẳng trước văn võ bá quan: xin lập chế độ giám sát quân lương độc lập và mở kho tịch thu tài sản nhà họ Liễu cấp phát ngay cho biên ải cùng dân nghèo miền Bắc',
          nextNodeId: 'ch14_throne_choice',
          effects: { influence: 8, scheme: 6 },
        },
        {
          id: 'p13a_finish_root',
          text: 'Trình luôn danh sách quan lại nhận hối lộ trong sổ mật để Tiêu Huyền Dạ nhân đà thanh lọc sạch sẽ cả triều đình, không để mầm họa ngoại thích sống sót thêm lần nào nữa',
          nextNodeId: 'ch14_throne_choice',
          effects: { scheme: 9, favor: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['giam sat', 'cuu te', 'dan ngheo', 'bien ai'],
          response:
            'Lời tâu vì dân vì nước giữa điện Kim Loan khiến ngay cả những lão thần bảo thủ nhất cũng phải cúi đầu bái phục khí phách của Thẩm Chiêu Nghi.',
          targetNodeId: 'ch14_throne_choice',
          effects: { influence: 8, scheme: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_throne_choice',
      defaultCustomReaction:
        'Tuyết ngừng rơi khi nắng mai chiếu xuyên qua cổng điện Kim Loan — ác mộng kiếp trước đã chính thức tan thành mây khói.',
    },

    ch13_emperor_pincer: {
      id: 'ch13_emperor_pincer',
      chapter: 13,
      chapterTitle: 'Lưỡng long giáp công bẻ gãy ngoại thích',
      location: 'Điện Kim Loan · Rạng sáng đại triều',
      paragraphs: [
        'Sáng sớm tuyết phủ trắng sân rồng. Bên trong điện Kim Loan, Trấn Quốc Công Liễu Hoằng đắc ý đọc vang từng chữ trong bức mật thư giả vu oan phủ Thẩm Tể tướng thông đồng giặc Bắc Địch. Thấy Tiêu Huyền Dạ ngồi yên lắng nghe với vẻ mặt trầm mặc, lão càng hăng hái kéo theo gần hai mươi vị võ tướng và quan lại tâm phúc đồng loạt đứng ra phụ họa, ép Hoàng đế lập tức ký chỉ tru di cả phủ họ Thẩm.',
        'Đợi cho tất cả những kẻ đồng lõa phe họ Liễu đều đã bước ra khỏi hàng tự lộ mặt, khóe môi Tiêu Huyền Dạ mới khẽ nhếch lên một đường lạnh buốt như kiếm sắc: “Xem ra các khanh đều rất nóng lòng muốn định tội Tể tướng. Chỉ tiếc... trẫm vừa mới nhận được một món quà khác thú vị hơn nhiều. Mời Thẩm Chiêu Nghi lên điện!”',
        'Cả đại điện ồ lên chấn động! Giữa ánh mắt kinh hoàng tột độ của Trấn Quốc Công, bạn ung dung bước từ sau bình phong long điện ra trong bộ cung trang đoan trang, theo sau là Thanh Trúc bưng cuốn sổ mật quân lương gốc cùng nhân chứng Lục Minh và bản nháp mật thư giả thu giữ từ biệt viện thành Tây! Không chỉ vậy, tiếng giáp sắt vang dội từ bốn phía quảng trường điện Kim Loan báo hiệu toàn bộ Long Vệ trung thành do Tiêu Huyền Dạ bí mật điều động từ đêm qua đã khóa chặt mọi cửa ngõ!',
        '“Trấn Quốc Công,” bạn mỉm cười lạnh lẽo nhìn kẻ từng đẩy gia tộc mình vào chỗ chết ở kiếp trước, “ngài lo lắng cho biên ải đến vậy, sao không giải thích trước bá quan về hai mươi vạn thạch gạo mốc có đóng dấu đầu hổ phủ ngài và hai vị Ngự sử chết oan tháng trước?” Khi Lục Minh cất giọng dõng dạc kể rõ từng chuyến lương bị đánh tráo và giơ lên huyết thư của binh sĩ, mấy vị võ tướng vừa hùa theo lập tức mềm nhũn chân quỳ rạp xuống xin tha mạng.',
        'Trấn Quốc Công tuyệt vọng rút kiếm định lao lên long ỷ liều chết, nhưng chưa kịp bước quá ba bước đã bị chính Tiêu Huyền Dạ vung thanh thượng phương bảo kiếm chém gãy vũ khí ngay giữa điện! Lão gục xuống nền đá lạnh buốt trong tiếng hô vạn tuế rung chuyển trời đất. Đứng cạnh bậc long ỷ, Tiêu Huyền Dạ thu kiếm vào vỏ rồi đưa tay nắm lấy bàn tay bạn trước mặt toàn bộ triều thần — ván cờ vây năm ấy cuối cùng đã đại thắng toàn cục.',
      ],
      briefParagraphs: [
        'Theo đúng kế hoạch giáp công đã hẹn trước, Tiêu Huyền Dạ cố tình để Trấn Quốc Công và toàn bộ phe cánh tự bước ra lộ mặt rồi mới triệu bạn cùng sổ mật quân lương và nhân chứng Lục Minh bước ra từ sau bình phong long điện.',
        'Long Vệ lập tức bao vây kín điện Kim Loan, Tiêu Huyền Dạ tự tay chém gãy kiếm của Trấn Quốc Công khi lão định liều chết chống cự. Toàn bộ thế lực ngoại thích họ Liễu sụp đổ trong một buổi sáng.',
      ],
      choices: [
        {
          id: 'p13b_stand_beside',
          text: 'Đặt tay vào lòng bàn tay ấm nóng của Tiêu Huyền Dạ giữa ánh mắt kinh ngạc của bá quan, mỉm cười khẽ: “Từ nay về sau, bầu trời Đại Cảnh không còn bóng mây ngoại thích nữa”',
          nextNodeId: 'ch14_throne_choice',
          highlight: true,
          effects: { favor: 9, scheme: 5 },
        },
        {
          id: 'p13b_cleanse_court',
          text: 'Dâng lên toàn bộ danh sách đồng lõa đã đối chiếu kỹ lưỡng, đề nghị thiết lập Ty Giám Sát Quân Lương trực thuộc hoàng đế để nắm chắc huyết mạch triều chính',
          nextNodeId: 'ch14_throne_choice',
          effects: { scheme: 9, favor: 4 },
        },
        {
          id: 'p13b_mercy_soldiers',
          text: 'Khuyên Hoàng đế chỉ trừng trị kẻ cầm đầu, khoan hồng cho binh sĩ cấp dưới bị ép buộc và lập tức ban lệnh cứu tế gia quyến tướng sĩ phương Bắc — thu phục trọn vẹn nhân tâm ba quân',
          nextNodeId: 'ch14_throne_choice',
          effects: { influence: 9, favor: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['ty giam sat', 'quyen', 'danh sach', 'thanh loc'],
          response:
            'Sự quyết đoán và tầm nhìn chính trị sắc bén của bạn khiến cả triều văn võ vừa kinh ngạc vừa tâm phục — tên Thẩm Chiêu Nghi bắt đầu được đặt ngang hàng bậc lương thần.',
          targetNodeId: 'ch14_throne_choice',
          effects: { scheme: 9, favor: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_throne_choice',
      defaultCustomReaction:
        'Bão tuyết mùa đông đã tan, nhường chỗ cho mùa xuân rực rỡ nhất lịch sử Đại Cảnh.',
    },

    // =========================================================================
    // CHƯƠNG 14 — LỰA CHỌN ĐỊNH MỆNH TRÊN THỀM NGỌC
    // =========================================================================
    ch14_throne_choice: {
      id: 'ch14_throne_choice',
      chapter: 14,
      chapterTitle: 'Ánh bình minh trên Tử Cấm Thành',
      location: 'Thềm ngọc Điện Phượng Nghi · Mùa xuân năm Cảnh Hòa thứ tư',
      paragraphs: [
        'Một năm trôi qua nhanh như giấc mộng. Bão tố triều chính đã hoàn toàn lắng xuống: Trấn Quốc Công Liễu Hoằng cùng đám phản thần chịu án trảm ngoài Ngọ Môn, gia sản tham ô sung công làm quân phí và cứu trợ miền Bắc; còn Liễu thị từng một thời khuynh đảo hậu cung bị phế thành thứ nhân, đày vào chính căn lãnh cung lạnh lẽo nơi bạn từng bỏ mạng ở kiếp trước. Phụ thân bạn được phong Nhất phẩm Thái phó, phủ họ Thẩm bình an vững chãi, còn Thanh Trúc đã chính thức rửa sạch nỗi oan khuất cho cha mình trước bia mộ quê nhà.',
        'Sáng xuân nắng ấm rải vàng lên những mái ngói lưu ly tráng lệ. Hoa đào trước điện Càn Thanh lại nở rực rỡ như đêm tuyển tú định mệnh năm nào bạn mở mắt sống lại — nhưng mùi gió xuân hôm nay đã không còn vương chút mùi độc dược hay máu tanh nào nữa. Chỉ có hương trà thanh khiết và tiếng chim én liệng vòng trên bầu trời trong xanh.',
        'Tống Hoàng hậu sau khi khỏi hẳn bệnh cũ đã mỉm cười dâng sớ xin xuất gia tĩnh dưỡng tại chùa Hương Sơn thanh tịnh, buông bỏ mọi ràng buộc chốn thâm cung và đích thân tiến cử bạn kế vị chính cung. Trước khi rời đi, bà nắm tay bạn nói khẽ: “Muội xứng đáng với bất kỳ bầu trời nào muội muốn chọn.”',
        'Trên bậc thềm ngọc cao nhất của Điện Phượng Nghi, Tiêu Huyền Dạ đứng sóng vai bên bạn nhìn xuống toàn bộ kinh thành phồn hoa. Đôi mắt phượng từng lạnh lẽo đa nghi năm xưa nay chỉ còn lại ánh nhìn dịu dàng, sâu thẳm và trọn vẹn sự tôn trọng. Ngài mở chiếc hộp gấm chạm rồng, nâng ra chiếc phượng ấn bằng bạch ngọc khắc chín con chim phượng đang sải cánh đặt trước mặt bạn.',
        '“Thẩm Chiêu Nghi,” giọng ngài trầm ấm vang lên giữa tiếng gió xuân xào xạc, “một năm trước trẫm từng hỏi nàng muốn ân sủng hay muốn bảo vệ gia tộc. Hôm nay cả hai điều ấy nàng đều đã làm trọn vẹn vượt xa mọi dự liệu của trẫm. Nhưng trẫm nhớ rất rõ ánh mắt của nàng — bốn bức tường son này chưa bao giờ có thể trói buộc cánh phượng hoàng. Chiếc phượng ấn ở ngay đây, và cả thiên hạ này cũng mở rộng trước mắt nàng. Nói trẫm nghe — phần đời còn lại, nàng muốn chọn con đường nào?”',
      ],
      briefParagraphs: [
        'Thế lực ngoại thích họ Liễu sụp đổ hoàn toàn, Liễu Quý phi vào lãnh cung, phủ Tể tướng được trọng thưởng và biên ải bình yên. Tống Hoàng hậu khỏi bệnh xin xuất gia tĩnh dưỡng và đích thân tiến cử bạn.',
        'Giữa mùa xuân hoa đào nở rực trên thềm ngọc Điện Phượng Nghi, Tiêu Huyền Dạ nâng chiếc phượng ấn bạch ngọc đặt trước mặt bạn — để chính bạn tự tay viết nên chương cuối cùng cho vận mệnh đời mình.',
      ],
      choices: [
        {
          id: 'p14_empress',
          text: 'Đón lấy phượng ấn bằng cả hai tay, cùng Tiêu Huyền Dạ lập nên một hậu cung thanh liêm và mở ra thời đại thái bình thịnh trị',
          nextNodeId: 'end_true_empress',
          highlight: true,
          requires: { stat: 'favor', min: 75 },
          lockedHint: 'Cần Thánh sủng ≥ 75 để mở khóa kết cục Mẫu Nghi Thiên Hạ',
        },
        {
          id: 'p14_female_emperor',
          text: 'Mỉm cười tiếp nhận ấn tín nhiếp chính bên cạnh ngai vàng — từng bước cải cách triều cương, vượt khỏi rèm châu trở thành Nữ Đế kiệt xuất ghi danh sử sách',
          nextNodeId: 'end_sovereign_queen',
          requires: { stat: 'scheme', min: 85 },
          lockedHint: 'Cần Mưu lược ≥ 85 để mở khóa kết cục ẩn Phượng Hoàng Lâm Triều',
        },
        {
          id: 'p14_beloved',
          text: 'Nhận lấy phượng ấn nhưng mỉm cười ra một điều kiện chưa từng có tiền lệ: bãi bỏ lệ tuyển tú ba năm một lần, giữ trọn lời thề nhất sinh nhất thế bên nhau',
          nextNodeId: 'end_eternal_love',
          requires: { stat: 'influence', min: 72 },
          lockedHint: 'Cần Nhân tâm ≥ 72 để thuyết phục triều đình bãi bỏ tuyển tú',
        },
        {
          id: 'p14_freedom',
          text: 'Nhẹ nhàng khép nắp hộp phượng ấn lại, xin một đạo thánh chỉ giả bệnh xuất cung — giũ bỏ mọi mưu toan lồng son để tự do du ngoạn sông nước Giang Nam',
          nextNodeId: 'end_free_phoenix',
        },
      ],
      customReactions: [
        {
          keywords: ['tu do', 'giang nam', 'roi khoi', 'buong bo', 'xuat cung'],
          response:
            'Tiêu Huyền Dạ khựng lại một nhịp rồi bật cười nhẹ nhõm, tự tay viết xuống đạo thánh chỉ thông hành đặc biệt chỉ dành riêng cho cánh phượng thích trời cao.',
          targetNodeId: 'end_free_phoenix',
        },
      ],
      defaultCustomTargetNodeId: 'end_free_phoenix',
      defaultCustomReaction:
        'Gió xuân cuốn cánh hoa đào bay ngang bầu trời Tử Cấm Thành — vận mệnh của Thẩm Chiêu Nghi từ đây hoàn toàn do chính tay bạn nắm giữ.',
    },

    // =========================================================================
    // CHƯƠNG 15 — 4 KẾT CỤC ĐỈNH CAO
    // =========================================================================
    end_true_empress: {
      id: 'end_true_empress',
      chapter: 15,
      chapterTitle: 'Kết cục · Mẫu Nghi Thiên Hạ',
      location: 'Đại lễ Sách phong Hoàng hậu · Điện Thái Hòa',
      paragraphs: [
        'Sáng mùng tám tháng Tư, tiếng chuông đại lễ ngân vang khắp cửu môn kinh thành, chấn động cả bầu trời trong vắt không một gợn mây. Trong bộ phượng bào đỏ rực thêu chín con chim phượng bằng chỉ vàng thật, bạn bước từng bước khoan thai qua trăm bậc thềm đá cẩm thạch trắng muốt của điện Thái Hòa. Hai bên bậc thềm, hàng nghìn văn võ bá quan mặc triều phục chỉnh tề đồng loạt cúi đầu — trong hàng đầu, ánh mắt ngập tràn tự hào và rưng rưng nước mắt của phụ thân bạn sáng rực như sao mai.',
        'Đứng trên bậc cao nhất, Tiêu Huyền Dạ không chờ lễ quan xướng xong đã bước xuống hai bậc, tự tay nắm lấy bàn tay bạn trước ánh nhìn ngưỡng vọng của toàn triều đình. Bàn tay vị đế vương ấm áp và vững chãi, khẽ siết nhẹ các ngón tay bạn như một lời thề không cần ngôn từ: “Thẩm Chiêu Nghi, từ hôm nay, giang sơn này có nàng cùng trẫm đồng hành.”',
        'Sắc lệnh đầu tiên sau ngày đăng ngôi Hoàng hậu của bạn khiến cả hậu cung lẫn kinh thành chấn động: phá bỏ toàn bộ khu lãnh cung âm u đổ nát phía Tây Bắc để xây dựng Y Quán Dược Thảo chuyên bào chế thuốc miễn phí cứu trợ dân nghèo mỗi mùa đông tới. Thanh Trúc được phong làm Nữ quan Nhất phẩm tổng quản lục cung, còn những cung nữ đến tuổi đều được ban bạc hồi hương đoàn tụ cùng gia đình.',
        'Mùa xuân năm thứ mười triều Cảnh Hòa, hoa đào trước điện Càn Thanh lại nở rộ. Bạn và Tiêu Huyền Dạ ngồi bên bàn cờ vây dưới mái hiên nắng ấm; ngoài kia là tiếng cười trong trẻo của vị thái tử nhỏ đang chạy đuổi theo cánh hoa rơi. Kiếp trước năm năm tuyết lạnh đã hóa thành hư vô — sử sách Đại Cảnh ngàn đời sau vẫn nhắc tới Thẩm Hoàng hậu trí dũng song toàn, người cùng Cảnh Hòa Đế mở ra ba mươi năm thái bình thịnh trị bậc nhất trong lịch sử.',
      ],
      briefParagraphs: [
        'Bạn chính thức đăng ngôi Mẫu Nghi Thiên Hạ trong đại lễ sách phong tráng lệ tại điện Thái Hòa, nắm tay Tiêu Huyền Dạ trước sự kính phục của toàn bộ văn võ bá quan.',
        'Bạn hạ lệnh phá bỏ khu lãnh cung tàn khốc năm xưa xây thành vườn dược thảo cứu tế dân nghèo, cùng Tiêu Huyền Dạ mở ra ba mươi năm thái bình thịnh trị rực rỡ nhất lịch sử Đại Cảnh.',
      ],
      choices: [],
      ending: {
        id: 'hcpv_empress',
        code: 'TRUE ENDING · 1/6',
        title: 'Mẫu Nghi Thiên Hạ',
        subtitle: 'Trí tuệ, nhân tâm và thánh sủng viên mãn trên đỉnh cao hậu cung.',
        tier: 'true',
        summary:
          'Bạn đã bảo vệ trọn vẹn gia tộc, trừng trị kẻ ác và bước lên ngôi vị Hoàng hậu được cả triều đình lẫn bách tính kính phục.',
      },
    },

    end_sovereign_queen: {
      id: 'end_sovereign_queen',
      chapter: 15,
      chapterTitle: 'Kết cục · Phượng Hoàng Lâm Triều',
      location: 'Chính điện Thái Hòa · Mười năm sau',
      paragraphs: [
        'Không cam phận đứng lặng lẽ sau bức rèm châu sơn son, bạn chọn con đường mà chưa một nữ tử nào trong ba trăm năm triều Đại Cảnh từng dám bước lên. Khi Tiêu Huyền Dạ ngự giá thân chinh dẹp yên tàn dư Bắc Địch ở biên ải, bạn đường đường chính chính tiếp nhận ngọc tỷ giám quốc — không phải bằng sự mềm mỏng cầu toàn, mà bằng bản lĩnh quyết đoán sắc như thép tôi.',
        'Trong ba năm nhiếp chính, bạn mở rộng khoa cử đón hiền tài hàn môn bất kể xuất thân, thành lập Ty Giám Sát Quân Lương độc lập xóa sạch nạn tham ô, lại cho mở ba thương cảng lớn thông thương hàng hải khiến quốc khố dồi dào gấp bội. Những lão thần ban đầu kịch liệt phản đối chuyện nữ tử dự chính, đứng trước bảng báo cáo thuế khóa sung túc và biên cương yên bình, từng người một đều phải ngậm miệng rồi dần chuyển sang tâm phục khẩu phục.',
        'Khi Tiêu Huyền Dạ khải hoàn trở về, ngài nhìn bản đồ giang sơn ngày càng hưng thịnh trong tay bạn mà bật cười sảng khoái, tự nguyện đặt thêm một chiếc ngai phượng dát vàng ngang hàng ngay bên cạnh long ỷ giữa điện Thái Hòa — ban chiếu đồng triều nhị thánh, rồi nhiều năm sau trao trọn ấn tín tối thượng cho vị nữ chủ nhân kiệt xuất nhất thiên hạ.',
        'Mười năm sau, đứng trên bậc cao nhất điện Thái Hòa đón ánh bình minh rực rỡ chiếu xuống muôn dân no ấm, gió sớm thổi tung vạt áo bào thêu kim phượng uy nghi. Không còn ai nhớ tới một thứ nữ phủ Tể tướng yếu đuối năm xưa nữa — sử xanh Đại Cảnh trang trọng khắc tên vị Nữ Đế đầu tiên và duy nhất từng tự tay viết lại vận mệnh cả một triều đại.',
      ],
      briefParagraphs: [
        'Vượt ra khỏi mọi giới hạn rèm châu hậu cung, bạn dùng mưu lược kinh thiên động địa cải cách khoa cử, mở thương cảng hàng hải và thanh lọc hoàn toàn triều chính khiến quần thần tâm phục khẩu phục.',
        'Đứng trên đỉnh cao quyền lực tối thượng bên chiếc ngai vàng rực rỡ ánh mặt trời, bạn trở thành vị Nữ Đế kiệt xuất duy nhất ghi danh muôn đời trong lịch sử Đại Cảnh.',
      ],
      choices: [],
      ending: {
        id: 'hcpv_sovereign',
        code: 'SECRET POWER ENDING · 2/6',
        title: 'Phượng Hoàng Lâm Triều',
        subtitle: 'Phá vỡ mọi giới hạn của chốn thâm cung để trực tiếp viết lại lịch sử.',
        tier: 'secret',
        summary:
          'Mưu lược sắc bén vượt bậc đưa bạn từ một tú nữ suýt bị hãm hại trở thành người cầm trịch vận mệnh cả giang sơn.',
      },
    },

    end_eternal_love: {
      id: 'end_eternal_love',
      chapter: 15,
      chapterTitle: 'Kết cục · Nhất Sinh Nhất Thế',
      location: 'Vườn đào Thanh Lan Cung · Đêm hội hoa đăng',
      paragraphs: [
        'Khi bạn đặt ra điều kiện bãi bỏ lệ tuyển tú ba năm một lần, cả triều đình ban đầu như dậy sóng. Thế nhưng uy tín và nhân tâm bạn gây dựng suốt một năm qua — từ Thái hậu, Phượng Nghi Cung, các lão thần thanh liêm cho đến lời tung hô của bách tính kinh thành vì công cứu ba vạn tướng sĩ biên ải — đã trở thành ngọn gió mạnh mẽ đánh tan mọi lời dị nghị. Trước toàn bộ văn võ bá quan, Tiêu Huyền Dạ đích thân đóng ngọc tỷ ban xuống đạo thánh chỉ chưa từng có tiền lệ: vĩnh viễn bãi bỏ tuyển tú, ban hồi môn giải phóng các cung nữ về quê lập gia đình, hậu cung lục viện từ nay chỉ giữ duy nhất một vị Hoàng hậu.',
        'Những cung điện xa hoa từng chất chứa bao oán hận và mưu mô bỗng trở nên thanh bình lạ thường. Thanh Lan Cung được giữ nguyên làm nơi nghỉ ngơi yêu thích nhất của hai người, bên ngoài trồng thêm hàng trăm gốc đào và khóm trúc xanh rì rào quanh năm.',
        'Đêm hội hoa đăng mùa xuân, ánh đèn thả trôi lấp lánh khắp mặt hồ sen nơi hai người từng đứng dưới cơn mưa thu năm nào. Tiêu Huyền Dạ tháo bỏ mũ miện nặng nề, chỉ mặc bộ trường bào thanh nhã tự tay chải tóc và cài chiếc trâm phượng bạch ngọc lên mái tóc đen mượt của bạn.',
        '“Thẩm Chiêu Nghi,” ngài vòng tay ôm lấy vai bạn từ phía sau, ánh mắt chứa trọn cả trời sao rực rỡ phản chiếu dưới hồ, “kiếp này ngai vàng là trách nhiệm với thiên hạ, còn trái tim Tiêu Huyền Dạ chỉ thuộc về một mình nàng. Mùa xuân này, và hàng chục mùa xuân sau nữa, chúng ta cùng nhau già đi.” Giữa sắc hoa đào rơi nhẹ trên vai áo, mọi vết thương của hai kiếp người cuối cùng đã được chữa lành trọn vẹn.',
      ],
      briefParagraphs: [
        'Nhờ nhân tâm vững chắc trong ngoài triều đình, Tiêu Huyền Dạ phá lệ ban chiếu bãi bỏ tuyển tú, giải tán hậu cung và chỉ giữ duy nhất một mình bạn ở ngôi vị Hoàng hậu trọn đời.',
        'Đêm hoa đăng bên hồ sen dưới tán hoa đào rực rỡ, vị đế vương từng đa nghi nhất thiên hạ tự tay cài trâm lên tóc bạn, giữ trọn lời thề nhất sinh nhất thế không đổi thay.',
      ],
      choices: [],
      ending: {
        id: 'hcpv_love',
        code: 'ROMANTIC ENDING · 3/6',
        title: 'Nhất Sinh Nhất Thế',
        subtitle: 'Biến trái tim vị hoàng đế đa nghi nhất trở thành bến đỗ duy nhất của đời mình.',
        tier: 'good',
        summary:
          'Bạn không chỉ thắng trong cuộc chiến cung đấu mà còn chạm tới chân tình hiếm có nhất chốn hoàng cung.',
      },
    },

    end_free_phoenix: {
      id: 'end_free_phoenix',
      chapter: 15,
      chapterTitle: 'Kết cục · Cánh Phượng Rời Lồng Son',
      location: 'Sông nước Giang Nam · Thuyền hoa buổi sớm',
      paragraphs: [
        'Không ai hiểu rõ sự lạnh lẽo phía sau những bức tường son gác tía hơn kẻ đã từng chết một lần trong lãnh cung. Khi gia tộc họ Thẩm đã bình an vững chắc, oan khuất của cha Thanh Trúc đã được rửa sạch và kẻ thù kiếp trước đã trả đủ giá đắt, bạn mỉm cười nhẹ nhàng khép nắp hộp phượng ấn bạch ngọc lại — từ bỏ ngôi vị mà biết bao nữ tử cả đời tranh giành đổ máu.',
        'Tiêu Huyền Dạ im lặng nhìn bạn rất lâu dưới tán hoa đào, trong mắt thoáng qua nỗi lưu luyến sâu thẳm nhưng cuối cùng ngài vẫn tôn trọng khát vọng tự do của cánh phượng hoàng. Một tháng sau, hoàng cung truyền tin Thẩm Chiêu Nghi mắc bệnh nhẹ xin về biệt trang phương Nam tĩnh dưỡng vĩnh viễn; còn lúc sương sớm chưa tan ngoài cổng thành phía Nam, một chiếc xe ngựa giản dị mang theo túi bạc, lệnh bài thông hành đặc biệt cùng cô em gái kết nghĩa Thanh Trúc đã thong thả lăn bánh hướng về Giang Nam.',
        'Nửa năm sau, bên bến nước liễu rủ lơ thơ của trấn cổ Tô Châu, một trà quán nhỏ mang tên “Thanh Lan Các” trở thành chốn dừng chân nổi tiếng của tao nhân mặc khách. Mỗi sớm mai, bạn mặc áo lụa xanh nhạt ngồi bên hiên gỗ pha ấm trà hoa đào tinh khiết không chút độc tính, ngắm thuyền hoa lướt nhẹ qua cầu đá cong cong và nghe Thanh Trúc cười giòn tan trò chuyện cùng khách phương xa.',
        'Đôi khi vào những chiều xuân mưa lất phất, vẫn có một vị công tử mặc trường bào huyền sắc dung mạo tuấn tú bất phàm ghé qua uống cạn một chén trà, chơi dở nửa ván cờ vây rồi lặng lẽ để lại một cành hoa đào tươi trên bàn gỗ trước khi rời đi. Bạn nâng chén trà mỉm cười nhìn theo bóng thuyền xa dần trong làn sương khói Giang Nam — không còn lồng son, không còn mưu toan, bầu trời rộng lớn này cuối cùng đã hoàn toàn thuộc về bạn.',
      ],
      briefParagraphs: [
        'Trả xong mọi ân oán và bảo vệ trọn vẹn gia tộc, bạn mỉm cười từ chối phượng ấn, mang theo lệnh bài thông hành cùng Thanh Trúc rời khỏi bốn bức tường son hoàng cung.',
        'Nơi sông nước Giang Nam lộng gió, bạn mở một trà quán nhỏ sống đời tự do thanh thản — đôi khi tiếp một vị khách áo đen ghé qua đánh dở ván cờ vây dưới bầu trời hoàn toàn thuộc về riêng mình.',
      ],
      choices: [],
      ending: {
        id: 'hcpv_freedom',
        code: 'FREEDOM ENDING · 4/6',
        title: 'Thoát Khỏi Lồng Son',
        subtitle: 'Trả xong ân oán kiếp trước, mở cánh bay về phía bầu trời tự do.',
        tier: 'good',
        summary:
          'Bạn chọn buông bỏ quyền lực hoàng cung sau khi bảo vệ gia đình, tận hưởng cuộc sống tự do không còn mưu toan.',
      },
    },
  },
  statCollapseEndings: [
    {
      statKey: 'favor',
      threshold: 15,
      chapterTitle: 'Thánh sủng cạn kiệt · Trở lại lãnh cung tuyết lạnh',
      location: 'Lãnh cung góc Bắc Tử Cấm Thành · Đêm đông tuyết phủ',
      paragraphs: [
        'Tờ thánh chỉ viền vàng trải dài giữa sân đá Thanh Lan Cung lạnh lẽo như lưỡi dao băng cắt đứt mọi hy vọng kiếp này. “Thẩm thị kiêu căng thất nghi, ăn nói hồ đồ trước ngự tiền, làm tổn hại hòa khí lục cung — tước bỏ phong hiệu Chiêu Nghi, giáng làm Thứ nhân, đày vào lãnh cung sám hối, không có chiếu chỉ suốt đời không được bước ra nửa bước!” Giọng thái giám truyền chỉ vang lên khô khốc giữa tiếng gió bấc rít qua mái ngói.',
        'Bạn ngẩng đầu nhìn về phía hành lang xa xăm nơi bóng áo bào huyền sắc của Tiêu Huyền Dạ chưa từng một lần xuất hiện tiễn bước. Sự đa nghi vốn sâu như biển của bậc đế vương sau nhiều lần thất vọng vì những bước đi nóng vội và lời đáp lạnh nhạt của bạn nay đã hoàn toàn đóng băng thành chán ghét. Mất đi tấm lá chắn duy nhất mang tên Thánh sủng trong Tử Cấm Thành, bạn lập tức trở thành con mồi không chút phòng vệ trước nanh vuốt của Trường Xuân Cung.',
        'Cánh cửa gỗ mục nát của căn lãnh cung quen thuộc trong ác mộng kiếp trước lại một lần nữa khép sầm trước mắt bạn, khóa chặt bằng chiếc khóa đồng rỉ sét. Tuyết đầu mùa lặng lẽ rơi phủ trắng khoảng sân đầy cỏ dại; đôi bàn tay bạn lại bắt đầu tím tái bên chậu than ẩm ướt toàn khói cay, còn Thanh Trúc đã bị điều đi Giặt Y Cục không còn cơ hội gửi tin ra ngoài.',
        'Vào một đêm đông gió hú dữ dội hai tháng sau, tiếng trống báo án khẩn từ phía cửa thành vọng vào bức tường cao lạnh giá, kèm lời thì thầm đầy đắc ý của đám cung nữ gác cửa rằng phủ Tể tướng họ Thẩm đã bị khép tội mưu phản. Ngồi tựa lưng vào bức tường ẩm mốc nghe tuyết rơi ngoài hiên, bạn khẽ khép mắt nuốt nghẹn giọt lệ nóng — ông trời đã ban cho một kiếp trọng sinh, nhưng chỉ vì đánh mất lòng tin của đế vương mà mọi bi kịch lại quay về đúng vết xe đổ cũ.',
      ],
      briefParagraphs: [
        'Liên tiếp phạm kỵ húy và đánh mất niềm tin nơi vị hoàng đế đa nghi Tiêu Huyền Dạ khiến tia Thánh sủng cuối cùng vụt tắt. Một đạo thánh chỉ lạnh lùng tước bỏ phong hiệu và đày thẳng bạn trở lại lãnh cung.',
        'Không còn lá chắn đế vương lẫn đường liên lạc ra ngoài, bạn chỉ biết bất lực nghe tin phủ Tể tướng suy sụp giữa đêm tuyết trắng xóa — lặp lại trọn vẹn bi kịch kiếp trước.',
      ],
      ending: {
        id: 'hcpv_sad_coldpalace',
        code: 'SAD ENDING · 5/6',
        title: 'Trở Lại Lãnh Cung Tuyết Lạnh',
        subtitle: 'Mất đi tấm khiên Thánh sủng giữa Tử Cấm Thành, bi kịch năm năm lãnh cung kiếp trước lại tái diễn.',
        tier: 'sad',
        summary:
          'Thánh sủng tụt xuống ngưỡng nguy hiểm khiến Hoàng đế hoàn toàn quay lưng, đẩy bạn trở lại lãnh cung giá lạnh trước khi kịp bảo vệ gia tộc.',
      },
    },
    {
      statKey: 'scheme',
      threshold: 15,
      chapterTitle: 'Lộ bài quá sớm · Rơi vào bẫy Liễu Quý phi',
      location: 'Trường Xuân Cung & Đại Lao Nội Vụ Phủ · Đêm mưa lạnh',
      paragraphs: [
        '“Thẩm muội muội à, ta cứ tưởng con gái phủ Tể tướng thông minh tuyệt đỉnh thế nào — hóa ra cũng chỉ là con chim non vừa có chút lông cánh đã vội vỗ cánh khoe mẽ!” Tiếng cười trong trẻo mà độc địa của Liễu Quý phi vang lên bên ngoài song gỗ hẹp của phòng giam Nội Vụ Phủ. Trên mái tóc mây của ả, cây trâm bộ diêu chín đuôi lấp lánh dưới ánh đuốc như chín chiếc đuôi hồ ly đang ngoe nguẩy đắc thắng.',
        'Vì quá nhiều nước cờ nóng vội để lộ sơ hở, khinh địch hoặc khiêu khích trực diện trước khi nắm chắc cuốn sổ mật quân lương trong tay, bạn đã tạo cơ hội hoàn hảo để Liễu Quý phi cùng Trấn Quốc Công Liễu Hoằng liên thủ tung cú đánh chí mạng trước một bước. Ngay trong đêm, cấm vệ bị mua chuộc bất ngờ lục soát Thanh Lan Cung “tìm ra” cả gói độc dược lẫn bản mật thư giả mạo nét chữ phụ thân bạn, cắt đứt sạch đường lui khiến ngay cả Tống Hoàng hậu cũng không thể kịp ứng cứu.',
        '“Bệ hạ vốn dĩ ghét nhất kẻ hậu cung kết bè kéo cánh can dự triều chính,” Liễu Quý phi thong thả vuốt lại ống tay áo gấm đỏ thẫm, ghé sát song cửa thì thầm bằng giọng ngọt ngào rợn người. “Ngày mai thôi, phụ thân muội sẽ bị áp giải ra pháp trường vì tội thông địch, còn muội cứ ở đây uống nốt chén trà đào hoa mà đêm tuyển tú muội từng từ chối đi nhé.”',
        'Chiếc chén sứ trắng mỏng như vỏ trứng tỏa hương đào ngọt lịm được cung nữ đặt xuống nền đá lạnh buốt trước mặt bạn. Nhìn cánh hoa đào héo úa chìm dần xuống đáy chén trong ánh nến leo lét, bạn cay đắng nhận ra quy luật tàn khốc nhất của chốn thâm cung: trọng sinh cho bạn ký ức, nhưng chỉ có mưu lược kín kẽ mới giữ nổi mạng sống qua đêm giông bão.',
      ],
      briefParagraphs: [
        'Hàng loạt nước cờ vội vàng để lộ sơ hở khiến bạn rơi trọn vào chiếc lưới liên hoàn do Liễu Quý phi và Trấn Quốc Công giăng sẵn trước khi kịp thu thập sổ mật quân lương.',
        'Tang chứng giả mạo xuất hiện đồng loạt tại Thanh Lan Cung và phủ Tể tướng; giữa ánh cười đắc thắng của Liễu Quý phi nơi đại lao, chén trà đào hoa độc năm xưa một lần nữa đặt trước mặt bạn.',
      ],
      ending: {
        id: 'hcpv_sad_framed',
        code: 'DARK ENDING · 6/6',
        title: 'Rơi Vào Bẫy Liễu Quý Phi',
        subtitle: 'Kẻ để lộ bài quá sớm trên bàn cờ thâm cung sẽ trở thành con mồi đầu tiên bị nuốt chửng.',
        tier: 'dark',
        summary:
          'Mưu lược suy giảm nghiêm trọng vì những bước đi nóng vội khiến Liễu Quý phi và phe ngoại thích dễ dàng gài bẫy hạ gục cả bạn lẫn phủ Tể tướng.',
      },
    },
  ],
}
