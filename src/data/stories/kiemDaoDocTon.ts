import type { StoryDefinition } from '../../types/story'

export const kiemDaoDocTon: StoryDefinition = {
  id: 'kiem-dao-doc-ton',
  slug: 'kiem-dao-doc-ton',
  title: 'Kiếm Đạo Độc Tôn',
  genre: 'Tu Tiên · Kiếm Hiệp',
  genreSlug: 'tu-tien',
  subgenres: ['Tu Tiên', 'Phế Vật Nghịch Tập', 'Kiếm Tu'],
  accentColor: '#40d888',
  glowColor: 'rgba(64, 216, 136, 0.34)',
  coverImage: './covers/kiem-dao-doc-ton.jpg',
  protagonist: 'Lâm Thanh Phong',
  protagonistAge: '19 tuổi',
  protagonistSummary:
    'Thiên tài kiếm đạo một thời của Lâm gia bỗng bị phế sạch kinh mạch, bị từ hôn ngay đại điện tông môn — cho đến khi thanh thiết kiếm gỉ trong tay anh thức tỉnh tàn hồn Kiếm Tôn ngàn năm.',
  readCountDisplay: '6.412',
  estimatedMinutes: 38,
  totalEndings: 6,
  hook: 'Ba năm kinh mạch đứt đoạn, vị hôn thê thiên chi kiêu nữ ném tờ hưu thư ngay giữa đại điện Thanh Vân Tông. Nhưng khi thanh thiết kiếm gỉ trên lưng bạn chợt rít lên tiếng long ngâm, một giọng nói cổ xưa vang thẳng trong thức hải: “Đồ nhi, thiên địa này nợ ngươi một kiếm — có dám cắt đứt trời xanh không?”',
  synopsis:
    'Lâm Thanh Phong từng là đệ tử đứng đầu Thanh Vân Tông cho đến đêm đại hội tỷ thí ba năm trước, khi một chưởng ám toán không rõ danh tính làm vỡ nát toàn bộ kinh mạch. Ba năm chịu đủ khinh miệt, hôm nay vị hôn thê Tô Tuyết Dao — tân thánh nữ Huyền Băng Các — đích thân dẫn trưởng lão tới đại điện Lâm gia đòi hủy hôn bằng một viên Tẩy Tủy Đan bố thí. Ngay khoảnh khắc bạn siết chặt chuôi thanh thiết kiếm gỉ do phụ thân mất tích để lại, tàn hồn Thanh Liên Kiếm Tôn thức tỉnh, hé lộ sự thật kinh hoàng: kinh mạch của bạn không hề bị phế, mà bị phong ấn bởi ba cây Đinh Phong Linh của Huyết Sát Đường — và kẻ đứng sau lại ngồi ngay trên ghế cao Thanh Vân Tông.',
  openingTip:
    'Giữ vững Kiếm Tâm trước lời sỉ nhục để đánh thức kiếm ý thuần khiết nhất, tích lũy Cơ Duyên để nhìn thấu tấm lòng người bên cạnh, và cẩn trọng trước cám dỗ của sát khí khi Tu Vi bùng nổ.',
  characters: [
    {
      name: 'Lâm Thanh Phong',
      role: 'Bạn nhập vai · Phế nhân kiếm tu',
      tagline: 'Kinh mạch vỡ nát nhưng xương sống chưa từng cúi trước bất kỳ tông môn nào.',
      avatarInitials: 'TP',
      accent: '#40d888',
    },
    {
      name: 'Thanh Liên Kiếm Tôn',
      role: 'Tàn hồn trong thiết kiếm gỉ',
      tagline: 'Kiếm tu đệ nhất thượng cổ, tính tình phóng khoáng nhưng kiếm ý sắc như sương tuyết.',
      avatarInitials: 'KT',
      accent: '#f0c040',
    },
    {
      name: 'Tô Tuyết Dao',
      role: 'Thánh nữ Huyền Băng Các',
      tagline: 'Lạnh lùng kiêu ngạo, ẩn sau tờ hưu thư hôm nay dường như còn một nỗi bất đắc dĩ.',
      avatarInitials: 'TD',
      accent: '#60b8f0',
    },
    {
      name: 'Đại trưởng lão Huyền Minh',
      role: 'Kẻ nắm quyền Chấp Pháp Thanh Vân Tông',
      tagline: 'Ngoài mặt đạo mạo uy nghiêm, nhưng ánh mắt sâu thẳm luôn phủ một lớp sương máu khó dò.',
      avatarInitials: 'HM',
      accent: '#e05868',
    },
  ],
  stats: [
    {
      key: 'swordHeart',
      label: 'Kiếm Tâm',
      initial: 55,
      min: 0,
      max: 100,
      color: '#40d888',
    },
    {
      key: 'cultivation',
      label: 'Tu Vi',
      initial: 35,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'karma',
      label: 'Cơ Duyên',
      initial: 30,
      min: 0,
      max: 100,
      color: '#60b8f0',
    },
  ],
  startNodeId: 'ch1_hall',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết tương tác tu tiên kiếm hiệp "Kiếm Đạo Độc Tôn". Nhân vật chính là Lâm Thanh Phong (người chơi nhập vai), bên trong thanh thiết kiếm gỉ có tàn hồn Thanh Liên Kiếm Tôn. Không khí tiên hiệp hào sảng, sắc bén, giàu kiếm ý, đậm chất tiểu thuyết tu tiên cổ điển.',
  nodes: {
    // =========================================================================
    // CHƯƠNG 1: MỞ ĐẦU
    // =========================================================================
    ch1_hall: {
      id: 'ch1_hall',
      chapter: 1,
      chapterTitle: 'Tờ hưu thư giữa đại điện',
      location: 'Chính điện Lâm gia · Thành Thanh Vân',
      paragraphs: [
        'Gió thu thổi thốc qua hàng cột gỗ lim đỏ thẫm, cuốn theo vài chiếc lá phong khô xoay tròn rồi đáp xuống nền đá xanh lạnh buốt của chính điện Lâm gia. Hương trầm trong lư đồng chưa kịp tan hết đã bị một luồng hàn khí sắc lẹm đè ép đến ngạt thở. Hơn ba mươi tộc nhân ngồi dọc hai bên đại điện, kẻ nhếch mép cười khẩy, kẻ cúi đầu giả vờ uống trà, nhưng mọi ánh nhìn đều như những mũi kim châm chĩa thẳng vào thiếu niên mặc thanh y đã sờn vai đứng trơ trọi giữa điện.',
        'Trước mặt bạn, vị trưởng lão áo xám của Huyền Băng Các đặt mạnh một hộp gấm lam ngọc cùng tờ giấy tuyên chỉ đóng dấu đỏ tươi xuống mặt bàn cẩm thạch. Tiếng va chạm khô khốc vang dội khắp sảnh đường. “Lâm Thanh Phong, ba năm qua ngươi đến một tia linh khí Luyện Khí tầng một cũng không tụ nổi. Tuyết Dao nay đã phá cảnh Trúc Cơ trung kỳ, được Các chủ chọn làm tân thánh nữ — tiên phàm khác lối, mây bùn cách biệt. Cầm lấy viên Tẩy Tủy Đan này mà an phận làm phàm nhân, đừng làm lỡ tiền đồ của thánh nữ.”',
        'Tô Tuyết Dao đứng chếch phía sau nửa bước, bạch y trắng muốt như tuyết đầu mùa, quanh thân vương vấn sương lạnh khiến không ai dám nhìn thẳng. Đôi mắt phượng năm nào từng rạng rỡ mỗi khi xem bạn múa kiếm dưới gốc mai nay tĩnh lặng như mặt hồ đóng băng. Thế nhưng khi tay áo nàng khẽ đung đưa trước gió, bạn chợt thấy đầu ngón tay trắng muốt giấu trong lụa mỏng run lên một nhịp rất nhỏ, còn trên ghế phụ tọa, nhị thúc Lâm Minh Viễn lại vội vàng gật đầu cười nịnh: “Trưởng lão nói phải lắm! Thanh Phong, còn không mau quỳ xuống tạ ơn bố thí?”',
        'Máu nóng trong lồng ngực không trào lên vì tủi nhục, mà đông đặc lại thành một thứ lạnh lẽo sắc bén kỳ lạ. Ngón tay bạn chậm rãi đặt lên chuôi thanh thiết kiếm gỉ sét sau lưng — di vật duy nhất phụ thân Lâm Thiên Hạo để lại trước đêm ông mất tích ba năm về trước. Ngay khoảnh khắc mồ hôi lòng bàn tay chạm vào hoa văn sen mờ nhạt dưới lớp gỉ sắt, một tiếng kiếm ngân long trời bất chợt nổ tung sâu trong thức hải bạn! Không gian trước mắt dường như chững lại nửa hơi thở.',
        'Một luồng thanh quang chói lọi như ánh bình minh xé toạc mây mù bùng lên trong đầu bạn, theo sau là giọng cười phóng khoáng vang vọng như sấm rền ngàn dặm: “Hài tử, ta ngủ suốt ngàn năm mới thấy một kẻ bị đạp xuống bùn mà xương sống vẫn thẳng như cây tùng trên vách đá! Đừng nghe lũ ếch ngồi đáy giếng kia sủa bậy — kinh mạch ngươi đâu có phế, trong đan điền ngươi bị kẻ gian đóng kín ba cây Đinh Phong Linh suốt ba năm trời! Thế nào, có dám mượn ta một tia kiếm ý xé toạc vở kịch trước mặt không?”',
      ],
      briefParagraphs: [
        'Giữa chính điện Lâm gia, trưởng lão Huyền Băng Các ném tờ hủy hôn cùng hộp Tẩy Tủy Đan bố thí trước mặt bạn: “Tuyết Dao đã là Trúc Cơ trung kỳ, tiên phàm khác lối, ngươi hãy cầm đan dược làm phàm nhân đi.” Nhị thúc Lâm Minh Viễn còn hùa theo ép bạn quỳ tạ ơn.',
        'Tô Tuyết Dao đứng lạnh lùng bên cạnh, nhưng đầu ngón tay giấu trong tay áo nàng lại khẽ run lên một nhịp nhỏ. Ngay lúc bạn nắm chuôi thanh thiết kiếm gỉ phụ thân để lại, tàn hồn Thanh Liên Kiếm Tôn bỗng thức tỉnh trong thức hải.',
        '“Kinh mạch ngươi không hề phế, mà bị kẻ gian đóng ba cây Đinh Phong Linh từ ba năm trước! Đồ nhi, có dám mượn ta một tia kiếm ý xé toạc vở kịch này không?”',
      ],
      choices: [
        {
          id: 'k1_vow',
          text: 'Búng tay đẩy ngược hộp đan dược về phía trước, tự viết tờ hưu thư hẹn ước ba tháng sau quyết đấu tại Vạn Kiếm Đài',
          nextNodeId: 'ch2_vow_oath',
          highlight: true,
          effects: { swordHeart: 8, cultivation: 4, karma: 4 },
        },
        {
          id: 'k1_strike',
          text: 'Mượn ngay một tia kiếm ý của Kiếm Tôn, rút thiết kiếm gỉ chém đứt đôi bàn đá giữa điện để thăm dò xem kẻ nào đang chột dạ',
          nextNodeId: 'ch2_shatter_table',
          effects: { cultivation: 8, swordHeart: 4 },
        },
        {
          id: 'k1_read_dao',
          text: 'Bình tĩnh nhận tờ giấy nhưng nhìn thẳng vào mắt Tô Tuyết Dao, ép thần thức non nớt truyền âm hỏi lý do thật sự sau chuyện hôm nay',
          nextNodeId: 'ch2_jade_whisper',
          effects: { karma: 10, swordHeart: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['hen', 'ba thang', 'ty thi', 'chien', 'huu thu', 'van kiem'],
          response:
            'Lời tuyên chiến vang dội của bạn khiến cả đại điện chết lặng, thanh thiết kiếm gỉ sau lưng rung lên tiếng kiếm ngân thanh thúy như hưởng ứng.',
          targetNodeId: 'ch2_vow_oath',
          effects: { swordHeart: 8, cultivation: 4 },
        },
        {
          keywords: ['chem', 'ban da', 'rut kiem', 'kiem y', 'tham do'],
          response:
            'Một tia thanh quang mỏng như sợi tóc lóe lên từ lưỡi kiếm gỉ, chẻ ngọt bàn đá cẩm thạch trong ánh mắt kinh hoàng của cả đại điện.',
          targetNodeId: 'ch2_shatter_table',
          effects: { cultivation: 8, swordHeart: 4 },
        },
        {
          keywords: ['tuyet dao', 'hoi', 'ly do', 'truyen am', 'ngoc boi'],
          response:
            'Giữa trăm ánh mắt chế giễu, bạn lại không nổi giận mà bình thản nhìn thấu sự giằng xé sau gương mặt lạnh băng của Tô Tuyết Dao.',
          targetNodeId: 'ch2_jade_whisper',
          effects: { karma: 10, swordHeart: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_vow_oath',
    },

    // =========================================================================
    // CHƯƠNG 2: BA NHÁNH PHẢN ỨNG SAU TỜ HƯU THƯ
    // =========================================================================
    ch2_vow_oath: {
      id: 'ch2_vow_oath',
      chapter: 2,
      chapterTitle: 'Ước chiến ba tháng Vạn Kiếm Đài',
      location: 'Sân đá trước điện Lâm gia · Gió thu nổi dậy',
      paragraphs: [
        'Bạn không hề quỳ xuống, trái lại bước lên một bước, đầu ngón tay gõ nhẹ lên hộp gấm lam ngọc. Một luồng lực đạo sạch sẽ mà dứt khoát đẩy trượt chiếc hộp trả thẳng về chân vị trưởng lão Huyền Băng Các. “Tẩy Tủy Đan giữ lại cho đệ tử nhà các người dùng. Còn hôn ước này, không phải Huyền Băng Các tới từ hôn — là ta, Lâm Thanh Phong, hôm nay trả tự do cho Tô Tuyết Dao.”',
        'Cả đại điện vỡ òa trong tiếng xì xào kinh ngạc. Nhị thúc Lâm Minh Viễn đập bàn quát lớn: “Nghịch tử! Ngươi điên rồi sao? Muốn kéo cả Lâm gia chôn cùng cơn cuồng vọng của ngươi à?” Bạn chẳng buồn liếc mắt sang ông ta, chỉ giật lấy chiếc bút lông trên án thờ, nhúng mực son rồi vung tay viết gọn bốn chữ lớn lên mặt sau tờ tuyên chỉ: “Ước chiến ba tháng”. Nét mực sắc nhọn như mũi kiếm vạch đá, thấm đẫm một tia kiếm ý vô hình khiến vị trưởng lão Huyền Băng Các bất giác nheo mắt.',
        '“Ba tháng sau, đúng ngày đại hội Thanh Vân, ta sẽ bước lên đỉnh Vạn Kiếm Đài. Đến lúc đó, hãy xem là mây bùn cách biệt hay mắt chó khinh người!” Giọng bạn vang dội khắp sân đá, đánh tan cả luồng hàn khí đang đè nặng lên đại điện. Vị trưởng lão cười lạnh đầy khinh miệt: “Tốt! Tốt lắm! Ta sẽ đợi xem một tên phế nhân làm sao bò nổi lên ba nghìn bậc đá Vạn Kiếm Đài!”',
        'Khi đoàn người Huyền Băng Các quay gót bước qua bậc cửa, Tô Tuyết Dao dừng lại đúng một nhịp thở bên cột đá. Gió thu thổi tung lọn tóc mai bên gò má trắng ngần của nàng. Trong khoảnh khắc không ai chú ý, nàng khẽ xoay cổ tay, để lại một vệt sương băng mờ nhạt trên lan can — hình dáng hệt như đỉnh núi Vực Vạn Kiếm kèm hai chữ cực nhỏ tan biến ngay sau đó: “Đêm nay”.',
        'Cánh cổng phủ đóng sầm lại sau lưng sứ đoàn. Nhị thúc hừ lạnh tuyên bố cắt sạch linh thạch trợ cấp của bạn, còn đám tộc nhân tản đi như tránh ôn dịch. Trong thức hải, Thanh Liên Kiếm Tôn cười vang đầy tán thưởng: “Khá lắm! Không ăn mày thương hại, cũng không nổi điên mất trí. Đêm nay lên Vực Vạn Kiếm, lão phu sẽ đích thân dẫn kiếm khí rửa sạch cây Đinh Phong Linh thứ nhất cho ngươi — chỉ là ngươi định quang minh chính đại phá đinh dưới ánh trăng, hay giấu kín khí tức phòng kẻ bám đuôi?”',
      ],
      briefParagraphs: [
        'Bạn đẩy trả hộp Tẩy Tủy Đan, tự tay viết tờ hưu thư hẹn ước ba tháng sau quyết đấu tại đỉnh Vạn Kiếm Đài trước sự kinh ngạc và chế giễu của cả Lâm gia lẫn Huyền Băng Các.',
        'Trước khi rời đi, Tô Tuyết Dao lặng lẽ lưu lại trên lan can một dấu băng hình Vực Vạn Kiếm cùng hai chữ “Đêm nay” rồi tan biến vào gió.',
        'Thanh Liên Kiếm Tôn tán thưởng khí phách của bạn và hẹn đêm nay lên Vực Vạn Kiếm nhổ bỏ cây Đinh Phong Linh đầu tiên.',
      ],
      choices: [
        {
          id: 'k2a_moon_break',
          text: 'Chờ trăng lên đỉnh đầu rồi leo thẳng lên đài đá cao nhất Vực Vạn Kiếm, mượn thiên địa linh khí quang minh phá đinh',
          nextNodeId: 'ch3_cliff_first_nail',
          highlight: true,
          effects: { swordHeart: 6, cultivation: 6 },
        },
        {
          id: 'k2a_shadow_watch',
          text: 'Nhớ ánh mắt âm trầm của nhị thúc lúc nãy, cố tình để lại đèn sáng ở tiểu viện rồi lẩn xuống hang gió tầng dưới Vực Vạn Kiếm phòng bị',
          nextNodeId: 'ch3_cliff_silent_hunt',
          effects: { karma: 6, cultivation: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_cliff_first_nail',
    },

    ch2_shatter_table: {
      id: 'ch2_shatter_table',
      chapter: 2,
      chapterTitle: 'Một kiếm chẻ đôi bàn đá',
      location: 'Hành lang sau Lâm gia · Hoàng hôn',
      paragraphs: [
        '“Trưởng lão nói ta không tụ nổi một tia linh khí?” Bạn khẽ cười, tay phải đột ngột vòng ra sau lưng nắm lấy chuôi thiết kiếm gỉ. Ngay khoảnh khắc ý niệm hòa cùng một sợi kiếm ý mỏng manh từ Thanh Liên Kiếm Tôn, không gian quanh thân bạn như bị một lưỡi dao vô hình rạch toạc. Keng! Thanh thiết kiếm gỉ rời vỏ chưa đầy nửa tấc đã phát ra tiếng rít chói tai như rồng ngâm giữa vực sâu.',
        'Không có linh quang lòe loẹt, không có gió bão cuộn trào — chỉ một đường thanh mang mảnh như sợi tóc lướt ngang chính điện. Rắc! Mặt bàn đá cẩm thạch dày ba tấc trước mặt trưởng lão Huyền Băng Các lặng lẽ tách làm đôi, vết cắt phẳng lỳ bóng loáng như gương soi. Hộp ngọc chứa Tẩy Tủy Đan trượt dọc theo khe nứt, lăn tròn rồi rơi chuẩn xác về lại lòng bàn tay vị trưởng lão đang cứng đờ người.',
        'Cả đại điện im phăng phắc đến mức nghe rõ tiếng kim rơi. “Kiếm ý… đó là kiếm ý sơ thành!” Tô Tuyết Dao khẽ thốt lên, đáy mắt băng lạnh thoáng lóe một tia kinh hỷ khó giấu. Còn ánh mắt sắc như chim ưng của bạn lại quét nhanh sang hàng ghế tộc lão — ngay khoảnh khắc ấy, chén trà trên tay nhị thúc Lâm Minh Viễn run mạnh đến mức nước trà nóng sóng sánh đổ ướt tay áo, sắc mặt ông ta tái mét như kẻ vừa thấy oan hồn trở về.',
        'Trưởng lão Huyền Băng Các thu lại vẻ khinh thường, ánh mắt trầm xuống đầy kiêng dè rồi lạnh giọng hừ một tiếng: “Chỉ là tàn dư kiếm khí gửi trong cổ vật, trò mèo này không thay đổi được sự thật ngươi là phế nhân. Hôn ước xem như chấm dứt!” Nói đoạn, lão phất tay áo kéo Tô Tuyết Dao rời khỏi phủ trong vội vã, không dám nán lại thêm một khắc.',
        'Hoàng hôn nhuốm đỏ mái ngói rêu phong khi bạn trở về tiểu viện điều tức sau cú phản phệ nhẹ nơi kinh mạch. Thanh Liên Kiếm Tôn khẽ chậc lưỡi: “Nhát kiếm vừa rồi hù gãy mật lão nhị thúc nhà ngươi rồi đấy! Nhìn cái vẻ chột dạ đó, ta cược mười bầu tiên tửu lão đang vội vàng báo tin lên chủ tử của lão.” Quả nhiên, vừa chập tối, một mũi phi tiêu buộc dải lụa đen cắm phập lên khung cửa sổ gỗ kèm mảnh giấy viết vội bằng nét chữ thanh tú: “Nhị thúc đã phóng bồ câu đưa tin lên Thanh Vân Tông. Đêm nay sát thủ sẽ lục soát quanh Vực Vạn Kiếm. Cẩn thận!”',
      ],
      briefParagraphs: [
        'Mượn một tia kiếm ý từ Kiếm Tôn, bạn vung thiết kiếm gỉ chẻ đôi bàn đá cẩm thạch thành hai nửa phẳng lỳ như gương, trả ngược hộp đan dược về tay trưởng lão Huyền Băng Các.',
        'Giữa sự chết lặng của đại điện, bạn kịp bắt gặp sắc mặt tái mét đầy hoảng loạn của nhị thúc Lâm Minh Viễn, còn Tô Tuyết Dao thì kinh ngạc thốt lên hai chữ “Kiếm ý”.',
        'Hoàng hôn xuống, một mũi phi tiêu buộc thư mật cắm lên cửa sổ báo tin: nhị thúc đã mật báo Thanh Vân Tông, đêm nay sát thủ sẽ truy lùng bạn quanh Vực Vạn Kiếm.',
      ],
      choices: [
        {
          id: 'k2b_bait_cliff',
          text: 'Tương kế tựu kế tiến vào hang gió tầng dưới Vực Vạn Kiếm, phá cây đinh đầu tiên trước rồi giăng bẫy ngược đám sát thủ',
          nextNodeId: 'ch3_cliff_silent_hunt',
          highlight: true,
          effects: { cultivation: 6, karma: 6 },
        },
        {
          id: 'k2b_face_moon',
          text: 'Khinh thường lũ chuột nhắt ẩn trong bóng tối — cứ đường hoàng lên đỉnh Vực Vạn Kiếm phá đinh, tới một tên chém một tên',
          nextNodeId: 'ch3_cliff_first_nail',
          isPenaltyTrap: true,
          effects: { cultivation: -14, swordHeart: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_cliff_silent_hunt',
    },

    ch2_jade_whisper: {
      id: 'ch2_jade_whisper',
      chapter: 2,
      chapterTitle: 'Băng tâm ẩn dưới tờ hưu thư',
      location: 'Thạch kiều ngoài phủ · Sương chiều',
      paragraphs: [
        'Trước ánh nhìn châm biếm của hơn ba mươi tộc nhân, bạn không hề nổi giận cũng chẳng đập bàn mắng chửi. Bạn chỉ bước lên hai bước, bình tĩnh đón lấy tờ hưu thư bằng hai ngón tay thon dài, rồi mượn một sợi thanh quang mỏng từ thức hải hóa thành luồng thần thức nhỏ như tơ nhện, truyền thẳng vào tai Tô Tuyết Dao: “Tuyết Dao, ba năm trước đêm kinh mạch ta vỡ nát, người đứng trên mái hiên nhìn xuống phía sau lưng đám hắc y nhân… có phải là người của Thanh Vân Tông?”',
        'Thân hình mảnh khảnh của Tô Tuyết Dao khẽ cứng đờ đúng một phần mười giây. Hàng mi dài cong vút của nàng chớp nhẹ, một tia kinh hoàng xen lẫn đau xót lướt qua đáy mắt phượng trước khi nàng vội phủ lên lớp băng giá thường ngày. “Hôn ước đã đoạn, từ nay hai ta không còn nợ nần,” nàng cất giọng lạnh như gió tuyết, nhưng ngay khi xoay người bước ngang qua bạn, tay áo bạch y khẽ phất qua cổ tay bạn để rơi một miếng ngọc bội hàn băng nhỏ bằng đầu ngón cái vào lòng bàn tay.',
        'Đợi đoàn người Huyền Băng Các rời khỏi cửa phủ, bạn lặng lẽ bước ra thạch kiều vắng vẻ ngoài tường thành khi sương chiều bắt đầu giăng mờ mặt suối. Rót một tia kiếm khí ấm áp của Kiếm Tôn vào miếng ngọc bội lạnh buốt, giọng nói gấp gáp mà kìm nén của Tô Tuyết Dao lập tức vang lên trong đầu bạn: “Thanh Phong, ta không có nhiều thời gian. Ba năm trước ta tình cờ phát hiện Đại trưởng lão Huyền Minh câu kết với Huyết Sát Đường để đoạt bí đồ Cổ địa Kiếm Mộ trong tay Lâm bá phụ.”',
        '“Hôm nay ta cố tình dẫn trưởng lão Huyền Băng Các tới hủy hôn là để cắt đứt dây liên hệ bề ngoài, tránh cho bọn chúng mượn cớ giám sát huynh. Nhị thúc huynh đã bán đứng Lâm gia từ lâu — đêm nay chúng sẽ phái người theo dõi huynh quanh chân núi. Hãy lên Vực Vạn Kiếm tìm gốc tùng cổ phía đông, ta đã giấu hai bình Tụ Linh Dịch ở đó để giúp huynh cầm cự qua đêm nay!”',
        'Tiếng truyền âm vừa dứt, miếng ngọc bội nứt vỡ thành một nắm bột băng mịn tan vào sương gió. Trong thanh thiết kiếm gỉ, Thanh Liên Kiếm Tôn bật cười ha hả: “Chà, nữ oa băng sơn kia hóa ra trong nóng ngoài lạnh, có tình có nghĩa hơn hẳn đám ngụy quân tử ngoài kia! Đồ nhi, có thêm Tụ Linh Dịch của nàng ta thì đêm nay rửa cây Đinh Phong Linh thứ nhất càng đỡ hao tổn căn cơ — ngươi định tới gốc tùng cổ lấy dược trước, hay thẳng lên đỉnh vực thử kiếm tâm?”',
      ],
      briefParagraphs: [
        'Nhận tờ hưu thư trong bình tĩnh, bạn truyền âm hỏi Tô Tuyết Dao về đêm bị ám toán ba năm trước. Khi lướt ngang qua, nàng bí mật thả vào tay bạn một miếng ngọc bội hàn băng.',
        'Chiều xuống bên thạch kiều, ngọc bội truyền âm hé lộ sự thật: Đại trưởng lão Huyền Minh cấu kết Huyết Sát Đường nhằm đoạt bí đồ Kiếm Mộ của cha bạn, còn nàng cố tình hủy hôn để đánh lạc hướng kẻ thù.',
        'Tô Tuyết Dao dặn bạn lên gốc tùng cổ phía đông Vực Vạn Kiếm lấy Tụ Linh Dịch nàng giấu sẵn và cẩn trọng sát thủ do nhị thúc dẫn đường.',
      ],
      choices: [
        {
          id: 'k2c_pine_signal',
          text: 'Lập tức lên gốc tùng cổ phía đông Vực Vạn Kiếm nhận Tụ Linh Dịch của Tô Tuyết Dao rồi mượn dược lực phá cây Đinh Phong Linh đầu tiên',
          nextNodeId: 'ch3_cliff_frost_signal',
          highlight: true,
          effects: { karma: 8, cultivation: 6 },
        },
        {
          id: 'k2c_pure_peak',
          text: 'Ghi nhớ ân tình của nàng nhưng không ỷ lại ngoại vật — leo thẳng lên đỉnh Vực Vạn Kiếm tự lấy kiếm ý phá đinh dưới ánh trăng',
          nextNodeId: 'ch3_cliff_first_nail',
          isPenaltyTrap: true,
          effects: { cultivation: -14, swordHeart: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_cliff_frost_signal',
    },

    // =========================================================================
    // CHƯƠNG 3: ĐÊM TRĂNG VỰC VẠN KIẾM — PHÁ ĐINH THỨ NHẤT & CHẠM TRÁN SÁT THỦ
    // =========================================================================
    ch3_cliff_first_nail: {
      id: 'ch3_cliff_first_nail',
      chapter: 3,
      chapterTitle: 'Phá đinh dưới trăng Vực Vạn Kiếm',
      location: 'Đỉnh Vực Vạn Kiếm · Đêm trăng tròn',
      paragraphs: [
        'Trăng rằm treo lơ lửng giữa biển mây bạc, chiếu xuống vách đá Vực Vạn Kiếm sắc lẹm như hàng nghìn lưỡi đao dựng ngược. Gió núi thổi phần phật qua vạt thanh y, mang theo hơi lạnh thấu xương của độ cao nghìn trượng. Bạn ngồi xếp bằng trên phiến đá nhô ra giữa vực sâu, đặt thanh thiết kiếm gỉ ngang gối. Một luồng thanh quang mảnh mai từ thân kiếm chậm rãi ngưng tụ thành huyễn ảnh vị đạo nhân áo xanh râu tóc phất phơ — Thanh Liên Kiếm Tôn.',
        '“Nhìn cho kỹ đan điền ngươi đi, hài tử.” Đạo nhân chỉ nhẹ một ngón tay vào bụng dưới bạn. Trong tầm nhìn nội thị, ba chiếc đinh đen kịt dài bằng tấc tay khắc đầy huyết văn đang cắm sâu vào ba đại huyệt quanh đan điền, hút cạn từng tia linh khí bạn khổ luyện suốt ba năm qua. “Đinh Phong Linh là độc môn tà pháp của Huyết Sát Đường. Kẻ hạ thủ muốn hành hạ ngươi sống không bằng chết, lại không dám giết ngay vì sợ kinh động phụ thân ngươi trước khi đoạt được bí đồ. Giờ ta dẫn thanh liên kiếm khí xoắn nát cây đinh thứ nhất — đau như dao cạo xương, cắn răng mà chịu!”',
        'Ầm! Luồng kiếm khí xanh biếc như ngọc lưu ly đột ngột lao thẳng vào kinh mạch. Cơn đau xé rách lập tức nổ tung từ đan điền lan ra tứ chi, tựa như có vạn mũi kim băng đâm xuyên tủy sống. Mồ hôi lạnh túa ra ướt đẫm lưng áo, răng bạn cắn chặt đến bật máu tươi nhưng đôi mắt vẫn mở trừng trừng nhìn thẳng vầng trăng sáng. Từng lớp huyết văn trên cây đinh thứ nhất kêu *xèo xèo* bốc khói đen dưới kiếm hỏa xanh biếc rồi vỡ vụn thành tro bụi!',
        'Khoảnh khắc xiềng xích ba năm gãy lìa, linh khí trời đất quanh đỉnh vực bỗng cuộn xoáy như vòi rồng đổ ập vào người bạn. Luyện Khí tầng một… tầng ba… tầng năm… rồi phá thẳng lên Luyện Khí tầng bảy đỉnh phong! Từng tấc gân cốt nổ lách tách như pháo Tết, ánh mắt bạn sáng rực như sao băng trong đêm tối. Thế nhưng đúng lúc thanh quang vừa thu liễm, hai luồng sát khí lạnh lẽo bất ngờ bùng lên từ tán tùng phía sau vách đá!',
        'Hai gã sát thủ mặc hắc y, trên cổ tay xăm ấn ký đầu lâu nhuốm máu, đồng loạt vung đoản đao tím ngắt độc dược lao thẳng vào sau lưng bạn. Kẻ đi đầu cười gằn khàn đặc: “Nhị gia Lâm gia quả nhiên không nói dối — tên phế vật này giấu nghề thật! Chặt đầu nó mang về lĩnh thưởng của Đại trưởng lão!”',
      ],
      briefParagraphs: [
        'Đêm trăng tròn trên đỉnh Vực Vạn Kiếm, Thanh Liên Kiếm Tôn giúp bạn dẫn thanh liên kiếm khí đốt tan cây Đinh Phong Linh thứ nhất. Vượt qua cơn đau như lóc xương, linh khí bị kìm nén ba năm vỡ òa đưa tu vi bạn vọt thẳng lên Luyện Khí tầng 7!',
        'Ngay lúc khí tức vừa ổn định, hai sát thủ áo đen mang ấn ký Huyết Sát Đường bất ngờ lao ra từ tán tùng tập kích sau lưng, miệng gào lên lệnh diệt khẩu từ nhị thúc và Đại trưởng lão.',
      ],
      choices: [
        {
          id: 'k3a_clash_front',
          text: 'Quay người vung thiết kiếm gỉ chém trực diện bằng kiếm ý vừa ngộ, đánh gục một tên rồi ép tên còn lại khai ra vị trí phục kích của nhị thúc',
          nextNodeId: 'ch4_bamboo_ambush',
          highlight: true,
          effects: { swordHeart: 6, cultivation: 6 },
        },
        {
          id: 'k3a_shadow_track',
          text: 'Dùng thân pháp nhẹ nhàng đánh bị thương một tên cố tình thả hắn chạy trốn, âm thầm bám theo dấu máu lần về tận nơi chúng gặp nhị thúc',
          nextNodeId: 'ch4_bamboo_infiltrate',
          effects: { karma: 8, cultivation: 4 },
        },
        {
          id: 'k3a_merciless',
          text: 'Không lưu tình — thúc giục toàn bộ linh lực Luyện Khí tầng 7 kết hợp sát ý mới nổi chém gục cả hai tại chỗ, lục soát mật lệnh trên thi thể',
          nextNodeId: 'ch4_bamboo_ambush',
          isPenaltyTrap: true,
          effects: { swordHeart: -18, cultivation: -12 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_bamboo_ambush',
    },

    ch3_cliff_silent_hunt: {
      id: 'ch3_cliff_silent_hunt',
      chapter: 3,
      chapterTitle: 'Ám sát trong sương Vực Vạn Kiếm',
      location: 'Vách đá tầng dưới Vực Vạn Kiếm · Canh ba',
      paragraphs: [
        'Không leo lên đỉnh vực lộ thiên, bạn men theo dải đá phủ đầy rêu ẩm lẩn sâu vào hang gió nằm lưng chừng vách Vực Vạn Kiếm. Bên ngoài, sương đêm cuộn thành từng mảng trắng đục che khuất ánh trăng, còn tiếng gió hú qua khe đá tự nhiên át sạch mọi động tĩnh. “Khá biết tính toán đấy,” Thanh Liên Kiếm Tôn gật gù hiện thân mờ ảo bên vách đá, “cẩn trọng không phải hèn nhát — kiếm tu sống sót tới cuối cùng mới là người chém được nhát kiếm mạnh nhất.”',
        'Trong bóng tối đặc quánh của hang gió, bạn khoanh chân vận chuyển tâm pháp sơ cấp Kiếm Tôn vừa truyền. Thanh liên kiếm khí tựa một dải lụa lửa xanh lam luồn qua đan điền, quấn chặt lấy cây Đinh Phong Linh đầu tiên đang cắm sâu trên huyệt Khí Hải. Từng hồi co thắt dữ dội khiến bạn suýt ngất lịm, móng tay bấu vào nền đá rướm máu, nhưng bạn vẫn nén chặt không phát ra nửa tiếng rên. Nửa nén nhang sau, một tiếng *tách* giòn tan vang lên trong cơ thể — cây đinh tà ác vỡ tan thành làn khói xám!',
        'Dòng linh khí bị phong tỏa suốt ba năm bỗng ầm ầm khai thông như đập vỡ, xoay tròn thành cơn lốc vô hình trong hang động. Khí tức của bạn liên tiếp phá bảy tầng rào cản, vững vàng dừng ở Luyện Khí tầng bảy đỉnh phong, đôi tai thính đến mức nghe rõ cả tiếng côn trùng bò cách năm mươi trượng. Đúng lúc ấy, tiếng bước chân khẽ khàng như mèo rừng vọng xuống từ miệng hang phía trên.',
        'Ba bóng áo đen đang men theo dây thừng tụt xuống vách đá, tay cầm la bàn tầm khí phát ánh sáng đỏ lòm. Tên cầm đầu ghé sát tai đồng bọn thì thầm: “La bàn báo linh khí bùng nổ ngay dưới hang này. Nhị gia đã bố trí sẵn Bát Môn Khốn Sát Trận ở rừng trúc sau núi để đề phòng nó trốn về phủ, còn chúng ta hốt gọn nó ngay tại đây!”',
        'Bạn lặng lẽ thu liễm toàn bộ khí tức xuống mức phàm nhân, bàn tay nắm chặt chuôi thiết kiếm gỉ lạnh ngắt trong bóng tối. Thanh Liên Kiếm Tôn khẽ cười đầy hứng thú: “Con mồi tự chui vào rọ rồi, đồ nhi. Muốn bắt sống tên cầm đầu moi tin mật về Huyết Sát Đường, hay cắt dây thừng tiễn cả lũ xuống đáy vực rồi quay về phá trận của lão nhị thúc?”',
      ],
      briefParagraphs: [
        'Ẩn mình trong hang gió tầng dưới Vực Vạn Kiếm, bạn âm thầm dẫn thanh liên kiếm khí phá tan cây Đinh Phong Linh thứ nhất, cảnh giới vọt thẳng lên Luyện Khí tầng 7.',
        'Nhờ thính giác sắc bén sau khi đột phá, bạn phát hiện ba sát thủ áo đen đang tụt dây xuống miệng hang và nghe lỏm được nhị thúc đã giăng sẵn trận phục kích ở rừng trúc sau núi.',
      ],
      choices: [
        {
          id: 'k3b_capture_lead',
          text: 'Chờ chúng chạm đất rồi xuất kiếm như chớp điểm huyệt bắt sống tên cầm đầu, ép khai toàn bộ sơ hở của trận pháp rừng trúc',
          nextNodeId: 'ch4_bamboo_infiltrate',
          highlight: true,
          effects: { karma: 8, swordHeart: 6 },
        },
        {
          id: 'k3b_cut_rope',
          text: 'Vung một đạo kiếm khí chém đứt dây thừng khiến chúng rơi loạn xạ, trực tiếp lao ra áp đảo rồi tiến thẳng tới rừng trúc phá trận',
          nextNodeId: 'ch4_bamboo_ambush',
          effects: { cultivation: 8, swordHeart: 4 },
        },
        {
          id: 'k3b_cold_slay',
          text: 'Lợi dụng bóng tối tung liên hoàn kiếm sát không cho kẻ nào kịp kêu cứu, hút cạn huyết tinh trên la bàn tầm khí để kiểm chứng tà thuật',
          nextNodeId: 'ch4_bamboo_ambush',
          isPenaltyTrap: true,
          effects: { swordHeart: -18, cultivation: -12 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_bamboo_infiltrate',
    },

    ch3_cliff_frost_signal: {
      id: 'ch3_cliff_frost_signal',
      chapter: 3,
      chapterTitle: 'Hàn quang dẫn lối trên Vực Vạn Kiếm',
      location: 'Đỉnh tùng cổ Vực Vạn Kiếm · Đêm thanh vắng',
      paragraphs: [
        'Gốc tùng cổ phía đông Vực Vạn Kiếm mọc nghiêng ra khỏi vách đá dựng đứng, cành lá xum xuê đọng đầy sương đêm lấp lánh dưới ánh trăng. Luồn tay vào hốc cây phủ lớp băng mỏng còn thoang thoảng mùi hoa mai lạnh quen thuộc, bạn lấy ra hai bình ngọc trắng muốt chứa Tụ Linh Dịch thượng phẩm cùng một mảnh lụa vẽ sơ đồ mật đạo vòng quanh núi Thanh Vân. “Nha đầu kia đúng là chu đáo đến từng sợi tóc,” Thanh Liên Kiếm Tôn cười khà khà, “nàng ta biết ngươi không thể tay không đấu với Đinh Phong Linh.”',
        'Bạn mở nút bình ngọc, dốc trọn dòng linh dịch mát rượi như suối nguồn vào miệng. Dược lực tinh thuần lập tức hóa thành làn sương ấm bảo vệ lấy những đoạn kinh mạch yếu ớt nhất, tạo nền tảng vững chắc để thanh liên kiếm khí của Kiếm Tôn tràn vào càn quét. Cây Đinh Phong Linh thứ nhất gào rít chống cự bằng từng luồng hắc khí lạnh buốt, nhưng bị cả hàn dịch lẫn kiếm hỏa kẹp chặt hai đầu, cuối cùng vỡ tung thành mạt bụi đen bay tán loạn qua lỗ chân lông.',
        'Linh khí trời đất lập tức đổ ập xuống gốc tùng cổ, quấn quanh thân bạn thành một vòng thanh quang dịu mắt. Kinh mạch không những không bị rách nát mà còn được dược lực Tụ Linh Dịch gột rửa rộng mở gấp đôi người thường — tu vi bạn nhẹ nhàng phá vỡ xiềng xích ba năm, tiến thẳng lên Luyện Khí tầng bảy viên mãn! Trên mảnh lụa Tô Tuyết Dao để lại, bạn còn nhận ra một dấu chấm son nhỏ đánh dấu đình cổ trong rừng trúc sau núi kèm chú thích: “Nơi nhị thúc giao nhận lệnh bài Huyết Sát Đường.”',
        'Chưa kịp cất mảnh lụa vào ngực áo, tiếng dây cung bật mạnh bỗng vang lên từ vách đá đối diện! Ba mũi tên đen kịt tẩm huyết độc xé gió lao thẳng về phía gốc tùng. Bạn lật tay rút thiết kiếm gỉ, một đường kiếm vòng cung xanh nhạt gạt phăng cả ba mũi tên rơi rụng xuống vực sâu. Từ sau mỏm đá, hai tên sát thủ áo đen nhảy vọt ra, ánh mắt lóe lên vẻ kinh hãi khi thấy một kẻ mang tiếng phế nhân lại đỡ trọn liên châu tiễn nhẹ như phủi bụi.',
        '“Không ổn, tin tình báo sai rồi — rút về rừng trúc báo cho nhị gia kích hoạt trận pháp!” tên sát thủ bên trái quát lớn, tay tung ra một quả cầu khói đen đặc định tẩu thoát vào màn sương.',
      ],
      briefParagraphs: [
        'Tại gốc tùng cổ phía đông, bạn nhận được hai bình Tụ Linh Dịch thượng phẩm và mảnh lụa ghi dấu nơi nhị thúc giao dịch với Huyết Sát Đường ở rừng trúc sau núi.',
        'Nhờ dược lực bảo vệ kinh mạch, bạn phá sạch cây Đinh Phong Linh đầu tiên mà không hề tổn thương căn cơ, bước thẳng lên Luyện Khí tầng 7 viên mãn.',
        'Đúng lúc đó, hai sát thủ áo đen bắn tên tập kích nhưng bị bạn gạt phăng; chúng hoảng hốt tung khói độc định rút về rừng trúc báo cho nhị thúc.',
      ],
      choices: [
        {
          id: 'k3c_follow_smoke',
          text: 'Dùng thần thức khóa chặt khí tức của chúng trong làn khói, lặng lẽ bám theo về tận đình cổ rừng trúc để tóm gọn cả nhị thúc lẫn sứ giả',
          nextNodeId: 'ch4_bamboo_infiltrate',
          highlight: true,
          effects: { karma: 8, swordHeart: 6 },
        },
        {
          id: 'k3c_slice_mist',
          text: 'Vung một kiếm chém tan màn khói độc, chặn đường đánh gục cả hai tên sát thủ ngay trên vách đá rồi thẳng tiến rừng trúc tính sổ',
          nextNodeId: 'ch4_bamboo_ambush',
          effects: { cultivation: 6, swordHeart: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_bamboo_infiltrate',
    },

    // =========================================================================
    // CHƯƠNG 4: RỪNG TRÚC SAU NÚI — NHỊ THÚC & DẤU ẤN HUYẾT SÁT ĐƯỜNG
    // =========================================================================
    ch4_bamboo_ambush: {
      id: 'ch4_bamboo_ambush',
      chapter: 4,
      chapterTitle: 'Huyết chiến rừng trúc sau núi',
      location: 'Rừng trúc sau núi Lâm gia · Rạng sáng',
      paragraphs: [
        'Sương sớm giăng dày như lụa trắng giữa bạt ngàn thân trúc xanh thẫm sau núi Lâm gia. Vừa đặt chân qua ranh giới phiến đá mốc, tám lá trận kỳ đen kịt bỗng đồng loạt trồi lên từ lòng đất, tỏa ra màn sương đỏ tanh nồng khóa chặt bốn phương tám hướng. Tiếng cười the thé đầy đắc ý của nhị thúc Lâm Minh Viễn vang lên từ trên ngọn trúc cao: “Tiểu súc sinh, không ngờ ngươi thật sự phá được một phần phong ấn! Đáng tiếc, Bát Môn Khốn Sát Trận này là bảo vật Đại trưởng lão ban xuống — ngay cả Trúc Cơ sơ kỳ lọt vào cũng chỉ có nước hóa thành bãi máu!”',
        'Dưới tán trúc, sáu tên hộ vệ mặc hắc giáp cầm trường đao nhuốm huyết sát đồng loạt khép vòng vây. Quanh cổ mỗi tên đều đeo một tấm lệnh bài đồng đen khắc hình huyết liên đảo ngược — đúng là tiêu ký của ngoại đường Huyết Sát Đường! Nhị thúc đứng trên cao vuốt râu lạnh giọng: “Cha ngươi năm xưa cứ ôm khư khư bí đồ Kiếm Mộ không chịu dâng lên Đại trưởng lão, kết cục mất tích không thấy xác. Hôm nay ngươi chết ở đây, chức gia chủ Lâm gia và hai nghìn linh thạch trung phẩm đều thuộc về ta!”',
        'Trong thức hải, giọng Thanh Liên Kiếm Tôn trầm hẳn xuống, không còn vẻ đùa cợt thường ngày: “Lão khốn này lấy máu tộc nhân nuôi tham vọng, mà đám hộ vệ kia đều đang hút linh khí từ tám lá trận kỳ dưới đất. Mắt trận nằm ở gốc trúc già có khắc vết đao phía tây nam — phá được nó, cả trận pháp sẽ phản phệ ngược lại chủ trận!”',
        'Sáu lưỡi đao đỏ rực đồng thời chém tới, kéo theo tiếng gió rít như oan hồn gào khóc. Bạn xoay cổ tay nắm chặt thanh thiết kiếm gỉ, thanh liên kiếm khí cuộn lên quanh mũi kiếm tạo thành ba vòng hào quang xanh biếc. Ba năm nhẫn nhục, ba năm nhìn gương mặt đạo mạo giả nhân giả nghĩa của nhị thúc, giờ phút này mọi nút thắt trong lòng bạn đều sáng tỏ như ban ngày.',
        'Bạn đạp mạnh thân trúc bật vọt lên giữa không trung, tránh thoát đòn hợp kích chí mạng rồi lao thẳng mũi kiếm về phía gốc trúc già phía tây nam! Giữa làn sương máu cuộn trào, nhị thúc hoảng hốt hét lên ra lệnh toàn bộ hộ vệ liều chết chặn đường — còn trong tay ông ta đang cầm một tấm Huyết Sát Lệnh phát sáng rực rỡ chuẩn bị truyền tin lên núi Thanh Vân.',
      ],
      briefParagraphs: [
        'Vừa bước vào rừng trúc sau núi, bạn lập tức rơi vào Bát Môn Khốn Sát Trận do nhị thúc Lâm Minh Viễn cùng sáu hộ vệ mang lệnh bài Huyết Sát Đường giăng sẵn.',
        'Nhị thúc đắc ý thú nhận đã bán đứng cha con bạn cho Đại trưởng lão để đổi lấy chức gia chủ và linh thạch. Thanh Liên Kiếm Tôn lập tức chỉ điểm mắt trận nằm ở gốc trúc già phía tây nam.',
        'Bạn bứt phá vòng vây lao về phía mắt trận đúng lúc nhị thúc giơ cao Huyết Sát Lệnh chuẩn bị truyền tin cầu viện lên Thanh Vân Tông.',
      ],
      choices: [
        {
          id: 'k4a_break_eye',
          text: 'Dồn kiếm ý thuần khiết nhất vào mũi kiếm chém nát mắt trận phía tây nam trước, để phản phệ trận pháp đánh gục nhị thúc rồi đoạt Huyết Sát Lệnh',
          nextNodeId: 'ch5_black_market',
          highlight: true,
          effects: { swordHeart: 8, cultivation: 6, karma: 4 },
        },
        {
          id: 'k4a_blood_slay',
          text: 'Khinh thường trận pháp — phóng thích toàn bộ nộ hỏa xông thẳng qua lưỡi đao chém gục đám hộ vệ trước rồi ghì kiếm vào cổ nhị thúc ép khai sự thật',
          nextNodeId: 'ch5_black_market',
          isPenaltyTrap: true,
          effects: { swordHeart: -16, cultivation: -14 },
        },
        {
          id: 'k4a_snatch_token',
          text: 'Ném vỏ kiếm đánh lạc hướng hộ vệ, dùng thân pháp cực nhanh chém đứt tay cầm lệnh bài của nhị thúc để chặn đứng mật tin rồi rút lui tìm chợ đen mua linh thảo dưỡng thương',
          nextNodeId: 'ch5_black_market',
          effects: { karma: 8, cultivation: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['mat tran', 'goc truc', 'pha tran', 'tay nam'],
          response:
            'Một đạo kiếm quang xanh biếc xuyên thủng gốc trúc già phía tây nam, cả Bát Môn Khốn Sát Trận nổ tung khiến nhị thúc hộc máu rơi thẳng từ ngọn trúc xuống đất!',
          targetNodeId: 'ch5_black_market',
          effects: { swordHeart: 8, cultivation: 6 },
        },
        {
          keywords: ['giet', 'chem', 'nhi thuc', 'tra thu'],
          response:
            'Sát khí lạnh lẽo bùng lên từ thiết kiếm gỉ, bạn vung kiếm xé tan vòng vây hộ vệ và ép nhị thúc run rẩy ném ra Huyết Sát Lệnh cầu xin tha mạng.',
          targetNodeId: 'ch5_black_market',
          effects: { cultivation: 10, swordHeart: -6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_black_market',
    },

    ch4_bamboo_infiltrate: {
      id: 'ch4_bamboo_infiltrate',
      chapter: 4,
      chapterTitle: 'Phá trận bóc trần kẻ nội gián',
      location: 'Đình cổ ven suối rừng trúc · Trước bình minh',
      paragraphs: [
        'Men theo dòng suối nhỏ uốn lượn giữa rừng trúc dày đặc, bạn ẩn mình trong tán lá rậm trên mái ngói rêu của ngôi đình cổ. Phía dưới, tám lá trận kỳ đen kịt được cắm vòng quanh khu rừng tạo thành Bát Môn Khốn Sát Trận đang lặng lẽ xoay chuyển. Nhưng điều khiến đồng tử bạn co rút lại là hai bóng người đứng nói chuyện bên bàn đá trong đình: nhị thúc Lâm Minh Viễn và một gã nam nhân mặc áo choàng đỏ sẫm che kín nửa mặt — sứ giả của Huyết Sát Đường.',
        '“Lâm Minh Viễn, ngươi đảm bảo tiểu tử kia sẽ chui đầu vào đây chứ?” giọng tên áo choàng đỏ khàn đặc như hai miếng sắt cọ vào nhau. Nhị thúc vội cúi khom lưng cười nịnh: “Sứ giả yên tâm! Hôm nay nó dám cứng đầu trước mặt Huyền Băng Các, thế nào cũng trốn qua rừng trúc sau núi. Chỉ cần diệt khẩu nó, Lâm gia hoàn toàn rơi vào tay tại hạ, đến lúc đó bản đồ phụ bản Cổ địa Kiếm Mộ chắc chắn sẽ dâng tận tay Đại trưởng lão Huyền Minh!”',
        'Tên áo choàng đỏ hừ lạnh, ném xuống bàn một chiếc túi trữ vật nhỏ và một khối ngọc phù màu máu: “Đại trưởng lão dặn rồi: ba ngày nữa thương hội ngầm ở chợ đen chân núi Thanh Vân sẽ đấu giá một gốc Cửu Diệp Thanh Liên Thảo và mảnh đá mài kiếm thượng cổ — Tần Hạo sư huynh sẽ đích thân xuống núi thu mua để chuẩn bị cho đại hội. Còn lão Lâm Thiên Hạo vẫn đang bị khóa trong lồng linh lực ở tầng sâu, đừng để lọt nửa chữ ra ngoài!”',
        'Trái tim bạn bỗng đập mạnh một nhịp dữ dội như trống trận! Phụ thân… phụ thân vẫn còn sống! Ba năm qua cả tộc đều đồn ông đã bỏ mạng trong yêu sơn, hóa ra ông bị chính Đại trưởng lão Huyền Minh và Huyết Sát Đường giam giữ! Thanh Liên Kiếm Tôn trong thức hải trầm giọng nhắc nhở: “Bình tĩnh, đồ nhi! Chớ nóng vội mà bứt dây động rừng — tên áo đỏ kia đã tới Trúc Cơ sơ kỳ, nhưng nếu ngươi đảo ngược hai lá trận kỳ phía đông, chính Bát Môn Khốn Sát Trận này sẽ nuốt ngược lại bọn chúng!”',
        'Chớp lấy khoảnh khắc tên áo choàng đỏ quay lưng kiểm tra túi trữ vật, bạn lặng lẽ lướt xuống như một chiếc lá trúc, mũi thiết kiếm gỉ khẽ chạm vào hai lá trận kỳ then chốt bên bờ suối. Màn sương đỏ quanh rừng trúc chợt rít lên tiếng gào chói tai, đảo chiều khóa ngược chính ngôi đình cổ lại!',
      ],
      briefParagraphs: [
        'Ẩn trên mái đình cổ giữa rừng trúc, bạn nghe lén được cuộc mật đàm giữa nhị thúc Lâm Minh Viễn và sứ giả áo đỏ của Huyết Sát Đường.',
        'Tin chấn động nhất: phụ thân Lâm Thiên Hạo vẫn còn sống nhưng đang bị giam trong lồng linh lực, còn đệ tử chân truyền Tần Hạo của Đại trưởng lão sắp xuống chợ đen chân núi thu mua linh thảo quý.',
        'Nghe lời Kiếm Tôn, bạn âm thầm xoay ngược mắt trận khiến Bát Môn Khốn Sát Trận đảo chiều vây ngược kẻ thù ngay trong đình cổ.',
      ],
      choices: [
        {
          id: 'k4b_spring_trap',
          text: 'Kích hoạt phản phệ trận pháp đánh trọng thương cả hai, chém đoạt Huyết Sát Lệnh cùng túi linh thạch từ tay nhị thúc rồi rút thẳng về chợ đen chân núi',
          nextNodeId: 'ch5_black_market',
          highlight: true,
          effects: { karma: 8, swordHeart: 6, cultivation: 4 },
        },
        {
          id: 'k4b_duel_envoy',
          text: 'Nhân lúc sứ giả Huyết Sát Đường bị trận pháp trói chân, tung toàn lực Thanh Liên kiếm khí giao đấu trực diện để rèn bản lĩnh thực chiến trước khi bức lui hắn',
          nextNodeId: 'ch5_black_market',
          effects: { cultivation: 8, swordHeart: 6 },
        },
        {
          id: 'k4b_interrogate_uncle',
          text: 'Mặc kệ tên áo đỏ bỏ chạy, lao thẳng xuống ghì kiếm cắt đứt kinh mạch nhị thúc để buộc lão khai toàn bộ đường vào chợ đen và lai lịch Tần Hạo',
          nextNodeId: 'ch5_black_market',
          isPenaltyTrap: true,
          effects: { swordHeart: -16, karma: -12 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_black_market',
    },

    // =========================================================================
    // CHƯƠNG 5: ĐIỂM NHẤN HỒI I — CHỢ ĐEN TU TIÊN CHÂN NÚI THANH VÂN
    // =========================================================================
    ch5_black_market: {
      id: 'ch5_black_market',
      chapter: 5,
      chapterTitle: 'Chợ đen Tu Tiên và nhát kiếm đầu tiên',
      location: 'Phường thị ngầm chân núi Thanh Vân · Đêm sương mù',
      paragraphs: [
        'Sau trận sóng gió ở rừng trúc, nhị thúc Lâm Minh Viễn trọng thương bỏ trốn lên núi còn dấu ấn Huyết Sát Đường đã nằm gọn trong tay bạn. Thay vì quay lại Lâm gia đối mặt với lưới vây mới, bạn khoác áo choàng đen che kín dung mạo, mang theo số linh thạch vừa thu được tiến thẳng vào Phường Thị Quỷ — chợ đen tu tiên nổi tiếng ẩn sâu trong khe núi dưới chân Thanh Vân Tông. Hai bên con phố lát đá ướt sương là hàng trăm lồng đèn giấy dầu xanh lét, mùi đan dược nồng nặc hòa lẫn mùi máu yêu thú và hàn thiết rèn kiếm.',
        '“Khoan đã, dừng chân ở quầy gỗ mục bên trái!” Thanh Liên Kiếm Tôn bỗng hô lớn trong thức hải. Trên tấm vải bố cũ kỹ của một lão tán tu cụt tay, cạnh mấy khối khoáng thạch bình thường là hai bó Thanh Tâm Linh Thảo còn đọng sương bạc cùng một khối Huyền Thiết Mài Kiếm đen xỉn không ai thèm ngó tới. “Khối đá đen kia là Vẫn Tinh Thiết Tủy! Có nó kết hợp Thanh Tâm Thảo, ngươi không chỉ luyện sạch lớp gỉ ngoài của bản mệnh kiếm mà còn đủ sức tiến vào sườn núi cấm địa tìm Cổ địa Kiếm Mộ!”',
        'Bạn vừa đặt túi linh thạch lên sạp hàng thì một chiếc quạt xếp khảm ngọc đột ngột gõ mạnh xuống mu bàn tay bạn, lực đạo lạnh lẽo mang theo uy áp Luyện Khí tầng chín đỉnh phong! “Đồ bổn thiếu gia để mắt tới, một tên tán tu giấu đầu lòi đuôi cũng dám tranh sao?” Người vừa cất giọng là một thanh niên mặc đạo bào viền kim tuyến sang trọng, bên hông đeo lệnh bài nội môn Thanh Vân Tông — Tần Hạo, đại đệ tử chân truyền ngạo mạn khét tiếng của Đại trưởng lão Huyền Minh!',
        'Xung quanh chợ đen lập tức ồn ào tiếng xì xào, đám tán tu dạt rộng ra hai bên tránh vạ lây. Tần Hạo nheo mắt nhìn thanh thiết kiếm gỉ sau lưng bạn, bỗng cười khẩy đầy khinh bỉ: “Khoan đã… thanh sắt rỉ nát này trông quen mắt lắm. Chẳng lẽ là phế vật Lâm Thanh Phong vừa bị Huyền Băng Các đá ra khỏi cửa hôm qua? Nghe nói ngươi làm bị thương nhị thúc mình rồi chạy trốn như chó hoang, hôm nay lại chui vào chợ đen nhặt rác à?”',
        'Cả phường thị lập tức quay sang nhìn chằm chằm. Tần Hạo vẫy quạt, hai tên tùy tùng Luyện Khí tầng tám lập tức bước lên khóa kín đường lui, còn bản thân hắn rút ra một thanh linh kiếm sáng loáng màu bạc chỉ thẳng vào mũi bạn: “Quỳ xuống dâng khối đá đen và bó linh thảo lên, ta sẽ nể tình đồng môn cũ chỉ phế hai tay chứ không lấy mạng ngươi!” Thanh thiết kiếm gỉ sau lưng bạn khẽ rung lên từng hồi nóng rực — đây chính là lần đầu tiên bạn thực sự thử kiếm trước mắt thiên hạ!',
      ],
      briefParagraphs: [
        'Khoác áo choàng ẩn danh vào chợ đen chân núi Thanh Vân, bạn được Thanh Liên Kiếm Tôn chỉ điểm mua Thanh Tâm Linh Thảo và khối Vẫn Tinh Thiết Tủy quý giá để nuôi dưỡng thiết kiếm.',
        'Đúng lúc giao dịch, Tần Hạo — đại đệ tử chân truyền Luyện Khí tầng 9 của Đại trưởng lão Huyền Minh — ngang ngược cướp hàng và nhận ra thân phận bạn qua thanh thiết kiếm gỉ.',
        'Trước hàng trăm ánh mắt tán tu, Tần Hạo rút linh kiếm ép bạn quỳ xuống dâng bảo vật, mở ra trận thử kiếm công khai đầu tiên kể từ ngày phá đinh.',
      ],
      choices: [
        {
          id: 'k5_clean_defeat',
          text: 'Rút thiết kiếm gỉ đón đỡ trực diện, dùng kiếm ý Thanh Liên tinh thuần đánh bay linh kiếm của Tần Hạo trong ba chiêu trước ánh mắt kinh hãi của cả chợ đen',
          nextNodeId: 'ch6_forbidden_slope',
          highlight: true,
          effects: { swordHeart: 8, cultivation: 6 },
        },
        {
          id: 'k5_outsmart_buy',
          text: 'Mượn quy tắc cấm đổ máu của chủ phường thị làm đòn bẩy, tung một kiếm chấn lùi Tần Hạo vừa đủ giữ trọn lễ độ rồi mua đứt cả sơ đồ lối mòn cổ tích từ lão tán tu',
          nextNodeId: 'ch6_ancient_trail',
          effects: { karma: 10, swordHeart: 4 },
        },
        {
          id: 'k5_cripple_qin',
          text: 'Dồn sát khí bộc phát chém nát hộ tâm kính và đánh gãy một cánh tay cầm kiếm của Tần Hạo để gửi lời cảnh cáo đẫm máu lên Đại trưởng lão',
          nextNodeId: 'ch6_forbidden_slope',
          isPenaltyTrap: true,
          effects: { swordHeart: -18, karma: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['ba chieu', 'danh bai', 'thu kiem', 'kiem y'],
          response:
            'Ba tiếng *keng* liên tiếp vang lên giữa chợ đen! Thanh linh kiếm sáng loáng của Tần Hạo xoay tròn cắm phập xuống đất trước sự sững sờ của trăm người — phế nhân ba năm trước đã trở lại!',
          targetNodeId: 'ch6_forbidden_slope',
          effects: { swordHeart: 8, cultivation: 6 },
        },
        {
          keywords: ['quy tac', 'lao tan tu', 'so do', 'thao duoc'],
          response:
            'Một đường kiếm khí gọn ghẽ bức lui Tần Hạo đúng lúc tuần tra phường thị ập tới. Lão tán tu cảm phục khí độ của bạn, tặng thêm tấm da thú vẽ lối mòn bí mật vào cấm địa.',
          targetNodeId: 'ch6_ancient_trail',
          effects: { karma: 10, swordHeart: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_forbidden_slope',
    },

    // =========================================================================
    // CHƯƠNG 6: SƯỜN NÚI CẤM ĐỊA — MÊ TRẬN KIẾM KHÍ & THỬ THÁCH KIẾM TÂM
    // =========================================================================
    ch6_forbidden_slope: {
      id: 'ch6_forbidden_slope',
      chapter: 6,
      chapterTitle: 'Vượt mê trận kiếm khí cấm địa',
      location: 'Sườn núi cấm địa Thanh Vân · Cửu Cung Kiếm Trận',
      paragraphs: [
        'Trận đánh chấn động chợ đen khiến danh tiếng “phế nhân cầm kiếm gỉ đánh bại Tần Hạo” lập tức lan khắp chân núi, đồng thời cũng chắc chắn đánh động Đại trưởng lão Huyền Minh. Không thể chậm trễ thêm một ngày, bạn dùng Thanh Tâm Thảo luyện hóa đan dịch ổn định Luyện Khí tầng tám, mài bớt một lớp gỉ dày bằng Vẫn Tinh Thiết Tủy rồi một mình vượt qua bia đá khắc hai chữ “Cấm Địa” trên sườn bắc núi Thanh Vân.',
        'Vừa bước qua tầng sương mù dày đặc, không gian xung quanh bỗng biến đổi hoàn toàn. Dưới chân không còn đất đá mà là những phiến đá cổ xếp theo thế Cửu Cung, còn trên bầu trời xám bạc lơ lửng hàng trăm đạo kiếm khí trong suốt lặng lẽ xoay tròn như bầy ong sắt chờ lệnh. Rít! Chỉ một bước chân sai lệch, ba đạo kiếm khí lập tức bổ xuống chém đứt phăng vạt áo vai bạn, rạch một đường rớm máu nóng hổi.',
        '“Đây là Cửu Cung Kiếm Trận do chính ta lưu lại ngàn năm trước để ngăn lũ tham lam bén mảng vào Cổ địa Kiếm Mộ,” Thanh Liên Kiếm Tôn khoanh tay đứng giữa không trung, ánh mắt chợt trở nên nghiêm nghị hiếm thấy. “Ta sẽ không chỉ đường giúp ngươi ở đây. Nếu ngươi không tự nhìn thấu quy luật sinh tử của kiếm khí bằng chính Kiếm Tâm của mình, thì dù có lấy được Thanh Liên Kiếm cũng chỉ bị nó cắn ngược mà chết!”',
        'Gió kiếm gào rít mỗi lúc một dữ dội, ép bạn liên tục lùi bước về sát mép vực. Càng cố vận linh lực chống đỡ, số lượng kiếm khí bổ xuống lại càng dày đặc gấp đôi, tựa như cả ngọn núi đang dùng sức nặng vạn cân nghiền ép ý chí của kẻ đột nhập. Đúng lúc cánh tay phải tê dại vì chắn đòn, bạn bỗng nhớ lại cảm giác tĩnh lặng kỳ diệu khi cầm thanh thiết kiếm gỉ giữa đại điện Lâm gia.',
        'Kiếm trận không giết kẻ yếu — nó giết kẻ lòng mang sợ hãi và cuồng vọng! Khi bạn hít sâu một hơi, thu bớt sát khí cuồng bạo để lắng nghe nhịp thở của gió núi, hàng trăm đạo kiếm khí hỗn loạn trước mắt chợt chậm lại, hiện rõ chín khe hở mảnh như sợi tơ dẫn thẳng tới cổng đá cổ kính phía sau màn sương.',
      ],
      briefParagraphs: [
        'Nhờ Thanh Tâm Thảo và Vẫn Tinh Thiết Tủy, bạn đột phá Luyện Khí tầng 8 rồi tiến vào sườn núi cấm địa tìm lối vào Cổ địa Kiếm Mộ.',
        'Cửu Cung Kiếm Trận thượng cổ lập tức kích hoạt với hàng trăm đạo kiếm khí sắc lẹm. Thanh Liên Kiếm Tôn từ chối chỉ đường, buộc bạn tự dùng Kiếm Tâm cảm ngộ quy luật sinh tử của trận pháp.',
        'Giữa cơn mưa kiếm khí, bạn nhận ra chín khe hở sinh môn mỏng manh ẩn sau nhịp gió núi.',
      ],
      choices: [
        {
          id: 'k6a_calm_step',
          text: 'Nhắm hờ đôi mắt thả lỏng toàn thân, bước nhẹ theo chín khe hở sinh môn để dung hòa kiếm ý bản thân với Cửu Cung Kiếm Trận',
          nextNodeId: 'ch7_tomb_awakening',
          highlight: true,
          effects: { swordHeart: 8, cultivation: 6 },
        },
        {
          id: 'k6a_force_break',
          text: 'Không chịu cúi đầu trước trận pháp — rót toàn bộ linh lực vào thiết kiếm gỉ chém trực diện phá vỡ một góc trận để hấp thu tàn dư kiếm khí rèn thân',
          nextNodeId: 'ch7_tomb_blood_resonance',
          isPenaltyTrap: true,
          effects: { swordHeart: -16, cultivation: -15 },
        },
        {
          id: 'k6a_inscribe_array',
          text: 'Vừa né tránh vừa ghi nhớ quỹ đạo kiếm trận vào thức hải, tìm kiếm dấu vết của phụ thân từng đi qua nơi này năm xưa',
          nextNodeId: 'ch7_tomb_awakening',
          effects: { karma: 8, swordHeart: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_tomb_awakening',
    },

    ch6_ancient_trail: {
      id: 'ch6_ancient_trail',
      chapter: 6,
      chapterTitle: 'Ảo cảnh Kiếm Tâm giữa biển sương',
      location: 'Lối mòn cổ tích sau thác sương · Khe núi sâu',
      paragraphs: [
        'Theo tấm da thú cổ do lão tán tu ở chợ đen trao tặng, bạn không đi chính diện qua bia cấm địa mà vòng ra khe thác phủ đầy rêu xanh phía tây bắc núi Thanh Vân. Sau khi dùng Thanh Tâm Thảo củng cố tu vi lên Luyện Khí tầng tám và dùng Vẫn Tinh Thiết Tủy lau sáng phần sống kiếm, bạn lách người qua một khe đá hẹp chỉ vừa một người đi. Bên trong mở ra một hành lang cổ tích rợp sương trắng, trên vách đá hai bên còn hằn sâu những vết kiếm sắc ngọt từ ngàn năm trước.',
        'Bỗng dưng, một vệt vết kiếm mới hơn hẳn các vết cổ xưa đập vào mắt bạn — ngay góc khuất gần bậc thang đá có khắc gọn ba chữ mờ nhạt: “Phong nhi chớ vào”. Nét kiếm mạnh mẽ phóng khoáng ấy chính là thủ bút của phụ thân Lâm Thiên Hạo! Hơi thở bạn nghẹn lại trong lồng ngực: năm xưa phụ thân thực sự đã tìm tới tận ngưỡng cửa Kiếm Mộ, nhưng rồi vì sao ông lại khắc lời ngăn cản trước khi mất tích?',
        'Chưa kịp suy ngẫm hết câu hỏi, màn sương trắng quanh hành lang chợt cuộn lên nuốt trọn tầm mắt. Khi sương tan, hành lang cổ đã biến mất — thay vào đó là chính điện Lâm gia rực lửa, phụ thân nằm gục trong vũng máu, còn Tô Tuyết Dao lạnh lùng kề thanh băng kiếm lên cổ bạn: “Kẻ yếu không xứng sống giữa giới tu tiên. Giao thanh kiếm ra, hoặc chết cùng cha ngươi!”',
        '“Tỉnh táo lại! Đó là Ảo Cảnh Vấn Tâm của cổ địa!” tiếng Thanh Liên Kiếm Tôn vang lên xa xăm như vọng qua trăm lớp nước. “Kẻ nào mang chấp niệm quá nặng, oán hận quá sâu hay tình ái mù quáng đều sẽ vĩnh viễn kẹt xác trong hành lang này. Đồ nhi, kiếm trong tay ngươi rốt cuộc là để báo thù, hay để bảo vệ thứ đáng bảo vệ?”',
        'Ngọn lửa ảo ảnh nóng rát như thật táp thẳng vào mặt, tiếng gào thét bi thương vọng khắp tứ phía khiến tim bạn thắt chặt. Lưỡi thiết kiếm gỉ trong tay bạn run lên bần bật, chờ một nhát chém phá tan hư vọng để mở cánh cửa vào lõi Cổ địa Kiếm Mộ.',
      ],
      briefParagraphs: [
        'Đi theo tấm da thú bí mật từ chợ đen, bạn tiến vào hành lang cổ tích dẫn tới Kiếm Mộ và sững sờ phát hiện dòng chữ “Phong nhi chớ vào” do chính phụ thân khắc lại năm xưa.',
        'Ngay sau đó, Ảo Cảnh Vấn Tâm thượng cổ bùng phát, tái hiện cảnh Lâm gia ngập lửa và Tô Tuyết Dao lạnh lùng kề kiếm buộc bạn giao nộp thanh kiếm.',
        'Thanh Liên Kiếm Tôn nhắc nhở bạn phải tự trả lời câu hỏi lớn nhất của Kiếm Tâm mới có thể phá tan ảo cảnh bước vào lõi Kiếm Mộ.',
      ],
      choices: [
        {
          id: 'k6b_clear_heart',
          text: 'Mỉm cười hạ thấp mũi kiếm: “Tuyết Dao thật sự chưa từng muốn hại ta, còn phụ thân vẫn đang chờ ta cứu!” — dùng thanh tâm kiếm ý xé tan ảo ảnh',
          nextNodeId: 'ch7_tomb_awakening',
          highlight: true,
          effects: { swordHeart: 8, karma: 8 },
        },
        {
          id: 'k6b_rage_slash',
          text: 'Mặc kệ thật hay giả, bùng nổ sát ý chém nát toàn bộ chính điện ảo ảnh bằng một kiếm cuồng bạo để cưỡng ép mở đường',
          nextNodeId: 'ch7_tomb_blood_resonance',
          isPenaltyTrap: true,
          effects: { swordHeart: -18, cultivation: -14 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_tomb_awakening',
    },

    // =========================================================================
    // CHƯƠNG 7: LÕI KIẾM MỘ — THANH LIÊN LỘT XÁC, PHÁ ĐINH THỨ HAI & LÔI KIẾP TRÚC CƠ
    // =========================================================================
    ch7_tomb_awakening: {
      id: 'ch7_tomb_awakening',
      chapter: 7,
      chapterTitle: 'Vạn kiếm triều bái, lôi kiếp Trúc Cơ',
      location: 'Lõi Cổ địa Kiếm Mộ · Biển mây tầng chín',
      paragraphs: [
        'Cánh cổng đá nặng vạn cân chậm rãi tách mở, phơi bày một thung lũng mênh mông lơ lửng giữa biển mây tầng chín. Cảnh tượng trước mắt khiến bạn nín lặng hồi lâu: hàng vạn thanh cổ kiếm lớn nhỏ cắm nghiêng trên nền đá huyền thiết trải dài tận chân trời, như một rừng bia mộ trầm mặc của vô số kiếm tu thượng cổ. Ở chính giữa thung lũng là một hồ nước trong vắt không gợn sóng, nơi một đóa sen đá xanh biếc đang lặng lẽ nở rộ dưới ánh mặt trời xuyên mây.',
        'Vừa bước chân lên mặt đá huyền thiết, thanh thiết kiếm gỉ trong tay bạn chợt nóng rực như vừa lấy ra từ lò luyện đan! Rắc… rắc… Từng mảng gỉ sắt nâu xỉn suốt ba năm qua đồng loạt nứt toác, bong rơi lả tả trong gió núi. Để lộ bên dưới là một lưỡi kiếm dài ba thước ba tấc trong suốt như nước hồ thu, dọc sống kiếm chảy tràn chín đường vân thanh liên uốn lượn sinh động — thần kiếm Thanh Liên chân chính!',
        'Oong—! Một tiếng kiếm ngân vang dội tận chín tầng mây. Ngay khoảnh khắc Thanh Liên Kiếm xuất thế, cả vạn thanh cổ kiếm khắp thung lũng đồng loạt rung bần bật, rồi cùng cúi nghiêng mũi kiếm xuống mặt đất như trăm vạn tướng sĩ triều bái quân vương! Thanh Liên Kiếm Tôn đứng trên đài sen đá, thần sắc vừa kiêu hãnh vừa xúc động: “Ngàn năm rồi, lão bằng hữu cuối cùng cũng gặp được tân chủ xứng đáng! Thanh Phong, ngồi xuống ngay — mượn vạn kiếm linh khí nơi này, ta giúp ngươi thiêu rụi cây Đinh Phong Linh thứ hai và bước thẳng vào Trúc Cơ!”',
        'Chín dòng kiếm khí xanh ngọc từ đài sen rót thẳng xuống đỉnh đầu bạn. Cây Đinh Phong Linh thứ hai cắm sâu nơi huyệt Đản Trung gào thét dữ dội trước khi tan biến thành một làn khói đen bị kiếm ý thanh tẩy sạch sẽ. Ngay giây phút ấy, bầu trời trên đỉnh Kiếm Mộ bỗng tối sầm lại! Mây đen vần vũ tụ thành vòng xoáy, một đạo tiểu lôi kiếp màu bạc thô bằng cổ tay gầm thét giáng thẳng xuống đỉnh đầu — thiên địa ghen ghét kẻ lấy kiếm tâm tinh thuần phá cảnh Trúc Cơ!',
        'Bạn ngẩng đầu nhìn tia sét bạc đang bổ xuống, không lùi nửa bước mà siết chặt Thanh Liên Kiếm bật thẳng lên không trung. Một đường kiếm quang trong vắt chém ngược lên trời xanh, xẻ đôi đạo thiên lôi thành hai dải điện quang rực rỡ quấn quanh thân mình! Khí tức Trúc Cơ sơ kỳ vững như bàn thạch lập tức bùng tỏa, chín đóa hư ảnh thanh liên xoay tròn dưới chân bạn — nhưng ở góc đài sen đá, bạn chợt thấy một mảnh khăn lụa trắng dính vết máu tươi vừa mới khô cùng dấu chân gấp gáp hướng về phía thác nước Bích Tuyền!',
      ],
      briefParagraphs: [
        'Bước vào lõi Cổ địa Kiếm Mộ, lớp gỉ trên thiết kiếm vỡ tan để lộ thần kiếm Thanh Liên sáng trong như nước hồ thu; vạn thanh cổ kiếm đồng loạt rung lên cúi đầu triều bái!',
        'Mượn linh khí đài sen, bạn thiêu rụi cây Đinh Phong Linh thứ hai, vung kiếm chém tan đạo tiểu lôi kiếp giáng từ trời xanh để nhất cử bước vào cảnh giới Trúc Cơ sơ kỳ.',
        'Lúc thu kiếm, bạn phát hiện gần đài sen có mảnh lụa trắng dính máu tươi — dấu vết quen thuộc của Tô Tuyết Dao dẫn về phía thác nước Bích Tuyền.',
      ],
      choices: [
        {
          id: 'k7a_chase_waterfall',
          text: 'Lập tức thu kiếm rời khỏi Kiếm Mộ, men theo dấu vết hàn khí tìm thẳng tới hang động sau thác nước Bích Tuyền xem Tô Tuyết Dao gặp chuyện gì',
          nextNodeId: 'ch8_waterfall_reunion',
          highlight: true,
          effects: { karma: 8, swordHeart: 6 },
        },
        {
          id: 'k7a_stabilize_first',
          text: 'Hấp thu nốt tàn dư lôi quang trong kinh mạch để đẩy tu vi chạm ngưỡng Trúc Cơ trung kỳ trước, rồi lập tức ngự kiếm lao tới thác Bích Tuyền',
          nextNodeId: 'ch8_frost_pact',
          effects: { cultivation: 8, karma: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['tuyet dao', 'thac nuoc', 'khan lua', 'cuu'],
          response:
            'Lòng bạn thắt lại khi nhận ra hương mai lạnh trên mảnh lụa dính máu. Không chần chừ thêm một khắc, bạn phóng thân lao về phía thác nước Bích Tuyền.',
          targetNodeId: 'ch8_waterfall_reunion',
          effects: { karma: 8, swordHeart: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_waterfall_reunion',
    },

    ch7_tomb_blood_resonance: {
      id: 'ch7_tomb_blood_resonance',
      chapter: 7,
      chapterTitle: 'Thanh Liên lột xác giữa sát khí cổ kiếm',
      location: 'Lõi Cổ địa Kiếm Mộ · Huyền Thiết Tế Đàn',
      paragraphs: [
        'Cưỡng ép xé toạc vòng ngoài cấm địa giúp bạn tiến thẳng vào lõi Cổ địa Kiếm Mộ — một thung lũng kỳ vĩ lơ lửng giữa tầng mây, nơi hàng vạn thanh cổ kiếm cắm san sát như rừng thép. Thế nhưng vì sát ý cuồng bạo bạn vừa bộc phát ngoài cổng đá, không khí trong thung lũng không yên bình mà cuộn trào từng cơn gió gào rít. Hàng trăm thanh chiến kiếm gãy từng nhuốm máu yêu ma thượng cổ đồng loạt rung lên tiếng *ong ong* sắc lạnh, hưởng ứng với ngọn lửa phẫn nộ sâu trong lòng bạn.',
        'Thanh thiết kiếm gỉ trong tay bạn lập tức nứt vỡ lớp vỏ nâu xỉn, để lộ lưỡi Thanh Liên Kiếm sáng rực như ánh trăng lạnh. Tuy nhiên, dọc theo chín đường vân hoa sen xanh ngọc lại thấp thoáng vài tia tơ đỏ thẫm như máu đang uốn lượn! Thanh Liên Kiếm Tôn hiện thân giữa không trung, chau mày nghiêm giọng quát: “Dừng lại! Lưỡi kiếm đang cộng hưởng với sát khí ngàn năm của các chiến kiếm gãy — nhanh giữ chặt linh đài, đừng để oán khí thừa cơ phá cây Đinh Phong Linh thứ hai thay cho thanh liên kiếm hỏa!”',
        'Nhưng cây Đinh Phong Linh thứ hai trong đan điền bạn đã bị luồng kiếm khí cuồng bạo ấy kích nổ! Cơn đau dữ dội cùng sức mạnh khổng lồ đồng thời ập đến, nghiền nát chiếc đinh tà ác thành bột phấn chỉ trong ba nhịp thở. Bầu trời phía trên Kiếm Mộ lập tức vần vũ mây đỏ xen lẫn sét tím — đạo tiểu lôi kiếp giáng xuống hung mãnh gấp đôi bình thường!',
        'Bạn gầm lên một tiếng vang dội thung lũng, hai tay siết chặt Thanh Liên Kiếm chém ngược lên đạo lôi quang. Rầm! Tia sét vỡ tan thành mưa ánh sáng rực rỡ, đẩy cảnh giới của bạn nhảy vọt thẳng lên Trúc Cơ trung kỳ với lực chiến kinh người vượt xa tu sĩ cùng cấp! Thanh Liên Kiếm Tôn khẽ thở dài, ánh mắt đầy lo âu: “Tu vi ngươi tiến nhanh gấp bội, nhưng đường kiếm đã vương một tia ma sát rồi. Từ đây trở đi, một bước sai là vạn kiếp bất phục.”',
        'Đúng lúc sóng kiếm khí lắng xuống, một luồng hàn băng quen thuộc yếu ớt truyền tới từ sườn núi gần thác nước Bích Tuyền — kèm theo tiếng chuông cầu cứu mờ nhạt mà chỉ người mang kiếm ý thượng phẩm mới nghe thấy. Có kẻ đang truy sát Tô Tuyết Dao ngay gần chân Kiếm Mộ!',
      ],
      briefParagraphs: [
        'Trong lõi Kiếm Mộ, thiết kiếm gỉ lột xác thành thần kiếm Thanh Liên nhưng lại cộng hưởng với sát khí ngàn năm của các chiến kiếm gãy, hiện lên những đường tơ đỏ mảnh dọc lưỡi kiếm.',
        'Cây Đinh Phong Linh thứ hai bị nghiền nát trong chớp mắt. Bạn chém tan đạo tiểu lôi kiếp hung mãnh và vọt thẳng lên Trúc Cơ trung kỳ, khiến Kiếm Tôn lo âu cảnh báo về mầm mống sát tâm.',
        'Vừa thu kiếm, bạn chợt cảm nhận luồng hàn băng yếu ớt của Tô Tuyết Dao đang phát tín hiệu nguy hiểm từ phía thác nước Bích Tuyền.',
      ],
      choices: [
        {
          id: 'k7b_purge_and_go',
          text: 'Dìm Thanh Liên Kiếm vào hồ sen thanh tẩy bớt phần sát khí cuồng bạo, bình tâm trở lại rồi lập tức lao tới thác Bích Tuyền cứu viện',
          nextNodeId: 'ch8_waterfall_reunion',
          highlight: true,
          effects: { swordHeart: 8, karma: 6 },
        },
        {
          id: 'k7b_keep_edge',
          text: 'Giữ nguyên luồng sát kiếm sắc bén đang cuộn trào trong kinh mạch — giữa thế đạo đầy sói lang này, chỉ có sức mạnh tuyệt đối mới bảo vệ được người mình muốn cứu',
          nextNodeId: 'ch8_frost_pact',
          isPenaltyTrap: true,
          effects: { swordHeart: -18, cultivation: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_frost_pact',
    },

    // =========================================================================
    // CHƯƠNG 8: HANG THÁC BÍCH TUYỀN — HỘI NGỘ TÔ TUYẾT DAO & TIN PHỤ THÂN
    // =========================================================================
    ch8_waterfall_reunion: {
      id: 'ch8_waterfall_reunion',
      chapter: 8,
      chapterTitle: 'Hang thác Bích Tuyền hóa giải ba năm',
      location: 'Hang động sau thác nước Bích Tuyền · Đêm mưa',
      paragraphs: [
        'Mưa đêm bắt đầu rơi lất phất khi bạn xuyên qua màn nước trắng xóa của thác Bích Tuyền, tiến vào hang đá ẩm ướt ẩn sau vách núi. Ánh lửa nhỏ bập bùng soi rõ bóng người áo trắng đang tựa lưng bên vách đá, tay phải ấn chặt lên vết chưởng bầm tím đen sẫm nơi bờ vai. Nghe tiếng bước chân, Tô Tuyết Dao lập tức nâng thanh Huyền Băng Kiếm lên phòng thủ — nhưng khi thấy thanh Thanh Liên Kiếm tỏa ánh sáng xanh dịu trong tay bạn, đôi mắt phượng lạnh lẽo bỗng mềm hẳn xuống.',
        '“Trúc Cơ rồi… huynh thực sự đã phá được phong ấn và đánh thức Thanh Liên Kiếm.” Khóe môi nàng khẽ cong lên một nụ cười nhẹ nhõm hiếm thấy, rồi nàng ho khẽ một tiếng khiến một vệt máu nhạt thấm ra khăn tay. Bạn lập tức bước tới ngồi xuống cạnh đống lửa, không nói lời thừa mà truyền một luồng thanh liên kiếm khí ấm áp vào huyệt đạo sau vai nàng, từng chút một đẩy tán chưởng độc âm hàn của Huyết Sát Đường.',
        'Trong tiếng thác đổ rì rầm ngăn cách với thế giới bên ngoài, sự lạnh nhạt kéo dài suốt ba năm giữa hai người chậm rãi tan chảy như băng tuyết gặp nắng xuân. Tô Tuyết Dao khẽ cúi đầu nhìn ánh lửa: “Ba năm trước, đêm huynh bị ám toán ở hậu sơn, ta tới chậm đúng nửa khắc. Kẻ ra tay dùng mặt nạ che mặt, nhưng ta nhận ra hương đàn hương lẫn trong chưởng phong — đó là mùi hương chỉ có ở nội điện Đại trưởng lão Huyền Minh. Ta cố xin Các chủ Huyền Băng Các tra xét, nhưng lão đã mua chuộc trưởng lão phái ta từ lâu.”',
        '“Vì vậy ta đành diễn trọn vở kịch hủy hôn kia… chỉ mong tách huynh khỏi tầm ngắm của Huyền Băng Các để huynh còn đường sống mà rời khỏi thành Thanh Vân,” giọng nàng hơi run, lần đầu tiên để lộ vẻ yếu đuối sau lớp vỏ thánh nữ cao ngạo. “Nào ngờ tối qua khi ta lẻn vào mật thất dưới chân núi Thanh Vân để tìm bằng chứng vạch tội lão, ta đụng độ Hộ pháp Huyết Ma và phát hiện một tin kinh thiên động địa.”',
        'Nàng lấy từ trong ngực áo ra một tấm ngọc giản nứt nửa, ánh mắt sáng rực đặt vào tay bạn: “Lâm bá phụ vẫn còn sống! Ba năm nay Đại trưởng lão không dám giết ông vì chỉ mình ông biết cách giải ấn linh mạch cổ của Thanh Vân Tông. Nhưng đêm mai là đêm trăng huyết — lão chuẩn bị dùng huyết tế ép bá phụ khai ra khẩu quyết ngay tại Đàn Tế Huyết Sát dưới chân núi!”',
      ],
      briefParagraphs: [
        'Trong hang động sau thác nước Bích Tuyền, bạn gặp Tô Tuyết Dao đang bị thương bởi chưởng độc Huyết Sát Đường và lập tức truyền thanh liên kiếm khí chữa trị cho nàng.',
        'Ba năm hiểu lầm hoàn toàn hóa giải: nàng kể rõ đêm bị ám toán năm xưa do Đại trưởng lão Huyền Minh chủ mưu, và vở kịch hủy hôn chỉ để cứu bạn thoát khỏi tai mắt hai tông môn.',
        'Nàng trao tấm ngọc giản vừa đánh cắp được: phụ thân Lâm Thiên Hạo vẫn còn sống, nhưng đêm mai sẽ bị Đại trưởng lão đem ra huyết tế tại Đàn Tế Huyết Sát dưới chân núi!',
      ],
      choices: [
        {
          id: 'k8a_gentle_promise',
          text: 'Nắm chặt bàn tay lạnh buốt của nàng, trầm giọng hứa hẹn: “Ba năm hiểu lầm coi như gió cuốn. Đêm mai chúng ta kề vai đột nhập Đàn Tế, cứu phụ thân và rửa sạch oan khuất!”',
          nextNodeId: 'ch9_blood_sanctum',
          highlight: true,
          effects: { karma: 10, swordHeart: 6 },
        },
        {
          id: 'k8a_plan_calm',
          text: 'Cùng nàng tỉ mỉ nghiên cứu bản đồ ngọc giản, vẽ lại tuyến đường phục kích và hẹn nhau phối hợp Băng - Liên song kiếm đánh thẳng vào mắt huyết trận',
          nextNodeId: 'ch9_blood_sanctum',
          effects: { swordHeart: 8, cultivation: 6 },
        },
        {
          id: 'k8a_solo_fierce',
          text: 'Bảo nàng ở lại hang dưỡng thương và gửi tin báo cho Chưởng môn Thanh Vân, còn một mình bạn sẽ mang Thanh Liên Kiếm xông thẳng vào huyết động chém sạch lũ ma đầu',
          nextNodeId: 'ch9_blood_sanctum',
          isPenaltyTrap: true,
          effects: { cultivation: -14, karma: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['xin loi', 'hieu lam', 'song kiem', 'cung nhau', 'hua'],
          response:
            'Đôi mắt Tô Tuyết Dao thoáng ửng đỏ trước ánh lửa bập bùng. Nàng khẽ gật đầu, đặt thanh Huyền Băng Kiếm song song cạnh Thanh Liên Kiếm của bạn.',
          targetNodeId: 'ch9_blood_sanctum',
          effects: { karma: 10, swordHeart: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_blood_sanctum',
    },

    ch8_frost_pact: {
      id: 'ch8_frost_pact',
      chapter: 8,
      chapterTitle: 'Băng Liên tương ánh, tin dữ phụ thân',
      location: 'Động băng ẩn sau thác Bích Tuyền · Sương đêm',
      paragraphs: [
        'Băng qua màn thác nước lạnh buốt, bạn lập tức ngửi thấy mùi máu tanh hòa lẫn khí băng hàn sắc lẹm. Trước cửa động băng ẩn sâu trong hốc đá, ba tên thích khách Huyết Sát Đường đang bao vây Tô Tuyết Dao — lúc này bộ bạch y của nàng đã rách một mảng lớn bên vai trái, hơi thở dồn dập khi cố chống đỡ bằng một thanh băng kiếm rạn nứt. Không cần nhiều lời, Thanh Liên Kiếm trong tay bạn rời vỏ hóa thành một vệt cầu vồng xanh biếc, chỉ hai nhịp thở đã chém bay vũ khí và đánh gục cả ba tên truy binh xuống vũng nước!',
        '“Lâm Thanh Phong… sao huynh lại ở đây?” Tô Tuyết Dao chống kiếm quỳ một gối xuống nền băng, ánh mắt kinh ngạc nhìn tu vi Trúc Cơ cuồn cuộn quanh thân bạn. Bạn vội đỡ nàng vào sâu trong động, thắp lên một tia kiếm hỏa xanh ấm áp rồi ép sạch độc khí đen đang lan dọc cánh tay nàng. Khi cảm nhận một luồng sát khí sắc lạnh ẩn sâu trong kinh mạch bạn, bàn tay nàng khẽ siết lấy cổ tay bạn đầy lo lắng: “Huynh vừa đột phá ở Kiếm Mộ… nhưng đừng để hận thù kéo lệch kiếm tâm.”',
        'Giữa không gian yên tĩnh chỉ còn tiếng nước nhỏ giọt trên nhũ đá, Tô Tuyết Dao lần đầu tiên trút bỏ vẻ lạnh lùng kiêu ngạo suốt ba năm qua. Nàng kể tường tận về đêm bạn bị phế, về áp lực từ các trưởng lão Huyền Băng Các đã bị Đại trưởng lão Huyền Minh lôi kéo, và việc tờ hưu thư hôm ấy là kế sách duy nhất để đẩy bạn ra khỏi vòng kiểm soát trước khi bọn chúng ra tay diệt khẩu.',
        '“Ta vừa mạo hiểm lẻn vào phân đàn của Huyết Sát Đường dưới chân núi Thanh Vân nên mới bị chúng phát hiện truy sát,” nàng lấy ra một miếng phù lệnh dính máu cùng bản vẽ địa đạo chi tiết. “Lâm bá phụ vẫn còn sống! Đại trưởng lão Huyền Minh đang giam giữ ông tại Đàn Tế Huyết Sát để bức hỏi bí pháp mở khóa nửa linh mạch Thanh Vân Tông — và đêm mai lão sẽ trực tiếp tới đó giao dịch với Hộ pháp Huyết Ma!”',
        'Nghe hai chữ “phụ thân còn sống”, dòng máu trong người bạn sôi trào như nham thạch dưới đáy vực. Ba năm dài đằng đẵng tưởng như vĩnh biệt, hóa ra cha bạn vẫn đang chịu cực hình ngay dưới chân ngọn núi này! Dưới ánh kiếm quang xanh trắng giao hòa, cả hai cùng lập minh ước: đêm mai sẽ đột nhập mật động Huyết Sát Đường, cứu người và phơi bày bộ mặt thật của Đại trưởng lão ra trước thiên hạ.',
      ],
      briefParagraphs: [
        'Bạn kịp thời lao tới thác Bích Tuyền đánh gục ba thích khách Huyết Sát Đường đang truy sát Tô Tuyết Dao, rồi vận kiếm hỏa thanh tẩy độc khí trên vai nàng.',
        'Tô Tuyết Dao hóa giải toàn bộ hiểu lầm ba năm qua và trao bản vẽ mật động dưới chân núi Thanh Vân: phụ thân bạn vẫn còn sống nhưng bị Đại trưởng lão giam giữ tại Đàn Tế Huyết Sát.',
        'Đêm mai Đại trưởng lão sẽ đích thân tới mật động giao dịch với Hộ pháp Huyết Ma — hai người lập tức lập minh ước đột kích cứu người.',
      ],
      choices: [
        {
          id: 'k8b_trust_her',
          text: 'Cảm ơn nàng đã liều mạng tìm tin tức phụ thân, hứa sẽ giữ vững Kiếm Tâm và cùng nàng kề vai đột nhập mật động đêm mai',
          nextNodeId: 'ch9_blood_sanctum',
          highlight: true,
          effects: { karma: 10, swordHeart: 8 },
        },
        {
          id: 'k8b_sharp_resolve',
          text: 'Thu bản đồ vào ngực áo, ánh mắt lạnh như sương tuyết: “Bất kể là Đại trưởng lão hay Huyết Ma Hộ Pháp, kẻ nào chạm vào cha ta đều phải trả giá bằng máu!”',
          nextNodeId: 'ch9_blood_sanctum',
          effects: { cultivation: 8, swordHeart: -4, karma: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_blood_sanctum',
    },

    // =========================================================================
    // CHƯƠNG 9: CÚ TWIST HỒI II — MẬT ĐỘNG HUYẾT SÁT ĐƯỜNG
    // =========================================================================
    ch9_blood_sanctum: {
      id: 'ch9_blood_sanctum',
      chapter: 9,
      chapterTitle: 'Đàn tế huyết sát và âm mưu linh mạch',
      location: 'Mật động Huyết Sát Đường dưới chân núi Thanh Vân · Đêm trăng huyết',
      paragraphs: [
        'Đêm trăng huyết, sương đỏ lờ mờ phủ kín sườn nam núi Thanh Vân. Theo bản đồ địa đạo của Tô Tuyết Dao, hai người lặng lẽ lách qua khe nứt sau một ngôi miếu đổ nát, lần sâu xuống lòng đất hàng trăm trượng. Càng đi sâu, mùi máu tanh hòa lẫn mùi lưu huỳnh càng đặc quánh, đến khi một hang động khổng lồ cao hàng chục trượng đột ngột hiện ra phía dưới vách đá nơi hai bạn đang ẩn thân.',
        'Giữa hang động là một tòa Đàn Tế Huyết Sát khổng lồ chạm khắc hàng trăm ký tự ma đạo phát sáng đỏ rực, nối liền với ba cột linh quang xanh lam rút thẳng từ lòng đất — đó chính là phân nhánh của đại linh mạch Thanh Vân Tông! Đứng trước tế đàn là hai nhân vật khiến người ta rợn gáy: một gã cao gầy khoác huyết bào tà dị có khí tức Trúc Cơ đỉnh phong — Huyết Ma Hộ Pháp, và kẻ đứng đối diện lão lại chính là Đại trưởng lão Huyền Minh trong bộ đạo bào tiên phong đạo cốt!',
        '“Huyền Minh đạo hữu, khế ước đã ký,” Huyết Ma Hộ Pháp cất giọng cười âm hiểm, nâng lên một chiếc hộp ngọc đỏ rực tỏa mùi đan hương cuồng bạo. “Bí pháp Huyết Sát Hóa Đan này sẽ giúp ngươi bước vào Kim Đan hậu kỳ ngay trước ngày đại hội. Đổi lại, nửa nhánh linh mạch Thanh Vân Tông sẽ chảy về tổng đàn Huyết Sát Đường trong vòng trăm năm! À, còn Chưởng môn Thanh Hư thì sao?”',
        'Đại trưởng lão Huyền Minh vuốt chòm râu bạc, nụ cười đạo mạo bỗng biến thành vẻ độc ác rợn người: “Lão già Thanh Hư đó đã uống sạch ba chén trà pha Tỏa Linh Tán của ta rồi. Bây giờ lão chỉ còn nằm thoi thóp trong mật điện dưỡng thương, đến ngày đại hội Vạn Kiếm Đài cũng không đủ sức bước ra nửa bước! Chỉ cần ép nốt tên cứng đầu Lâm Thiên Hạo giao chìa khóa hạch tâm linh mạch, cả Thanh Vân Tông này sẽ là thiên hạ của ta!”',
        'Theo hướng tay lão chỉ sang góc hang, hơi thở bạn bỗng đông cứng lại! Trong một chiếc lồng linh lực đỏ rực chằng chịt lôi xích, một nam nhân trung niên tóc điểm bạc, áo bào rách nát đầy vết roi máu vẫn ngồi thẳng lưng như một thanh trường kiếm không bao giờ gãy — chính là phụ thân Lâm Thiên Hạo! Bên cạnh bạn, Tô Tuyết Dao nhanh tay rút một viên Lưu Ảnh Ngọc lặng lẽ thu trọn toàn bộ cảnh tượng cùng lời thú tội của Đại trưởng lão, rồi thì thầm gấp gáp: “Chứng cứ phản tông đã đủ! Đúng lúc Huyền Minh sắp rời khỏi hang để trở về tông môn — ra tay ngay để giữ lại cả nhân chứng lẫn vật chứng, hay chờ lão đi rồi xông xuống phá lồng cứu bá phụ trước?”',
      ],
      briefParagraphs: [
        'Thâm nhập mật động dưới chân núi Thanh Vân, bạn và Tô Tuyết Dao kinh hoàng chứng kiến Đại trưởng lão Huyền Minh ký huyết khế bán nửa linh mạch tông môn cho Huyết Ma Hộ Pháp để đổi bí pháp đột phá Kim Đan.',
        'Huyền Minh còn thú nhận đã đầu độc Chưởng môn Thanh Hư bằng Tỏa Linh Tán khiến ông trọng thương nằm trong mật điện, và chuẩn bị tra tấn phụ thân bạn — đang bị xiềng trong lồng linh lực ở góc hang — để đoạt khóa linh mạch.',
        'Tô Tuyết Dao lập tức dùng Lưu Ảnh Ngọc ghi trọn toàn bộ chứng cứ phản tông. Khoảnh khắc quyết định giải cứu phụ thân đã tới!',
      ],
      choices: [
        {
          id: 'k9_twin_rescue',
          text: 'Chờ Huyền Minh vừa bước vào truyền tống trận rời hang, lập tức cùng Tô Tuyết Dao hợp nhất Băng Liên Song Kiếm đánh úp Huyết Ma Hộ Pháp và phá lồng cứu phụ thân',
          nextNodeId: 'ch10_twin_blade_rescue',
          highlight: true,
          effects: { swordHeart: 6, karma: 8 },
        },
        {
          id: 'k9_fury_charge',
          text: 'Thấy vết roi máu trên thân phụ thân không thể nhịn thêm một giây — bùng nổ toàn bộ sát khí Thanh Liên Kiếm lao thẳng xuống chém tan huyết đàn ngay trước mặt kẻ thù!',
          nextNodeId: 'ch10_crimson_fury_rescue',
          isPenaltyTrap: true,
          effects: { swordHeart: -18, cultivation: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['song kiem', 'phoi hop', 'cuu cha', 'luu anh ngoc'],
          response:
            'Bạn gật đầu với Tô Tuyết Dao, đợi ánh sáng truyền tống trận của Huyền Minh vừa tắt liền tung mình xuống như hai đạo cầu vồng xanh trắng chém thẳng về phía lồng linh lực!',
          targetNodeId: 'ch10_twin_blade_rescue',
          effects: { swordHeart: 6, karma: 8 },
        },
        {
          keywords: ['xong xuong', 'giet', 'huyet ma', 'phat no'],
          response:
            'Tiếng kiếm gầm rung chuyển vòm hang! Bạn chẳng màng ẩn nấp nữa, hóa thành một luồng kiếm quang rực lửa bổ thẳng xuống đầu Huyết Ma Hộ Pháp!',
          targetNodeId: 'ch10_crimson_fury_rescue',
          effects: { cultivation: 10, swordHeart: -8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_twin_blade_rescue',
    },

    // =========================================================================
    // CHƯƠNG 10: ÁC CHIẾN PHÁ LỒNG GIẢI CỨU PHỤ THÂN GIỮA HANG SỤP
    // =========================================================================
    ch10_twin_blade_rescue: {
      id: 'ch10_twin_blade_rescue',
      chapter: 10,
      chapterTitle: 'Song kiếm phá lồng giữa hang sụp',
      location: 'Đàn tế huyết sát · Trận ác chiến chính đạo',
      paragraphs: [
        'Bóng dáng Đại trưởng lão Huyền Minh vừa tan biến trong màn sáng truyền tống, hai đạo kiếm quang một xanh ngọc một trắng băng lập tức xé toạc không khí lao thẳng từ vòm hang xuống! Huyết Ma Hộ Pháp giật mình quay ngoắt lại, vung đôi huyết trảo đỏ lòm đỡ đòn. Keng! Tiếng va chạm kinh thiên động địa khiến mặt đá dưới tế đàn nứt toác thành mạng nhện, còn hai tên đệ tử huyết y canh lồng chưa kịp rút đao đã bị kiếm khí của bạn hất văng vào vách đá bất tỉnh.',
        '“Lâm Thanh Phong?! Tên phế nhân mà Huyền Minh nói đã bị đóng chết kinh mạch lại mang khí tức Trúc Cơ sao?” Huyết Ma Hộ Pháp gầm lên kinh hãi, lập tức phất tay kích hoạt Huyết Sát Đại Trận dưới nền hang! Hàng chục cột huyết quang bắn lên vây kín bốn phía, đồng thời những tảng đá khổng lồ trên vòm hang bắt đầu rung chuyển rơi ầm ầm xuống như mưa vì mạch linh lực bị đứt gãy.',
        '“Thanh Phong, để ta giữ chân lão ma đầu này — huynh phá lồng cứu bá phụ!” Tô Tuyết Dao tung người lên giữa không trung, thanh Huyền Băng Kiếm xoay tròn vẽ ra một đóa băng liên khổng lồ đóng băng cả ba đợt huyết trảo liên tiếp. Bạn gật đầu dứt khoát, thúc giục Thanh Liên Kiếm hóa thành chín đóa sen xanh xoay tít, đánh thẳng vào ổ khóa linh lực trên đỉnh lồng sắt.',
        'Rắc! Từng sợi lôi xích đỏ rực đứt phăng từng đoạn trước kiếm ý chính đại quang minh. Lâm Thiên Hạo bước ra khỏi chiếc lồng đã vỡ nát, dù thân thể gầy gò tiều tụy sau ba năm bị giam cầm nhưng khi nhìn rõ gương mặt trưởng thành kiên nghị cùng thần kiếm trong tay con trai, đôi mắt nam nhân cương nghị ấy lập tức ầng ậng nước: “Phong nhi… con thật sự đã vượt qua được kiếp nạn ba năm nay rồi!”',
        '“Muốn chạy? Chôn xác cả lũ lại đây cho ta!” Huyết Ma Hộ Pháp điên cuồng đốt cháy tinh huyết, hóa thành một luồng huyết vân khổng lồ lao tới định chặn cửa hang đang sụp đổ từng mảng. Trong tay bạn là phụ thân còn suy yếu, bên trái là Tô Tuyết Dao đang gồng mình ngăn đá sập, còn trước mặt là đòn liều mạng của cao thủ Trúc Cơ đỉnh phong!',
      ],
      briefParagraphs: [
        'Bạn và Tô Tuyết Dao phối hợp Băng Liên Song Kiếm đánh úp ngay sau khi Đại trưởng lão rời đi. Nàng hóa băng liên cầm chân Huyết Ma Hộ Pháp để bạn chém nát lồng linh lực giải cứu phụ thân Lâm Thiên Hạo.',
        'Hang động bắt đầu sụp đổ dữ dội vì huyết trận bị phá vỡ. Huyết Ma Hộ Pháp điên cuồng đốt tinh huyết hóa thành huyết vân lao tới chặn đường thoát duy nhất!',
      ],
      choices: [
        {
          id: 'k10a_combine_strike',
          text: 'Dìu phụ thân ra sau lưng, kêu gọi Tô Tuyết Dao hợp nhất toàn lực Băng - Liên Song Kiếm chém xuyên huyết vân mở đường máu thoát khỏi hang sụp',
          nextNodeId: 'ch11_lonely_peak_enlightenment',
          highlight: true,
          effects: { swordHeart: 8, karma: 8, cultivation: 4 },
        },
        {
          id: 'k10a_absorb_counter',
          text: 'Bảo Tô Tuyết Dao đưa phụ thân rút ra trước, còn bạn quay lại mượn phản lực huyết trận cưỡng ép chém chết Huyết Ma Hộ Pháp để trừ hậu họa vĩnh viễn',
          nextNodeId: 'ch11_lonely_peak_abyss',
          effects: { cultivation: 10, swordHeart: -6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_lonely_peak_enlightenment',
    },

    ch10_crimson_fury_rescue: {
      id: 'ch10_crimson_fury_rescue',
      chapter: 10,
      chapterTitle: 'Ma kiếm xuất vỏ cứu phụ thân',
      location: 'Đàn tế huyết sát · Hang ngầm sụp đổ',
      paragraphs: [
        'Cơn phẫn nộ tích tụ suốt ba năm bỗng nổ tung như núi lửa khi bạn nhìn thấy những vết roi cháy xém trên thân thể phụ thân! Ngay lúc Đại trưởng lão vừa bước chân vào ánh sáng truyền tống, một đạo kiếm quang xanh pha sắc đỏ rực xé toạc vòm hang bổ thẳng xuống trung tâm tế đàn. Ầm! Lực chấn động khủng khiếp đánh bay Huyết Ma Hộ Pháp lùi liền bảy bước, thậm chí còn chém vỡ một góc truyền tống trận khiến Huyền Minh hộc một ngụm máu trước khi kịp biến mất trong làn sáng!',
        '“Tiểu súc sinh to gan!” Huyết Ma Hộ Pháp gầm thét điên cuồng, tay vung huyết phiên triệu hồi hàng trăm oan hồn gào rít phủ kín cả hang động. Tiếng đá vỡ vang lên rền trời khi toàn bộ kết cấu hang ngầm bắt đầu sụp xuống. Tô Tuyết Dao vội vã lao xuống phía sau hỗ trợ, hét lớn giữa bụi đá mịt mù: “Thanh Phong, cẩn thận! Sát khí của huyết đàn đang bị thanh kiếm của huynh hút vào!”',
        'Quả thật, những đường tơ đỏ trên lưỡi Thanh Liên Kiếm giờ đã lan rộng bằng một phần ba thân kiếm, tỏa ra uy lực kinh người khiến từng oan hồn vừa chạm tới đã tan thành tro bụi. Bạn không còn cảm thấy đau đớn hay sợ hãi nữa — chỉ thấy sức mạnh cuồng bạo chảy tràn khắp kinh mạch. Một kiếm chém ngang, chiếc lồng linh lực kiên cố vỡ tung thành trăm mảnh! Bạn lao tới đỡ lấy phụ thân đang sửng sốt nhìn ánh đỏ nơi đáy mắt con trai.',
        '“Phong nhi… kiếm ý của con sao lại nặng sát khí đến vậy?” Lâm Thiên Hạo nắm chặt vai bạn, giọng run run vừa mừng vừa xót xa. Đúng lúc ấy, Huyết Ma Hộ Pháp hóa thân thành một thanh huyết thương khổng lồ lao xuyên qua làn đá sập đâm thẳng về phía ba người!',
        'Thanh Liên Kiếm Tôn trong thức hải trầm giọng cảnh báo dồn dập: “Một nhát này ngươi có hai đường chọn: hoặc mượn trọn sát khí của huyết đàn chém tan xác tên hộ pháp ngay tại đây, hoặc cắn răng chém đứt luồng ma khí trên thân kiếm để cùng nha đầu băng sơn đưa cha ngươi thoát ra an toàn!”',
      ],
      briefParagraphs: [
        'Phẫn nộ trước vết thương của phụ thân, bạn phóng thích kiếm khí pha lẫn sát ý lao thẳng xuống phá nát tế đàn, khiến Đại trưởng lão bị thương nhẹ trước khi truyền tống thoát thân.',
        'Bạn chém vỡ lồng linh lực cứu được phụ thân Lâm Thiên Hạo, nhưng lưỡi Thanh Liên Kiếm đang hấp thu mạnh mẽ sát khí huyết đàn đúng lúc Huyết Ma Hộ Pháp tung đòn liều mạng giữa hang sụp!',
      ],
      choices: [
        {
          id: 'k10b_embrace_wrath',
          text: 'Cười lạnh thả lỏng rào chắn — nuốt trọn sát khí huyết đàn tung một kiếm chém đôi Huyết Ma Hộ Pháp rồi phá vách đá đưa cha và Tô Tuyết Dao thoát ra',
          nextNodeId: 'ch11_lonely_peak_abyss',
          isPenaltyTrap: true,
          effects: { cultivation: 10, swordHeart: -20 },
        },
        {
          id: 'k10b_cut_demon_qi',
          text: 'Nghe lời phụ thân và Kiếm Tôn, cắn chặt đầu lưỡi tỉnh táo trở lại — hất tán ma khí khỏi lưỡi kiếm rồi phối hợp cùng Tô Tuyết Dao đẩy lùi địch nhân rút lui',
          nextNodeId: 'ch11_lonely_peak_enlightenment',
          highlight: true,
          effects: { swordHeart: 10, karma: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_lonely_peak_abyss',
    },

    // =========================================================================
    // CHƯƠNG 11: BẢY NGÀY BẾ QUAN TRÊN ĐỈNH CÔ PHONG — PHÁ ĐINH CUỐI & KIM ĐAN
    // =========================================================================
    ch11_lonely_peak_enlightenment: {
      id: 'ch11_lonely_peak_enlightenment',
      chapter: 11,
      chapterTitle: 'Bảy ngày Cô Phong, phá đinh kết Đan',
      location: 'Đỉnh Cô Phong · Bảy ngày trước đại hội Vạn Kiếm Đài',
      paragraphs: [
        'Thoát khỏi mật động đang sụp đổ, bạn đưa phụ thân và Tô Tuyết Dao lên ẩn náu tại đỉnh Cô Phong — ngọn núi tuyết heo hút nhất phía sau sơn môn Thanh Vân Tông, cách ngày ước chiến ba tháng đúng tròn bảy ngày. Nhờ linh đan của Tô Tuyết Dao và sự tĩnh dưỡng bên dòng suối ấm, sắc mặt Lâm Thiên Hạo dần hồng hào trở lại. Đêm đầu tiên trên Cô Phong, hai cha con ngồi bên bếp lửa rất lâu; ông giao lại cho bạn chiếc lệnh bài gia chủ cũ cùng mật tín năm xưa ông viết cho Chưởng môn Thanh Hư.',
        '“Đại trưởng lão Huyền Minh nay chắc chắn đã nhận được bí pháp Huyết Sát Hóa Đan và bước vào Kim Đan hậu kỳ,” Tô Tuyết Dao trải tấm bản đồ Vạn Kiếm Đài ra phiến đá, ánh mắt đầy kiên định. “Độc Tỏa Linh Tán trong người Chưởng môn vẫn chưa giải, nghĩa là ngày đại hội lão sẽ nắm trọn quyền sinh sát trên đài. Muốn lật ngược thế cờ, huynh nhất định phải phá nốt cây Đinh Phong Linh cuối cùng và bước vào Kim Đan cảnh trong bảy ngày này!”',
        'Sáu ngày tiếp theo trên đỉnh Cô Phong là chuỗi ngày tĩnh lặng nhất nhưng cũng khốc liệt nhất đời bạn. Phụ thân và Tô Tuyết Dao thay phiên nhau hộ pháp ngoài cửa động, còn bạn ngồi xếp bằng giữa cơn gió tuyết sắc như dao, đặt Thanh Liên Kiếm ngang gối. Thanh Liên Kiếm Tôn dồn toàn bộ tàn hồn còn lại hóa thành một vầng nhật luân xanh biếc rọi thẳng vào đan điền bạn, dẫn dắt thanh liên kiếm hỏa nung chảy cây Đinh Phong Linh thứ ba — cây đinh sâu nhất cắm ngay tâm mạch.',
        'Đến rạng sáng ngày thứ bảy, một tiếng *oong* thanh thoát như chuông ngọc chùa cổ vang vọng khắp đỉnh Cô Phong! Cây đinh tà ác cuối cùng hóa thành hư vô. Toàn bộ linh khí tích lũy từ Vực Vạn Kiếm, Kiếm Mộ cho đến ba năm khổ luyện lập tức co rút lại trong đan điền, ngưng kết thành một viên Kim Đan tròn trịa màu xanh ngọc khắc hình hoa sen chín cánh — Kim Đan sơ kỳ thành tựu!',
        'Khi bạn mở mắt đứng dậy rút kiếm hướng về phía mặt trời mọc, ba thức kiếm pháp tuyệt học của Thanh Liên Kiếm Tôn bỗng tự nhiên hiện rõ trong tâm trí: Nhất Kiếm Tịnh Tâm, Nhị Kiếm Phá Vân, Tam Kiếm Quy Nguyên — Thanh Liên Tam Kiếm đại thành! Nhưng nhìn kỹ lại, huyễn ảnh Thanh Liên Kiếm Tôn lúc này đã mờ nhạt đi hơn phân nửa; ông chỉ cười hào sảng vỗ vai bạn: “Đi thôi đồ nhi, ba ngàn đệ tử dưới Vạn Kiếm Đài đang chờ xem tên phế nhân năm nào trở lại đấy!”',
      ],
      briefParagraphs: [
        'Chỉ còn bảy ngày trước ước chiến Vạn Kiếm Đài, bạn đưa phụ thân và Tô Tuyết Dao lên đỉnh Cô Phong bế quan. Hai người thay nhau hộ pháp để bạn toàn tâm đột phá.',
        'Dưới sự dẫn dắt dốc cạn tàn hồn của Thanh Liên Kiếm Tôn, bạn đốt tan cây Đinh Phong Linh cuối cùng, ngưng kết Thanh Liên Kim Đan sơ kỳ và ngộ trọn tuyệt học Thanh Liên Tam Kiếm!',
        'Rạng sáng ngày thứ bảy, tiếng chuông khai mạc đại hội vang vọng từ phía Vạn Kiếm Đài.',
      ],
      choices: [
        {
          id: 'k11a_secret_antidote',
          text: 'Trước khi lên đài, nhờ Tô Tuyết Dao lén đưa mật tín của phụ thân cùng Thanh Tâm đan dịch vào mật điện giải độc cho Chưởng môn Thanh Hư trước',
          nextNodeId: 'ch12_summit_accusation',
          highlight: true,
          effects: { karma: 10, swordHeart: 6 },
        },
        {
          id: 'k11a_hone_three_swords',
          text: 'Dành trọn canh giờ cuối cùng luyện nhuần nhuyễn Thanh Liên Tam Kiếm trên mỏm đá tuyết, nâng Kiếm Tâm lên mức trong suốt không tì vết rồi mới hạ sơn',
          nextNodeId: 'ch12_summit_accusation',
          effects: { swordHeart: 10, cultivation: 6 },
        },
        {
          id: 'k11a_temper_core',
          text: 'Hút trọn hàn khí đỉnh Cô Phong rèn nén viên Thanh Liên Kim Đan để đạt lực bùng phát mạnh nhất khi đối đầu Đại trưởng lão',
          nextNodeId: 'ch12_summit_accusation',
          effects: { cultivation: 10, swordHeart: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_summit_accusation',
    },

    ch11_lonely_peak_abyss: {
      id: 'ch11_lonely_peak_abyss',
      chapter: 11,
      chapterTitle: 'Cô Phong rèn kiếm trên lằn ranh Ma Tâm',
      location: 'Đỉnh Cô Phong · Bão tuyết giữa đêm thu',
      paragraphs: [
        'Bão tuyết gào thét dữ dội quanh đỉnh Cô Phong suốt bảy ngày trước đại hội Vạn Kiếm Đài. Trong hang đá nhỏ, phụ thân Lâm Thiên Hạo dần hồi phục nhờ linh dược của Tô Tuyết Dao, nhưng mỗi lần nhìn ra bóng lưng cô độc của bạn ngồi giữa gió tuyết, ánh mắt cả hai người đều chất chứa nỗi lo khó nói thành lời. Kể từ trận huyết chiến dưới Đàn Tế, nửa lưỡi Thanh Liên Kiếm vẫn vương những đường vân đỏ sẫm lấp lánh như lửa ma.',
        'Đêm thứ năm, khi bạn cưỡng ép vận chuyển kiếm khí nghiền nát cây Đinh Phong Linh thứ ba cắm nơi tâm mạch, cơn phản phệ kinh hoàng bùng nổ! Ma khí tích tụ từ Kiếm Mộ và huyết đàn đồng loạt xông thẳng lên thức hải, biến cả thế giới trong mắt bạn thành một biển máu gào thét mời gọi: “Giết hết bọn chúng đi! Huyền Minh, Huyền Băng Các, cả những kẻ từng khinh miệt ngươi ba năm qua — chỉ cần buông bỏ đạo tâm giả tạo, sức mạnh Kim Đan trung kỳ sẽ nằm gọn trong lòng bàn tay!”',
        'Ầm! Một tiếng quát như sấm đánh vang lên giữa thức hải. Huyễn ảnh Thanh Liên Kiếm Tôn bước ra từ luồng thanh quang cuối cùng của mình, dùng hai ngón tay điểm thẳng vào mi tâm bạn khiến cả người bạn chấn động dữ dội. “Lâm Thanh Phong! Ngươi nhớ cho rõ ai đang đứng sau lưng ngươi trong hang đá kia! Thanh kiếm của ta có thể chém trời, chém đất, chém cả ma thần — nhưng tuyệt đối không được để lưỡi kiếm làm chủ nhân của chính mình!”',
        'Từng giọt mồ hôi lẫn máu tươi rơi xuống nền tuyết trắng bốc khói xèo xèo. Vầng thanh quang của Kiếm Tôn ép sát luồng sát khí cuồng bạo vào sâu trong đan điền, nén cả thanh liên linh lực lẫn sát kiếm chi lực thành một viên Kim Đan hai màu xanh đỏ kỳ dị xoay tròn dữ dội — cảnh giới Kim Đan sơ kỳ đỉnh phong, uy áp mạnh đến mức cả vách băng quanh đỉnh Cô Phong đồng loạt nứt vỡ!',
        'Sáng ngày thứ bảy, bão tuyết chợt ngừng. Thanh Liên Kiếm Tôn lúc này mờ nhạt như làn khói sớm, khẽ mỉm cười đầy sâu xa: “Thanh Liên Tam Kiếm ta đã khắc sẵn vào thức hải ngươi rồi. Đỉnh Vạn Kiếm Đài phía trước chính là thử thách cuối cùng — là hóa Tiên hay nhập Ma, lão phu không thể đi thay ngươi nữa.”',
      ],
      briefParagraphs: [
        'Trong bảy ngày bế quan giữa bão tuyết trên đỉnh Cô Phong, bạn cưỡng ép nghiền nát cây Đinh Phong Linh cuối cùng khiến ma khí xông thẳng lên thức hải.',
        'Thanh Liên Kiếm Tôn dốc tàn hồn đánh thức thần trí bạn, nén cả thanh liên kiếm khí lẫn sát khí thành một viên Kim Đan hai màu xanh đỏ mang uy áp kinh người.',
        'Rạng sáng ngày thứ bảy, tiếng chuông đại hội Vạn Kiếm Đài vang lên — bạn mang theo lực lượng mạnh mẽ nhưng đầy hiểm nguy bước xuống sơn môn.',
      ],
      choices: [
        {
          id: 'k11b_suppress_demon',
          text: 'Dùng đạo tâm kiên định tạm khóa chặt luồng sát khí đỏ vào đáy đan điền, hứa với phụ thân và Tô Tuyết Dao sẽ giải quyết mọi chuyện bằng công lý trên Vạn Kiếm Đài',
          nextNodeId: 'ch12_summit_accusation',
          highlight: true,
          effects: { swordHeart: 10, karma: 6 },
        },
        {
          id: 'k11b_refine_blood_blade',
          text: 'Thả cho kiếm khí xanh đỏ tự do cộng hưởng trên lưỡi kiếm — đối mặt với kẻ đã bán đứng cả tông môn như Huyền Minh, nhân từ chính là tự sát',
          nextNodeId: 'ch12_summit_accusation',
          isPenaltyTrap: true,
          effects: { cultivation: 10, swordHeart: -18 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_summit_accusation',
    },

    // =========================================================================
    // CHƯƠNG 12: KHỦNG HOẢNG HỒI III — ĐẠI HỘI VẠN KIẾM ĐÀI & CƠN VU OAN
    // =========================================================================
    ch12_summit_accusation: {
      id: 'ch12_summit_accusation',
      chapter: 12,
      chapterTitle: 'Ngày ước chiến giữa cơn vu oan',
      location: 'Đỉnh Vạn Kiếm Đài · Trước ba ngàn đệ tử tông môn',
      paragraphs: [
        'Đúng hẹn ba tháng, nắng sớm xuyên qua biển mây trắng xóa chiếu rọi lên Vạn Kiếm Đài rộng hàng trăm trượng trên đỉnh núi Thanh Vân. Tiếng chuông đồng cổ ngân vang chín hồi. Quanh bốn phía khán đài đá là hơn ba ngàn đệ tử nội ngoại môn Thanh Vân Tông, mười hai vị trưởng lão các phong cùng sứ đoàn Huyền Băng Các uy nghiêm. Trên chiếc ghế chủ tọa trống vắng của Chưởng môn chỉ treo một tấm lệnh bài thông báo “bế quan dưỡng thương”, còn Đại trưởng lão Huyền Minh ngồi ngay ghế phó tọa cao nhất, khí tức Kim Đan hậu kỳ tỏa ra áp bức cả quảng trường.',
        'Đúng lúc Tần Hạo đứng giữa đài lớn tiếng chế giễu rằng “phế nhân Lâm Thanh Phong sợ chết không dám lộ diện”, một đạo kiếm quang xanh biếc bất ngờ xé mây đáp nhẹ xuống chính giữa Vạn Kiếm Đài! Bụi đá chưa kịp lắng, cả ba ngàn đệ tử đã đồng loạt đứng bật dậy xôn xao như ong vỡ tổ. Chàng thanh niên mặc thanh y từng bị gọi là phế nhân giờ đây đứng thẳng lưng như trường thương, bên hông là thanh Thanh Liên Kiếm tỏa khí tức cổ xưa khiến hàng ngàn thanh linh kiếm trên lưng đệ tử toàn trường đồng loạt rung lên tiếng *keng keng*!',
        '“Kim Đan sơ kỳ?! Làm sao có thể — mới ba tháng trước hắn vẫn là phế nhân không tụ nổi một tia linh khí!” tiếng kinh hô vang khắp khán đài. Thế nhưng Đại trưởng lão Huyền Minh chẳng hề lộ vẻ hoảng loạn. Lão chậm rãi đứng dậy, ánh mắt lóe lên tia tàn độc rồi vung tay chỉ thẳng xuống mặt bạn, giọng nói dùng linh lực khuếch đại vang rền khắp chín ngọn núi: “Tốt lắm, nghiệt súc còn dám tự vác mặt lên đây! Chư vị đồng đạo hãy nhìn cho kỹ — một phế nhân kinh mạch đứt đoạn làm sao trong ba tháng lại nhảy thẳng lên Kim Đan? Chỉ có một câu trả lời: Lâm gia đã câu kết với Huyết Sát Đường tu luyện ma công đoạt linh!”',
        'Lời vu khống trắng trợn vừa dứt, nhị thúc Lâm Minh Viễn mặt mày băng bó lập tức bước ra từ hàng ghế trưởng lão, quỳ sụp xuống khóc lóc diễn kịch: “Xin Đại trưởng lão làm chủ! Đêm nọ tại rừng trúc, chính nghịch tử này đã dùng tà thuật Huyết Sát đánh trọng thương ta rồi cướp đi mật bảo của gia tộc!” Cả quảng trường lập tức dậy sóng nghi ngờ, các trưởng lão Huyền Băng Các cũng nhíu mày rút kiếm đề phòng, còn hơn hai mươi đệ tử Chấp Pháp Đường mặc áo đen lập tức ùa ra bao vây kín Vạn Kiếm Đài!',
        'Chưởng môn Thanh Hư vẫn chưa thấy bóng dáng từ nội điện, còn Đại trưởng lão Huyền Minh cười lạnh khép bàn tay lại: “Bắt sống tên ma đầu Lâm Thanh Phong tại chỗ — kẻ nào chống cự, giết không tha! Đừng để nó kịp mở miệng phun lời dối trá!” Bốn phương tám hướng sát khí ngút trời, trận pháp hộ đài khổng lồ bắt đầu sáng lên khóa kín bầu trời!',
      ],
      briefParagraphs: [
        'Ngày ước chiến trên đỉnh Vạn Kiếm Đài trước 3.000 đệ tử và sứ đoàn Huyền Băng Các, bạn ngự kiếm đáp xuống với khí thế Kim Đan sơ kỳ khiến vạn kiếm toàn trường rung lên kinh hãi.',
        'Lập tức trở mặt, Đại trưởng lão Huyền Minh cùng nhị thúc Lâm Minh Viễn diễn kịch vu ngược Lâm gia câu kết Huyết Sát Đường tu luyện ma công, còn Chưởng môn Thanh Hư vẫn bị trọng thương ẩn trong nội điện chưa xuất hiện.',
        'Huyền Minh hạ lệnh Chấp Pháp Đường kích hoạt trận pháp hộ đài bao vây diệt khẩu bạn ngay trước mắt thiên hạ!',
      ],
      choices: [
        {
          id: 'k12_reveal_jade',
          text: 'Bình tĩnh vung Thanh Liên Kiếm đánh bật vòng vây Chấp Pháp Đường, phóng viên Lưu Ảnh Ngọc lên giữa không trung chiếu trọn cảnh Huyền Minh bán linh mạch cho cả ba ngàn đệ tử chứng kiến!',
          nextNodeId: 'ch13_climax_truth',
          highlight: true,
          effects: { swordHeart: 8, karma: 8 },
        },
        {
          id: 'k12_shatter_array',
          text: 'Khinh thường màn kịch dối trá — bộc phát toàn bộ uy áp Kim Đan chém nát trận pháp hộ đài trước, ép thẳng Đại trưởng lão Huyền Minh phải lộ nguyên hình ma đạo ngay trên Vạn Kiếm Đài!',
          nextNodeId: 'ch13_climax_wrath',
          effects: { cultivation: 8, swordHeart: -4 },
        },
        {
          id: 'k12_call_father',
          text: 'Cất giọng sang sảng gọi lớn tên phụ thân Lâm Thiên Hạo và Tô Tuyết Dao đồng thời đưa nhân chứng vật chứng ra giữa đài, đập nát lời vu khống của nhị thúc',
          nextNodeId: 'ch13_climax_truth',
          effects: { karma: 10, swordHeart: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['ngoc gian', 'luu anh', 'chung cu', 'vach mat', 'phu than'],
          response:
            'Ánh sáng từ viên Lưu Ảnh Ngọc bùng lên giữa bầu trời Vạn Kiếm Đài, phóng đại từng câu từng chữ giao dịch bán đứng linh mạch của Đại trưởng lão trước ba ngàn đôi mắt sững sờ!',
          targetNodeId: 'ch13_climax_truth',
          effects: { swordHeart: 8, karma: 8 },
        },
        {
          keywords: ['pha tran', 'chem', 'chien', 'huyen minh'],
          response:
            'Một tiếng kiếm ngân xé gió vang dội! Trận pháp hộ đài vỡ vụn như thủy tinh trước lưỡi Thanh Liên Kiếm, buộc Huyền Minh phải đích thân tung chưởng chắn mặt!',
          targetNodeId: 'ch13_climax_wrath',
          effects: { cultivation: 8, swordHeart: -4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_climax_truth',
    },

    // =========================================================================
    // CHƯƠNG 13: CAO TRÀO — CÔNG BỐ CHỨNG CỨ & ĐẠI CHIẾN HUYẾT SÁT CẤM THUẬT
    // =========================================================================
    ch13_climax_truth: {
      id: 'ch13_climax_truth',
      chapter: 13,
      chapterTitle: 'Ngọc giản phơi bày, đại chiến huyết quang',
      location: 'Vạn Kiếm Đài · Trời đất rung chuyển',
      paragraphs: [
        '“Lão tặc Huyền Minh, ngươi tưởng bịt miệng một mình ta là che được mắt trời sao?” Bạn vung tay tung mạnh viên Lưu Ảnh Ngọc lên cao mười trượng, đồng thời gõ nhẹ chuôi Thanh Liên Kiếm kích hoạt linh văn. Một màn sáng khổng lồ lập tức trải rộng giữa bầu trời Vạn Kiếm Đài! Hình ảnh Đại trưởng lão Huyền Minh bắt tay Huyết Ma Hộ Pháp, ký khế ước bán nửa linh mạch Thanh Vân Tông, cùng giọng nói tàn độc khoe khoang việc đầu độc Chưởng môn Thanh Hư vang rõ mồn một tới tận tai từng đệ tử ngoại môn!',
        'Cả Vạn Kiếm Đài nổ tung như biển động! Ngay khoảnh khắc ấy, bóng dáng Tô Tuyết Dao trong bộ bạch y phất phới cùng phụ thân Lâm Thiên Hạo bước ra từ phía đông đài đá, mang theo cả chiếc lồng xích gãy và Huyết Sát Lệnh làm nhân chứng sống. Cánh cửa nội điện phía sau bất ngờ bật mở — Chưởng môn Thanh Hư sắc mặt còn tái nhợt nhưng ánh mắt giận dữ ngút trời bước ra nhờ đan dịch giải độc kịp thời, quát lớn: “Huyền Minh! Ngươi phản bội tổ sư, đầu độc đồng môn, hôm nay tội không thể tha!”',
        'Nhị thúc Lâm Minh Viễn sợ hãi ngã quỵ xuống đất run như cầy sấy, còn đám đệ tử Chấp Pháp Đường đồng loạt lùi lại hạ binh khí. Bị dồn vào bước đường cùng trước ba ngàn đôi mắt căm phẫn, khuôn mặt đạo mạo của Đại trưởng lão Huyền Minh hoàn toàn vặn vẹo! Lão ngửa cổ cười điên dại, xé toạc đạo bào để lộ hàng chục huyết văn đen đỏ chằng chịt khắp ngực: “Lũ ngu xuẩn! Một đám kiến hôi tưởng nắm vài mảnh ngọc giản là giết được bản tọa sao? Hôm nay ta sẽ lấy máu ba ngàn đệ tử này tế cho Huyết Sát Đại Pháp!”',
        'Ầm—! Cả đỉnh núi Thanh Vân rung chuyển như động đất. Đại trưởng lão Huyền Minh kích hoạt Huyết Sát Cấm Thuật, đốt sạch nửa đời tu vi hòa cùng tà lực Kim Đan hậu kỳ, hóa thành một cột huyết quang khổng lồ cao mười trượng cuộn xoáy sấm sét đỏ rực! Một chưởng huyết ấn che kín cả nửa bầu trời giáng thẳng xuống khán đài, uy lực kinh khủng khiến Chưởng môn đang trọng thương cũng không thể cản nổi, hàng trăm đệ tử trẻ kinh hoàng kêu thất thanh!',
        'Không chút do dự, bạn đạp mạnh phiến đá nhảy vọt thẳng lên giữa bầu trời đón lấy cột huyết quang mười trượng! Thanh Liên Tam Kiếm liên hoàn xuất thủ — Nhất Kiếm Tịnh Tâm chẻ đôi sóng xung kích, Nhị Kiếm Phá Vân xé rách tầng mây máu, nhưng lực phản chấn kinh thiên của cấm thuật Kim Đan hậu kỳ vẫn đẩy lùi bạn hàng chục bước, khóe môi rỉ máu tươi khi cột huyết quang cuối cùng đang gầm thét lao thẳng xuống quyết đồng quy vu tận!',
      ],
      briefParagraphs: [
        'Viên Lưu Ảnh Ngọc chiếu trọn cảnh Huyền Minh bán linh mạch giữa bầu trời Vạn Kiếm Đài. Tô Tuyết Dao đưa phụ thân làm nhân chứng, còn Chưởng môn Thanh Hư cũng kịp giải độc bước ra luận tội phản đồ!',
        'Bị dồn vào đường cùng, Đại trưởng lão Huyền Minh điên cuồng kích hoạt Huyết Sát Cấm Thuật, hóa thành cột huyết quang cao mười trượng định tàn sát cả Vạn Kiếm Đài.',
        'Bạn ngự kiếm lao lên chắn trước ba ngàn đệ tử, thi triển Thanh Liên Tam Kiếm quyết chiến sinh tử giữa trời đất rung chuyển!',
      ],
      choices: [
        {
          id: 'k13a_pure_stand',
          text: 'Đứng vững giữa biển gió máu, lắng nghe nhịp đập thanh tịnh của chính trái tim mình để chuẩn bị cho nhát kiếm tự ngộ vượt lên trên cả Thanh Liên Tam Kiếm',
          nextNodeId: 'ch14_final_enlightenment',
          highlight: true,
          effects: { swordHeart: 8, cultivation: 6 },
        },
        {
          id: 'k13a_call_frost',
          text: 'Đưa tay bắt lấy luồng hàn quang Tô Tuyết Dao vừa phóng lên tiếp ứng, để Băng Kiếm và Thanh Liên Kiếm giao hòa chống đỡ cột huyết quang mười trượng',
          nextNodeId: 'ch14_final_enlightenment',
          effects: { karma: 10, swordHeart: 4 },
        },
        {
          id: 'k13a_push_limit',
          text: 'Dồn toàn bộ Kim Đan linh lực ép bùng phát cực hạn, chấp nhận thương tổn kinh mạch để đánh văng cột huyết quang lên tầng mây cao không cho rơi xuống khán đài',
          nextNodeId: 'ch14_final_enlightenment',
          effects: { cultivation: 10, swordHeart: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_final_enlightenment',
    },

    ch13_climax_wrath: {
      id: 'ch13_climax_wrath',
      chapter: 13,
      chapterTitle: 'Kiếm khí phá trận, cột huyết mười trượng',
      location: 'Vạn Kiếm Đài · Bầu trời nhuốm đỏ',
      paragraphs: [
        '“Trận pháp rách nát này mà đòi khóa ta sao?” Bạn bật cười lạnh, Thanh Liên Kiếm quét ngang một vòng cung rực rỡ khiến màng sáng hộ đài nổ tung như pháo hoa, hất văng cả hai mươi đệ tử Chấp Pháp Đường lăn lông lốc trên nền đá! Nhân lúc hỗn loạn, Tô Tuyết Dao từ trên khán đài tung thẳng viên Lưu Ảnh Ngọc lên không trung, chiếu rõ mồn một cảnh Đại trưởng lão Huyền Minh bán đứng linh mạch Thanh Vân Tông cho Huyết Ma Hộ Pháp giữa tiếng kinh hô chấn động của ba ngàn đệ tử!',
        'Phụ thân Lâm Thiên Hạo bước lên bậc đài đá giơ cao lệnh bài cũ của Lâm gia vạch trần bộ mặt thật của nhị thúc, khiến Lâm Minh Viễn kinh hãi bò lùi rồi ngất xỉu tại chỗ. Uy tín cả đời xây dựng sụp đổ chỉ trong nháy mắt, Đại trưởng lão Huyền Minh nổi điên gầm thét như dã thú bị dồn vào góc tường: “Lâm Thanh Phong! Là ngươi hủy hoại tất cả mưu đồ hai mươi năm của ta! Muốn chết thì cả Thanh Vân Tông này cùng chết theo đi!”',
        'Xẹt! Lão tự chém một đường ngang cổ tay, kích nổ toàn bộ huyết văn ma đạo ẩn trong cơ thể! Huyết Sát Cấm Thuật bùng phát kinh thiên động địa, biến Đại trưởng lão thành một cột huyết quang cao mười trượng đỏ rực như ngọn lửa địa ngục, cuốn bay cả mái ngói đại điện phía xa. Bầu trời trên đỉnh Thanh Vân lập tức chuyển sang màu máu đặc quánh, sức ép Kim Đan hậu kỳ khiến hàng trăm đệ tử tu vi thấp ngã gục hộc máu!',
        '“Lên đi! Xem ma công của ngươi mạnh hay kiếm của ta sắc hơn!” Bạn đạp không lao vút lên đối đầu trực diện với cột huyết quang khổng lồ. Thanh Liên Kiếm phát ra tiếng gầm chấn động cả cửu thiên, từng đợt kiếm khí xanh pha ánh đỏ rực va chạm liên hoàn với huyết trảo của Huyền Minh tạo nên vô số vòng sóng xung kích làm nứt toác mặt đá Vạn Kiếm Đài!',
        'Trận ác chiến đẩy cả hai lên tới giới hạn sinh tử. Phía dưới, Tô Tuyết Dao căng hết sức dựng màn băng bảo vệ phụ thân và đám đệ tử vô tội khỏi mưa đá rơi, đôi mắt lo âu dõi chặt theo bóng lưng bạn giữa biển lửa huyết quang. Một khoảnh khắc quyết định thắng bại — và cũng là lằn ranh cuối cùng giữa Tiên và Ma — đang ập tới!',
      ],
      briefParagraphs: [
        'Bạn chém nát trận pháp hộ đài trước khi Tô Tuyết Dao tung Lưu Ảnh Ngọc vạch trần âm mưu bán linh mạch của Huyền Minh trước ba ngàn đệ tử.',
        'Điên cuồng vì kế hoạch hai mươi năm sụp đổ, Huyền Minh kích hoạt Huyết Sát Cấm Thuật hóa thành cột huyết quang cao mười trượng tàn phá bầu trời Vạn Kiếm Đài.',
        'Bạn ngự kiếm lao thẳng vào biển huyết quang đại chiến kinh thiên động địa, đẩy trận chiến đến khoảnh khắc phân định Tiên - Ma cuối cùng!',
      ],
      choices: [
        {
          id: 'k13b_unleash_abyss',
          text: 'Phá bỏ mọi xiềng xích trong Kim Đan — để luồng sát khí cuồng bạo trên lưỡi kiếm hòa cùng nộ hỏa nuốt ngược cả cột huyết quang của Đại trưởng lão!',
          nextNodeId: 'ch14_final_enlightenment',
          isPenaltyTrap: true,
          effects: { cultivation: 10, swordHeart: -20 },
        },
        {
          id: 'k13b_reign_heart',
          text: 'Nhìn thấy ánh mắt lo âu của phụ thân và Tô Tuyết Dao dưới đài, ép nén sát khí trở về thanh tịnh để chuẩn bị một nhát kiếm quang minh quyết định thắng bại',
          nextNodeId: 'ch14_final_enlightenment',
          highlight: true,
          effects: { swordHeart: 10, karma: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_final_enlightenment',
    },

    // =========================================================================
    // CHƯƠNG 14: KHOẢNH KHẮC TỰ NGỘ CUỐI CÙNG — ĐỊNH ĐOẠT BỐN CON ĐƯỜNG
    // =========================================================================
    ch14_final_enlightenment: {
      id: 'ch14_final_enlightenment',
      chapter: 14,
      chapterTitle: 'Nhát kiếm tự ngộ cuối cùng',
      location: 'Khoảnh khắc ngưng đọng trên đỉnh Vạn Kiếm Đài',
      paragraphs: [
        'Cột huyết quang mười trượng của Đại trưởng lão Huyền Minh gầm rú đổ ập xuống như một dãy núi đỏ rực sắp nghiền nát toàn bộ Vạn Kiếm Đài. Gió rít xé toạc tay áo, tiếng hò hét của ba ngàn đệ tử phía dưới bỗng trở nên xa xăm lạ thường — và ngay giữa khoảnh khắc ngàn cân treo sợi tóc ấy, thời gian trong thức hải bạn chợt ngưng đọng hoàn toàn.',
        'Trong không gian trắng xóa chỉ còn hương sen thoang thoảng, huyễn ảnh Thanh Liên Kiếm Tôn đứng đối diện bạn lần cuối cùng. Thân ảnh vị kiếm tu đệ nhất thượng cổ đã trong suốt đến mức nhìn xuyên qua được cả biển mây phía sau, nhưng đôi mắt ông vẫn sáng ngời kiêu hãnh hệt như đêm đầu tiên ông thức tỉnh giữa chính điện Lâm gia. Ông chậm rãi thu tay chắp sau lưng, mỉm cười thanh thản mà ấm áp như người cha tiễn con ra biển lớn.',
        '“Lâm Thanh Phong, đồ nhi của ta — đoạn đường mười lăm kiếp nạn từ một phế nhân cầm thanh sắt gỉ đến Kim Đan kiếm tu đứng trước thiên hạ, ngươi đã tự bước đi bằng chính đôi chân của mình rồi.” Giọng ông vang nhẹ như tiếng gió lướt qua rừng trúc mùa xuân. “Tàn hồn lão phu đã tới lúc tiêu tán về với trời đất. Thanh Liên Tam Kiếm là kiếm đạo của ta, không phải giới hạn của ngươi.”',
        'Ông giơ một ngón tay điểm nhẹ lên sống thanh Thanh Liên Kiếm đang ngân vang rực rỡ trong tay bạn: “Nhát kiếm cuối cùng này, đừng mượn sức ta nữa! Hãy nhìn thẳng vào trái tim mình — suốt ba năm nhẫn nhục và ba tháng phá kén vừa qua, ngươi cầm kiếm để bước lên đỉnh cao độc tôn thiên hạ, để tự do tiêu dao bên người tri kỷ, để lấy lực lượng tuyệt đối viết lại luật trời, hay chỉ để bảo vệ bình yên cho người thân rồi trở về an nhiên?”',
        'Thời gian ùa trở lại trong tiếng sấm nổ rền trời! Cột huyết quang mười trượng chỉ còn cách mũi kiếm bạn chưa đầy ba thước. Phía dưới là phụ thân đang dõi nhìn đầy tin tưởng, là Tô Tuyết Dao sẵn sàng hợp kiếm cùng bạn bất cứ lúc nào, là ba ngàn đệ tử đang nín thở chờ đợi kỳ tích. Thanh Liên Kiếm trong tay bạn bừng sáng rực rỡ — con đường kiếm đạo cả đời bạn sẽ được định đoạt ngay trong nhát kiếm này!',
      ],
      briefParagraphs: [
        'Ngay khoảnh khắc cột huyết quang mười trượng của Huyền Minh đổ ập xuống, thời gian như ngưng đọng. Tàn hồn Thanh Liên Kiếm Tôn hiện ra lần cuối với nụ cười thanh thản sắp tiêu tán về trời đất.',
        '“Thanh Phong, ta đã đi hết đoạn đường cùng ngươi rồi. Nhát kiếm cuối cùng này đừng mượn sức ta nữa — hãy tự chém ra con đường kiếm đạo của riêng ngươi!”',
        'Thời gian ùa trở lại: trước mắt là ranh giới sinh tử và bốn ngã rẽ lớn nhất của đời người cầm kiếm.',
      ],
      choices: [
        {
          id: 'k14_sovereign',
          text: 'Nhắm mắt cảm ngộ trời đất, vung ra nhất kiếm vô cấu “Thanh Phong Phá Vân” thanh tẩy trọn vẹn huyết sát và mở ra kỷ nguyên Kiếm Đạo Độc Tôn',
          nextNodeId: 'end_sword_sovereign',
          highlight: true,
          requires: { stat: 'swordHeart', min: 82 },
          lockedHint: 'Cần Kiếm Tâm ≥ 82 để tự ngộ nhất kiếm vô cấu Thanh Phong Phá Vân',
        },
        {
          id: 'k14_wanderer',
          text: 'Mỉm cười quay nhìn Tô Tuyết Dao, để Thanh Liên Kiếm và Huyền Băng Kiếm hợp nhất thành Băng Liên Song Kiếm đánh tan huyết quang rồi cùng nàng tiêu dao giang hồ',
          nextNodeId: 'end_free_swordsman',
          requires: { stat: 'karma', min: 68 },
          lockedHint: 'Cần Cơ Duyên ≥ 68 để hợp nhất Băng Liên Song Kiếm cùng Tô Tuyết Dao',
        },
        {
          id: 'k14_demon',
          text: 'Thúc giục cực hạn Kim Đan nuốt trọn toàn bộ uy lực cột huyết quang vào lưỡi kiếm, chém rách bầu trời định lại quy tắc giang hồ bằng Ma Kiếm vô song!',
          nextNodeId: 'end_demon_blade',
          requires: { stat: 'cultivation', min: 78 },
          lockedHint: 'Cần Tu Vi ≥ 78 để cưỡng ép nuốt trọn Huyết Sát hóa thành Ma Kiếm',
        },
        {
          id: 'k14_hermit',
          text: 'Dùng toàn bộ kiếm ý hóa thành đại trận Thanh Liên phong ấn triệt để huyết sát cứu toàn tông môn, sau đó trao lại danh lợi để đưa phụ thân quy ẩn rừng thông',
          nextNodeId: 'end_peaceful_sage',
        },
      ],
      customReactions: [
        {
          keywords: ['vo cau', 'thanh phong pha van', 'doc ton', 'chinh dao'],
          response:
            'Một tia sáng trong trẻo như nắng sớm đầu ngày bừng nở nơi mũi kiếm, vượt qua mọi chiêu thức cũ để khai sinh kiếm đạo của riêng bạn.',
          targetNodeId: 'end_peaceful_sage',
        },
        {
          keywords: ['tuyet dao', 'song kiem', 'tieu dao'],
          response:
            'Ánh kiếm xanh và ánh băng trắng hòa quyện giữa trời cao, khép lại trận huyết chiến trong bình yên.',
          targetNodeId: 'end_peaceful_sage',
        },
      ],
      defaultCustomTargetNodeId: 'end_peaceful_sage',
    },

    // =========================================================================
    // CHƯƠNG 15: BỐN KẾT CỤC SỬ THI (EPILOGUE ENDINGS)
    // =========================================================================
    end_sword_sovereign: {
      id: 'end_sword_sovereign',
      chapter: 15,
      chapterTitle: 'Kết cục · Kiếm Đạo Độc Tôn',
      location: 'Cửu Trùng Vân Hải · Ngàn kiếm triều bái',
      paragraphs: [
        'Không có tiếng gầm cuồng nộ, cũng không có sát khí che trời. Khi Thanh Liên Kiếm trong tay bạn khẽ hạ xuống, chỉ một đạo kiếm quang trong vắt như ánh nắng đầu tiên sau cơn bão lướt ngang bầu trời Vạn Kiếm Đài — “Thanh Phong Phá Vân”! Khoảnh khắc vệt sáng ấy chạm vào cột huyết quang mười trượng, toàn bộ Huyết Sát Cấm Thuật lập tức tan chảy như sương mai gặp mặt trời, không một mảnh tà khí nào rơi xuống làm tổn hại dù chỉ một ngọn cỏ trên khán đài.',
        'Đại trưởng lão Huyền Minh phát ra một tiếng thét tuyệt vọng rồi ngã phịch xuống mặt đá, toàn bộ kinh mạch ma công bị kiếm ý vô cấu chém đứt phăng, mất sạch tu vi trước ánh nhìn kinh thiên của ba ngàn đệ tử. Cả bầu trời phía đông tách mây hiện ra một dải cầu vồng dài vạn trượng; hàng ngàn thanh linh kiếm trên khắp chín ngọn núi Thanh Vân đồng loạt tự rời vỏ bay vút lên không trung, cúi mũi triều bái chàng thiếu niên đứng giữa biển sáng.',
        'Trong làn gió nhẹ thoảng hương sen, huyễn ảnh Thanh Liên Kiếm Tôn ngửa mặt cười vang đầy thỏa nguyện: “Hay lắm! Từ nay thế gian không cần nhớ danh hiệu lão phu nữa — chỉ cần nhớ lấy Thanh Phong Kiếm Tôn!” Nói dứt câu, thân ảnh ông hóa thành trăm cánh hoa sen xanh biếc xoay tròn quanh vai bạn rồi nhẹ nhàng tan vào chín tầng mây.',
        'Sau ngày hôm ấy, phản đồ bị thanh trừ, linh mạch Thanh Vân Tông được phụ thân bạn đích thân gia cố vững như bàn thạch, còn trưởng lão Huyền Băng Các năm xưa từng ném tờ hưu thư phải đích thân dâng lễ tạ lỗi trước cổng Lâm gia. Bạn tiếp nhận chức Kiếm Tôn Thủ Tọa nhưng chưa từng bị trói buộc bởi quyền lực — vẫn thường một mình ngự kiếm đi khắp cửu châu truyền đạo cho những kiếm tu nghèo khó không chốn nương thân.',
        'Mười năm sau, trên đỉnh Cửu Trùng Vân Hải cao nhất thiên hạ, khắp tu chân giới không ai không kính ngưỡng danh hiệu Kiếm Đạo Độc Tôn Lâm Thanh Phong — vị kiếm tu duy nhất từ phế nhân kinh mạch vỡ nát tự tay chém mở con đường phi thăng. Bên cạnh bạn giữa biển mây rạng đông, người tri kỷ áo trắng tên Tô Tuyết Dao khẽ rót đầy hai chén trà mai lạnh, mỉm cười nhìn thanh Thanh Liên Kiếm đang bình yên ngân nhẹ trước gió.',
      ],
      briefParagraphs: [
        'Nhát kiếm tự ngộ vô cấu “Thanh Phong Phá Vân” hóa giải trọn vẹn cột huyết quang mười trượng của Huyền Minh, phế sạch ma công phản đồ trong tiếng vạn kiếm đồng loạt rời vỏ triều bái.',
        'Thanh Liên Kiếm Tôn mãn nguyện hóa thành trăm cánh hoa sen xanh tiêu tán giữa trời cao. Mười năm sau, bạn từ phế nhân bước lên đỉnh cao nhất cửu châu với danh hiệu Thanh Phong Kiếm Tôn, vẫn giữ nụ cười điềm đạm bên người tri kỷ áo trắng ngắm biển mây.',
      ],
      choices: [],
      ending: {
        id: 'kddt_sovereign',
        code: 'TRUE ENDING · 1/6',
        title: 'Kiếm Đạo Độc Tôn',
        subtitle: 'Ngộ ra kiếm đạo của riêng mình, rửa sạch oan khuất và đứng trên đỉnh cửu châu.',
        tier: 'true',
        summary:
          'Bạn giữ trọn Kiếm Tâm thanh khiết suốt 15 hồi sóng gió, cứu phụ thân, thanh trừ phản đồ và kế thừa xứng đáng di chí Thanh Liên Kiếm Tôn.',
      },
    },

    end_free_swordsman: {
      id: 'end_free_swordsman',
      chapter: 15,
      chapterTitle: 'Kết cục · Song Kiếm Tiêu Dao',
      location: 'Giang hồ vạn dặm · Rừng trúc gió xuân',
      paragraphs: [
        'Giữa khoảnh khắc cột huyết quang mười trượng đổ ập xuống, bạn không hề đơn độc — từ phía dưới đài đá, một vệt bạch quang rực rỡ như sao băng lao vút lên song hành bên cạnh bạn. Bàn tay trái bạn siết lấy bàn tay lạnh nhưng vững vàng của Tô Tuyết Dao; thanh Thanh Liên Kiếm xanh ngọc và thanh Huyền Băng Kiếm trắng muốt đồng thời xoay tròn, hợp nhất thành một vòng Băng Liên Song Kiếm rực sáng khắp cả vòm trời Thanh Vân!',
        'Oanh! Đóa băng liên khổng lồ mang kiếm ý thuần khiết nở bung giữa không trung, đóng băng rồi nghiền nát hoàn toàn Huyết Sát Cấm Thuật thành hàng triệu mảnh băng lấp lánh tan theo gió thu. Đại trưởng lão Huyền Minh rơi thẳng xuống đài đá bị Chưởng môn Thanh Hư lập tức phong ấn giam vào thủy lao, còn tàn hồn Thanh Liên Kiếm Tôn khẽ cười đầy trêu chọc trước khi hóa thành làn gió mát tiêu tán: “Kiếm đạo không nhất thiết phải cô độc — có được một vị đạo lữ cùng lòng như thế, đồ nhi ngươi còn may mắn hơn cả lão phu năm xưa!”',
        'Khi trật tự Thanh Vân Tông được lập lại và phụ thân Lâm Thiên Hạo bình an tiếp quản lại Lâm gia hưng thịnh, Chưởng môn trịnh trọng mở yến tiệc muốn phong bạn làm Thủ Tọa kế vị. Thế nhưng bạn chỉ chắp tay mỉm cười khước từ: ba năm chịu đủ ánh nhìn thế thái nhân tình đã dạy bạn rằng chiếc ghế cao nhất chưa bao giờ đáng quý bằng bầu trời rộng mở ngoài kia.',
        'Sáng sớm hôm sau, khi sương trắng còn phủ kín cổng sơn môn đá cổ, bạn vác Thanh Liên Kiếm bước xuống bậc thang đã thấy bóng dáng quen thuộc đứng chờ dưới tán mai. Tô Tuyết Dao hôm nay không mặc lễ phục thánh nữ trang nghiêm mà khoác một bộ bạch y gọn gàng phóng khoáng, trên tay xách hai bầu rượu trúc diệp thanh còn thoảng hương xuân.',
        '“Tờ hôn ước cũ huynh tự tay xé rồi,” nàng khẽ nhướng mày cười nhẹ, nụ cười rạng rỡ như tuyết đầu mùa tan nắng, “nhưng đi hết giang hồ vạn dặm này, Thanh Phong đại hiệp có thiếu một người cùng nâng kiếm uống rượu không?” Không cần trả lời, hai đạo kiếm quang xanh và trắng lập tức vút bay song song vào biển mây rạng đông, viết tiếp truyền kỳ song kiếm tiêu dao khắp bốn biển.',
      ],
      briefParagraphs: [
        'Bạn và Tô Tuyết Dao hợp nhất Băng Liên Song Kiếm nghiền nát Huyết Sát Cấm Thuật của Đại trưởng lão. Tàn hồn Kiếm Tôn mỉm cười chúc phúc rồi thanh thản tiêu tán về trời đất.',
        'Sau khi phụ thân bình an và tông môn lập lại trật tự, bạn từ chối ngôi vị Thủ Tọa để đón lấy bầu rượu trúc diệp thanh từ tay Tô Tuyết Dao dưới cổng sơn môn, cùng nàng ngự kiếm tiêu dao khắp giang hồ vạn dặm.',
      ],
      choices: [],
      ending: {
        id: 'kddt_wanderer',
        code: 'GOOD ENDING · 2/6',
        title: 'Hiệp Khách Tiêu Dao',
        subtitle: 'Rời bỏ trói buộc tông môn, cùng tri kỷ viết tiếp truyền kỳ giữa trời đất tự do.',
        tier: 'good',
        summary:
          'Bạn nhìn thấu tấm lòng ẩn sau vẻ lạnh lùng của Tô Tuyết Dao, hóa giải hiểu lầm ba năm và chọn sự tự do của một kiếm khách thực thụ.',
      },
    },

    end_demon_blade: {
      id: 'end_demon_blade',
      chapter: 15,
      chapterTitle: 'Kết cục · Ma Kiếm Phá Thiên',
      location: 'Cô Phong Huyết Nguyệt · Đỉnh cao cô độc',
      paragraphs: [
        '“Chính đạo giả nhân giả nghĩa, ma đạo hèn hạ tiểu nhân — cả hai thứ đó đều không xứng đứng trên đầu ta!” Giữa tiếng sấm sét rền vang, bạn bật cười lạnh rồi thả lỏng hoàn toàn rào chắn trong viên Kim Đan hai màu. Một cơn lốc kiếm khí đỏ đen khổng lồ bùng nổ từ lưỡi Thanh Liên Kiếm, chẳng những không tránh né mà còn hút ngược toàn bộ cột huyết quang mười trượng của Đại trưởng lão vào thẳng mũi kiếm!',
        'Chỉ một cái vung tay nhẹ bẫng, nửa bầu trời trên đỉnh Thanh Vân bị chém toạc thành một vết rách tối thẫm kéo dài hàng chục dặm. Đại trưởng lão Huyền Minh chưa kịp thốt nổi nửa tiếng cầu xin đã tan thành tro bụi giữa không trung, còn uy áp kinh thiên phát ra từ thân bạn khiến cả Chưởng môn Thanh Hư lẫn trưởng lão Huyền Băng Các đồng loạt lùi liền ba bước, sắc mặt trắng bệch không dám nhìn thẳng.',
        'Trên Vạn Kiếm Đài im phăng phắc như tờ, phụ thân Lâm Thiên Hạo nhìn bóng lưng lạnh lẽo giữa tầng mây đỏ mà lệ rơi không nói nên lời, còn Tô Tuyết Dao siết chặt thanh băng kiếm đứng lặng rất lâu rồi khẽ gọi tên bạn lần cuối. Bạn không quay đầu lại — chỉ đặt lại trước mặt phụ thân túi linh dược đủ bảo vệ Lâm gia trăm năm bình an, rồi đạp không biến mất vào phía chân trời nhuốm đỏ.',
        'Từ khoảnh khắc ấy, thế gian không còn đệ tử Lâm Thanh Phong của Thanh Vân Tông nữa. Trong vòng năm năm ngắn ngủi, Thanh Liên Ma Kiếm một mình quét sạch tổng đàn Huyết Sát Đường chỉ trong một đêm, rồi ép bảy đại tông môn từng khinh khi kẻ yếu phải quỳ xuống ký kết minh ước không bao giờ được bức hiếp tán tu.',
        'Đứng một mình trên đỉnh Cô Phong lạnh lẽo ngắm vầng trăng đỏ rực treo giữa biển mây, sức mạnh trong tay bạn đủ để khuất phục mọi kẻ thù dưới gầm trời — chẳng còn ai dám ném tờ hưu thư hay đóng đinh vào kinh mạch bạn nữa. Chỉ có đôi khi giữa đêm khuya tĩnh mịch, khi vuốt nhẹ vết nứt mờ nhạt dọc thân kiếm, bạn mới thoáng nhớ lại giọng cười phóng khoáng của vị lão kiếm tôn áo xanh năm nào.',
      ],
      briefParagraphs: [
        'Bạn cưỡng ép nuốt trọn Huyết Sát Cấm Thuật vào lưỡi kiếm, một chiêu chém tan xác Đại trưởng lão và rạch rách nửa bầu trời Thanh Vân khiến các đại tông môn kinh hãi lùi bước.',
        'Rời bỏ chính đạo, bạn lấy danh hiệu Thanh Liên Ma Kiếm quét sạch Huyết Sát Đường và dùng sức mạnh tuyệt đối định lại quy tắc giang hồ — đứng cô độc trên đỉnh Cô Phong huyết nguyệt không ai dám chạm tới.',
      ],
      choices: [],
      ending: {
        id: 'kddt_demon',
        code: 'SECRET DARK ENDING · 3/6',
        title: 'Ma Kiếm Phá Thiên',
        subtitle: 'Sức mạnh vô song đổi lấy sự cô độc trên đỉnh cao không ai dám chạm tới.',
        tier: 'dark',
        summary:
          'Bạn đã dùng sát khí vạn kiếm nghiền nát mọi âm mưu, tự lập nên quy tắc riêng nhưng cũng rời xa con đường chính đạo ban đầu.',
      },
    },

    end_peaceful_sage: {
      id: 'end_peaceful_sage',
      chapter: 15,
      chapterTitle: 'Kết cục · Trường Sinh Ẩn Thế',
      location: 'Tiểu viện bên suối núi Nam · Rừng thông yên ả',
      paragraphs: [
        'Thay vì dồn sát ý đoạt mạng, bạn vung Thanh Liên Kiếm vẽ ra một vòng hoa sen khổng lồ phủ kín bầu trời Vạn Kiếm Đài. Chín tầng kiếm quang dịu dàng mà kiên cố như núi Thái Sơn lập tức bao bọc lấy cột huyết quang mười trượng, từng chút một ép tán toàn bộ tà lực tan biến vào hư không mà không để một tia dư chấn nào chạm xuống đầu ba ngàn đệ tử đang kinh hãi phía dưới.',
        'Khi ánh sáng dịu xuống, Đại trưởng lão Huyền Minh kiệt lực ngã gục bị Chưởng môn Thanh Hư thu giữ dẫn đi chịu tội trước tông pháp, còn cả quảng trường vỡ òa trong tiếng reo hò rung chuyển núi non. Trong thức hải, Thanh Liên Kiếm Tôn mỉm cười hiền hòa rồi hóa thành làn gió mát cuối cùng lướt qua má bạn: “Biết rút kiếm là dũng khí, biết thu kiếm đúng lúc mới là đại trí tuệ. Sống một đời thật thanh thản nhé, đồ nhi.”',
        'Trận đại chiến khép lại trong tiếng chuông ngân dài khắp núi Thanh Vân. Khi Chưởng môn ngỏ ý trao chức trưởng lão Chấp Pháp cùng ngàn mẫu linh điền, bạn chỉ nhẹ nhàng đặt thanh Thanh Liên Kiếm vào lại chiếc vỏ gỗ mộc mạc cũ kỹ, xin phép đưa phụ thân rời khỏi chốn thị phi tranh đoạt. Ba năm đau khổ đã quá đủ để hiểu rằng vinh hoa tu tiên chỉ như mây nổi, còn bình yên bên người thân mới là điều khó cầu nhất thế gian.',
        'Dưới chân núi Nam bên một con suối trong veo quanh năm chảy xiết, hai cha con dựng một tiểu viện nhỏ lợp ngói xanh giữa rừng thông reo. Mỗi sáng bạn đun nước suối pha trà cùng phụ thân đánh cờ, mỗi chiều thong thả bẻ một cành trúc múa vài đường kiếm chậm rãi giữa làn sương bảng lảng — thỉnh thoảng vào những mùa hoa mai nở, lại có một vị nữ kiếm khách áo trắng mang rượu ngon ghé qua hiên nhà trò chuyện thâu đêm.',
        'Trăm năm trôi qua, các đại tông môn ngoài kia bao lần hưng thịnh rồi suy tàn, nhưng trong lời kể của người đi đường qua núi Nam vẫn lưu truyền giai thoại về một vị ẩn sĩ vô danh chưa từng bước chân ra khỏi rừng thông — người chỉ cần khẽ phất một cành trúc xanh cũng đủ giữ bình yên muôn thuở cho cả một phương trời.',
      ],
      briefParagraphs: [
        'Bạn hóa kiếm ý thành đại trận Thanh Liên chín tầng phong ấn trọn vẹn cột huyết quang cứu toàn bộ Vạn Kiếm Đài, rồi mỉm cười tiễn biệt tàn hồn Kiếm Tôn về với mây gió.',
        'Từ chối mọi danh vị quyền lực, bạn đưa phụ thân về tiểu viện bên suối núi Nam pha trà luyện kiếm mỗi ngày — sống đời ẩn sĩ an nhiên tự tại, thỉnh thoảng đón tri kỷ áo trắng ghé thăm giữa mùa hoa mai.',
      ],
      choices: [],
      ending: {
        id: 'kddt_hermit',
        code: 'PEACEFUL ENDING · 4/6',
        title: 'Trường Sinh Ẩn Thế',
        subtitle: 'Rút kiếm vì người thân, thu kiếm để giữ một đời an nhiên.',
        tier: 'good',
        summary:
          'Vượt qua cả hận thù lẫn tham vọng, bạn tìm thấy cảnh giới tĩnh lặng nhất của người cầm kiếm.',
      },
    },
  },
  statCollapseEndings: [
    {
      statKey: 'swordHeart',
      threshold: 15,
      chapterTitle: 'Kiếm Tâm vỡ nát · Tẩu hỏa nhập ma',
      location: 'Vực Vạn Kiếm · Huyết Nguyệt trầm luân',
      paragraphs: [
        'Rắc! Một tiếng nứt khô khốc như mặt gương cổ vỡ toác vang dội sâu trong thức hải bạn. Suốt chặng đường vừa qua, mỗi lần bạn chọn phóng thích nộ hỏa, hấp thu tà khí hay chém giết không ghê tay, từng vết rạn nhỏ đã âm thầm gặm nhấm đạo tâm thanh khiết nhất của người cầm kiếm. Ngay khoảnh khắc sát niệm cuối cùng vượt ngưỡng chịu đựng, chín đường vân hoa sen xanh ngọc trên thân kiếm bỗng hóa đen kịt rồi rỉ ra từng giọt huyết quang tanh nồng.',
        '“Lâm Thanh Phong… dừng lại! Ngươi đang để lưỡi kiếm nuốt chửng thần trí!” Tiếng gào khản đặc của Thanh Liên Kiếm Tôn vang lên lần cuối trong thức hải rồi mờ dần như làn khói bị gió bão xé tan. Tàn hồn ngàn năm chưa kịp chứng kiến đồ nhi bước lên đỉnh Vạn Kiếm Đài đã buộc phải tiêu tán trong tiếng thở dài day dứt, bỏ lại linh đài bạn hoàn toàn chìm trong biển máu cuộn trào.',
        'Linh lực trong đan điền bạn điên cuồng đảo ngược, xé rách kinh mạch rồi hòa lẫn với oán khí Huyết Sát Đường biến thành luồng ma hỏa đỏ rực bốc cháy quanh thân. Hai mắt bạn mất sạch ánh sáng tỉnh táo, chỉ còn lại sát ý lạnh lẽo trống rỗng hướng về mọi sinh linh đang thở — kể cả kẻ thù lẫn người từng đưa tay muốn kéo bạn quay lại bờ.',
        'Mùa thu năm ấy, Đại trưởng lão Huyền Minh thuận lợi thâu tóm toàn bộ Thanh Vân Tông còn phụ thân bạn bặt vô âm tín dưới lòng đất. Từ Vực Vạn Kiếm hoang vu mỗi đêm trăng máu, người đi đường vẫn nghe tiếng kiếm gào thê lương của một gã ma tu mất trí áo rách tả tơi; trên vách đá phía xa, một bóng bạch y từng lặng lẽ đứng nhìn rất lâu, để giọt lệ lạnh đóng băng thành sương trước khi quay lưng biến mất vào mây mù.',
      ],
      briefParagraphs: [
        'Liên tiếp buông thả sát niệm và tà khí khiến Kiếm Tâm của bạn vỡ tan ngay trong thức hải; tàn hồn Thanh Liên Kiếm Tôn bất lực thở dài rồi tiêu tán trong làn sương máu.',
        'Kinh mạch đảo nghịch, bạn hoàn toàn tẩu hỏa nhập ma trở thành kẻ cuồng kiếm mất trí lang thang quanh Vực Vạn Kiếm, để lại Thanh Vân Tông rơi vào tay Huyền Minh cùng nỗi tuyệt vọng không lời của Tô Tuyết Dao.',
      ],
      ending: {
        id: 'kddt_sad_shattered',
        code: 'DARK ENDING · 5/6',
        title: 'Kiếm Tâm Vỡ Nát · Tẩu Hỏa Nhập Ma',
        subtitle: 'Kẻ để hận thù cầm chuôi kiếm cuối cùng sẽ bị chính lưỡi kiếm của mình nuốt chửng.',
        tier: 'dark',
        summary:
          'Kiếm Tâm sụp đổ xuống mức nguy hiểm khiến bạn đánh mất đạo tâm, tàn hồn Kiếm Tôn tiêu tán và cả đời chìm trong ma chướng.',
      },
    },
    {
      statKey: 'cultivation',
      threshold: 15,
      chapterTitle: 'Kinh mạch tuyệt đoạn · Mãi mãi phế nhân',
      location: 'Chân núi Thanh Vân · Cơn mưa thu lạnh buốt',
      paragraphs: [
        'Bụp! Một tiếng nổ trầm đục vang lên ngay trong bụng dưới khiến bạn khuỵu thẳng hai gối xuống nền đá ẩm lạnh, phun ra một ngụm máu tươi đỏ sẫm pha lẫn những mảnh tinh khí vỡ vụn. Những lần cố chấp đối đầu khi căn cơ chưa vững, cưỡng ép vận chuyển linh lực qua kinh mạch còn ghim Đinh Phong Linh cuối cùng đã chạm tới giới hạn không thể cứu vãn — cả ba cây đinh tà ác đồng loạt bùng phát phản phệ, nghiền nát nốt tia linh căn cuối cùng trong đan điền bạn.',
        'Linh khí trời đất vốn từng quyến luyến quanh thân nay lạnh lùng rút sạch như thủy triều rời bãi cát. Thanh thiết kiếm gỉ tuột khỏi bàn tay run rẩy, rơi xuống nền đất kêu một tiếng *keng* trầm nặng rồi phủ kín lại lớp gỉ nâu xỉn vô hồn. Trong thức hải tĩnh lặng đến rợn người, giọng nói phóng khoáng của Thanh Liên Kiếm Tôn chỉ kịp vọng lại một câu khẽ như gió thoảng: “Đồ nhi… hữu duyên vô phận rồi…” trước khi tắt lịm vĩnh viễn.',
        'Nhị thúc Lâm Minh Viễn cười khẩy bước qua bóng dáng gục ngã của bạn, chẳng buồn ra tay kết liễu — với bọn chúng, để một thiên tài năm nào sống tiếp trong thân xác tàn phế còn tàn nhẫn hơn cái chết gấp trăm lần. Bạn bị ném ra khỏi cổng thành Thanh Vân giữa cơn mưa thu trắng xóa, không một viên linh thạch, không còn chút tu vi nào để nhấc nổi thanh sắt gỉ từng hứa sẽ chém rách trời xanh.',
        'Ba tháng sau, tiếng chuông khai mạc đại hội Vạn Kiếm Đài vang rền từ chín tầng mây trên đỉnh núi xa. Ngồi tựa lưng bên hiên một quán trà ven đường, đôi bàn tay run rẩy của bạn chỉ còn đủ sức bưng chén nước nguội ngắt — nhìn về phía đỉnh núi cao vời vợi nơi lời ước chiến năm nào mãi mãi chẳng có người bước lên thực hiện.',
      ],
      briefParagraphs: [
        'Quá nhiều lần liều lĩnh khiến căn cơ phản phệ dữ dội: các cây Đinh Phong Linh đồng loạt nổ tung phá hủy vĩnh viễn đan điền, dập tắt luôn sợi liên kết cuối cùng với tàn hồn Thanh Liên Kiếm Tôn.',
        'Bị trục xuất khỏi thành Thanh Vân trong thân xác tàn phế hoàn toàn, bạn chỉ còn biết lặng lẽ nghe tiếng chuông đại hội Vạn Kiếm Đài vọng xuống từ mây cao mà chẳng bao giờ có thể cầm kiếm thêm lần nào nữa.',
      ],
      ending: {
        id: 'kddt_sad_crippled',
        code: 'SAD ENDING · 6/6',
        title: 'Mãi Mãi Phế Nhân',
        subtitle: 'Căn cơ vỡ nát trước ngày hẹn ước, thanh thiết kiếm gỉ ngủ yên vĩnh viễn giữa bụi trần.',
        tier: 'sad',
        summary:
          'Tu Vi cạn kiệt vì những nước đi liều lĩnh thiếu chuẩn bị khiến kinh mạch bạn đứt đoạn hoàn toàn, khép lại giấc mộng nghịch tập giữa chừng.',
      },
    },
  ],
}
