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
  estimatedMinutes: 13,
  totalEndings: 4,
  hook: 'Ba năm kinh mạch đứt đoạn, vị hôn thê thiên chi kiêu nữ ném tờ hưu thư ngay giữa đại điện Thanh Vân Tông. Nhưng khi thanh thiết kiếm gỉ trên lưng bạn chợt rít lên tiếng long ngâm, một giọng nói cổ xưa vang thẳng trong thức hải: “Đồ nhi, thiên địa này nợ ngươi một kiếm — có dám cắt đứt trời xanh không?”',
  synopsis:
    'Lâm Thanh Phong từng là đệ tử đứng đầu Thanh Vân Tông cho đến đêm đại hội tỷ thí ba năm trước, khi một chưởng ám toán không rõ danh tính làm vỡ nát toàn bộ kinh mạch. Ba năm chịu đủ khinh miệt, hôm nay vị hôn thê Tô Tuyết Dao — tân thánh nữ Huyền Băng Các — đích thân dẫn trưởng lão tới đại điện Lâm gia đòi hủy hôn bằng một viên Tẩy Tủy Đan bố thí. Ngay khoảnh khắc bạn siết chặt chuôi thanh thiết kiếm gỉ do phụ thân mất tích để lại, tàn hồn Thanh Liên Kiếm Tôn thức tỉnh, hé lộ sự thật rằng kinh mạch của bạn không hề bị phế — mà bị phong ấn bởi chính một vị trưởng lão trong tông môn.',
  openingTip:
    'Giữ vững Kiếm Tâm trước lời sỉ nhục để đánh thức kiếm ý thuần khiết nhất, đồng thời truy tìm kẻ đã âm thầm phong ấn kinh mạch của bạn ba năm trước.',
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
    ch1_hall: {
      id: 'ch1_hall',
      chapter: 1,
      chapterTitle: 'Tờ hưu thư giữa đại điện',
      location: 'Chính điện Lâm gia · Thành Thanh Vân',
      paragraphs: [
        'Gió thu thổi tung vạt áo bạch y của Tô Tuyết Dao giữa chính điện Lâm gia. Trước ánh nhìn thương hại pha lẫn hả hê của hơn ba mươi tộc nhân, vị trưởng lão Huyền Băng Các đặt mạnh một hộp ngọc chứa Tẩy Tủy Đan cùng tờ giấy hủy hôn xuống mặt bàn đá cẩm thạch. “Lâm Thanh Phong, ba năm nay ngươi không thể tụ nổi một tia linh khí. Tuyết Dao nay đã bước vào Trúc Cơ trung kỳ — tiên phàm khác lối, cầm lấy viên đan dược này mà an phận làm phàm nhân đi.”',
        'Tô Tuyết Dao đứng lặng bên cạnh, đôi mắt phượng lạnh như băng sương nhưng đầu ngón tay giấu trong tay áo lại khẽ run lên một nhịp rất nhỏ mà không ai thấy — trừ bạn. Đúng lúc bạn đặt tay lên chuôi thanh thiết kiếm gỉ sét sau lưng, một luồng thanh quang chói mắt bỗng bùng nổ sâu trong thức hải! Một giọng nói phóng khoáng như tiếng kiếm reo ngàn dặm vang lên: “Hài tử, kinh mạch ngươi đâu có phế — trên đan điền ngươi bị người ta đóng trọn ba cây Đinh Phong Linh từ ba năm trước. Có muốn mượn ta một tia kiếm ý chém nát tầng xiềng đầu tiên ngay tại đây không?”',
        'Toàn bộ đại điện đang chờ bạn cúi đầu nhận đan dược hoặc nổi điên mất mặt. Thanh thiết kiếm gỉ trong tay bạn khẽ rung lên từng hồi nóng rực.',
      ],
      briefParagraphs: [
        'Giữa đại điện Lâm gia, trưởng lão Huyền Băng Các ném tờ hủy hôn cùng một viên đan dược bố thí trước mặt bạn: “Tiên phàm khác lối, ngươi đã là phế nhân.”',
        'Ngay lúc bạn nắm chuôi thanh thiết kiếm gỉ, tàn hồn Thanh Liên Kiếm Tôn chợt thức tỉnh trong thức hải: “Kinh mạch ngươi không hề phế, mà bị đóng ba cây Đinh Phong Linh từ ba năm trước! Có muốn mượn kiếm ý của ta phá tầng phong ấn đầu tiên ngay đây không?”',
      ],
      choices: [
        {
          id: 'k1_vow',
          text: 'Búng tay đẩy ngược hộp đan dược về phía trước, tự viết tờ hưu thư hẹn ước ba tháng sau quyết đấu tại Vạn Kiếm Đài',
          nextNodeId: 'ch2_cliff_awakening',
          highlight: true,
          effects: { swordHeart: 20, cultivation: 15, karma: 10 },
        },
        {
          id: 'k1_strike',
          text: 'Mượn ngay một tia kiếm ý của Kiếm Tôn, rút thiết kiếm gỉ chém đứt đôi bàn đá giữa điện để thăm dò xem kẻ nào đang chột dạ',
          nextNodeId: 'ch2_secret_spy',
          effects: { cultivation: 25, swordHeart: 10 },
        },
        {
          id: 'k1_read_dao',
          text: 'Bình tĩnh nhận tờ giấy nhưng nhìn thẳng vào mắt Tô Tuyết Dao, dùng thần thức non nớt truyền âm hỏi lý do thật sự sau chuyện hôm nay',
          nextNodeId: 'ch2_snow_letter',
          effects: { karma: 25, swordHeart: 10 },
        },
      ],
      customReactions: [
        {
          keywords: ['hen', 'ba thang', 'ty thi', 'chien', 'huu thu'],
          response:
            'Lời tuyên chiến vang dội của bạn khiến cả đại điện chết lặng, thanh thiết kiếm gỉ sau lưng rung lên tiếng kiếm ngân thanh thúy như hưởng ứng.',
          targetNodeId: 'ch2_cliff_awakening',
          effects: { swordHeart: 20, cultivation: 15 },
        },
        {
          keywords: ['tuyet dao', 'hoi', 'ly do', 'truyen am'],
          response:
            'Giữa trăm ánh mắt chế giễu, bạn lại không nổi giận mà bình thản nhìn thấu sự giằng xé sau gương mặt lạnh băng của Tô Tuyết Dao.',
          targetNodeId: 'ch2_snow_letter',
          effects: { karma: 25, swordHeart: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_cliff_awakening',
    },

    ch2_cliff_awakening: {
      id: 'ch2_cliff_awakening',
      chapter: 2,
      chapterTitle: 'Phá đinh trên Vực Vạn Kiếm',
      location: 'Vực Vạn Kiếm · Đêm trăng tròn',
      paragraphs: [
        'Tờ ước chiến ba tháng khiến trưởng lão Huyền Băng Các cười lạnh bỏ đi, còn cả Lâm gia lắc đầu xem bạn như kẻ mất trí. Đêm ấy, bạn một mình leo lên đỉnh Vực Vạn Kiếm — nơi mây mù cuộn sóng dưới ánh trăng bạc và gió rít sắc như dao.',
        '“Khá lắm, không ham hư danh tức thời mà giữ được một hơi kiêu ngạo của kiếm tu!” Huyễn ảnh một đạo nhân áo xanh hiện ra từ lưỡi thiết kiếm gỉ, chỉ nhẹ ngón tay vào đan điền bạn. “Đinh Phong Linh là tà thuật của Huyết Sát Đường, kẻ hạ thủ năm xưa chắc chắn ngồi ngay hàng ghế cao trong Thanh Vân Tông. Giờ ta dẫn thanh liên kiếm khí rửa sạch cây đinh thứ nhất — đau như lóc xương, chịu nổi không?”',
        'Khi luồng kiếm khí xanh biếc như ngọc lưu ly tràn vào kinh mạch, cơn đau xé rách như hàng nghìn mũi kim băng xuyên thấu toàn thân. Nhưng cùng lúc đó, linh khí trời đất tích tụ suốt ba năm bị kìm nén bỗng vỡ òa như thác đổ — khí tức của bạn nhảy thẳng từ phàm nhân lên Luyện Khí tầng bảy! Giữa tiếng gió rít dưới chân vực, bỗng có hai bóng áo đen lướt qua tán tùng, thì thầm nhắc tới tên Đại trưởng lão Thanh Vân Tông.',
      ],
      briefParagraphs: [
        'Đêm trăng trên Vực Vạn Kiếm, Thanh Liên Kiếm Tôn giúp bạn dẫn kiếm khí phá cây Đinh Phong Linh đầu tiên. Vượt qua cơn đau thấu xương, linh khí bị kìm nén ba năm vỡ òa đưa bạn vọt thẳng lên Luyện Khí tầng 7.',
        'Đúng lúc đó, hai bóng áo đen lướt qua chân vách đá, nhắc khẽ đến lệnh ám sát từ Đại trưởng lão Thanh Vân Tông.',
      ],
      choices: [
        {
          id: 'k2a_ambush',
          text: 'Ẩn liễm khí tức bám theo hai sát thủ áo đen để tìm tận hang ổ giao dịch giữa Đại trưởng lão và Huyết Sát Đường',
          nextNodeId: 'ch3_blood_altar',
          effects: { karma: 25, cultivation: 15 },
        },
        {
          id: 'k2a_forge',
          text: 'Không vội bứt dây động rừng — ở lại đỉnh vực luyện trọn bộ Thanh Liên Tam Kiếm trước khi trời sáng để củng cố cảnh giới',
          nextNodeId: 'ch3_sword_tomb',
          highlight: true,
          effects: { swordHeart: 25, cultivation: 20 },
        },
        {
          id: 'k2a_test',
          text: 'Chủ động hiện thân thử mũi kiếm mới khai phong lên chính hai tên sát thủ kia, buộc chúng khai ra chủ mưu',
          nextNodeId: 'ch3_blood_altar',
          effects: { cultivation: 20, swordHeart: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_sword_tomb',
    },

    ch2_secret_spy: {
      id: 'ch2_secret_spy',
      chapter: 2,
      chapterTitle: 'Một kiếm kinh động đại điện',
      location: 'Hành lang sau Lâm gia · Hoàng hôn',
      paragraphs: [
        'Keng! Một tiếng kiếm rít xé gió. Không cần linh lực hào nhoáng, chỉ một đường kiếm ý thuần túy sắc như ánh trăng lạnh đã chẻ đôi mặt bàn đá cẩm thạch dày ba tấc thành hai nửa phẳng lỳ như gương. Viên Tẩy Tủy Đan lăn tròn rơi thẳng về tay trưởng lão Huyền Băng Các.',
        'Toàn bộ đại điện chết lặng. Nhanh như chớp, bạn bắt gặp ánh mắt hoảng hốt tột độ của nhị thúc Lâm gia — người bấy lâu nay luôn giả vờ thương xót bạn nhưng lại có mối quan hệ mật thiết với Đại trưởng lão Thanh Vân Tông. “Kiếm ý… đó là kiếm ý sơ thành!” Tô Tuyết Dao khẽ thốt lên, đáy mắt thoáng qua một tia sáng kỳ lạ trước khi quay người rời đi.',
        'Tối hôm đó, khi bạn về tiểu viện điều tức sau cú phản phệ nhẹ, một mũi phi tiêu buộc thư cắm phập lên khung cửa sổ: “Nhị thúc ngươi đã báo tin lên Thanh Vân Tông. Nửa đêm nay chúng sẽ ra tay diệt khẩu ở rừng trúc sau núi.”',
      ],
      briefParagraphs: [
        'Một đường kiếm ý sắc lạnh chẻ đôi bàn đá trước sự kinh hãi của cả đại điện. Bạn kịp bắt gặp ánh mắt hoảng loạn của nhị thúc Lâm gia.',
        'Đêm xuống, một mũi phi tiêu buộc thư mật cắm lên cửa sổ báo tin: nhị thúc đã mật báo Thanh Vân Tông, nửa đêm nay sát thủ sẽ ập tới rừng trúc sau núi.',
      ],
      choices: [
        {
          id: 'k2b_counter',
          text: 'Tương kế tựu kế bố trí kiếm trận sơ cấp tại rừng trúc, chờ sát thủ sa lưới để truy ra dấu ấn của kẻ chủ mưu',
          nextNodeId: 'ch3_blood_altar',
          highlight: true,
          effects: { cultivation: 20, swordHeart: 15, karma: 15 },
        },
        {
          id: 'k2b_vanish',
          text: 'Nghe lời Kiếm Tôn tạm rời khỏi Lâm gia trong đêm, tiến thẳng vào bí cảnh Kiếm Mộ trên đỉnh núi để đột phá Trúc Cơ',
          nextNodeId: 'ch3_sword_tomb',
          effects: { cultivation: 25, swordHeart: 20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_blood_altar',
    },

    ch2_snow_letter: {
      id: 'ch2_snow_letter',
      chapter: 2,
      chapterTitle: 'Băng tâm ẩn dưới tờ hưu thư',
      location: 'Thạch kiều ngoài phủ · Sương chiều',
      paragraphs: [
        'Bạn không nổi giận, chỉ bước tới nhận tờ giấy bằng hai ngón tay điềm tĩnh rồi truyền một luồng thần thức mảnh như sợi tơ sang Tô Tuyết Dao: “Tuyết Dao, ba năm trước đêm ta bị phế, người đứng trên mái hiên nhìn xuống có phải là sư huynh của nàng?”',
        'Bờ vai mảnh khảnh của Tô Tuyết Dao khẽ cứng lại trong một phần mười giây. Khi xoay người rời khỏi đại điện, một miếng ngọc bội hàn băng nhỏ xíu từ ống tay áo nàng rơi nhẹ xuống ngay chân bạn. Chiều hôm đó bên cầu đá vắng, bạn rót một tia kiếm khí vào ngọc bội — giọng nói lạnh nhưng gấp gáp của nàng vang lên: “Đại trưởng lão Thanh Vân Tông đã cấu kết với Huyết Sát Đường để chiếm bí đồ Kiếm Mộ của cha huynh. Hôm nay ta cố tình hủy hôn để kéo mắt Huyền Băng Các khỏi huynh. Đừng quay về Lâm gia nữa — hãy đến Kiếm Mộ trước ngày rằm!”',
        'Thanh Liên Kiếm Tôn trong thanh thiết kiếm bật cười ha hả: “Chà, nữ oa băng sơn kia cũng có tình có nghĩa đấy! Vừa hay, thanh bản mệnh kiếm thật sự của ta cũng đang nằm trong Kiếm Mộ.”',
      ],
      briefParagraphs: [
        'Nhận tờ giấy hủy hôn trong bình tĩnh, bạn nhặt được miếng ngọc bội truyền âm Tô Tuyết Dao cố tình đánh rơi. Nàng mật báo: Đại trưởng lão cấu kết Huyết Sát Đường nhằm đoạt bí đồ Kiếm Mộ của cha bạn, còn việc hủy hôn chỉ để đánh lạc hướng kẻ thù.',
        'Kiếm Tôn bật cười hào sảng: vừa hay thanh bản mệnh kiếm thật sự của ông cũng đang ngủ yên trong Kiếm Mộ.',
      ],
      choices: [
        {
          id: 'k2c_tomb',
          text: 'Lập tức lên đường tiến vào Kiếm Mộ trước ngày rằm, rút thanh bản mệnh kiếm và phá sạch cả ba cây Đinh Phong Linh',
          nextNodeId: 'ch3_sword_tomb',
          highlight: true,
          effects: { swordHeart: 20, cultivation: 20, karma: 20 },
        },
        {
          id: 'k2c_intercept',
          text: 'Vòng qua mật đạo sau núi chặn đường liên lạc của Huyết Sát Đường trước, thu thập bằng chứng phản tông của Đại trưởng lão',
          nextNodeId: 'ch3_blood_altar',
          effects: { karma: 25, cultivation: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_sword_tomb',
    },

    ch3_sword_tomb: {
      id: 'ch3_sword_tomb',
      chapter: 3,
      chapterTitle: 'Vạn kiếm quy tông',
      location: 'Cổ địa Kiếm Mộ · Biển mây tầng chín',
      paragraphs: [
        'Sâu trong khe núi sương trắng, hàng vạn thanh cổ kiếm cắm nghiêng trên nền đá huyền thiết như một rừng bia mộ lặng lẽ suốt ngàn năm. Vừa bước chân qua cổng đá, thanh thiết kiếm gỉ trong tay bạn chợt nứt toác lớp vỏ gỉ sét, để lộ lưỡi kiếm xanh ngọc trong suốt như nước hồ thu — Thanh Liên Kiếm!',
        'Cả vạn thanh cổ kiếm quanh thung lũng đồng loạt rung lên tiếng *ong ong* cúi đầu triều bái. Dưới sự dẫn dắt của Kiếm Tôn, hai cây Đinh Phong Linh cuối cùng trong đan điền bạn tan thành tro bụi dưới kiếm hỏa xanh biếc. Thiên kiếp nhỏ giáng xuống một đạo lôi quang bạc, bạn vung kiếm chém thẳng vào tia sét — nhất cử bước vào Trúc Cơ đỉnh phong, kiếm ý hóa hình thành chín đóa thanh liên xoay tròn quanh thân!',
        'Ngay lúc ánh kiếm vừa thu liễm, trên lối vào Kiếm Mộ vang lên tiếng cười âm trầm: Đại trưởng lão Thanh Vân Tông cùng ba hộ pháp Huyết Sát Đường đã vây kín cửa hang — và trong tay lão đang giữ chiếc lệnh bài dính máu của phụ thân bạn năm xưa.',
      ],
      briefParagraphs: [
        'Trong cổ địa Kiếm Mộ, lớp gỉ trên thiết kiếm vỡ tan để lộ thần kiếm Thanh Liên, vạn cổ kiếm đồng loạt cúi đầu. Bạn phá sạch Đinh Phong Linh, chém tan tiểu lôi kiếp và bước thẳng vào Trúc Cơ đỉnh phong.',
        'Đúng lúc đó, Đại trưởng lão Thanh Vân Tông dẫn cao thủ Huyết Sát Đường vây kín cửa hang — tay lão giơ cao lệnh bài dính máu của cha bạn năm xưa.',
      ],
      choices: [
        {
          id: 'k3t_duel',
          text: 'Giữ Kiếm Tâm tĩnh như mặt hồ, thi triển Thanh Liên Nhất Kiếm phá vòng vây và buộc Đại trưởng lão khai ra tung tích phụ thân',
          nextNodeId: 'ch4_sect_summit',
          highlight: true,
          effects: { swordHeart: 25, cultivation: 20 },
        },
        {
          id: 'k3t_demonic',
          text: 'Nộ khí xung thiên trước lệnh bài dính máu — mặc kệ cảnh báo của Kiếm Tôn, hút cả sát khí vạn kiếm trong mộ để diệt sạch địch nhân',
          nextNodeId: 'ch4_demon_edge',
          effects: { cultivation: 30, swordHeart: -25 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_sect_summit',
    },

    ch3_blood_altar: {
      id: 'ch3_blood_altar',
      chapter: 3,
      chapterTitle: 'Đàn tế huyết sát',
      location: 'Hang động u ám dưới chân núi Thanh Vân',
      paragraphs: [
        'Bám theo dấu chân hai tên sát thủ áo đen, bạn lần ra một mật động ẩn sau thác nước. Bên trong, một huyết trận lớn đang hấp thu linh mạch Thanh Vân Tông — và người đứng chủ trì không ai khác chính là Đại trưởng lão. Lão đang đàm phán với sứ giả Huyết Sát Đường: đổi nửa linh mạch tông môn lấy bí pháp đột phá Kim Đan.',
        'Khủng khiếp hơn, trong lồng linh lực phía góc hang, một nam nhân trung niên tóc điểm bạc dù bị xiềng xích vẫn giữ ánh mắt cương nghị như kiếm — chính là phụ thân mất tích ba năm qua của bạn! Ba năm trước ông phát hiện âm mưu này nên bị lão giam lỏng, còn bạn bị đóng Đinh Phong Linh để không thể trưởng thành truy cứu.',
        'Bất ngờ, một tia kiếm khí lạnh buốt từ trên vòm hang bắn xuống chặt đứt dây chuông báo động của địch — Tô Tuyết Dao trong bộ dạ hành y xuất hiện bên cạnh bạn, khẽ gật đầu: “Ta đã gửi ngọc giản triệu tập Chưởng môn. Cứu bá phụ ra trước, hay xông thẳng lên đại điện vạch mặt lão?”',
      ],
      briefParagraphs: [
        'Bạn lần ra mật động Huyết Sát Đường do Đại trưởng lão cấu kết và bàng hoàng thấy phụ thân mất tích 3 năm nay đang bị giam trong lồng linh lực.',
        'Tô Tuyết Dao bất ngờ xuất hiện trong bộ dạ hành y hỗ trợ, nói đã mật báo Chưởng môn. Cả hai phải chọn: cứu cha ngay rồi lên đại điện, hay đánh úp phá hủy huyết trận trước?',
      ],
      choices: [
        {
          id: 'k3b_rescue',
          text: 'Phối hợp song kiếm cùng Tô Tuyết Dao phá lồng linh lực cứu phụ thân, mang theo ngọc giản chứng cứ tiến thẳng lên Vạn Kiếm Đài',
          nextNodeId: 'ch4_sect_summit',
          highlight: true,
          effects: { karma: 25, swordHeart: 20, cultivation: 15 },
        },
        {
          id: 'k3b_shatter',
          text: 'Dồn toàn lực hấp thu phản lực của huyết trận để cưỡng ép đột phá cảnh giới, tự tay chém nát tế đàn ngay tại chỗ',
          nextNodeId: 'ch4_demon_edge',
          effects: { cultivation: 30, swordHeart: -20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_sect_summit',
    },

    ch4_sect_summit: {
      id: 'ch4_sect_summit',
      chapter: 4,
      chapterTitle: 'Đại chiến Vạn Kiếm Đài',
      location: 'Đỉnh Vạn Kiếm Đài · Trước ba ngàn đệ tử tông môn',
      paragraphs: [
        'Đúng ngày ước chiến, mây trắng cuộn quanh Vạn Kiếm Đài cao chót vót. Ba ngàn đệ tử Thanh Vân Tông và các trưởng lão Huyền Băng Các đồng loạt đứng dậy kinh ngạc khi thấy chàng thanh niên từng bị gọi là phế nhân nay bước lên đài đá với khí thế Kim Đan sơ kỳ, bên hông là thanh Thanh Liên Kiếm tỏa ánh sáng xanh rực rỡ.',
        'Chứng cứ phản tông của Đại trưởng lão được công bố giữa thanh thiên bạch nhật. Bị dồn vào đường cùng, lão gầm lên thi triển Huyết Sát Cấm Thuật, hóa thành cột huyết quang cao chục trượng lao thẳng về phía bạn để đồng quy vu tận. Cả đài đá rung chuyển như sắp sụp đổ.',
        'Trong thức hải, Thanh Liên Kiếm Tôn mỉm cười thanh thản: “Thanh Phong, ta đã đi hết đoạn đường cùng ngươi rồi. Nhát kiếm cuối cùng này không cần mượn sức ta nữa — hãy chém ra con đường kiếm đạo của riêng ngươi!”',
      ],
      briefParagraphs: [
        'Ngày ước chiến trên Vạn Kiếm Đài, bạn công bố toàn bộ chứng cứ phản tông của Đại trưởng lão trước 3.000 đệ tử. Lão điên cuồng kích hoạt Huyết Sát Cấm Thuật lao tới quyết sống mái.',
        'Thanh Liên Kiếm Tôn mỉm cười dặn dò: “Nhát kiếm này đừng mượn sức ta nữa — hãy tự chém ra kiếm đạo của riêng ngươi!”',
      ],
      choices: [
        {
          id: 'k4s_supreme',
          text: 'Nhắm mắt cảm ngộ thiên địa, chém ra nhất kiếm vô cấu “Thanh Phong Phá Vân” thanh tẩy huyết sát và mở ra kiếm đạo độc tôn',
          nextNodeId: 'end_sword_sovereign',
          highlight: true,
          requires: { stat: 'swordHeart', min: 80 },
          lockedHint: 'Cần Kiếm Tâm ≥ 80 để ngộ ra Kiếm Đạo Độc Tôn',
        },
        {
          id: 'k4s_wanderer',
          text: 'Liên thủ cùng Tô Tuyết Dao hợp nhất Băng Liên Song Kiếm, giải cứu tông môn rồi chọn cuộc đời hiệp khách tiêu dao',
          nextNodeId: 'end_free_swordsman',
          requires: { stat: 'karma', min: 60 },
          lockedHint: 'Cần Cơ Duyên ≥ 60 để mở khóa kết cục Song Kiếm Tiêu Dao',
        },
        {
          id: 'k4s_hermit',
          text: 'Dùng toàn lực phong ấn huyết trận cứu toàn tông môn, sau đó trao lại danh vị trưởng lão để quy ẩn chăm lo cho phụ thân',
          nextNodeId: 'end_peaceful_sage',
        },
      ],
      defaultCustomTargetNodeId: 'end_peaceful_sage',
    },

    ch4_demon_edge: {
      id: 'ch4_demon_edge',
      chapter: 4,
      chapterTitle: 'Lằn ranh Tiên và Ma',
      location: 'Bầu trời nhuốm đỏ trên đỉnh Thanh Vân',
      paragraphs: [
        'Sát khí cuồng bạo từ vạn cổ kiếm và huyết trận hòa vào kiếm ý của bạn khiến bầu trời trên đỉnh Thanh Vân chuyển sang màu đỏ thẫm. Đại trưởng lão và ba hộ pháp Huyết Sát Đường tan thành tro bụi chỉ sau một cái vung tay, sức mạnh cuồn cuộn trong kinh mạch bạn mạnh đến mức cả Chưởng môn cũng phải lùi ba bước.',
        'Nhưng sát ý lạnh lẽo cũng đang gặm nhấm thần trí bạn từng giây. Tô Tuyết Dao đứng chắn giữa mũi kiếm và các đệ tử vô tội, đôi mắt trong veo không chút sợ hãi: “Lâm Thanh Phong, kẻ thù đã chết rồi. Huynh muốn trở thành vị kiếm tôn bảo vệ thế gian, hay trở thành thứ còn đáng sợ hơn cả Huyết Sát Đường?”',
      ],
      briefParagraphs: [
        'Hấp thu sát khí cuồng bạo giúp bạn tiêu diệt sạch Đại trưởng lão và Huyết Sát Đường chỉ trong chớp mắt, nhưng ma khí cũng đang dần nuốt chửng lý trí.',
        'Tô Tuyết Dao bước lên chắn trước mũi kiếm, gọi thẳng tên bạn: “Kẻ thù đã chết rồi — huynh chọn giữ lại kiếm tâm, hay chìm vào ma đạo?”',
      ],
      choices: [
        {
          id: 'k4d_embrace_dark',
          text: 'Cười lạnh vung kiếm chém rách bầu trời: “Tiên đạo giả nhân giả nghĩa — từ hôm nay, lấy Ma Kiếm định lại quy tắc giang hồ!”',
          nextNodeId: 'end_demon_blade',
          highlight: true,
        },
        {
          id: 'k4d_pull_back',
          text: 'Cắm ngược Thanh Liên Kiếm xuống đất ép tán toàn bộ ma khí khỏi kinh mạch, giữ lại một lòng thanh tịnh rời khỏi chốn thị phi',
          nextNodeId: 'end_peaceful_sage',
        },
      ],
      defaultCustomTargetNodeId: 'end_demon_blade',
    },

    end_sword_sovereign: {
      id: 'end_sword_sovereign',
      chapter: 5,
      chapterTitle: 'Kết cục · Kiếm Đạo Độc Tôn',
      location: 'Cửu Trùng Vân Hải · Ngàn kiếm triều bái',
      paragraphs: [
        'Một đạo kiếm quang trong trẻo như nắng sớm sau bão lướt qua Vạn Kiếm Đài — không sát khí cuồng nộ, không tiếng nổ điếc tai, nhưng toàn bộ Huyết Sát Cấm Thuật tan biến như sương mai gặp mặt trời. Đại trưởng lão ngã gục mất sạch tu vi, còn mây trời phía đông tách ra thành một con đường ánh sáng bất tận.',
        'Tàn hồn Thanh Liên Kiếm Tôn mỉm cười hóa thành trăm cánh hoa sen xanh tiêu tán giữa trời cao. Mười năm sau, khắp cửu châu không ai không biết danh hiệu Thanh Phong Kiếm Tôn — vị kiếm tu duy nhất từ phế nhân bước lên đỉnh cao nhất của thiên hạ, vẫn giữ nụ cười điềm đạm bên người tri kỷ áo trắng đứng ngắm biển mây.',
      ],
      briefParagraphs: [
        'Nhát kiếm vô cấu “Thanh Phong Phá Vân” hóa giải trọn vẹn huyết sát, mở ra kỷ nguyên mới cho kiếm đạo. Thanh Liên Kiếm Tôn mãn nguyện tiêu tán, còn bạn từ phế nhân bước lên đỉnh cao nhất thiên hạ.',
      ],
      choices: [],
      ending: {
        id: 'kddt_sovereign',
        code: 'TRUE ENDING · 1/4',
        title: 'Kiếm Đạo Độc Tôn',
        subtitle: 'Ngộ ra kiếm đạo của riêng mình, rửa sạch oan khuất và đứng trên đỉnh cửu châu.',
        tier: 'true',
        summary:
          'Bạn giữ trọn Kiếm Tâm thanh khiết giữa sóng gió, cứu phụ thân, thanh trừ phản đồ và kế thừa xứng đáng di chí Thanh Liên Kiếm Tôn.',
      },
    },

    end_free_swordsman: {
      id: 'end_free_swordsman',
      chapter: 5,
      chapterTitle: 'Kết cục · Song Kiếm Tiêu Dao',
      location: 'Giang hồ vạn dặm · Rừng trúc gió xuân',
      paragraphs: [
        'Băng kiếm và Thanh Liên Kiếm giao hòa giữa không trung tạo nên một vòng sáng rực rỡ đánh gục hoàn toàn Đại trưởng lão. Sau khi phụ thân bình an đoàn tụ và Thanh Vân Tông lập lại trật tự, bạn từ chối ngôi vị Thủ tọa mà Chưởng môn trao tặng.',
        'Sáng sớm hôm sau, dưới cổng sơn môn phủ đầy sương trắng, Tô Tuyết Dao đã đứng chờ sẵn với hai bầu rượu trúc diệp thanh. “Hôn ước cũ xé rồi,” nàng khẽ nhướng mày cười nhẹ, “nhưng nếu đi hết giang hồ này, huynh có thiếu một người đồng hành không?” Hai bóng áo xanh và trắng cùng ngự kiếm bay vào biển mây rạng đông.',
      ],
      briefParagraphs: [
        'Cùng Tô Tuyết Dao hợp kiếm dẹp loạn tông môn, bạn từ chối ngôi vị quyền lực để cùng nàng ngự kiếm tiêu dao khắp giang hồ vạn dặm.',
      ],
      choices: [],
      ending: {
        id: 'kddt_wanderer',
        code: 'GOOD ENDING · 2/4',
        title: 'Hiệp Khách Tiêu Dao',
        subtitle: 'Rời bỏ trói buộc tông môn, cùng tri kỷ viết tiếp truyền kỳ giữa trời đất tự do.',
        tier: 'good',
        summary:
          'Bạn nhìn thấu tấm lòng ẩn sau vẻ lạnh lùng của Tô Tuyết Dao và chọn sự tự do của một kiếm khách thực thụ.',
      },
    },

    end_demon_blade: {
      id: 'end_demon_blade',
      chapter: 5,
      chapterTitle: 'Kết cục · Ma Kiếm Phá Thiên',
      location: 'Cô Phong Huyết Nguyệt',
      paragraphs: [
        'Một kiếm chém rách tầng mây đỏ, từ khoảnh khắc đó không còn đệ tử Lâm Thanh Phong của Thanh Vân Tông nữa. Các đại tông môn từng khinh thường bạn nay chỉ cần nghe nhắc tới ba chữ “Thanh Liên Ma Kiếm” đã phải đóng chặt sơn môn.',
        'Đứng trên đỉnh núi cô độc ngắm ánh trăng đỏ rực, sức mạnh trong tay bạn đủ để khuất phục mọi kẻ thù — chỉ có đôi khi nhìn vết nứt mờ trên lưỡi kiếm, bạn mới thoáng nhớ lại giọng cười phóng khoáng của vị lão kiếm tôn năm nào.',
      ],
      briefParagraphs: [
        'Bạn chọn con đường cực đoan của Ma Kiếm để thống trị thiên hạ bằng sức mạnh tuyệt đối — trở thành huyền thoại khiến mọi tông môn kính sợ trên đỉnh cô phong.',
      ],
      choices: [],
      ending: {
        id: 'kddt_demon',
        code: 'SECRET DARK ENDING · 3/4',
        title: 'Ma Kiếm Phá Thiên',
        subtitle: 'Sức mạnh vô song đổi lấy sự cô độc trên đỉnh cao không ai dám chạm tới.',
        tier: 'dark',
        summary:
          'Bạn đã dùng sát khí vạn kiếm nghiền nát mọi âm mưu, tự lập nên quy tắc riêng nhưng cũng rời xa con đường chính đạo ban đầu.',
      },
    },

    end_peaceful_sage: {
      id: 'end_peaceful_sage',
      chapter: 5,
      chapterTitle: 'Kết cục · Trường Sinh Ẩn Thế',
      location: 'Tiểu viện bên suối núi Nam',
      paragraphs: [
        'Trận chiến khép lại trong tiếng chuông ngân dài khắp núi Thanh Vân. Thay vì đuổi theo danh lợi tu tiên bất tận, bạn đón phụ thân về một tiểu viện yên bình dưới chân núi Nam, mỗi sáng pha trà, mỗi chiều múa một đường kiếm chậm rãi giữa rừng thông.',
        'Trăm năm trôi qua, thế gian đổi thay bao triều đại, nhưng trong truyền thuyết của giới kiếm tu vẫn lưu truyền câu chuyện về một vị ẩn sĩ vô danh chỉ cần một cành trúc cũng đủ giữ bình yên cho cả một phương trời.',
      ],
      briefParagraphs: [
        'Sau khi hóa giải kiếp nạn, bạn chọn rời xa tranh đấu, đưa phụ thân về tiểu viện rừng thông sống đời ẩn sĩ thanh thản mà tự tại.',
      ],
      choices: [],
      ending: {
        id: 'kddt_hermit',
        code: 'PEACEFUL ENDING · 4/4',
        title: 'Trường Sinh Ẩn Thế',
        subtitle: 'Rút kiếm vì người thân, thu kiếm để giữ một đời an nhiên.',
        tier: 'good',
        summary:
          'Vượt qua cả hận thù lẫn tham vọng, bạn tìm thấy cảnh giới tĩnh lặng nhất của người cầm kiếm.',
      },
    },
  },
}
