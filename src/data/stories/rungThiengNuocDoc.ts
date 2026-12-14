import type { StoryDefinition } from '../../types/story'

export const rungThiengNuocDoc: StoryDefinition = {
  id: 'rung-thieng-nuoc-doc',
  slug: 'rung-thieng-nuoc-doc',
  title: 'Rừng Thiêng Nước Độc',
  genre: 'Kinh Dị · Sinh Tồn',
  genreSlug: 'kinh-di',
  subgenres: ['Linh Dị', 'Thám Hiểm', 'Sinh Tồn'],
  accentColor: '#e84050',
  glowColor: 'rgba(232, 64, 80, 0.36)',
  coverImage: './covers/rung-thieng-nuoc-doc.jpg',
  protagonist: 'Hà My',
  protagonistAge: '24 tuổi',
  protagonistSummary:
    'Kỹ sư trắc địa sợ ma nhưng cần tiền trả nợ học phí, nhận hợp đồng lương gấp ba vào đo đạc khu rừng nguyên sinh bị dân bản gọi là đất cấm.',
  readCountDisplay: '1.589',
  estimatedMinutes: 14,
  totalEndings: 4,
  hook: 'Người dẫn đường địa phương nhận cọc rồi quay xe ngay bờ suối, chỉ dặn một câu: “Tới suối thì quay lại.” Đội 6 người vẫn vượt qua. Đêm ngày thứ ba bên bếp lửa, bạn đếm có sáu người — nhưng tận bảy cái bóng. Hứa Kiên siết chặt cổ tay bạn: “Đừng đếm lại. Nó biết em đã thấy nó rồi.”',
  synopsis:
    'Hà My, 24 tuổi, kỹ sư trắc địa nổi tiếng sợ ma nhưng ham tiền — chấp nhận hợp đồng khảo sát trả lương gấp ba để xóa sạch khoản nợ sinh viên, đi cùng đội trưởng Hứa Kiên, cựu lính biên phòng trầm lặng và bốn thành viên khác tiến sâu vào vùng lõi rừng nguyên sinh. Người dẫn đường bản địa dừng lại trước con suối cạn, để lại lời cảnh báo lạnh người rồi biến mất. Ngày thứ ba, la bàn quay cuồng, GPS báo tọa độ cách thực tế 400 cây số. Giữa màn sương đỏ mờ đục bên ánh lửa trại, bạn vô tình đếm số bóng đổ trên vách đá: sáu con người, bảy chiếc bóng.',
  openingTip:
    'Đừng hoảng loạn phá vỡ quy luật của rừng thiêng. Quan sát ký hiệu khắc trên cây cổ thụ, giữ vững tinh thần và tìm ra kẻ — hoặc thứ gì — đang đi theo đoàn khảo sát.',
  characters: [
    {
      name: 'Hà My',
      role: 'Bạn nhập vai · Kỹ sư trắc địa',
      tagline: 'Tỉ mỉ với bản đồ và con số, nhưng đêm nay con số 7 lại làm cô lạnh gáy.',
      avatarInitials: 'HM',
      accent: '#e84050',
    },
    {
      name: 'Hứa Kiên',
      role: 'Đội trưởng · Cựu lính biên phòng',
      tagline: 'Ít nói, tay luôn đặt gần dao đi rừng, dường như hiểu quy luật vùng đất này hơn ai hết.',
      avatarInitials: 'HK',
      accent: '#f0c040',
    },
    {
      name: 'Thầy Tùng & 3 đồng đội',
      role: 'Nhóm khảo sát địa chất',
      tagline: 'Trong sáu người ngồi quanh bếp lửa tối nay… liệu có ai đã không còn là mình?',
      avatarInitials: 'ĐK',
      accent: '#60b8f0',
    },
  ],
  stats: [
    {
      key: 'sanity',
      label: 'Tinh thần',
      initial: 75,
      min: 0,
      max: 100,
      color: '#e84050',
    },
    {
      key: 'trust',
      label: 'Tin cậy đồng đội',
      initial: 55,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'clues',
      label: 'Manh mối rừng cấm',
      initial: 20,
      min: 0,
      max: 100,
      color: '#40c8f0',
    },
  ],
  startNodeId: 'ch1_campfire',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết tương tác kinh dị sinh tồn rừng núi Việt Nam "Rừng Thiêng Nước Độc". Nhân vật chính là Hà My (người chơi nhập vai), kỹ sư trắc địa đi cùng cựu lính biên phòng Hứa Kiên và 4 đồng đội bị lạc trong khu rừng nguyên sinh bị nguyền rủa. Không khí ám ảnh, nghẹt thở, mang màu sắc linh dị dân gian rừng núi Việt Nam nhưng vẫn có logic sinh tồn chặt chẽ.',
  nodes: {
    ch1_campfire: {
      id: 'ch1_campfire',
      chapter: 1,
      chapterTitle: 'Bảy chiếc bóng bên bếp lửa',
      location: 'Bờ suối cạn · Vùng lõi rừng cấm (Đêm thứ 3)',
      paragraphs: [
        'Lửa trại nổ lép bép nhưng chẳng xua nổi hơi lạnh ẩm ướt bò từ lòng suối cạn lên cổ áo khoác gió. Màn hình máy GPS trong tay bạn vẫn nhấp nháy tọa độ ở một vùng biển cách đây bốn trăm cây số, còn kim la bàn cứ xoay vòng chậm rãi như đang bị bàn tay vô hình nào đó vặn ngược.',
        'Bạn vô thức đưa mắt lướt qua vòng người đang sưởi ấm: thầy Tùng, anh Quang, bé Linh, kỹ sư Minh, Hứa Kiên và bạn — đủ sáu người. Thế nhưng trên vách rễ đa cổ thụ hắt ánh lửa đỏ cam phía sau lưng đoàn, những cái bóng đen dài ngoằng đổ chồng lên nhau lại có đúng… bảy cái đầu. Cái bóng thứ bảy không hề cử động theo ai cả; cổ nó hơi nghiêng sang một bên, như đang chăm chú nhìn thẳng xuống gáy bạn.',
        'Ngay khi cổ họng bạn nghẹn lại định bật ra tiếng kêu, bàn tay thô ráp, chai sần của Hứa Kiên bất ngờ siết chặt lấy cổ tay bạn. Anh không nhìn vào bóng đen, mắt vẫn dán xuống đống củi đang cháy, giọng trầm đến mức chỉ mình bạn nghe thấy: “Đừng đếm lại. Cũng đừng quay đầu. Nó biết em vừa thấy nó rồi.”',
      ],
      briefParagraphs: [
        'Đêm thứ ba trong rừng cấm. GPS báo sai 400km, la bàn quay cuồng. Quanh bếp lửa có 6 người trong đoàn — nhưng đổ lên vách rễ đa phía sau lại có tận 7 cái bóng. Cái bóng thứ bảy đứng yên, nghiêng đầu nhìn chằm chằm về phía bạn.',
        'Bạn chưa kịp hét lên thì Hứa Kiên đã siết chặt cổ tay, thì thầm không ngoảnh mặt: “Đừng đếm lại. Đừng quay đầu. Nó biết em đã thấy nó rồi.”',
      ],
      choices: [
        {
          id: 'r1_observe',
          text: 'Cố giữ nhịp thở đều, nghe lời Hứa Kiên không quay đầu nhưng liếc góc mắt quan sát xem cái bóng thứ bảy đứng gần ai nhất',
          nextNodeId: 'ch2_shadow_clue',
          effects: { sanity: 5, clues: 25, trust: 10 },
        },
        {
          id: 'r1_flashlight',
          text: 'Bất ngờ bật đèn pin công suất mạnh rọi thẳng vào vách rễ đa phía sau để buộc thứ kia lộ diện trước cả đoàn',
          nextNodeId: 'ch2_flash_chaos',
          effects: { sanity: -15, clues: 20, trust: -5 },
        },
        {
          id: 'r1_whisper',
          text: 'Siết nhẹ lại tay Hứa Kiên ra hiệu hiểu ý, rồi giả vờ kêu lạnh để kéo anh đứng dậy sang bên bờ suối bàn kế hoạch',
          nextNodeId: 'ch2_stream_pact',
          highlight: true,
          effects: { trust: 20, sanity: 10, clues: 10 },
        },
      ],
      customReactions: [
        {
          keywords: ['den', 'soi', 'bat', 'quay lai', 'nhin'],
          response:
            'Bạn không nén nổi nỗi bất an mà quyết định đối diện trực diện với bóng tối phía sau gốc đa cổ thụ.',
          targetNodeId: 'ch2_flash_chaos',
          effects: { sanity: -10, clues: 20 },
        },
        {
          keywords: ['hua kien', 'thi tham', 'hoi', 'suoi', 'im lang'],
          response:
            'Bạn hít sâu nén cơn run, phối hợp nhịp nhàng với ánh mắt cảnh giác của Hứa Kiên để tách khỏi tầm nghe của thứ kỳ dị kia.',
          targetNodeId: 'ch2_stream_pact',
          effects: { trust: 20, sanity: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_shadow_clue',
    },

    ch2_shadow_clue: {
      id: 'ch2_shadow_clue',
      chapter: 2,
      chapterTitle: 'Người không có hơi thở',
      location: 'Vòng lửa trại · Sương đỏ dâng cao',
      paragraphs: [
        'Bạn giả vờ cúi xuống chỉnh lại dây giày, dùng khóe mắt quan sát đường chiếu của ánh lửa. Cái bóng thứ bảy không mọc từ không trung — chân nó nối liền sát rạt phía sau ba lô của kỹ sư Minh. Nhưng điều làm sống lưng bạn lạnh toát còn nằm ở chỗ khác: giữa tiết trời mười hai độ, hơi thở của năm người kia đều phả ra làn khói trắng mỏng, duy chỉ có anh Quang ngồi sát mép tối là miệng khép chặt, hoàn toàn không có chút hơi ấm nào bay ra.',
        'Đúng lúc ấy, một mùi hương trầm mục nát pha lẫn mùi bùn đất ngai ngái tràn qua trại. Đàn côn trùng rừng bỗng tắt bặt tiếng kêu. Thầy Tùng rùng mình khều thêm củi vào bếp: “Lạ thật, từ chiều tới giờ tôi cứ nghe tiếng nước chảy róc rách sau lùm trúc, mà rõ ràng con suối này cạn khô rồi cơ mà?”',
        'Hứa Kiên rút từ túi ngực ra một mẩu dây đỏ đã bạc màu cột quanh cán dao đi rừng, mắt anh lướt qua ba lô của Minh rồi dừng lại trên gương mặt trắng bệch của bạn. “Hà My,” anh nói khẽ khi cả nhóm đang mải nhìn về phía lùm trúc, “trong túi đo đạc của Minh có mang theo thứ gì nhặt được ở miếu đá chiều qua không?”',
      ],
      briefParagraphs: [
        'Bạn giả vờ cúi chỉnh dây giày và phát hiện hai điều rợn người: cái bóng thứ bảy nối sát sau ba lô của Minh, còn anh Quang ngồi mép tối hoàn toàn không phả ra hơi thở trắng giữa đêm lạnh.',
        'Tiếng côn trùng đột ngột im bặt. Hứa Kiên rút dây đỏ quấn cán dao, hạ giọng hỏi bạn: “Chiều qua đi qua miếu đá bỏ hoang, Minh có lén nhặt thứ gì cho vào ba lô không?”',
      ],
      choices: [
        {
          id: 'r2a_check_bag',
          text: 'Nhớ ra chiều qua Minh có nhặt một mảnh chuông đồng gỉ sét gần miếu đá — lập tức báo cho Hứa Kiên để tìm cách lấy lại trả về chỗ cũ',
          nextNodeId: 'ch3_stone_shrine',
          highlight: true,
          effects: { clues: 25, trust: 15 },
        },
        {
          id: 'r2a_test_quang',
          text: 'Đưa cho anh Quang một ca trà gừng nóng để thử xem bàn tay anh ta lạnh đến mức nào và có phải người thật không',
          nextNodeId: 'ch3_false_teammate',
          effects: { sanity: -10, clues: 25, trust: 5 },
        },
        {
          id: 'r2a_bamboo',
          text: 'Đề nghị Hứa Kiên cùng mình kiểm tra tiếng nước chảy sau lùm trúc, vì bản đồ địa hình cho thấy đó là lối thoát duy nhất về hạ nguồn',
          nextNodeId: 'ch3_mist_trail',
          effects: { clues: 15, sanity: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_stone_shrine',
    },

    ch2_flash_chaos: {
      id: 'ch2_flash_chaos',
      chapter: 2,
      chapterTitle: 'Ánh sáng đánh thức rừng đêm',
      location: 'Gốc đa cổ thụ · Rìa khu trại',
      paragraphs: [
        'Tách! Luồng sáng trắng chói lòa của chiếc đèn pin 2000 lumen quét thẳng vào vách rễ đa. Cả đoàn giật bắn mình quay lại. Trên lớp vỏ cây mốc meo chẳng hề có ai đứng đó — chỉ còn lại một dấu bàn tay bùn đỏ còn ướt rượt in ngang tầm mắt, và ngay sát bên dưới là hàng chục dải vải điều đã mục rách treo lủng lẳng mà lúc dựng trại chẳng ai trông thấy.',
        '“Trời ơi, cái gì kia?!” Bé Linh hét lên, làm đổ cả ấm nước sôi xuống bếp lửa. Ngọn lửa bùng lên một cột khói xám dày đặc rồi thu nhỏ lại chỉ còn đám than hồng lập lòe. Trong khoảnh khắc bóng tối ập xuống nửa khu trại, một giọng nói khàn đặc — giống hệt giọng người dẫn đường đã bỏ về từ sáng — vọng ra từ giữa làn sương đỏ: “Ta đã bảo tới suối thì quay lại… sao vẫn còn ở đây?”',
        'Hứa Kiên lập tức giật phắt tay bạn kéo lùi về sát lưng anh, tay còn lại chĩa mũi dao về phía màn sương. “Cả đội đứng dồn lưng vào nhau! Không ai được đáp lời nó!” Anh quay sang bạn, ánh mắt nghiêm khắc nhưng không trách móc: “Hà My, soi đèn xuống mặt đất ngay — xem có mấy đôi dấu chân vừa bước vào trại!”',
      ],
      briefParagraphs: [
        'Ánh đèn pin quét qua gốc đa: chẳng có bóng người nào, chỉ có dấu bàn tay bùn đỏ ướt rượt và những dải vải mục rách mới xuất hiện.',
        'Bé Linh hoảng sợ làm đổ ấm nước khiến lửa trại gần tắt. Từ màn sương đỏ vang lên giọng nói giống hệt người dẫn đường: “Ta đã bảo tới suối thì quay lại…”',
        'Hứa Kiên kéo bạn sát lại, ra lệnh cả đội đứng tựa lưng vào nhau và bảo bạn soi đèn xuống đất đếm dấu chân.',
      ],
      choices: [
        {
          id: 'r2b_footprints',
          text: 'Soi đèn quét quanh vòng trại — phát hiện một chuỗi dấu chân đất nhỏ dẫn thẳng vào lều đồ nghề của kỹ sư Minh',
          nextNodeId: 'ch3_stone_shrine',
          effects: { clues: 30, sanity: -5 },
        },
        {
          id: 'r2b_calm_team',
          text: 'Bật đèn dự phòng thắp sáng lại vòng trại, trấn an bé Linh và thầy Tùng để mọi người không chạy tán loạn vào rừng',
          nextNodeId: 'ch3_false_teammate',
          highlight: true,
          effects: { trust: 25, sanity: 10 },
        },
        {
          id: 'r2b_follow_voice',
          text: 'Dùng máy đo khoảng cách laser bắn về hướng phát ra giọng nói để xác định xem đó là người sống hay âm thanh vọng từ hang đá',
          nextNodeId: 'ch3_mist_trail',
          effects: { clues: 20, sanity: -5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_stone_shrine',
    },

    ch2_stream_pact: {
      id: 'ch2_stream_pact',
      chapter: 2,
      chapterTitle: 'Quy luật của vùng đất cấm',
      location: 'Bờ đá bên lòng suối cạn',
      paragraphs: [
        'Bạn giả vờ run cầm cập kêu lạnh, kéo Hứa Kiên đi về phía thùng giữ nhiệt đặt sát bờ suối để khuất khỏi vòng sáng chính. Vừa đi xa đám lửa chừng năm bước, hơi sương đỏ lạnh ngắt đã táp vào mặt. Hứa Kiên đứng quay lưng ra phía rừng tối, che kín nửa người cho bạn.',
        '“Năm năm trước, đơn vị biên phòng của anh từng vào đây tìm một đoàn lâm tặc mất tích,” anh nói rất nhanh, giọng trầm thấp. “Khu rừng này có khí độc từ mỏ quặng cộng với từ trường lạ làm rối loạn la bàn — nhưng đó chỉ là một nửa. Nửa còn lại là cái miếu cổ trên thượng nguồn. Ai mang bất cứ vật gì ra khỏi ranh giới suối mà chưa xin phép, ‘người giữ rừng’ sẽ đi theo đếm đủ mạng trước khi trời sáng.”',
        'Tim bạn đập thình thịch. Bạn chợt nhớ lại buổi chiều khi cả nhóm nghỉ chân gần ngôi miếu đá đổ nát: kỹ sư Minh cứ khăng khăng nhặt một mảnh chuông đồng khắc hoa văn lạ bỏ vào túi mẫu đất, còn anh Quang thì tách đoàn đi rửa mặt ở vũng nước đọng gần miếu gần mười phút mới quay lại.',
      ],
      briefParagraphs: [
        'Kéo Hứa Kiên ra bờ suối, anh tiết lộ bí mật từ 5 năm trước khi còn là lính biên phòng: rừng này không chỉ có khí độc và từ trường làm nhiễu GPS, mà còn có “người giữ rừng” đi theo bất kỳ ai lấy đồ từ miếu cổ trên thượng nguồn.',
        'Bạn lập tức nhớ ra buổi chiều: Minh đã lén nhặt mảnh chuông đồng ở miếu đá, còn anh Quang thì biến mất gần vũng nước sau miếu suốt mười phút.',
      ],
      choices: [
        {
          id: 'r2c_shrine',
          text: 'Nói ngay chuyện Minh nhặt mảnh chuông đồng và đề nghị cùng Hứa Kiên thuyết phục Minh trả vật về miếu trước nửa đêm',
          nextNodeId: 'ch3_stone_shrine',
          highlight: true,
          effects: { clues: 25, trust: 20 },
        },
        {
          id: 'r2c_quang',
          text: 'Nghi ngờ vũng nước sau miếu đã xảy ra chuyện với anh Quang — quay lại kiểm tra xem anh Quang hiện tại có biểu hiện bất thường không',
          nextNodeId: 'ch3_false_teammate',
          effects: { clues: 25, sanity: -5, trust: 10 },
        },
        {
          id: 'r2c_map',
          text: 'Mở sổ tay địa hình vẽ bằng tay của bạn để tìm đường mòn cũ của đơn vị biên phòng năm xưa mà không cần phụ thuộc GPS',
          nextNodeId: 'ch3_mist_trail',
          effects: { clues: 20, sanity: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_stone_shrine',
    },

    ch3_stone_shrine: {
      id: 'ch3_stone_shrine',
      chapter: 3,
      chapterTitle: 'Chiếc chuông đồng rỉ máu',
      location: 'Lều dụng cụ · Sau đó là đường lên miếu đá',
      paragraphs: [
        'Khi Hứa Kiên nhẹ nhàng nhưng dứt khoát yêu cầu kiểm tra túi mẫu đất, kỹ sư Minh ban đầu còn gân cổ cãi rằng đó chỉ là đồ cổ vô chủ. Nhưng khi mảnh chuông đồng vừa rơi ra khỏi lớp vải bọc, cả đám người đều chết lặng: giữa đêm lạnh buốt, bề mặt đồng xỉn lại rịn ra từng giọt nước đỏ sẫm đặc quánh, và một tiếng ngân cực trầm — *boong* — tự vang lên dù chẳng ai chạm vào quả lắc.',
        'Cùng lúc đó, từ tán cây đa cao vút phía trên, hàng chục chiếc lá khô rơi thẳng đứng như mưa dù không hề có một gợn gió. Bé Linh ôm chặt lấy cánh tay bạn bật khóc. Thầy Tùng mặt cắt không còn giọt máu: “Mang trả lại ngay đi! Không thì cả sáu người không ai ra khỏi đây nổi đâu!”',
        'Màn sương đỏ phía con đường mòn dẫn ngược lên miếu đá cổ giờ đã dày đến mức không thấy quá năm mét. Hứa Kiên buộc chắc đèn pin lên vai áo, nhìn sang bạn: “Đi hai người lên miếu trả chuông nhanh hơn, số còn lại giữ lửa ở trại. Nhưng nếu tách đoàn… anh cần một người giữ vững đầu óc đi cùng, hoặc tất cả cùng đi một lượt.”',
      ],
      briefParagraphs: [
        'Bị ép mở túi mẫu đất, Minh làm rơi mảnh chuông đồng nhặt ở miếu đá. Chiếc chuông rịn ra thứ nước đỏ sẫm và tự ngân lên một tiếng trầm lạnh gáy.',
        'Lá khô đổ xuống như mưa dù trời lặng gió. Cả đoàn hoảng loạn đòi trả chuông về miếu ngay trong đêm. Hứa Kiên nhìn bạn chờ quyết định: chỉ hai người lên miếu hay cả đoàn 6 người cùng đi?',
      ],
      choices: [
        {
          id: 'r3s_all_go',
          text: 'Kiên quyết không tách đoàn: yêu cầu tất cả 6 người buộc dây thừng nối eo nhau, cùng tiến lên miếu đá dưới sự dẫn đầu của Hứa Kiên',
          nextNodeId: 'ch4_shrine_ritual',
          highlight: true,
          effects: { trust: 25, sanity: 10, clues: 15 },
        },
        {
          id: 'r3s_pair',
          text: 'Tình nguyện chỉ hai người bạn và Hứa Kiên đi trả chuông để di chuyển nhanh, dặn mọi người tuyệt đối không bước ra khỏi vòng lửa',
          nextNodeId: 'ch4_shrine_ritual',
          effects: { clues: 25, sanity: -10, trust: 10 },
        },
        {
          id: 'r3s_inspect_bell',
          text: 'Trước khi đi, dùng kính lúp đo đạc soi kỹ dòng chữ khắc trong lòng chuông — nhận ra nó không phải đồ tế thần mà là dấu mốc ranh giới cổ',
          nextNodeId: 'ch4_hidden_cave',
          effects: { clues: 30, sanity: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_shrine_ritual',
    },

    ch3_false_teammate: {
      id: 'ch3_false_teammate',
      chapter: 3,
      chapterTitle: 'Kẻ ngồi chung một bếp lửa',
      location: 'Khu trại chính · Gần nửa đêm',
      paragraphs: [
        'Bạn bưng ca trà gừng nóng hổi tiến đến đưa cho anh Quang: “Anh uống cho ấm bụng, hồi chiều thấy anh xuống suối lâu quá.” Anh Quang ngẩng lên cười — nhưng nụ cười ấy chỉ kéo rộng khóe miệng mà đôi mắt đen kịt vẫn đứng tròng không hề chớp. Khi đầu ngón tay anh chạm vào ca inox, một tiếng *xèo* rất nhỏ khẽ vang lên như đá lạnh chạm sắt nóng.',
        '“Trà… thơm lắm, Hà My,” giọng anh ta hơi bị trễ nhịp nửa giây so với cử động môi. Ngay khoảnh khắc bạn lùi nửa bước làm rơi chiếc đèn pin dự phòng xuống cạnh giày anh ta, luồng sáng hắt từ dưới lên cho thấy ống quần anh Quang ướt sũng bùn đen, và dưới đế giày không hề có một vết bùn mới nào — giống như anh ta chưa từng bước đi trên mặt đất.',
        'Hứa Kiên lập tức lao tới gạt bạn sang một bên, ném một nắm muối hột trộn bột lưu huỳnh chống rắn thẳng vào khoảng không trước mặt “anh Quang”. Một tiếng rít sắc lạnh xé toạc màn đêm! Bóng người kia tan loãng thành làn sương trắng xám, lùi vào sau thân cây — nhưng từ phía khe đá cách trại ba mươi mét bỗng vọng lại tiếng rên yếu ớt của anh Quang thật đang bị kẹt!',
      ],
      briefParagraphs: [
        'Bạn đưa ca trà gừng nóng cho anh Quang. Ngón tay anh lạnh như băng khiến vỏ inox kêu khẽ, giọng nói trễ nhịp so với khẩu hình miệng — đó không phải anh Quang!',
        'Hứa Kiên ném nắm muối trộn lưu huỳnh xua tan bóng sương giả dạng. Đúng lúc ấy, từ khe đá cách trại 30 mét vang lên tiếng kêu cứu yếu ớt của anh Quang thật.',
      ],
      choices: [
        {
          id: 'r3f_rescue',
          text: 'Cùng Hứa Kiên lập tức mang dây và đèn sang khe đá cứu anh Quang thật, đồng thời rắc lưu huỳnh dọc đường để chặn đường quay lại của bóng sương',
          nextNodeId: 'ch4_hidden_cave',
          highlight: true,
          effects: { trust: 30, clues: 20, sanity: 5 },
        },
        {
          id: 'r3f_shrine_first',
          text: 'Nghi ngờ tiếng kêu cứu là cái bẫy thứ hai — bắt cả đoàn kiểm tra lại đồ đạc trước rồi mới tiến về phía miếu đá trên thượng nguồn',
          nextNodeId: 'ch4_shrine_ritual',
          effects: { sanity: 10, clues: 20, trust: -10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_hidden_cave',
    },

    ch3_mist_trail: {
      id: 'ch3_mist_trail',
      chapter: 3,
      chapterTitle: 'Con đường mòn bị xóa trên bản đồ',
      location: 'Lùm trúc đen · Khe đá ngầm',
      paragraphs: [
        'Bạn mở cuốn sổ vẽ đường đồng mức bằng tay — thứ duy nhất không bị từ trường khu rừng làm hỏng — và đối chiếu với hướng dòng nước chảy ngầm sau lùm trúc. Kỳ lạ thay, dòng suối tưởng như đã cạn trên mặt đất thực chất đang chảy luồn qua một khe hang đá vôi ăn thẳng ra phía đông.',
        'Nhưng khi bạn và Hứa Kiên vén đám dây leo bước sâu vào mười bước, ánh đèn pin rọi trúng một tấm bia đá cũ phủ đầy rêu xanh. Trên bia khắc sơ đồ cổ của bản làng vùng cao từ trăm năm trước cùng một lời răn bằng chữ Nôm và chữ Quốc ngữ cũ: “Đất khí độc ẩn hang sâu, đêm sương đỏ chớ gọi tên người, qua suối phải dập chuông xin đường.”',
        'Chưa kịp chụp lại tấm bia, từ bên trong khe hang bỗng có tiếng ai đó gõ đều đặn ba nhịp vào vách đá — đúng nhịp mã Morse cầu cứu mà lính biên phòng hay dùng. Mắt Hứa Kiên lập tức sắc lại: “Trong hang có người sống… hoặc có thứ gì đó đã học được tín hiệu của đơn vị anh năm xưa.”',
      ],
      briefParagraphs: [
        'Đối chiếu sổ tay địa hình bằng tay, bạn phát hiện dòng suối chảy ngầm qua khe hang đá vôi dẫn ra phía đông. Trước cửa hang là tấm bia cổ cảnh báo khí độc, sương đỏ và quy tắc gõ chuông xin đường.',
        'Bất ngờ từ sâu trong hang vang ra 3 nhịp gõ mã Morse cầu cứu — đúng mật hiệu của đơn vị Hứa Kiên năm xưa.',
      ],
      choices: [
        {
          id: 'r3m_enter_cave',
          text: 'Bịt khăn ẩm chống khí độc, cùng Hứa Kiên tiến vào khe hang kiểm tra nguồn phát tín hiệu Morse và tìm lối thông ra bìa rừng',
          nextNodeId: 'ch4_hidden_cave',
          highlight: true,
          effects: { clues: 30, sanity: 5, trust: 15 },
        },
        {
          id: 'r3m_back_shrine',
          text: 'Ghi nhớ quy tắc “dập chuông xin đường” trên bia đá, quay gấp về trại lấy mảnh chuông của Minh đưa lên miếu cổ trước khi sương đỏ tràn ngập',
          nextNodeId: 'ch4_shrine_ritual',
          effects: { clues: 25, trust: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_hidden_cave',
    },

    ch4_shrine_ritual: {
      id: 'ch4_shrine_ritual',
      chapter: 4,
      chapterTitle: 'Ngôi miếu đá giữa màn sương đỏ',
      location: 'Miếu đá cổ · Thượng nguồn suối cạn (2 giờ sáng)',
      paragraphs: [
        'Mười lăm phút leo dốc trong làn sương đỏ đặc quánh tưởng dài như cả thế kỷ. Trước mặt các bạn hiện ra ngôi miếu đá rêu phong nằm gọn giữa lòng gốc đa ngàn năm tuổi. Ba nén hương lạnh ngắt cắm trên bát đá từ bao giờ bất chợt tự bén đốm lửa đỏ li ti khi các bạn bước qua bậc thềm.',
        'Xung quanh gốc cây, ít nhất năm cái bóng đen cao gầy lặng lẽ đứng thành vòng tròn ngoài tầm đèn pin — không lao vào tấn công, nhưng cũng chặn kín mọi ngả quay xuống. Đỉnh miếu có một hốc đá hình tròn vừa khít kích thước mảnh chuông đồng trong tay bạn. Hơi khí lạnh từ khe đá bên dưới bốc lên làm đầu óc bạn hơi choáng váng, tai ù đi như nghe hàng trăm giọng thì thầm gọi đúng tên mình: “Hà My… ở lại đếm tiếp đi…”',
        'Hứa Kiên siết chặt vai bạn để kéo bạn thoát khỏi cơn thôi miên, giọng anh vang rõ át cả tiếng gió rừng: “Nhìn vào mắt anh! Đừng đáp lời chúng. Đặt chuông lại, hay giữ lấy nó để phá vòng vây — em chọn đi, anh theo em!”',
      ],
      briefParagraphs: [
        'Các bạn lên tới ngôi miếu đá cổ dưới gốc đa ngàn năm. Nhang lạnh tự bén đốm lửa đỏ; năm cái bóng đen vây kín ngoài tầm đèn pin, thì thầm gọi đúng tên bạn giữa làn khí độc gây ảo giác.',
        'Hứa Kiên siết vai kéo bạn tỉnh táo lại: trên bàn đá có hốc tròn vừa khít mảnh chuông đồng. Đặt trả theo lệ cổ, hay hành động khác?',
      ],
      choices: [
        {
          id: 'r4s_respect',
          text: 'Hít sâu giữ tỉnh táo, đặt mảnh chuông ngay ngắn vào hốc đá, khẽ gõ ba tiếng xin đường rồi dẫn cả đoàn lùi ra không ngoảnh đầu',
          nextNodeId: 'ch5_dawn_gate',
          highlight: true,
          effects: { sanity: 15, trust: 20, clues: 15 },
        },
        {
          id: 'r4s_pact_forest',
          text: 'Đọc thành tiếng lời hứa bảo vệ khu rừng nguyên sinh khỏi dự án khai thác, chấp nhận lắng nghe điều linh hồn rừng muốn gửi gắm',
          nextNodeId: 'end_guardian_oath',
          requires: { stat: 'clues', min: 70 },
          lockedHint: 'Cần Manh mối rừng cấm ≥ 70 để hiểu tiếng nói của rừng',
        },
        {
          id: 'r4s_turn_back',
          text: 'Hoảng loạn ném mảnh chuông xuống sân miếu và quay đầu chạy bán sống bán chết về phía tiếng gọi quen thuộc trong sương',
          nextNodeId: 'end_seventh_shadow',
          effects: { sanity: -30 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_dawn_gate',
    },

    ch4_hidden_cave: {
      id: 'ch4_hidden_cave',
      chapter: 4,
      chapterTitle: 'Sự thật dưới lòng đất',
      location: 'Khe hang đá vôi · Suối ngầm hướng Đông',
      paragraphs: [
        'Trong khe hang đá vôi tránh gió, các bạn tìm thấy anh Quang thật đang ngất lịm bên cạnh một bộ ba lô cũ sờn của biên phòng từ năm năm trước — cùng chiếc máy phát sóng ngắn đã hết pin. Hóa ra ở đáy thung lũng này tồn tại một túi khí mê-tan và lưu huỳnh thoát ra từ mạch địa chất mỗi khi sương đêm xuống thấp, gây ảo giác thính giác cực mạnh, kết hợp cùng từ trường quặng sắt làm tê liệt toàn bộ thiết bị điện tử.',
        'Nhưng không phải tất cả đều là ảo giác. Trên vách hang ẩm ướt, dòng nhật ký cuối cùng của người đội trưởng tiền nhiệm Hứa Kiên ghi rõ: “Kẻ gian khai thác gỗ lậu từng bị chôn vùi dưới suối năm 98. Nếu sương đỏ dâng mà thấy bóng dư, tuyệt đối không gọi tên ai — cứ theo mạch nước ngầm hướng Đông sẽ ra trạm kiểm lâm trước bình minh.”',
        'Anh Quang dần tỉnh lại khi được Hứa Kiên sơ cứu bằng bình oxy y tế mini. Nhưng bên ngoài cửa hang, màn sương đỏ đang bắt đầu cuộn vào từng đợt dày đặc như có ý thức, và ánh đèn pin chỉ còn vạch đỏ cuối cùng.',
      ],
      briefParagraphs: [
        'Bạn cứu được anh Quang thật trong khe hang đá vôi và tìm thấy nhật ký của đội biên phòng 5 năm trước: khí độc địa chất gây ảo giác kết hợp cùng lời nguyền vùng suối cấm.',
        'Nhật ký chỉ rõ lối thoát duy nhất trước bình minh: men theo dòng suối ngầm hướng Đông ra trạm kiểm lâm — và tuyệt đối không gọi tên ai khi sương đỏ cuộn tới.',
      ],
      choices: [
        {
          id: 'r4c_lead_out',
          text: 'Dùng bản đồ đồng mức viết tay của bạn dẫn cả 6 người lội dọc suối ngầm hướng Đông, buộc khăn ướt che mũi và tuyệt đối giữ im lặng',
          nextNodeId: 'ch5_dawn_gate',
          highlight: true,
          effects: { clues: 20, trust: 25, sanity: 15 },
        },
        {
          id: 'r4c_oath',
          text: 'Trước khi rời hang, bạn chụp lại bằng chứng túi khí độc và tấm bia cổ — thề sẽ công bố báo cáo cấm tuyệt đối việc phá rừng khai thác nơi này',
          nextNodeId: 'end_guardian_oath',
          requires: { stat: 'clues', min: 70 },
          lockedHint: 'Cần Manh mối rừng cấm ≥ 70 để mở khóa kết cục Ẩn',
        },
        {
          id: 'r4c_panic_call',
          text: 'Khi đèn pin vụt tắt trong bóng tối hang sâu, bạn hoảng hốt gọi to tên Hứa Kiên và các đồng đội để điểm danh',
          nextNodeId: 'end_lost_mist',
          effects: { sanity: -30 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_dawn_gate',
    },

    ch5_dawn_gate: {
      id: 'ch5_dawn_gate',
      chapter: 5,
      chapterTitle: 'Ranh giới trước bình minh',
      location: 'Cửa rừng hướng Đông · 5 giờ 15 sáng',
      paragraphs: [
        'Bốn tiếng đồng hồ lê bước qua dòng nước lạnh buốt và những triền đá trơn trượt như vắt kiệt chút sức lực cuối cùng của bạn. Sương đỏ phía sau vẫn bám sát gót chân cả đoàn, thi thoảng lại vang lên tiếng gọi tên ngọt xớt hệt giọng người thân, chỉ chờ một người mềm lòng quay đầu lại.',
        'Hứa Kiên đi cuối hàng bọc hậu, vai anh thấm ướt sương đêm nhưng bước chân vẫn vững như tảng đá. Đến đúng lúc pin đèn cạn sạch, một vệt sáng xanh xám của rạng đông bỗng rạch ngang tán lá phía trước! Mùi nhựa thông tươi mới ùa tới, thổi bay thứ mùi bùn ngai ngái ám ảnh suốt ba đêm liền. Máy GPS trên cổ tay bạn kêu *bíp* một tiếng giòn tan — tín hiệu vệ tinh đã trở lại.',
        'Nhưng đúng ở ranh giới bước ra khỏi con suối cạn, sương phía sau chợt lắng xuống lạ thường. Bạn cảm thấy một ánh nhìn trầm mặc, không còn sát khí, dõi theo bước chân cuối cùng của đoàn khảo sát.',
      ],
      briefParagraphs: [
        'Sau nhiều giờ giữ vững quy luật không quay đầu, vệt sáng rạng đông cuối cùng cũng hiện ra qua tán rừng. Mùi sương độc tan biến, GPS kêu bíp báo có sóng trở lại.',
        'Ngay tại ranh giới bờ suối cuối cùng, màn sương phía sau bỗng tĩnh lặng đến kỳ lạ như đang chờ bước chân cuối cùng của bạn.',
      ],
      choices: [
        {
          id: 'r5_sunrise',
          text: 'Nắm chặt tay Hứa Kiên bước dứt khoát qua bờ suối đón ánh bình minh, đưa cả 6 thành viên trở về trạm kiểm lâm an toàn',
          nextNodeId: 'end_true_survival',
          highlight: true,
        },
        {
          id: 'r5_turn_once',
          text: 'Dù đã sát ánh mặt trời, sự tò mò vẫn khiến bạn ngoái cổ nhìn lại xem cái bóng thứ bảy trông thực sự ra sao',
          nextNodeId: 'end_seventh_shadow',
        },
      ],
      defaultCustomTargetNodeId: 'end_true_survival',
    },

    end_true_survival: {
      id: 'end_true_survival',
      chapter: 6,
      chapterTitle: 'Kết cục · Bình minh ngoài rừng cấm',
      location: 'Trạm Kiểm lâm số 4 · 6 giờ sáng',
      paragraphs: [
        'Ánh nắng đầu tiên của buổi sáng chiếu rực lên sáu chiếc bóng gọn ghẽ đổ dài trên nền sân đất của trạm kiểm lâm — lần này, bạn cẩn thận đếm lại: đúng sáu người, đúng sáu chiếc bóng. Bé Linh òa khóc ôm chầm lấy thầy Tùng, còn bạn ngồi bệt xuống bậc thềm gỗ, tay vẫn còn run nhưng lòng nhẹ bẫng như vừa sống lại lần thứ hai.',
        'Hứa Kiên đưa cho bạn một ly cà phê đen nóng hổi, trên gò má rám nắng thoáng hiện một nụ cười hiếm hoi: “Kỹ sư sợ ma mà gan phết đấy. Lần sau có hợp đồng lương gấp ba nữa, nhớ rủ anh đi cùng — để anh đếm bóng hộ cho.” Bạn bật cười giữa nắng sớm, quyết định nộp lại báo cáo khuyến nghị đóng cửa vĩnh viễn vùng lõi rừng thiêng.',
      ],
      briefParagraphs: [
        'Nắng sáng rọi xuống trạm kiểm lâm: sáu con người, đúng sáu chiếc bóng. Cả đoàn sống sót trở về nguyên vẹn.',
        'Hứa Kiên đưa bạn ly cà phê nóng, cười khẽ: “Kỹ sư sợ ma mà gan phết đấy. Lần sau có hợp đồng nào nữa nhớ rủ anh đi cùng để anh đếm bóng hộ cho.”',
      ],
      choices: [],
      ending: {
        id: 'rtnd_true_survival',
        code: 'TRUE SURVIVAL · 1/4',
        title: 'Bình Minh Ngoài Rừng Cấm',
        subtitle: 'Cả 6 thành viên sống sót nguyên vẹn và thoát khỏi vòng vây sương đỏ.',
        tier: 'true',
        summary:
          'Nhờ giữ vững tinh thần, phối hợp ăn ý cùng Hứa Kiên và tôn trọng quy luật rừng sâu, bạn đã đưa toàn đội trở về dưới ánh mặt trời.',
      },
    },

    end_guardian_oath: {
      id: 'end_guardian_oath',
      chapter: 6,
      chapterTitle: 'Kết cục · Lời thề giữ rừng',
      location: 'Miếu đá cổ · Sương tan',
      paragraphs: [
        'Khi lời cam kết bảo vệ nguyên vẹn khu rừng thiêng vừa dứt khỏi môi bạn, làn sương đỏ rờn rợn bỗng rút đi nhanh như thủy triều. Năm cái bóng đen quanh gốc đa cổ thụ khẽ cúi đầu rồi tan biến vào ánh trăng bạc. Tiếng suối cạn tưởng như đã chết bỗng róc rách trong vắt trở lại, chỉ ra một con đường mòn bằng phẳng thẳng hướng bình minh.',
        'Một tháng sau, bản báo cáo địa chất kèm tài liệu di sản sinh thái của bạn khiến dự án san lấp rừng bị đình chỉ vĩnh viễn; khu vực này được đưa vào danh sách khu bảo tồn nghiêm ngặt. Đêm nào trời trở gió, bạn vẫn nhớ ánh mắt Hứa Kiên lúc cùng bạn quay đầu nhìn dãy núi xanh thẫm từ xa — có những vùng đất không thù ghét con người, chúng chỉ chờ người biết lắng nghe.',
      ],
      briefParagraphs: [
        'Lời thề bảo vệ khu rừng khiến màn sương đỏ rút sạch và con đường mòn hướng về bình minh tự mở ra trước mắt cả đoàn.',
        'Nhờ báo cáo của bạn, dự án phá rừng bị đình chỉ vĩnh viễn và khu rừng trở thành khu bảo tồn nghiêm ngặt.',
      ],
      choices: [],
      ending: {
        id: 'rtnd_guardian_oath',
        code: 'SECRET ENDING · 2/4',
        title: 'Lời Thề Giữ Rừng',
        subtitle: 'Hóa giải oán niệm trăm năm và bảo vệ trọn vẹn khu rừng nguyên sinh.',
        tier: 'secret',
        summary:
          'Bạn đã ghép đủ manh mối của rừng cấm, hiểu được thông điệp phía sau lời nguyền và chọn bảo vệ thiên nhiên thay vì khuất phục trước nỗi sợ.',
      },
    },

    end_seventh_shadow: {
      id: 'end_seventh_shadow',
      chapter: 6,
      chapterTitle: 'Kết cục · Người thứ bảy',
      location: 'Bờ suối cạn · Không còn ai đếm nữa',
      paragraphs: [
        'Đúng một khoảnh khắc bạn quay đầu lại, luồng gió lạnh buốt từ lòng suối thổi thẳng vào đồng tử. Giữa màn sương đỏ, cái bóng thứ bảy không hề đáng sợ hay gớm ghiếc — nó mang chính gương mặt của bạn, mặc đúng chiếc áo khoác trắc địa màu rêu, đang mỉm cười vẫy tay.',
        'Sáng hôm sau, trạm kiểm lâm đón một đoàn khảo sát trở ra từ bìa rừng. Hứa Kiên cau mày điểm danh từng người: thầy Tùng, Quang, Linh, Minh, và Hà My đang đứng mỉm cười rất ngoan ngay bên cạnh anh. Mọi thứ đều bình thường — chỉ trừ một chi tiết nhỏ mà mãi về sau anh mới nhận ra: lúc nắng đứng bóng trên sân trạm, dưới chân cô kỹ sư trẻ hoàn toàn không có bóng đổ.',
      ],
      briefParagraphs: [
        'Khoảnh khắc bạn ngoái đầu lại, cái bóng thứ bảy lộ diện với chính gương mặt bạn đang mỉm cười.',
        'Sáng hôm sau, cả 6 người đều ra tới trạm kiểm lâm — chỉ trừ việc dưới nắng đứng bóng, dưới chân Hà My không hề có bóng đổ.',
      ],
      choices: [],
      ending: {
        id: 'rtnd_seventh_shadow',
        code: 'HORROR ENDING · 3/4',
        title: 'Người Thứ Bảy',
        subtitle: 'Cú twist rợn người khi bạn phá vỡ quy luật cuối cùng trước bình minh.',
        tier: 'dark',
        summary:
          'Rừng thiêng chưa từng thiếu người — nó chỉ luôn chờ một kẻ ngoảnh đầu lại để đổi chỗ.',
      },
    },

    end_lost_mist: {
      id: 'end_lost_mist',
      chapter: 6,
      chapterTitle: 'Kết cục · Vọng giữa sương mù',
      location: 'Vòng lặp thung lũng sương đỏ',
      paragraphs: [
        'Tiếng gọi tên của bạn dội vào vách hang đá vôi, vang lên một lần, hai lần… rồi bỗng có tới bảy giọng nói khác nhau đồng loạt đáp lại từ khắp các ngách tối: “Ơi, Hà My, anh ở đây này!”',
        'Khi đèn pin nhấp nháy sáng lại lần cuối, đường mòn hướng Đông đã biến mất hoàn toàn; trước mặt bạn lại là gốc đa ngàn năm và đống lửa trại đang cháy leo lét. Trên mặt đất vẫn là chiếc máy GPS nhấp nháy tọa độ cách đây 400 cây số. Một vòng đêm mới vừa bắt đầu lại từ đầu.',
      ],
      briefParagraphs: [
        'Tiếng gọi tên của bạn trong hang sâu bị bảy giọng nói giống hệt nhau vọng lại từ bóng tối. Đường ra biến mất — trước mắt bạn lại hiện ra gốc đa cổ thụ và đêm thứ ba lặp lại không hồi kết.',
      ],
      choices: [],
      ending: {
        id: 'rtnd_lost_mist',
        code: 'DARK ENDING · 4/4',
        title: 'Lạc Giữa Sương Mù',
        subtitle: 'Phá vỡ điều cấm kỵ khiến cả đoàn mắc kẹt trong vòng lặp rừng thiêng.',
        tier: 'dark',
        summary:
          'Gọi tên giữa sương đỏ đã đánh thức vòng lặp địa giới. Hãy thử quay lại nhánh trước và giữ vững quy luật của tấm bia cổ.',
      },
    },
  },
}
