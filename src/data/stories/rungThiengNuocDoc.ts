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
  estimatedMinutes: 42,
  totalEndings: 6,
  hook: 'Người dẫn đường địa phương nhận cọc rồi quay xe ngay bờ suối, chỉ dặn một câu: “Tới suối thì quay lại.” Đội 6 người vẫn vượt qua. Đêm ngày thứ ba bên bếp lửa, bạn đếm có sáu người — nhưng tận bảy cái bóng. Hứa Kiên siết chặt cổ tay bạn: “Đừng đếm lại. Nó biết em đã thấy nó rồi.”',
  synopsis:
    'Hà My, 24 tuổi, kỹ sư trắc địa nổi tiếng sợ ma nhưng mang món nợ học phí chồng chất — chấp nhận hợp đồng khảo sát trả lương gấp ba để tiến sâu vào vùng lõi rừng nguyên sinh cùng đội trưởng Hứa Kiên, cựu lính biên phòng trầm lặng, và bốn đồng đội địa chất. Người dẫn đường bản địa dừng lại trước con suối cạn, bỏ lại lời cảnh báo lạnh gáy rồi biến mất giữa sương chiều. Ngày thứ ba, la bàn quay cuồng, GPS báo tọa độ cách thực tế bốn trăm cây số. Giữa màn sương đỏ mờ đục bên ánh lửa trại, bạn vô tình đếm số bóng đổ trên vách rễ đa: sáu con người, bảy chiếc bóng — mở đầu cho một đêm sinh tồn kinh hoàng hé lộ cả lời nguyền trăm năm lẫn âm mưu bẩn thỉu ẩn sau chuyến khảo sát.',
  openingTip:
    'Đừng hoảng loạn phá vỡ quy luật của rừng thiêng. Quan sát ký hiệu khắc trên bia đá cổ, lắng nghe Hứa Kiên, bảo vệ tinh thần đồng đội và ghép nối cả manh mối khoa học lẫn linh dị để tìm lối sống sót trước bình minh.',
  characters: [
    {
      name: 'Hà My',
      role: 'Bạn nhập vai · Kỹ sư trắc địa',
      tagline: 'Tỉ mỉ với bản đồ đường đồng mức và con số, nhưng đêm nay con số 7 lại làm cô lạnh gáy.',
      avatarInitials: 'HM',
      accent: '#e84050',
    },
    {
      name: 'Hứa Kiên',
      role: 'Đội trưởng · Cựu lính biên phòng',
      tagline: 'Ít nói, tay luôn đặt gần cán dao đi rừng, dường như từng đối mặt với bí mật vùng đất này năm năm trước.',
      avatarInitials: 'HK',
      accent: '#f0c040',
    },
    {
      name: 'Thầy Tùng & 3 đồng đội',
      role: 'Nhóm khảo sát địa chất',
      tagline: 'Giữa anh Quang trầm tính, bé Linh non nớt, kỹ sư Minh hay cằn nhằn và thầy Tùng kín kẽ… ai mới là người không còn là mình?',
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
    'Bạn là người dẫn truyện cho tiểu thuyết tương tác kinh dị sinh tồn rừng núi Việt Nam "Rừng Thiêng Nước Độc". Nhân vật chính là Hà My (người chơi nhập vai), kỹ sư trắc địa đi cùng cựu lính biên phòng Hứa Kiên và 4 đồng đội bị lạc trong khu rừng nguyên sinh bị nguyền rủa. Không khí ám ảnh, nghẹt thở, mang màu sắc linh dị dân gian rừng núi Việt Nam kết hợp logic địa chất sinh tồn và âm mưu phá rừng trái phép.',
  nodes: {
    ch1_campfire: {
      id: 'ch1_campfire',
      chapter: 1,
      chapterTitle: 'Bảy chiếc bóng bên bếp lửa',
      location: 'Bờ suối cạn · Vùng lõi rừng cấm (Đêm thứ 3 · 21:15)',
      paragraphs: [
        'Lửa trại nổ lép bép nhưng chẳng xua nổi luồng hơi lạnh ẩm ướt bò từ lòng suối cạn lên tận cổ áo khoác gió. Không khí vùng lõi rừng nguyên sinh đêm thứ ba đặc quánh một mùi bùn ngai ngái xen lẫn hương trầm mục nát không rõ bay từ đâu tới. Trên cổ tay bạn, màn hình chiếc GPS chuyên dụng vẫn nhấp nháy tọa độ của một vùng biển hoang cách đây đúng bốn trăm cây số, còn kim la bàn đặt trên cuốn sổ đo đạc cứ xoay vòng chậm rãi như bị một bàn tay vô hình vặn ngược chiều kim đồng hồ.',
        'Bạn siết chặt cốc nước ấm, thoáng rùng mình nhớ lại gương mặt tái mét của ông Lùng — người dẫn đường bản địa đã nhận đủ tiền cọc nhưng nhất quyết quay đầu xe ngay trước bờ suối cạn chiều hôm kia. Ông ta chẳng thèm đếm lại xấp tiền, chỉ bỏ lại một câu rờn rợn trước khi khuất sau tán dương xỉ: “Tới suối thì quay lại. Đất sau suối không có phần cho người sống.” Thế mà vì khoản thù lao gấp ba đủ xóa sạch món nợ học phí, bạn vẫn bước qua con suối đá khô khốc ấy cùng cả đoàn.',
        'Đám lửa bùng lên khi thầy Tùng quăng thêm một nhánh củi mục, hắt thứ ánh sáng đỏ cam chập chờn lên vách rễ đa cổ thụ cao vút phía sau khu trại. Theo thói quen nghề nghiệp của một kỹ sư trắc địa luôn kiểm soát mọi con số, mắt bạn vô thức lướt qua vòng người đang ngồi sưởi ấm: thầy Tùng ôm chặt cặp da bên trái, bé Linh co ro sát vai kỹ sư Minh, anh Quang ngồi lùi gần mép tối, Hứa Kiên ngồi bên phải bạn, cộng thêm chính bạn — tròn trĩnh sáu con người.',
        'Nhưng khi ánh mắt bạn trượt lên bức tường rễ đa sần sùi phía sau lưng đoàn, nhịp tim trong lồng ngực bỗng hẫng đi một nhịp lạnh buốt. Trên nền vỏ cây mốc meo hắt ánh lửa, những chiếc bóng đen dài ngoằng đổ chồng lên nhau lại có đúng… bảy cái đầu. Sáu cái bóng đầu tiên đung đưa theo cử động vai của từng người khi họ đưa tay hơ lửa; duy chỉ có cái bóng thứ bảy đứng thẳng đơ như đóng đinh, chiếc cổ gầy khẳng hơi nghiêng sang một bên, như đang chăm chú nhìn thẳng xuống gáy bạn từ khoảng tối sau gốc cây.',
        'Cổ họng bạn nghẹn cứng, hai hàm răng suýt va vào nhau bật ra tiếng hét thì bàn tay thô ráp, chai sần của Hứa Kiên bất ngờ trượt sang siết chặt lấy cổ tay bạn. Bàn tay cựu lính biên phòng nóng ấm nhưng mang sức ép rắn như thép nguội. Anh không hề ngoảnh lại, ánh mắt vẫn bình thản dán xuống đống củi đang cháy rực, giọng trầm khàn hạ thấp đến mức chỉ lọt vào tai bạn giữa tiếng củi nổ: “Đừng đếm lại. Cũng đừng quay đầu. Nó biết em vừa thấy nó rồi.”',
      ],
      briefParagraphs: [
        'Đêm thứ ba trong vùng lõi rừng cấm. GPS báo sai 400km, la bàn quay cuồng, còn câu dặn “Tới suối thì quay lại” của người dẫn đường cứ văng vẳng bên tai bạn. Quanh bếp lửa có đúng sáu thành viên trong đoàn — nhưng hắt lên vách rễ đa phía sau lại có tận bảy cái bóng đen.',
        'Cái bóng thứ bảy không hề cử động theo ai, chỉ nghiêng cổ nhìn chằm chằm xuống gáy bạn. Chưa kịp bật ra tiếng kêu, Hứa Kiên đã siết chặt cổ tay bạn, mắt vẫn dán xuống đống củi, thì thầm lạnh gáy: “Đừng đếm lại. Cũng đừng quay đầu. Nó biết em vừa thấy nó rồi.”',
      ],
      choices: [
        {
          id: 'r1_observe',
          text: 'Cố ép nhịp thở đều lại, nghe lời Hứa Kiên không quay đầu nhưng cúi xuống giả vờ buộc dây giày để liếc góc mắt quan sát hơi thở và vị trí cái bóng thứ bảy',
          nextNodeId: 'ch2_shadow_clue',
          effects: { sanity: 5, clues: 8, trust: 0 },
        },
        {
          id: 'r1_flashlight',
          text: 'Không chịu nổi cảm giác bị theo dõi sau lưng — bất ngờ rút đèn pin 2000 lumen rọi thẳng vào vách rễ đa để buộc thứ kia lộ diện trước cả đoàn',
          nextNodeId: 'ch2_flash_chaos',
          effects: { sanity: -12, clues: 6, trust: -8 },
        },
        {
          id: 'r1_whisper',
          text: 'Siết nhẹ ngón tay Hứa Kiên ra hiệu đã hiểu, rồi giả vờ kêu lạnh để kéo anh đứng dậy sang bên bờ suối lấy nước bàn riêng',
          nextNodeId: 'ch2_stream_pact',
          highlight: true,
          effects: { trust: 8, sanity: 5, clues: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['den', 'soi', 'bat', 'quay lai', 'nhin', 'chieu'],
          response:
            'Nỗi bất an nghẹt thở lấn át mọi lời cảnh báo — bạn bật phắt nguồn sáng mạnh nhất trong tay, ép bóng tối sau gốc đa phải lộ nguyên hình.',
          targetNodeId: 'ch2_flash_chaos',
          effects: { sanity: -8, clues: 10 },
        },
        {
          keywords: ['hua kien', 'thi tham', 'hoi', 'suoi', 'keo', 'ban bac'],
          response:
            'Bạn hít sâu nén cơn run, bấm nhẹ lòng bàn tay Hứa Kiên rồi mượn cớ ra bờ suối để tách khỏi tầm nghe của thứ kỳ dị sau lưng.',
          targetNodeId: 'ch2_stream_pact',
          effects: { trust: 10, sanity: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_shadow_clue',
      defaultCustomReaction:
        'Bạn cố giữ vẻ mặt tự nhiên nhất có thể, không ngoái đầu lại mà âm thầm dùng kỹ năng quan sát của dân trắc địa để dò xét từng chi tiết bất thường quanh bếp lửa.',
    },

    ch2_shadow_clue: {
      id: 'ch2_shadow_clue',
      chapter: 2,
      chapterTitle: 'Người không có hơi thở',
      location: 'Vòng lửa trại · Sương đỏ dâng cao (21:25)',
      paragraphs: [
        'Bạn cắn nhẹ đầu lưỡi để vị tanh nhè nhẹ kéo đầu óc khỏi cơn hoảng loạn, rồi thong thả cúi người xuống giả vờ thắt lại dây đôi giày đi rừng bám đầy bùn khô. Mượn góc nghiêng của mũ áo khoác, mắt bạn cẩn thận lần theo góc chiếu hình học của ngọn lửa lên bức vách rễ đa. Cái bóng thứ bảy không hề mọc vu vơ giữa khoảng không — phần chân mảnh khảnh của nó nối sát rạt vào chiếc ba lô mẫu địa chất căng phồng đặt ngay sau lưng kỹ sư Minh.',
        'Nhưng thứ thực sự khiến sống lưng bạn đóng băng lại nằm cách đó hai bước chân. Giữa tiết trời vùng núi cao hạ xuống mười hai độ, cứ mỗi lần thầy Tùng cằn nhằn hay bé Linh hít mũi, một làn khói trắng mỏng lập tức phả ra từ miệng họ rồi tan vào đêm lạnh. Duy chỉ có anh Quang ngồi co gối sát mép tối bên kia bếp lửa là hoàn toàn bất động: miệng anh ta khép hờ, lồng ngực hầu như không phập phồng, và giữa luồng khí buốt giá ấy tuyệt nhiên không có lấy một vệt hơi thở trắng nào thoát ra.',
        'Đúng khoảnh khắc tim bạn đập loạn trong lồng ngực, bản hợp xướng râm ran của dế và ếch nhái ngoài bờ suối đột ngột tắt bặt như thể ai đó vừa bấm nút ngắt âm thanh của cả khu rừng. Một làn sương mỏng mang sắc đỏ gạch lạ lùng bắt đầu trườn qua những tảng đá cuội, tràn vào sát mép lều bạt. Thầy Tùng rùng mình kéo khóa áo lên tận cằm, khều mạnh đống củi: “Quái lạ… từ chiều tới giờ tôi cứ nghe tiếng nước chảy róc rách sau lùm trúc đen kia, mà rõ ràng con suối này cạn trơ đáy rồi cơ mà?”',
        'Kỹ sư Minh cười gượng nhưng tay lại vô thức kéo chiếc ba lô mẫu đất nhích sát vào đùi mình hơn: “Chắc gió lùa qua khe đá thôi thầy, vùng núi đá vôi chỗ nào chẳng vọng tiếng kiểu đó.” Bé Linh co rúm người, thì thầm hỏi xem sáng mai cả đoàn có thể đo nốt mốc cuối rồi rút ra ngay được không. Chỉ riêng anh Quang vẫn không góp một lời nào; ánh lửa hắt lên cặp kính cận của anh ta lóe lên hai mảng sáng trắng đục che kín cả con ngươi.',
        'Hứa Kiên chậm rãi rút từ túi áo ngực ra một mẩu dây dù màu đỏ đã bạc phếch vì mưa nắng, từng vòng quấn gọn quanh cán con dao đi rừng lưỡi đen. Đôi mắt sắc lẹm của anh lướt rất nhanh qua chiếc ba lô của Minh, dừng nửa giây trên đôi vai cứng đờ của anh Quang rồi quay sang bắt lấy ánh nhìn trắng bệch của bạn. Lợi dụng lúc cả nhóm đang mải hướng mắt về phía lùm trúc đen, anh ghé sát thì thầm: “Hà My, em có tinh mắt không — chiều qua lúc nghỉ chân ngang ngôi miếu đá đổ nát, Minh có lén nhặt thứ gì cho vào túi mẫu đất không?”',
      ],
      briefParagraphs: [
        'Giả vờ buộc dây giày, bạn phát hiện hai chi tiết rợn người: cái bóng thứ bảy dính sát sau ba lô của kỹ sư Minh, còn anh Quang ngồi sát mép tối tuyệt nhiên không phả ra hơi thở trắng giữa đêm lạnh 12 độ.',
        'Tiếng côn trùng rừng bỗng tắt bặt, sương đỏ gạch bắt đầu tràn vào trại trong khi thầy Tùng nhắc đến tiếng nước chảy kỳ lạ sau lùm trúc đen.',
        'Hứa Kiên quấn dây đỏ quanh cán dao, hạ giọng hỏi bạn: “Chiều qua đi ngang ngôi miếu đá bỏ hoang, Minh có lén nhặt thứ gì nhét vào túi mẫu đất không?”',
      ],
      choices: [
        {
          id: 'r2a_check_minh',
          text: 'Gật đầu cực khẽ — nhớ lại chiều qua Minh từng loay hoay nhặt một vật kim loại gỉ sét gần bệ miếu đá, đề nghị phối hợp kiểm tra túi mẫu đất ngay',
          nextNodeId: 'ch3_minh_bag',
          highlight: true,
          effects: { clues: 8, trust: 5 },
        },
        {
          id: 'r2a_watch_quang',
          text: 'Chỉ khẽ bằng ánh mắt sang phía anh Quang và thì thầm với Hứa Kiên rằng anh ta hoàn toàn không có hơi thở trắng — cần kiểm tra anh Quang trước',
          nextNodeId: 'ch3_quang_chill',
          isPenaltyTrap: true,
          effects: { clues: 6, sanity: -16, trust: 2 },
        },
        {
          id: 'r2a_check_bamboo',
          text: 'Nhắc Hứa Kiên về tiếng nước chảy sau lùm trúc đen — trên bản đồ địa hình bạn vẽ tay, hướng đó có thể là mạch nước thoát ra khỏi thung lũng',
          nextNodeId: 'ch3_bamboo_echo',
          isPenaltyTrap: true,
          effects: { clues: 4, sanity: 5, trust: -14 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_minh_bag',
      defaultCustomReaction:
        'Bạn ra hiệu đồng tình với phán đoán của Hứa Kiên, quyết định âm thầm tiếp cận khu vực đặt đồ nghề của kỹ sư Minh trước khi sương đỏ nuốt chửng ánh lửa.',
    },

    ch2_flash_chaos: {
      id: 'ch2_flash_chaos',
      chapter: 2,
      chapterTitle: 'Ánh sáng đánh thức rừng đêm',
      location: 'Gốc đa cổ thụ · Rìa khu trại (21:25)',
      paragraphs: [
        'Tách! Luồng sáng trắng chói lòa của chiếc đèn pin 2000 lumen quét thẳng qua vai bạn, xé toạc khoảng tối phía sau vách rễ đa cổ thụ. Cả bốn thành viên còn lại giật bắn mình quay phắt lại theo chùm sáng. Trên lớp vỏ cây sần sùi ẩm mốc chẳng hề có bóng dáng con người nào đứng đó cả — thế nhưng ngay ngang tầm mắt bạn, một dấu bàn tay bùn đỏ năm ngón còn ướt rượt, nhỏ từng giọt nước đục ngầu vừa mới in hằn lên thân cây.',
        'Đáng sợ hơn nữa là phía trên dấu tay chừng nửa mét: hàng chục dải vải điều đã mục rách, thâm xỉn như máu khô đang treo lủng lẳng dọc theo những chùm rễ phụ buông xuống từ tán đa. Bạn lạnh toát cả hai gò má. Rõ ràng lúc năm giờ chiều cả đoàn cùng nhau phát quang dựng lều dưới chính gốc cây này, bạn còn cẩn thận căng dây đo góc chiếu lên thân đa — khi ấy tuyệt đối không hề có một mảnh vải rách nào treo ở đó!',
        '“Trời đất ơi, cái gì thế kia?!” Bé Linh thất thanh hét toáng lên, bàn tay run bần bật gạt trúng chiếc ấm inox đang đun trên kiềng ba chân. Cả lít nước sôi đổ ập xuống đống củi. Một tiếng *xèo* chát chúa bùng lên, cuốn theo cột khói xám dày đặc mù mịt khắp khu trại. Ngọn lửa đang cháy rực lập tức xẹp xuống chỉ còn đám than hồng lập lòe, đẩy một nửa vòng người chìm nghỉm vào màn sương đỏ gạch đang ùn ùn kéo tới.',
        'Giữa khoảnh khắc hỗn loạn mùi tro ướt nồng nặc, từ sâu trong đám sương dày phía bên kia lòng suối cạn bỗng vọng ra một giọng đàn ông khàn đặc, chậm rãi đến sởn gai ốc — giống hệt chất giọng nặng đặc vùng cao của ông Lùng, người dẫn đường đã quay xe bỏ về từ hai ngày trước: “Ta đã bảo tới suối thì quay lại… sao tụi bay vẫn còn ngồi đây đếm người?”',
        'Thầy Tùng tái mét đánh rơi cả chiếc bật lửa xuống đất, còn kỹ sư Minh ôm chặt lấy túi mẫu đất lùi sát vào thành lều. Hứa Kiên lao vút sang kéo mạnh vai bạn áp vào sau lưng anh, tay phải rút phắt con dao đi rừng sáng loáng chĩa về phía màn sương. Giọng anh đanh thép cắt ngang tiếng nức nở của bé Linh: “Cả đội đứng dồn lưng vào nhau! Tuyệt đối không ai được lên tiếng đáp lại nó! Hà My, hạ đèn pin xuống mặt đất ngay — quét một vòng xem có mấy đôi dấu chân vừa bước vào trại!”',
      ],
      briefParagraphs: [
        'Ánh đèn pin 2000 lumen quét vào gốc đa: chẳng có ai đứng đó, chỉ còn dấu bàn tay bùn đỏ còn ướt rượt và hàng chục dải vải điều mục rách mới xuất hiện đầy quỷ dị.',
        'Bé Linh hoảng loạn làm đổ ấm nước sôi khiến lửa trại gần tắt. Từ màn sương đỏ vọng ra giọng nói khàn đặc giống hệt người dẫn đường đã bỏ về: “Ta đã bảo tới suối thì quay lại… sao tụi bay vẫn còn ngồi đây?”',
        'Hứa Kiên lập tức kéo bạn nấp sau lưng, lệnh cả đoàn đứng tựa lưng nhau, cấm ai đáp lời và bảo bạn soi đèn xuống đất kiểm tra dấu chân.',
      ],
      choices: [
        {
          id: 'r2b_footprints_minh',
          text: 'Hạ luồng sáng quét sát mặt đất — phát hiện một hàng dấu chân đất bùn đỏ nhỏ xíu dẫn thẳng tới trước lều đồ nghề của kỹ sư Minh',
          nextNodeId: 'ch3_minh_bag',
          isPenaltyTrap: true,
          effects: { clues: 8, sanity: -16, trust: 0 },
        },
        {
          id: 'r2b_calm_check_quang',
          text: 'Bật đèn cắm trại dự phòng thắp sáng lại vòng người, trấn an bé Linh nhưng chợt thấy anh Quang đứng im phăng phắc như tượng sáp giữa đám hỗn loạn',
          nextNodeId: 'ch3_quang_chill',
          highlight: true,
          effects: { trust: 8, sanity: 5, clues: 2 },
        },
        {
          id: 'r2b_laser_bamboo',
          text: 'Rút máy đo khoảng cách laser bắn thẳng về phía lùm trúc đen nơi phát ra giọng nói để xác định xem đó là người sống hay âm thanh vọng từ hang đá',
          nextNodeId: 'ch3_bamboo_echo',
          isPenaltyTrap: true,
          effects: { clues: 6, sanity: -6, trust: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_minh_bag',
      defaultCustomReaction:
        'Bạn làm theo mệnh lệnh ngắn gọn của Hứa Kiên, quét chùm đèn dọc nền đất ẩm và ngay lập tức phát hiện vệt bùn đỏ kéo dài về phía túi đồ nghề của Minh.',
    },

    ch2_stream_pact: {
      id: 'ch2_stream_pact',
      chapter: 2,
      chapterTitle: 'Quy luật của vùng đất cấm',
      location: 'Bờ đá bên lòng suối cạn (21:25)',
      paragraphs: [
        'Bạn cố giữ vẻ mặt bình thường, khẽ co vai rùng mình một cái rồi cất giọng hơi run để cả đoàn đều nghe thấy: “Đêm nay lạnh quá, anh Kiên ra lấy giúp em bình giữ nhiệt với túi gừng khô chỗ thùng đồ với.” Bạn kéo nhẹ tay áo anh đứng dậy, chậm rãi bước về phía dãy thùng nhôm đặt sát mép bờ suối đá, vừa đủ khuất khỏi tầm nghe trực diện của bốn người quanh đống lửa.',
        'Vừa bước ra khỏi rìa hơi ấm chưa đầy năm bước chân, một luồng gió lạnh buốt mang theo màn sương đỏ nhạt đã táp thẳng vào gò má bạn. Hứa Kiên lập tức xoay vai đứng chắn chếch về phía khoảng rừng tối đen như mực, thân hình cao lớn che kín nửa người cho bạn trong khi tay giả vờ loay hoay mở khóa thùng giữ nhiệt. Giữa màn đêm lặng ngắt, bạn ngửi thấy mùi thuốc lá sợi cũ lẫn mùi dầu bảo dưỡng kim loại quen thuộc tỏa ra từ áo khoác dã chiến của anh.',
        '“Nghe kỹ này Hà My, anh không có nhiều thời gian giải thích,” anh nói rất nhanh, môi hầu như không mấp máy lớn. “Năm năm trước, khi còn ở đồn biên phòng tuyến này, đơn vị anh từng phải băng rừng vào đúng thung lũng này tìm một toán lâm tặc mất tích. Sau bốn ngày, bọn anh chỉ tìm thấy đồ đạc bỏ lại cạnh bờ suối… và hai người lính trinh sát suýt không bao giờ quay ra được.”',
        'Lồng ngực bạn thắt chặt lại. Hứa Kiên liếc nhanh về phía vòng lửa trại rồi hạ giọng sâu hơn: “Khu rừng này nằm trên mạch quặng sắt và túi khí địa chất, gây nhiễu GPS và làm con người dễ sinh ảo giác — nhưng đó chỉ là một nửa sự thật. Nửa còn lại nằm ở ngôi miếu đá cổ trên thượng nguồn. Quy luật vùng đất này rất rõ: ai tự ý mang bất cứ vật gì từ đất cấm qua ranh giới suối mà chưa xin phép, ‘người giữ rừng’ sẽ lần theo mùi bám sát đoàn, đếm đủ mạng trước khi trời sáng.”',
        'Mồ hôi lạnh túa ra rịn ướt lòng bàn tay bạn. Đầu óc chuyên xử lý dữ liệu của bạn lập tức tua ngược lại những hình ảnh tưởng chừng vô hại lúc bốn giờ chiều khi cả nhóm đi ngang ngôi miếu đá rêu phong trên thượng nguồn: kỹ sư Minh đã khăng khăng nhặt một mảnh đồng gỉ hình chuông bỏ tọt vào túi mẫu đất dù bạn đã nhắc đừng động vào; còn anh Quang thì đột ngột kêu đau bụng, tách đoàn lẩn ra phía vũng nước đọng sau miếu suốt hơn mười phút rồi mới lầm lũi quay lại với ống quần ướt sũng.',
      ],
      briefParagraphs: [
        'Mượn cớ ra thùng giữ nhiệt bên bờ suối, Hứa Kiên tiết lộ bí mật từ 5 năm trước khi còn là lính biên phòng: ngoài túi khí độc và từ trường làm loạn GPS, khu rừng còn mang quy luật nghiệt ngã — ai lấy đồ từ ngôi miếu cổ trên thượng nguồn sẽ bị “người giữ rừng” bám theo đếm đủ mạng trước bình minh.',
        'Bạn sực nhớ ra hai việc đáng ngờ lúc chiều: kỹ sư Minh lén nhặt mảnh chuông đồng gỉ ở miếu bỏ vào túi mẫu đất, còn anh Quang thì tách đoàn ra vũng nước sau miếu suốt mười phút mới quay lại.',
      ],
      choices: [
        {
          id: 'r2c_tell_minh',
          text: 'Nói ngay chuyện Minh đã lén bỏ mảnh chuông đồng vào túi mẫu đất — đề nghị quay lại kiếm cớ kiểm tra túi đồ để buộc anh ta trả về miếu',
          nextNodeId: 'ch3_minh_bag',
          highlight: true,
          effects: { clues: 8, trust: 6 },
        },
        {
          id: 'r2c_tell_quang',
          text: 'Thấy bất an hơn cả về mười phút biến mất của anh Quang sau miếu đá — bàn với Hứa Kiên quay lại quan sát kỹ thái độ và thân nhiệt của anh Quang',
          nextNodeId: 'ch3_quang_chill',
          effects: { clues: 6, sanity: -4, trust: 4 },
        },
        {
          id: 'r2c_old_trail',
          text: 'Hỏi Hứa Kiên về lối thoát cũ của đơn vị biên phòng năm xưa và mở cuốn sổ đường đồng mức vẽ tay soi dọc lùm trúc đen phía Đông',
          nextNodeId: 'ch3_bamboo_echo',
          effects: { clues: 4, sanity: 6, trust: -2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_minh_bag',
      defaultCustomReaction:
        'Bạn chia sẻ ngay manh mối về chiếc chuông đồng mà Minh đã nhặt chiều qua; ánh mắt Hứa Kiên lập tức trầm xuống, cả hai quay ngược về vòng lửa trại.',
    },

    ch3_minh_bag: {
      id: 'ch3_minh_bag',
      chapter: 3,
      chapterTitle: 'Bí mật trong túi mẫu đất',
      location: 'Lều dụng cụ · Rìa ánh lửa trại (21:45)',
      paragraphs: [
        'Bạn và Hứa Kiên quay lại vòng lửa trại với vẻ mặt điềm tĩnh hết sức có thể. Lợi dụng lúc thầy Tùng đang cặm cụi ghi chép nhật ký bằng cây bút chì, bạn ôm cuốn sổ số liệu bước sang phía kỹ sư Minh, cố giữ giọng chuyên nghiệp: “Anh Minh ơi, số mẫu đất sét đỏ anh lấy lúc bốn giờ chiều ở trạm đo số 3 hình như bị nhầm mã túi với mẫu cát bờ suối của em. Anh mở túi đồ cho em đối chiếu nhãn dán chút nhé, mai tổng hợp khỏi lệch tọa độ.”',
        'Bàn tay đang hơ lửa của kỹ sư Minh khựng lại rõ rệt. Gã đẩy gọng kính, ánh mắt đảo nhanh sang chiếc ba lô vải bạt bẩn đặt sát chân rồi gắt lên hơi quá mức cần thiết: “Làm gì có chuyện nhầm! Tôi đánh số riêng từng mẫu rồi, đêm hôm tối om thế này mở ra ẩm hết đất xét nghiệm thì ai chịu trách nhiệm?” Trong giọng nói chua gắt ấy lộ rõ sự chột dạ — và ngay phía sau gã, vệt bóng mảnh khảnh thứ bảy trên rễ đa bỗng hơi nhích đầu sang ngang như lắng nghe từng tiếng cãi vã.',
        'Hứa Kiên chẳng nói thừa một lời. Anh bước tới đứng chắn giữa Minh và chiếc lều dụng cụ, bàn tay chai sần nhẹ nhàng nhưng dứt khoát đè lên nắp khóa kéo ba lô của Minh. “Trong rừng có quy tắc an toàn,” giọng Hứa Kiên lạnh như sương đêm, “tôi là đội trưởng chịu trách nhiệm mạng sống của cả sáu người. Thứ ông nhặt gần miếu đá lúc bốn giờ chiều không phải mẫu địa chất.”',
        'Dưới ánh mắt kiên quyết không thể chối cãi của cựu lính biên phòng, mặt Minh xám ngoét. Gã vừa lầm bầm chửi thề rằng chỉ định mang một mẩu đồng cổ về nhờ phòng thí nghiệm đo tuổi hợp kim, vừa giật mạnh khóa kéo. Từ bên trong lớp khăn vải ướt bọc vội, một mảnh chuông đồng vỡ màu xanh rỉ hiện ra, mặt trong khắc dày đặc những nét chữ Nôm mảnh như vết móng cào, bám đầy thứ đất sét đỏ quánh mùi tanh nồng như sắt rỉ lẫn máu cũ.',
        'Nhưng đúng lúc cả bạn, Hứa Kiên, thầy Tùng và bé Linh đều dồn mắt vào mảnh chuông lạnh toát ấy, khóe mắt bạn bất ngờ bắt được một cảnh tượng khiến từng sợi tóc gáy dựng đứng: ở mép tối đối diện bếp lửa, anh Quang vẫn ngồi trân trân không hề chớp mắt, hai gò má tái nhợt như sáp, và giữa luồng hơi lạnh mười hai độ, tuyệt nhiên không có một sợi khói trắng nào phả ra từ mũi anh ta. Thậm chí đầu ngón tay anh Quang đang khẽ gõ nhịp đều đặn xuống nền đá — chậm rãi, khô khốc, y hệt tiếng đồng vọng.',
      ],
      briefParagraphs: [
        'Mượn cớ đối chiếu mã mẫu đất, bạn cùng Hứa Kiên ép kỹ sư Minh mở ba lô. Bên trong lớp vải bọc là mảnh chuông đồng gỉ sét khắc chữ Nôm cổ, dính thứ đất đỏ tanh nồng mà Minh lén nhặt ở miếu đá.',
        'Ngay khi mọi người đang căng thẳng tranh cãi quanh mảnh chuông, bạn chợt nhận ra anh Quang ở phía đối diện bếp lửa ngồi cứng đờ như tượng, mắt không chớp và hoàn toàn không phả ra hơi thở trắng giữa đêm lạnh.',
      ],
      choices: [
        {
          id: 'r3a_test_tea',
          text: 'Chưa vội đụng vào mảnh chuông — rót ngay một ca trà gừng nóng hổi mang sang đưa tận tay anh Quang để kiểm chứng thân nhiệt và phản ứng của anh ta',
          nextNodeId: 'ch4_ginger_test',
          highlight: true,
          effects: { clues: 6, sanity: 4, trust: 4 },
        },
        {
          id: 'r3a_seize_bell',
          text: 'Dứt khoát bảo Hứa Kiên tước ngay mảnh chuông đồng khỏi tay Minh để soi kỹ hoa văn chữ Nôm trước khi thứ kia hành động',
          nextNodeId: 'ch4_bell_awakening',
          isPenaltyTrap: true,
          effects: { clues: 8, sanity: -18, trust: -4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_ginger_test',
      defaultCustomReaction:
        'Linh cảm mách bảo sự bất thường ở anh Quang còn cấp bách hơn cả tranh cãi với Minh — bạn lập tức nghĩ cách thử phản ứng trực diện của người ngồi mép tối.',
    },

    ch3_quang_chill: {
      id: 'ch3_quang_chill',
      chapter: 3,
      chapterTitle: 'Nhiệt độ của một cái xác lạnh',
      location: 'Góc khuất gần lều bạt · Mép lửa trại (21:45)',
      paragraphs: [
        'Bạn không nhìn thẳng vào anh Quang mà giả vờ đi vòng qua mép lều bạt để chỉnh lại dây chằng bạt bị gió thổi chùng. Càng tiến gần đến vị trí người đồng đội vốn nổi tiếng hiền lành, ít nói này, cảm giác bất an trong dạ dày bạn càng cuộn trào. Bình thường anh Quang rất sợ lạnh, cứ tối xuống là phải mặc hai lớp áo nỉ và liên tục nhấp trà nóng; thế mà đêm nay anh ta chỉ khoác mỏng manh một chiếc áo gió ướt sũng từ ngực xuống ống quần, toàn thân bám đầy thứ bùn đen quánh mịn của đáy vũng nước đọng.',
        'Kỹ sư Minh từ bên lều đồ nghề đi ngang qua, vô tình đá mạnh chân vào gọng chân máy thủy bình bằng hợp kim khiến thanh kim loại đập thẳng vào mắt cá chân anh Quang một tiếng *cốp* rõ đau. Minh vội vàng kêu “Ối, xin lỗi anh Quang!” — nhưng anh Quang chẳng hề nhíu mày, chẳng co chân né tránh, thậm chí cổ còn không xoay sang nhìn. Đôi mắt sau tròng kính chỉ lờ đờ hướng về chiếc ba lô đặt dưới chân Minh.',
        'Bạn cúi rạp xuống như đang nhặt chiếc cọc lều rơi, ánh đèn đeo trán vô tình quét ngang đôi giày leo núi cổ cao của anh Quang. Hơi thở bạn đột ngột nghẹn lại nơi yết hầu. Gấu quần anh ta ướt đẫm bùn lầy, mũi giày cũng lấm lem bùn cũ khô cứng — nhưng trên phiến đá phẳng ẩm ướt ngay bên dưới đế giày lại sạch bong, hoàn toàn không có lấy một dấu vết kéo lê hay giọt bùn tươi nào mới nhỏ xuống. Cứ như thể thứ đang ngồi đây chưa từng đặt nặng bước chân nào lên mặt đất khu trại.',
        'Hứa Kiên bước sát lại gần bạn từ phía sau, vờ đưa tay đỡ giùm cuộn dây chằng rồi lặng lẽ nhét vào lòng bàn tay bạn một gói giấy bạc nhỏ cộm lên những hạt thô ráp. “Muối hột trộn bột lưu huỳnh chống rắn của lính biên phòng,” anh thì thầm gần như không phát ra tiếng, hơi thở trầm tĩnh phả qua vành tai bạn. “Em để ý không? Gần anh ta có mùi bùn đáy suối y hệt mùi tỏa ra từ túi mẫu đất của Minh.”',
        'Cùng lúc đó, thầy Tùng cau mày gọi với sang: “Quang ơi, sao ngồi im nãy giờ thế? Uống hớp trà gừng cho đỡ cảm lạnh đi chứ, hồi chiều cậu đi rửa mặt sau miếu lâu thế cơ mà!” “Anh Quang” chậm rãi quay đầu về phía thầy Tùng. Khóe miệng anh ta kéo giãn ra thành một đường cong cứng nhắc, nhưng tiếng trả lời lại chẳng vang lên ngay — mà lặng im suốt một nhịp dài đến rợn người.',
      ],
      briefParagraphs: [
        'Tiếp cận gần anh Quang, bạn phát hiện hàng loạt dấu hiệu kinh dị: bị chân máy đập mạnh vào chân nhưng anh ta không hề phản ứng, gấu quần sũng bùn đen nhưng phiến đá dưới đế giày lại không có lấy một vết bùn mới.',
        'Hứa Kiên lặng lẽ nhét vào tay bạn gói muối hột trộn bột lưu huỳnh chống rắn, chỉ ra mùi bùn quanh “anh Quang” giống hệt mùi bốc ra từ túi mẫu đất của Minh.',
        'Thầy Tùng giục anh Quang uống trà gừng cho ấm bụng, nhưng nụ cười anh ta cứng đờ và phản hồi trễ nhịp đến lạnh gáy.',
      ],
      choices: [
        {
          id: 'r3b_offer_tea',
          text: 'Chớp lấy lời thầy Tùng: tự tay bưng ca trà gừng đang bốc khói sang đưa cho “anh Quang” để thử độ lạnh bàn tay anh ta, đồng thời ra hiệu cho Hứa Kiên sẵn sàng bọc hậu',
          nextNodeId: 'ch4_ginger_test',
          highlight: true,
          effects: { clues: 6, trust: 6 },
        },
        {
          id: 'r3b_expose_bell',
          text: 'Nhận ra ánh mắt “anh Quang” luôn dán chặt vào túi mẫu đất của Minh — lập tức yêu cầu Minh lôi thứ nhặt ở miếu đá ra giữa vòng sáng để phá thế bị động',
          nextNodeId: 'ch4_bell_awakening',
          isPenaltyTrap: true,
          effects: { clues: 8, sanity: -18, trust: -4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_ginger_test',
      defaultCustomReaction:
        'Nắm chặt gói muối lưu huỳnh trong túi áo khoác, bạn quyết định dùng ca trà gừng nóng làm phép thử cuối cùng để vạch trần kẻ ngồi chung bếp lửa.',
    },

    ch3_bamboo_echo: {
      id: 'ch3_bamboo_echo',
      chapter: 3,
      chapterTitle: 'Vệt chân bùn sau lùm trúc',
      location: 'Mé lùm trúc đen giáp lòng suối (21:45)',
      paragraphs: [
        'Bạn mở cuốn sổ vẽ đường đồng mức bằng tay — thứ tài liệu giấy duy nhất không bị từ trường điên loạn của khu rừng làm hỏng — rồi cùng Hứa Kiên rảo bước ra mé lùm trúc đen cách đống lửa mười mét. Cầm máy đo khoảng cách laser trong tay, bạn hướng tia đỏ mảnh về phía làn sương đỏ đang cuộn sát thân trúc nơi tiếng nước chảy róc rách vẫn văng vẳng phát ra.',
        'Con số hiển thị trên màn hình tinh thể lỏng khiến bàn tay bạn khẽ run lên: 14,2 mét… rồi chỉ trong chớp mắt nhảy vọt thành 8,6 mét… rồi 4,1 mét… dù trước mắt hai người chỉ toàn màn sương đặc quánh chẳng hề có vật cản nào di chuyển! Ngay giây tiếp theo, máy báo lỗi vô cực và màn hình chớp tắt hai lần. Thứ gì đó có hình khối vừa lướt sát qua tia laser ngay trước mũi bạn.',
        'Hứa Kiên giơ tay ấn nhẹ cổ tay bạn hạ máy xuống, ra hiệu soi chùm đèn pin yếu sát mặt đất ẩm. Trên lớp lá trúc mục ướt sũng hiện rõ hai dấu vết hoàn toàn khác biệt. Thứ nhất là một chuỗi dấu chân trần nhỏ xíu dính bùn đỏ gạch chạy vòng vèo từ lùm trúc hướng thẳng vào mặt sau lều dụng cụ nơi đặt ba lô của kỹ sư Minh. Thứ hai — khiến tim bạn thắt nghẹn — là một vệt kéo lê sâu hoắm cùng dấu đế giày đinh leo núi cỡ 42 trượt dài từ mép suối xuống khe đá trũng cách trại chừng ba mươi mét.',
        '“Đôi giày đinh đế vàng mũi rách bên trái này…” giọng bạn lạc hẳn đi khi cúi sát nhận diện hoa văn đế giày in trên bùn, “là giày của anh Quang! Hôm qua chính em còn đưa anh ấy cuộn băng keo điện để quấn lại mũi giày!” Bạn ngẩng phắt lên nhìn về phía vòng lửa trại mờ ảo cách đó mười bước chân — nơi một bóng người mặc áo khoác của anh Quang vẫn đang ngồi yên lặng bên cạnh thầy Tùng và bé Linh.',
        'Hứa Kiên lập tức siết chặt cán dao đi rừng, đôi mắt cựu chiến binh lạnh sắc như dao cạo. Anh rút từ túi ngực một bọc nhỏ muối hột trộn bột lưu huỳnh chia cho bạn một nửa: “Nếu dấu giày của Quang kéo xuống khe đá từ chiều, thì thứ đang ngồi sưởi lửa cùng thầy Tùng lúc này không phải người. Quay lại trại ngay — đừng la hét kẻo nó làm hại bé Linh trước khi chúng ta tách nó ra!”',
      ],
      briefParagraphs: [
        'Bắn tia laser về phía lùm trúc đen, khoảng cách liên tục rút ngắn từ 14m xuống 4m dù trước mắt chỉ có sương đỏ — có thứ gì đó vừa áp sát.',
        'Soi đèn xuống đất, bạn phát hiện hai chuỗi dấu vết rợn người: dấu chân trần bùn đỏ dẫn vào lều đồ nghề của Minh, và vệt trượt dài của đúng đôi giày anh Quang dẫn xuống khe đá cách trại 30m!',
        'Nghĩa là người đang ngồi bên bếp lửa kia không phải anh Quang thật. Hứa Kiên chia muối trộn lưu huỳnh cho bạn rồi cả hai lập tức quay ngược về vòng trại.',
      ],
      choices: [
        {
          id: 'r3c_trap_tea',
          text: 'Quay về trại thật bình tĩnh, dùng ca trà gừng nóng tiếp cận kẻ giả dạng anh Quang để Hứa Kiên có khoảng hở áp sát ném muối lưu huỳnh',
          nextNodeId: 'ch4_ginger_test',
          highlight: true,
          effects: { trust: 6, clues: 6, sanity: 4 },
        },
        {
          id: 'r3c_force_bell',
          text: 'Nghi ngờ dấu chân bùn đỏ tìm kiếm vật trong túi Minh — lập tức yêu cầu Minh lôi món đồ nhặt ở miếu đá ra làm mồi nhử đánh lạc hướng kẻ giả dạng',
          nextNodeId: 'ch4_bell_awakening',
          isPenaltyTrap: true,
          effects: { clues: 8, sanity: -18, trust: -6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_ginger_test',
      defaultCustomReaction:
        'Cả hai nén hơi thở quay trở về vòng sáng lửa trại, chọn cách dùng ca trà gừng nóng tiếp cận để khóa chặt hành động của kẻ giả dạng trước khi mọi người hoảng loạn.',
    },

    ch4_ginger_test: {
      id: 'ch4_ginger_test',
      chapter: 4,
      chapterTitle: 'Phép thử ca trà gừng nóng',
      location: 'Vòng lửa trại chính · Sương đỏ bủa vây (22:10)',
      paragraphs: [
        'Bạn hít một hơi thật sâu để ngăn đôi bàn tay run rẩy, múc đầy một ca inox trà gừng đang bốc khói nghi ngút từ ấm dự phòng rồi bước thong thả về phía “anh Quang”. Hứa Kiên không đi sát bên cạnh mà lặng lẽ di chuyển vòng sang phía sau lưng bé Linh, bàn tay phải giấu gọn trong túi áo khoác đang nắm chặt nắm muối hột trộn bột lưu huỳnh.',
        '“Anh Quang uống cho ấm bụng đi,” bạn cố giữ âm lượng tự nhiên như mọi tối đi thực địa, “hồi chiều thấy anh xuống vũng nước sau miếu lâu quá, sương núi đêm nay dễ trúng gió lắm.” Người đàn ông ngồi mép tối chậm rãi ngẩng khuôn mặt trắng bệch lên. Nụ cười anh ta kéo rộng sang hai bên má đến mức hơi méo mó, nhưng đôi con ngươi đen kịt phía sau cặp kính vẫn đứng tròng hoàn toàn không hề chớp. Khi năm đầu ngón tay tím tái của anh ta vừa chạm vào thành ca inox nóng bỏng, một tiếng *xèo* cực nhỏ nhưng sắc lạnh lập tức vang lên — y hệt cục đá đóng băng vừa áp vào mặt sắt nung đỏ.',
        '“Trà… thơm lắm… Hà My…” giọng anh ta thoát ra đều đều, nghe giống hệt âm sắc của anh Quang nhưng lại bị trễ nhịp đúng nửa giây so với cử động khép mở cứng nhắc của đôi môi! Ngay khoảnh khắc bạn rợn người lùi nửa bước, chiếc đèn pin nhỏ cài ở thắt lưng bạn tuột xuống rơi lăn cạnh mũi giày anh ta. Luồng sáng hắt ngược từ mặt đất lên soi rõ cổ chân anh ta lạnh ngắt xanh xám, còn phía sau gáy thì dính nguyên một vệt bùn đỏ mới toanh.',
        '“Kiên ơi, không phải anh Quang!” Bạn hét lên vừa lúc giật mình lùi lại. Bị tiếng hét bất ngờ làm giật thót, kỹ sư Minh đang ôm chiếc ba lô mẫu đất bên cạnh luống cuống trượt chân ngã ngửa. Chiếc khóa kéo vốn đã hở toang bục hẳn ra; mảnh chuông đồng gỉ sét lăn lông lốc trên mặt đá rồi dừng lại ngay giữa vòng sáng bếp lửa. Giữa đêm lạnh mười hai độ, từng giọt nước đỏ sẫm đặc quánh như máu rỉ ra từ bề mặt đồng xỉn — và một tiếng ngân cực trầm, rền vang tận đáy lồng ngực, *BOONG*, tự cất lên dù chẳng hề có quả lắc nào chạm vào.',
        'Âm thanh ma quái ấy như chiếc chìa khóa đánh thức cả khu rừng nguyên sinh đang ngủ say. Hàng trăm chiếc lá đa khô rụng thẳng đứng xuống trại rào rào dù trời hoàn toàn lặng gió. Bé Linh bịt tai hét thất thanh, thầy Tùng ôm cặp da lùi vấp cả vào đống củi. Trước mắt bạn, nụ cười trên khuôn mặt “anh Quang” lập tức tắt ngấm; cổ nó vặn nghiêng một góc bất thường giống hệt cái bóng thứ bảy trên rễ đa, toàn thân chồm thẳng về phía mảnh chuông đồng đang rỉ máu giữa sân trại!',
      ],
      briefParagraphs: [
        'Bạn bưng ca trà gừng nóng sang thử “anh Quang”. Đầu ngón tay anh ta chạm vào ca inox phát ra tiếng xèo lạnh buốt, còn giọng nói bị trễ nhịp nửa giây so với khẩu hình miệng — đó chắc chắn không phải người thật!',
        'Tiếng cảnh báo của bạn khiến Minh hoảng hốt trượt ngã, làm rơi mảnh chuông đồng ra giữa bãi trại. Chiếc chuông rỉ ra thứ nước đỏ sẫm và tự ngân lên một tiếng BOONG trầm đục đánh thức cả khu rừng.',
        '“Anh Quang” lập tức vặn nghiêng cổ y hệt cái bóng thứ bảy rồi chồm thẳng về phía mảnh chuông đồng!',
      ],
      choices: [
        {
          id: 'r4a_throw_salt',
          text: 'Hất thẳng cả ca trà gừng nóng vào khoảng không trước mặt nó để chặn đà lao tới, tạo góc thoáng cho Hứa Kiên tung nắm muối lưu huỳnh',
          nextNodeId: 'ch5_sulfur_banish',
          highlight: true,
          effects: { trust: 6, sanity: 4, clues: 0 },
        },
        {
          id: 'r4a_grab_bell',
          text: 'Dùng khăn quấn tay chộp lấy mảnh chuông đồng trước khi nó chạm vào, đồng thời hét lên kéo bé Linh lùi sát về phía Hứa Kiên',
          nextNodeId: 'ch5_sulfur_banish',
          isPenaltyTrap: true,
          effects: { clues: 6, sanity: -18, trust: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['muoi', 'luu huynh', 'nem', 'hat', 'tra'],
          response:
            'Phản xạ sinh tồn bật lên đúng khoảnh khắc sinh tử — bạn không chần chừ phối hợp cùng Hứa Kiên tung đòn chặn đứng bóng ma giả dạng.',
          targetNodeId: 'ch5_sulfur_banish',
          effects: { trust: 10, sanity: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_sulfur_banish',
      defaultCustomReaction:
        'Bạn nghiến răng gạt nỗi sợ sang một bên, phối hợp cùng tiếng quát của Hứa Kiên chặn đứng bước lao tới của thứ đang đội lốt anh Quang.',
    },

    ch4_bell_awakening: {
      id: 'ch4_bell_awakening',
      chapter: 4,
      chapterTitle: 'Tiếng chuông đồng rỉ máu',
      location: 'Giữa bãi trại · Trước vách rễ đa (22:10)',
      paragraphs: [
        'Bị cả bạn và Hứa Kiên dồn ánh mắt sắc lạnh ép hỏi trước mặt mọi người, kỹ sư Minh đỏ bừng mặt, vừa tức tối vừa run rẩy giật tung túi vải bạt ra: “Đấy! Có mỗi một mảnh đồng rỉ sét nhặt bên vệ đường thôi mà mấy người cứ làm như tôi phạm tội giết người ấy! Xem kỹ đi, chỉ là sắt vụn từ đời tám hoánh nào thôi!” Gã vung mạnh tay định ném mảnh chuông xuống tấm bạt trải giữa trại để chứng minh mình vô can.',
        'Nhưng mảnh chuông đồng vừa chạm nền đá lạnh, cả vòng người lập tức chết lặng như bị rút cạn không khí. Mặt đồng xanh xỉn rịn ra từng giọt nước đỏ sẫm đặc quánh bốc mùi sắt tanh nồng, chảy loang thành vệt mỏng trên phiến đá. Một giây sau, chẳng ai chạm tay vào, cũng chẳng hề có quả lắc nào bên trong — thế nhưng một tiếng ngân trầm đục nặng nề, *BOONG*, bỗng rung lên từ lõi kim loại, lan sóng âm lạnh buốt qua lòng bàn chân từng người.',
        'Từ trên tán đa ngàn năm cao tít giữa màn đêm không một gợn gió, hàng nghìn chiếc lá khô bất ngờ rời cành rơi thẳng đứng xuống khu trại rào rào như một trận mưa chết. Ngọn lửa trại lập tức phụt thấp xuống chuyển sang ánh xanh lờ nhờ của khí độc. Bé Linh ôm chặt lấy cánh tay bạn bật khóc nức nở, còn thầy Tùng mặt cắt không còn giọt máu lắp bắp: “Mang trả lại miếu ngay đi! Trời ơi, Minh ơi, cậu hại chết cả đoàn rồi!”',
        'Giữa tiếng gào thét hoảng loạn, chỉ có một người hoàn toàn không hề sợ hãi. Từ mép tối đối diện, “anh Quang” từ từ đứng thẳng dậy. Bạn bàng hoàng nhận ra giữa đêm lạnh buốt không có lấy một vệt hơi thở trắng nào phả ra từ mũi anh ta; cổ họng anh ta khẽ rung lên, phát ra đúng âm thanh ngân dài *boong… boong…* trễ nhịp, rỗng tuếch như vọng từ đáy giếng sâu.',
        '“Nó không phải anh Quang! Mọi người lùi hết ra sau lưng tôi!” Hứa Kiên gầm lên, một tay giật phắt vai bạn kéo lùi, tay kia móc nắm muối hột trộn bột lưu huỳnh vàng óng từ túi áo khoác. Đôi mắt trắng dã của kẻ giả dạng lập tức khóa chặt vào mảnh chuông đồng trên mặt đất; thân hình cứng nhắc của nó vặn ngược khớp vai, lao vọt qua đống than hồng nhanh đến mức để lại cả một vệt sương xám đặc phía sau!',
      ],
      briefParagraphs: [
        'Kỹ sư Minh bực dọc ném mảnh chuông đồng xuống bãi trại để chứng minh vô tội. Ngay lập tức, bề mặt đồng rỉ ra nước đỏ sẫm và tự ngân lên một tiếng BOONG trầm lạnh gáy khiến lá đa đổ xuống như mưa dù trời lặng gió.',
        '“Anh Quang” đứng bật dậy từ mép tối, không hề có hơi thở trắng, miệng phát ra đúng tiếng ngân rỗng tuếch của chiếc chuông rồi lao thẳng qua bếp lửa về phía mảnh đồng!',
        'Hứa Kiên gầm lên kéo bạn lùi lại, nắm chặt muối hột trộn bột lưu huỳnh sẵn sàng ngăn chặn kẻ giả dạng.',
      ],
      choices: [
        {
          id: 'r4b_kick_embers',
          text: 'Đá tung lớp than hồng chặn đường lao tới của nó để Hứa Kiên kịp vung nắm muối lưu huỳnh trúng thẳng chính diện',
          nextNodeId: 'ch5_sulfur_banish',
          highlight: true,
          effects: { sanity: 4, trust: 6, clues: 0 },
        },
        {
          id: 'r4b_shield_bell',
          text: 'Dùng ống thép chân máy gạt mảnh chuông đồng về phía sau lưng Hứa Kiên, không để kẻ giả dạng chạm vào cổ vật',
          nextNodeId: 'ch5_sulfur_banish',
          isPenaltyTrap: true,
          effects: { clues: 6, trust: 2, sanity: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['chuong', 'muoi', 'luu huynh', 'chan', 'lua'],
          response:
            'Giữa cơn hỗn loạn nghẹt thở, bạn kịp thời hành động cắt ngang đường lao tới của bóng sương giả dạng ngay trước lúc nó vồ lấy mảnh chuông.',
          targetNodeId: 'ch5_sulfur_banish',
          effects: { clues: 8, trust: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_sulfur_banish',
      defaultCustomReaction:
        'Bạn nghiến chặt răng không để cơn hoảng loạn làm tê liệt đôi chân, lập tức phối hợp với Hứa Kiên ngăn chặn bóng hình đang lao tới.',
    },

    ch5_sulfur_banish: {
      id: 'ch5_sulfur_banish',
      chapter: 5,
      chapterTitle: 'Bóng sương tan rã và tiếng rên khe đá',
      location: 'Bờ suối cạn · Cách trại 30 mét (22:30)',
      paragraphs: [
        'Ngay khi thân hình giả dạng anh Quang chỉ còn cách mảnh chuông đồng chưa đầy một sải tay, Hứa Kiên xoay người tung trọn nắm muối hột trộn bột lưu huỳnh thẳng vào giữa ngực nó. Một luồng tia lửa xanh lẹt xẹt nổ bùng lên trong không khí ẩm ướt, tỏa ra mùi diêm sinh cay xè xộc thẳng lên sống mũi. Tiếng rít chói tai như móng tay cào ngang tấm tôn rỉ xé toạc cả màn đêm rừng núi, khiến bé Linh và kỹ sư Minh phải ôm đầu khuỵu xuống mặt đất.',
        'Trước ánh mắt kinh hoàng của cả đoàn, khuôn mặt mang cặp kính quen thuộc của “anh Quang” bắt đầu chảy nhão ra như sáp gặp lửa. Đôi mắt đen kịt vỡ tan thành hai vệt khói xám, toàn bộ thân hình khoác áo gió dần loãng thành một cuộn sương đặc quánh lạnh toát, xoay tít rồi lùi vọt qua rìa ánh lửa, mất hút vào bóng tối dày đặc sau lùm trúc đen. Trên nền đá nơi nó vừa đứng chỉ còn vương lại một vũng nước bùn đen ngòm bốc mùi rêu mục và vài hạt muối cháy sém.',
        'Ba giây im lặng chết chóc trôi qua — chỉ còn tiếng thở dốc hỗn loạn của năm con người sống sót quanh đống than sắp tàn. Minh run cầm cập lắp bắp: “Cái… cái quái gì vừa ngồi cạnh tôi suốt bốn tiếng đồng hồ vậy?! Vậy anh Quang đâu?!” Thầy Tùng mặt tái mét, hai tay ôm chặt chiếc cặp da vào ngực như sợ có ai giật mất, mắt đảo liên hồi về phía màn đêm tối mịt.',
        'Đúng khoảnh khắc ấy, từ phía khe đá trũng dọc lòng suối cạn cách khu trại chừng ba mươi mét bỗng vọng lại một tiếng rên đứt quãng, yếu ớt nhưng rõ ràng run lên vì đau đớn thật sự: “Kiên… Hà My… cứu tôi với… chân tôi bị đá đè rồi…” Âm thanh ấy khàn đặc vì lạnh, vang kèm tiếng đá cuội lạo xạo khi người kia cố cựa mình — hoàn toàn khác hẳn chất giọng đều đều trễ nhịp của bóng sương ban nãy.',
        'Bạn lập tức dùng khăn vải dày bọc nhanh mảnh chuông đồng bỏ vào túi áo khoác có khóa kéo, trái tim đập thình thịch. Hứa Kiên quét luồng đèn pin về phía khe đá ngập sương đỏ phía hạ nguồn, giọng anh căng như dây đàn: “Đó là giọng Quang thật — hoặc cũng có thể là cái bẫy thứ hai để tách đoàn chúng ta khỏi đống lửa. Cậu ta mất tích từ bốn giờ chiều, nếu bị kẹt đá thật thì hạ thân nhiệt đêm nay sẽ không trụ quá nửa đêm. Hà My, em tính sao?”',
      ],
      briefParagraphs: [
        'Hứa Kiên ném nắm muối trộn bột lưu huỳnh thẳng vào kẻ giả dạng anh Quang. Một tiếng rít sắc lạnh xé toạc màn đêm, bóng người kia tan loãng thành làn sương trắng xám lùi thẳng vào lùm trúc đen.',
        'Cả đoàn bàng hoàng chưa kịp hoàn hồn thì từ khe đá cách trại 30 mét bỗng vọng lại tiếng rên yếu ớt của anh Quang thật đang bị đá đè gãy chân!',
        'Bạn bọc kín mảnh chuông đồng cất đi. Hứa Kiên cảnh báo đó có thể là anh Quang thật sắp hạ thân nhiệt, hoặc một cái bẫy mới của rừng cấm — và chờ quyết định của bạn.',
      ],
      choices: [
        {
          id: 'r5_direct_rescue',
          text: 'Đeo dây thừng leo núi và đèn dự phòng, cùng Hứa Kiên rắc đường lưu huỳnh đi thẳng xuống khe đá cứu anh Quang thật ngay lập tức',
          nextNodeId: 'ch6_ravine_rescue',
          highlight: true,
          effects: { trust: 6, sanity: -4, clues: 2 },
        },
        {
          id: 'r5_flank_bamboo',
          text: 'Cẩn trọng trước bẫy phục kích: đề nghị cùng Hứa Kiên men theo dấu chân bùn vòng qua rìa lùm trúc đen để quan sát từ trên cao xuống khe đá trước',
          nextNodeId: 'ch6_bamboo_tracks',
          isPenaltyTrap: true,
          effects: { clues: 8, sanity: 4, trust: -16 },
        },
        {
          id: 'r5_team_lifeline',
          text: 'Không mạo hiểm tách lẻ hai nhóm: rắc vòng lưu huỳnh tạm quanh trại rồi buộc dây nối toàn đội làm dây kéo ứng cứu anh Quang từ mép khe đá',
          nextNodeId: 'ch6_camp_fortify',
          effects: { trust: 8, clues: 0, sanity: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['cuu', 'khe da', 'quang', 'xuong', 'ngay'],
          response:
            'Bạn không thể bỏ mặc đồng đội dưới khe đá lạnh buốt — bạn lập tức khoác cuộn dây thừng, cùng Hứa Kiên rắc lưu huỳnh mở đường xuống hạ nguồn.',
          targetNodeId: 'ch6_ravine_rescue',
          effects: { trust: 10, sanity: 5 },
        },
        {
          keywords: ['truc', 'vong', 'bay', 'quan sat', 'dau chan'],
          response:
            'Sự thận trọng của một kỹ sư trắc địa nhắc bạn không bao giờ lao thẳng vào điểm mù — bạn cùng Hứa Kiên vòng qua mép lùm trúc đen để kiểm soát địa hình trước.',
          targetNodeId: 'ch6_bamboo_tracks',
          effects: { clues: 10, sanity: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_ravine_rescue',
      defaultCustomReaction:
        'Quyết không để một thành viên nào bị bỏ lại trong rừng cấm, bạn siết chặt đèn pin phối hợp cùng Hứa Kiên tiến thẳng về phía khe đá.',
    },

    ch6_ravine_rescue: {
      id: 'ch6_ravine_rescue',
      chapter: 6,
      chapterTitle: 'Cuộc giải cứu giữa khe đá sương đỏ',
      location: 'Khe đá trũng · Hạ nguồn suối cạn (22:55)',
      paragraphs: [
        'Bỏ lại thầy Tùng, Minh và bé Linh co cụm trong vòng tròn rắc kín muối trộn lưu huỳnh quanh bếp lửa, bạn và Hứa Kiên nối dây thừng vào đai eo rồi lần bước xuống triền đá dốc trơn trượt. Càng xuống sâu lòng khe đá cạn, màn sương đỏ gạch càng đặc quánh lại đến mức luồng đèn pin chỉ xuyên qua nổi chưa đầy bốn mét. Mùi lưu huỳnh tự nhiên từ mạch đá ẩm hòa cùng mùi lá mục khiến cổ họng bạn khô rát, mỗi bước chân trượt trên rêu xanh đều như chực kéo cả hai xuống hố sâu.',
        'Chừng năm phút mò mẫm, chùm sáng của bạn rọi trúng một chiếc áo khoác gió rách toạc ngang vai. Anh Quang thật đang nằm ép sát vào vách đá vôi lạnh ngắt, gương mặt tím tái, môi nứt nẻ run lập cập và bàn chân phải bị kẹt cứng dưới một tảng đá hộc nặng cả trăm cân vừa lở xuống từ bờ taluy. Thấy ánh đèn của hai người, anh Quang bật khóc thành tiếng, hơi thở trắng muốt phả ra dày đặc từng luồng giữa đêm buốt giá — đó chắc chắn là một con người sống bằng xương bằng thịt!',
        '“Bọn em tới rồi, anh cố chịu một chút!” Bạn quỳ sụp xuống kiểm tra cổ chân anh Quang trong khi Hứa Kiên lấy ngay thanh sào đo đạc bằng thép cứng làm đòn bẩy kê lên tảng đá hộc. Anh Quang nắm chặt lấy cổ tay bạn, bàn tay anh lạnh nhưng vẫn còn nhịp mạch đập dồn dập: “Hà My… chiều nay lúc anh ra rửa mặt sau miếu… anh thấy dưới đáy vũng nước có mấy tảng đá khắc chữ cổ… Tự nhiên có ai đó huých mạnh sau lưng làm anh trượt thẳng xuống khe này! Suốt mấy tiếng qua anh nghe rõ có tiếng người giả giọng anh nói chuyện trên trại…”',
        'Một tiếng *rắc* khô khốc bất chợt vang lên ngay phía mép vực bên trên đầu hai người. Bạn ngẩng nhanh luồng đèn lên: dọc theo bờ khe đá đen kịt, ít nhất hai bóng hình cao gầy đang đứng im lặng cúi nhìn xuống, hơi sương đỏ từ dưới chân chúng tràn xuống khe như thác nước chậm. “Đừng nhìn lên! Đẩy cùng anh, một… hai… ba!” Hứa Kiên gồng nổi gân xanh trên cánh tay, dồn toàn lực ấn thanh thép xuống.',
        'Bạn nghiến răng dốc hết sức kéo mạnh vai anh Quang trượt ra khỏi khe đá đúng khoảnh khắc tảng đá hộc lăn ầm xuống đáy vực. Khi đỡ anh Quang dựa tạm vào vách hang khô phía đối diện để băng nẹp cổ chân, ánh đèn pin của bạn vô tình lướt qua bức tường dây leo ngay sau lưng anh — để lộ góc cạnh vuông vức của một tấm bia đá cổ phủ đầy rêu xanh cùng một khe hang ngầm hun hút gió lạnh thổi ra từ lòng đất.',
      ],
      briefParagraphs: [
        'Rắc lưu huỳnh mở đường xuống khe đá ngập sương đỏ, bạn và Hứa Kiên tìm thấy anh Quang thật bị tảng đá lớn đè kẹt cổ chân, hơi thở trắng phả ra rõ rệt — anh kể mình bị một bàn tay vô hình xô ngã từ chiều khi phát hiện đá khắc chữ sau miếu.',
        'Giữa lúc những bóng đen lặng lẽ xuất hiện trên mép vực nhìn xuống, bạn và Hứa Kiên hợp sức dùng sào thép bẩy đá cứu anh Quang thoát nạn.',
        'Khi đưa anh vào vách đá trú ẩn, ánh đèn pin của bạn bất ngờ chiếu trúng một tấm bia đá cổ và miệng hang đá vôi ẩn sau lớp dây leo!',
      ],
      choices: [
        {
          id: 'r6a_read_stele',
          text: 'Dùng dao gạt sạch lớp rêu dày trên tấm bia đá cổ để đọc bằng được lời răn của người xưa trước khi đưa anh Quang về tập hợp với đoàn',
          nextNodeId: 'ch7_ancient_stele',
          highlight: true,
          effects: { clues: 8, sanity: 2 },
        },
        {
          id: 'r6a_check_fissure',
          text: 'Nghe thấy tiếng nước chảy và nhịp gõ kim loại kỳ lạ vọng ra từ khe hang đá vôi sau tấm bia — tiến sát miệng hang kiểm tra ngay',
          nextNodeId: 'ch7_morse_earth',
          effects: { clues: 6, trust: 4, sanity: -4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_ancient_stele',
      defaultCustomReaction:
        'Vừa băng cố định cổ chân cho anh Quang, bạn vừa tranh thủ gạt lớp rêu bám trên tấm bia đá cổ ngay sát vách hang để tìm lời giải cho cơn ác mộng đêm nay.',
    },

    ch6_bamboo_tracks: {
      id: 'ch6_bamboo_tracks',
      chapter: 6,
      chapterTitle: 'Dấu chân bùn vào lùm trúc đen',
      location: 'Rừng trúc đen · Bờ Đông suối cạn (22:55)',
      paragraphs: [
        'Không lao thẳng xuống lòng khe đá đầy điểm mù, bạn kéo Hứa Kiên men theo triền dốc cao bên bờ lùm trúc đen, nơi những thân trúc mọc san sát tạo thành hàng rào chắn gió tự nhiên. Trên lớp bùn nhão dưới gốc trúc, chuỗi dấu chân trần đỏ quạch của bóng sương ban nãy hiện ra rành rành — nhưng kỳ lạ thay, càng đi sâu vào bên trong, những dấu chân ấy không dẫn xuống chỗ anh Quang mà lại rẽ ngoặt về phía một mô đá bằng phẳng ẩn kín dưới đám dây leo chằng chịt.',
        'Từ mỏm đá cao nhìn chéo xuống lòng khe bên dưới, luồng đèn pin hội tụ của Hứa Kiên nhanh chóng xác nhận anh Quang thật đang nằm kẹt chân dưới một tảng đá lở, hai tay ôm ngực run cầm cập và thở ra làn khói trắng dày đặc. Không có bóng đen nào phục kích ngay sát chỗ anh ấy — nhưng phía bên kia bờ suối cạn, làn sương đỏ đang tụ thành những vệt dài uốn lượn như đang tìm cách vòng lại bao vây khu trại chính.',
        '“An toàn để xuống cứu Quang rồi,” Hứa Kiên thì thầm, buộc nhanh đầu dây thừng vào gốc trúc già cổ thụ rồi trượt xuống trước bằng động tác gọn gàng của lính đặc công rừng núi. Chỉ mất chưa đầy bốn phút phối hợp nhịp nhàng, hai người đã dùng sào đo đạc bẩy được tảng đá nặng, kéo anh Quang lên khỏi lòng khe đầy hơi khí lạnh. Anh Quang thở hổn hển trong nước mắt, kể đứt quãng rằng chiều nay mình bị đẩy trượt xuống vực đúng lúc cúi nhìn những ký hiệu lạ khắc dưới đáy vũng nước sau miếu.',
        'Trong lúc Hứa Kiên cõng anh Quang tạm ngồi tựa lưng vào mô đá khô ráo trên sườn trúc, bạn dùng đèn pin rọi lại điểm dừng của chuỗi dấu chân bùn đỏ cách đó đúng ba bước chân. Dấu chân biến mất hoàn toàn trước một khe nứt đá vôi ăn sâu vào lòng núi — nơi dòng nước tưởng như đã cạn khô của con suối thực chất đang chảy luồn âm thầm qua hang ngầm hướng thẳng về phía Đông!',
        'Ngay cạnh cửa khe hang ẩm ướt, gạt lớp dây leo rậm rạp sang một bên, ánh sáng trắng rọi thẳng vào một tấm bia đá khắc chữ cổ mờ nhòe cùng một chuỗi tiếng gõ *cốc… cốc… cốc…* đều đặn đến rợn người vừa vọng lên từ sâu trong lòng đá.',
      ],
      briefParagraphs: [
        'Men theo lùm trúc đen kiểm soát địa hình từ trên cao, bạn và Hứa Kiên xác nhận không có bẫy phục kích rồi nhanh chóng xuống khe đá giải cứu anh Quang thật bị đá đè.',
        'Theo sát điểm kết thúc của dấu chân bùn đỏ, bạn phát hiện dòng suối tưởng đã cạn thực ra chảy ngầm qua một khe hang đá vôi hướng Đông.',
        'Ngay trước cửa hang hiện ra một tấm bia đá cổ phủ rêu — và từ sâu trong lòng đá bất ngờ vọng ra những nhịp gõ đều đặn đầy bí ẩn.',
      ],
      choices: [
        {
          id: 'r6b_stele_first',
          text: 'Soi kỹ tấm bia đá cổ trước cửa hang để giải mã sơ đồ bản làng xưa và những lời cảnh báo khắc trên đá',
          nextNodeId: 'ch7_ancient_stele',
          effects: { clues: 8, sanity: 2 },
        },
        {
          id: 'r6b_morse_first',
          text: 'Dừng lại lắng nghe nhịp gõ vọng từ lòng hang — Hứa Kiên bỗng tái mặt nhận ra đó là nhịp mã Morse cầu cứu của đơn vị anh năm xưa',
          nextNodeId: 'ch7_morse_earth',
          highlight: true,
          effects: { clues: 6, trust: 6, sanity: -4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_morse_earth',
      defaultCustomReaction:
        'Âm thanh gõ đều đặn vọng lên từ lòng hang đá vôi khiến cả hai sững người — bạn tiến lại gần miệng hang lắng nghe cùng Hứa Kiên.',
    },

    ch6_camp_fortify: {
      id: 'ch6_camp_fortify',
      chapter: 6,
      chapterTitle: 'Vòng tròn lưu huỳnh và dây sinh mệnh',
      location: 'Rìa khe đá · Đường nối khu trại (22:55)',
      paragraphs: [
        '“Không tách đoàn nữa!” Giọng bạn vang lên dứt khoát giữa tiếng gió rít, khiến cả thầy Tùng lẫn kỹ sư Minh đang nhốn nháo lập tức im bặt. “Chúng ta đã thấy chuyện gì xảy ra khi anh Quang đi lẻ chiều nay. Rắc hết nửa túi lưu huỳnh thành vành đai dọc mép trại, rồi cả bốn người ở trên buộc dây thừng chính làm điểm neo, cầm đèn pha chiếu sáng toàn bộ lòng khe để em với anh Kiên xuống kéo anh Quang lên!”',
        'Hứa Kiên gật đầu tán thưởng ngay lập tức, ánh mắt lộ rõ sự tin cậy dành cho cô kỹ sư trẻ vốn mới hôm qua còn run rẩy khi nghe tiếng cú kêu. Có dây thừng nối liền và ba luồng đèn pha đồng loạt rọi xuống từ mép vực, nỗi sợ hãi vô hình trong lòng mọi người dịu đi trông thấy. Ngay cả bé Linh cũng lau nước mắt, hai tay siết chặt sợi dây thừng cạnh Minh để giữ lực căng cho bạn và Hứa Kiên leo xuống.',
        'Dưới đáy khe đá mù mịt sương đỏ, anh Quang thật đang co quắp dưới tảng đá hộc nặng trịch, cổ chân sưng tấy nhưng hơi thở trắng vẫn đều đặn tỏa ra giữa đêm lạnh. Nhờ ánh sáng dồi dào từ trên chiếu xuống, Hứa Kiên nhanh chóng tìm được điểm tựa chuẩn xác cho cây sào thép, bẩy nhích tảng đá lên vài phân vừa đủ để bạn kéo anh Quang ra ngoài. Khi cả đội hợp lực kéo sợi dây đưa anh Quang lên khỏi mép khe, Minh bật khóc ôm chầm lấy vai đồng đội, liên miệng xin lỗi vì sự hồ đồ của mình.',
        'Đưa anh Quang tựa vào vách đá vôi tránh gió sát lùm trúc đen, bạn tranh thủ quấn băng thun cố định cổ chân cho anh. Anh Quang nắm chặt tay bạn, giọng run run nhưng tỉnh táo lạ thường: “Hà My… dưới đáy khe đá lúc nãy anh nằm úp tai xuống đất, anh nghe rõ mồn một tiếng nước chảy ầm ầm ngay dưới chân mình, với cả tiếng ai đó gõ vào vách đá đều đặn ba nhịp một lần… như kêu cứu ấy!”',
        'Lời anh Quang vừa dứt, Hứa Kiên lập tức đứng bật dậy, quét luồng đèn pin men dọc vách đá vôi sau lưng cả nhóm. Lớp dây leo chằng chịt được lưỡi dao đi rừng phạt gọn trong hai nhát chém, để lộ ra một cửa hang đá ẩm ướt hun hút gió lạnh — và dựng sừng sững ngay bên phải cửa hang là một tấm bia đá cổ bị rêu xanh phủ kín.',
      ],
      briefParagraphs: [
        'Bạn kiên quyết không tách đoàn, tổ chức cả đội buộc dây thừng làm điểm neo và rọi đèn từ trên cao hỗ trợ bạn cùng Hứa Kiên xuống khe đá cứu anh Quang thật lên an toàn.',
        'Đoàn tụ trong nước mắt và sự ăn năn của kỹ sư Minh, anh Quang tiết lộ khi nằm dưới khe đá anh nghe rõ tiếng nước chảy ngầm cùng tiếng gõ ba nhịp đều đặn vọng lên từ lòng đất.',
        'Hứa Kiên phạt sạch lớp dây leo sau vách đá trú ẩn, để lộ miệng hang đá vôi và một tấm bia đá cổ phủ đầy rêu xanh.',
      ],
      choices: [
        {
          id: 'r6c_inspect_stele',
          text: 'Cùng cả nhóm kiểm tra tấm bia đá cổ trước cửa hang để nắm rõ quy luật sinh tồn của vùng lõi rừng cấm',
          nextNodeId: 'ch7_ancient_stele',
          highlight: true,
          effects: { clues: 6, trust: 6, sanity: 2 },
        },
        {
          id: 'r6c_inspect_morse',
          text: 'Tiến sát miệng hang đá vôi cùng Hứa Kiên để xác minh nguồn phát tín hiệu gõ ba nhịp mà anh Quang vừa nghe thấy',
          nextNodeId: 'ch7_morse_earth',
          effects: { clues: 8, trust: 2, sanity: -4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_ancient_stele',
      defaultCustomReaction:
        'Giữ cả đội đứng gọn trong tầm mắt, bạn tiến lại gạt lớp rêu xanh trên tấm bia đá cổ để tìm manh mối về con đường thoát khỏi thung lũng.',
    },

    ch7_ancient_stele: {
      id: 'ch7_ancient_stele',
      chapter: 7,
      chapterTitle: 'Ba điều cấm kỵ trên bia đá cổ',
      location: 'Trước cửa khe hang đá vôi · Sau lùm trúc đen (23:25)',
      paragraphs: [
        'Bạn lấy bình nước rửa trôi lớp bùn bám rồi dùng sống dao của Hứa Kiên cẩn thận cạo đi mảng rêu xanh dày cộp trên mặt tấm bia đá vôi. Dưới luồng sáng đèn pin chiếu nghiêng tạo bóng nổi, những nét đục sâu hoắm từ cả trăm năm trước dần hiện ra rõ mồn một. Nửa trên tấm bia là một sơ đồ địa hình sơ khai vẽ hình lòng chảo bị kẹp giữa hai dãy núi dựng đứng, ở giữa là con suối uốn lượn chảy chìm vào một vòm hang hướng về phía mặt trời mọc.',
        'Nửa dưới tấm bia khắc song song hai cột chữ Nôm cổ và chữ Quốc ngữ lối cũ, nét chữ sắc lạnh như vết dao cứa vào đá: “ĐẤT KHÍ ĐỘC ẨN HANG SÂU — ĐÊM SƯƠNG ĐỎ CHỚ GỌI TÊN NGƯỜI — QUA SUỐI PHẢI DẬP CHUÔNG XIN ĐƯỜNG.” Phía dưới cùng có thêm một dòng khắc nông hơn, nét chữ vội vã mới chỉ chừng vài chục năm trở lại đây: “Kẻ phá rừng chôn thân đáy suối, động đất thiêng chớ mong thấy sáng.”',
        'Bạn vội vàng mở cuốn sổ đo đạc không thấm nước, chép nhanh sơ đồ và từng chữ trên bia trong khi tim đập dồn dập. Ghép với kiến thức địa chất của mình, bạn bỗng lạnh gáy nhận ra điều bất thường: sơ đồ trên bia khớp đến chín mươi phần trăm với đường đồng mức bạn tự đo tay chiều qua — nhưng hoàn toàn khác biệt với bản đồ kỹ thuật mà thầy Tùng phát cho cả đoàn trước chuyến đi! Trên bản đồ của thầy Tùng, toàn bộ khu vực miếu đá và hệ thống hang ngầm hướng Đông này đều bị cố tình xóa trắng.',
        'Chưa kịp chia sẻ nghi vấn ấy với Hứa Kiên, một chuỗi âm thanh kim loại vang vọng rất khẽ nhưng đều đặn đến rợn người bỗng dội lên từ sâu bên trong cửa hang đá vôi tối om ngay cạnh tấm bia: *cốc-cốc-cốc… cốc—cốc—cốc… cốc-cốc-cốc*. Đúng ba nhịp ngắn, ba nhịp dài, ba nhịp ngắn — tín hiệu SOS bằng mã Morse chuẩn xác tuyệt đối!',
        'Toàn thân Hứa Kiên lập tức căng cứng. Gương mặt rắn rỏi của anh thoáng qua một tia chấn động hiếm hoi khi anh quay phắt về phía khe hang hun hút gió lạnh: “Đó là tín hiệu cầu cứu bằng ống thép gõ vách đá của trinh sát biên phòng. Năm năm trước, đội trưởng cũ của anh từng dạy đúng nhịp này để liên lạc khi mất sóng bộ đàm… Trong hang có người sống, hoặc có thứ gì đó đã học thuộc cả mật hiệu của đơn vị anh.”',
      ],
      briefParagraphs: [
        'Cạo sạch rêu trên tấm bia cổ, bạn giải mã được sơ đồ hang ngầm hướng Đông và Ba Điều Cấm Kỵ: đất khí độc ẩn hang sâu, đêm sương đỏ tuyệt đối không gọi tên người, qua suối phải dập chuông xin đường.',
        'Bạn còn phát hiện một điểm đáng ngờ: khu vực miếu đá và hang ngầm trên bia cổ đã bị xóa sạch một cách bất thường khỏi bản đồ do thầy Tùng cung cấp.',
        'Bất ngờ từ sâu trong cửa hang đá vôi vang lên chuỗi nhịp gõ mã Morse SOS chuẩn xác — đúng mật hiệu của đơn vị biên phòng năm xưa khiến Hứa Kiên biến sắc.',
      ],
      choices: [
        {
          id: 'r7a_regroup_check',
          text: 'Ghi chép kỹ tấm bia rồi đưa cả đoàn vào mái đá sát cửa hang trú sương trước, đồng thời để mắt sát sao đến thái độ khả nghi của thầy Tùng',
          nextNodeId: 'ch8_team_fracture',
          highlight: true,
          effects: { clues: 6, trust: 2, sanity: 4 },
        },
        {
          id: 'r7a_warn_mist',
          text: 'Cảnh báo ngay cho mọi người điều cấm kỵ “không gọi tên trong sương đỏ” — vừa quay lại thì thấy màn sương dày đã dâng ngập ngang đầu gối quanh chỗ bé Linh',
          nextNodeId: 'ch8_linh_hallucination',
          isPenaltyTrap: true,
          effects: { clues: 2, trust: 4, sanity: -18 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_team_fracture',
      defaultCustomReaction:
        'Bạn khép cuốn sổ tay lại, nắm chặt những quy luật vừa giải mã được rồi cùng Hứa Kiên tập hợp mọi người về phía mái đá cửa hang tránh làn sương độc đang dâng cao.',
    },

    ch7_morse_earth: {
      id: 'ch7_morse_earth',
      chapter: 7,
      chapterTitle: 'Tín hiệu ba nhịp từ lòng đất',
      location: 'Cửa hang đá ngầm · Mạch suối chảy chìm (23:25)',
      paragraphs: [
        'Tiếng gõ kim loại vọng từ sâu trong khe hang đá vôi rõ ràng đến mức khiến da gà dọc hai cánh tay bạn nổi lên từng mảng: *tích-tích-tích… tè-tè-tè… tích-tích-tích*. Không phải tiếng nước nhỏ giọt ngẫu nhiên, càng không phải đá lở. Đó là nhịp mã Morse SOS chuẩn mực từng phần trăm giây, dội qua vòm đá ẩm ướt rồi chìm vào tiếng nước suối chảy ngầm ầm ì ngay bên dưới chân hai người.',
        'Hứa Kiên chậm rãi thu gọn luồng sáng đèn pin lại thành tia nhỏ, hơi thở anh trầm xuống nặng trĩu. “Nhịp gõ này…” anh khẽ nói, đôi mắt phảng phất ký ức đau đáu của năm năm trước, “trước khi mất tích trong đợt truy quét lâm tặc mùa mưa năm 2021, đội trưởng Toàn — người dẫn dắt anh từ ngày mới nhập ngũ — luôn dặn cả tổ nếu rơi xuống hang cạn mất sóng vô tuyến thì dùng ca sắt gõ đúng nhịp này vào vách đá vôi để dẫn âm. Không thể nào có người sống trụ suốt năm năm dưới hang này được… trừ khi có thứ khác đang gõ, hoặc gió lùa tạo ra cái bẫy.”',
        'Bạn quỳ xuống cạnh miệng hang, buộc chiếc khăn tay thấm nước suối sạch lên che mũi rồi chiếu đèn sang phiến đá phẳng bên phải lối vào. Sau lớp dương xỉ um tùm hiện ra một tấm bia cổ khắc song song chữ Nôm và chữ Quốc ngữ cũ kỹ: “Đất khí độc ẩn hang sâu, đêm sương đỏ chớ gọi tên người, qua suối phải dập chuông xin đường.” Bên trên dòng cảnh báo là nét chạm khắc sơ đồ dòng suối ngầm ăn xuyên lòng núi trổ thẳng ra cửa rừng hướng Đông.',
        'Ánh mắt dân trắc địa của bạn lập tức khựng lại khi đối chiếu hình vẽ trên đá với cuốn bản đồ in màu mà thầy Tùng phát cho cả nhóm hồi đầu tuần. Ở tọa độ này, bản đồ của thầy Tùng vẽ một dải đồi đất thoai thoải không hề có hang động, không có miếu cổ, thậm chí còn đánh dấu sẵn hàng loạt điểm khoan phá đá! Một nghi vấn lạnh người vụt lóe lên trong đầu bạn: người trả lương gấp ba cho chuyến khảo sát này thực sự đang giấu giếm điều gì?',
        'Ngay lúc bạn vừa chụp nhanh mặt bia đá bằng chiếc điện thoại đã cạn gần hết pin, một mùi ngọt lợ pha lẫn mùi trứng thối rất nhẹ bắt đầu luồn từ đáy khe suối ngược lên, kéo theo làn sương đỏ quánh như máu loãng tràn sát mép giày. Từ phía sau lưng, giọng thầy Tùng gắt gỏng vang lên giữa màn đêm đang đặc quánh lại.',
      ],
      briefParagraphs: [
        'Tín hiệu gõ vọng từ lòng hang đá vôi đúng chuẩn mã Morse SOS — mật hiệu cũ của đội trưởng biên phòng mất tích năm năm trước khiến Hứa Kiên chấn động.',
        'Bên cạnh miệng hang, bạn phát hiện tấm bia cổ ghi ba điều cấm kỵ (khí độc hang sâu, sương đỏ chớ gọi tên, qua suối dập chuông xin đường) cùng sơ đồ lối thoát hướng Đông — khu vực vốn bị xóa trắng đầy mờ ám trên bản đồ của thầy Tùng.',
        'Khi khí lạ pha mùi lưu huỳnh bắt đầu bốc lên cùng làn sương đỏ, phía sau lưng vang lên tiếng cãi vã căng thẳng từ nhóm còn lại.',
      ],
      choices: [
        {
          id: 'r7b_confront_team',
          text: 'Quay ngay về chỗ cả đoàn đang tranh cãi gay gắt dưới mái đá để kiểm soát tình hình và dò xét phản ứng của thầy Tùng',
          nextNodeId: 'ch8_team_fracture',
          effects: { clues: 6, trust: -2, sanity: 2 },
        },
        {
          id: 'r7b_check_linh',
          text: 'Thấy luồng khí ngọt lợ dễ gây ảo giác đang tràn thẳng về phía chỗ bé Linh ngồi một mình — lao ngay tới giữ bé Linh lại',
          nextNodeId: 'ch8_linh_hallucination',
          highlight: true,
          effects: { trust: 8, sanity: -4, clues: 0 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_team_fracture',
      defaultCustomReaction:
        'Giữ chặt manh mối về tấm bia và bản đồ sai lệch trong đầu, bạn nhanh chóng cùng Hứa Kiên quay lại mái đá nơi các đồng đội đang bắt đầu mất bình tĩnh.',
    },

    ch8_team_fracture: {
      id: 'ch8_team_fracture',
      chapter: 8,
      chapterTitle: 'Đêm chia rẽ bên đống than tàn',
      location: 'Mái đá trú ẩn cạnh cửa hang (23:55)',
      paragraphs: [
        'Chưa đến nửa đêm nhưng ranh giới mong manh của lý trí trong đoàn khảo sát đã rạn nứt thành từng mảnh. Dưới mái đá chật hẹp nơi anh Quang đang nằm quấn chăn giữ nhiệt, thầy Tùng và kỹ sư Minh đang gân cổ tranh cãi kịch liệt đến mức hơi thở trắng phả ra nghi ngút giữa không trung lạnh giá. Gương mặt vốn đạo mạo, điềm đạm của thầy Tùng giờ méo mó vì hoảng sợ pha lẫn cơn nóng nảy bất thường.',
        '“Bỏ hết máy thủy bình, bỏ hết lều bạt lại! Ngay bây giờ quay ngược theo con đường cũ chạy về phía Tây!” thầy Tùng quát lớn, hai tay ôm chặt chiếc cặp da khóa số vào trước ngực như bảo vật. “Cậu Kiên đừng có lôi chuyện ma quỷ hay hang ngầm ra dọa nữa! Hợp đồng ghi rõ tôi là trưởng đoàn học thuật, tôi ra lệnh rút quân ngay lập tức! Nếu cậu Quang không đi nổi thì để hai người khỏe cõng, còn không cứ đánh dấu tọa độ sáng mai gọi cứu hộ vào sau!”',
        'Kỹ sư Minh nghe đến câu “bỏ lại” thì bật dậy run rẩy phản pháo: “Thầy điên rồi à?! Đường cũ phía Tây giờ sương đỏ ngập kín đến ngang đầu người rồi, vừa nãy con quái vật giả dạng anh Quang cũng lẩn ra đúng hướng đó! Chính thầy là người nằng nặc bắt chúng tôi vượt qua bờ suối cạn dù ông Lùng đã quỳ xuống van xin đừng vào, giờ xảy ra chuyện thầy lại đòi bỏ người ở lại là sao?!”',
        'Trong lúc hai người đàn ông gầm ghè suýt lao vào xô xát, không một ai để ý thấy ở góc ngoài cùng sát vệt sương đỏ, bé Linh đã lặng lẽ tháo chiếc khăn che mũi xuống. Đôi mắt cô thực tập sinh mới hai mươi tuổi trở nên đờ đẫn, mông lung như đang mộng du. Môi Linh mấp máy nở một nụ cười ngây dại, bàn chân đi tất mỏng khẽ bước ra khỏi rìa đá hướng về phía màn sương dày đặc: “Mẹ ơi… sao mẹ đứng ngoài đó lạnh thế… chờ con ra với…”',
        'Tim bạn thót lên tận cổ! Đúng lúc bạn định lao tới kéo Linh lại, thầy Tùng giật mạnh vai Minh khiến chiếc cặp da đen nặng trịch tuột khỏi tay ông ta, rơi *bịch* một tiếng khô khốc xuống nền đá sỏi. Góc khóa đồng bật cong, để lộ mép một phong bì hồ sơ đóng dấu đỏ chót bên trong — nhưng thầy Tùng hốt hoảng vồ lấy chiếc cặp nhanh như cắt, ánh mắt hoảng loạn liếc vội sang bạn xem bạn đã kịp nhìn thấy gì chưa.',
      ],
      briefParagraphs: [
        'Đêm gần về khuya, đoàn khảo sát nổ ra cuộc cãi vã dữ dội: thầy Tùng nhất quyết đòi bỏ hết thiết bị chạy ngược về đường cũ phía Tây, thậm chí ám chỉ bỏ anh Quang lại đợi cứu hộ, bị kỹ sư Minh phản đối kịch liệt.',
        'Giữa cơn hỗn loạn, bạn phát hiện hai điều cùng lúc: bé Linh trúng khí độc bắt đầu mộng du bước ra màn sương đỏ theo tiếng gọi ảo giác của mẹ, còn thầy Tùng làm rơi chiếc cặp da để lộ mép tập hồ sơ mật đóng dấu đỏ đầy khuất tất.',
      ],
      choices: [
        {
          id: 'r8a_save_linh_cave',
          text: 'Lao tới bịt khăn ướt lên mũi kéo bé Linh trở lại, dứt khoát yêu cầu toàn đội rút sâu vào ngách khô trong hang đá vôi tránh luồng khí độc gây ảo giác',
          nextNodeId: 'ch9_cave_journal',
          highlight: true,
          effects: { trust: 6, sanity: 5, clues: 0 },
        },
        {
          id: 'r8a_press_tung',
          text: 'Giữ chặt cánh tay Linh kéo về cho Hứa Kiên trấn an, đồng thời lạnh giọng hỏi thẳng thầy Tùng tại sao bản đồ của ông xóa sạch ngôi miếu cổ và trong cặp da đang giấu gì',
          nextNodeId: 'ch9_cave_journal',
          isPenaltyTrap: true,
          effects: { clues: 8, trust: -18, sanity: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['linh', 'keo', 'khan', 'cuu', 'hang'],
          response:
            'Bạn không chần chừ một giây, lao tới bịt khăn ẩm kéo bé Linh khỏi luồng khí độc rồi cùng Hứa Kiên đưa cả nhóm lùi vào ngách hang khô tránh sương.',
          targetNodeId: 'ch9_cave_journal',
          effects: { trust: 10, sanity: 5 },
        },
        {
          keywords: ['tung', 'cap', 'ho so', 'ban do', 'hoi'],
          response:
            'Bạn vừa kịp giữ Linh lại vừa ghi chặt trong đầu vệt dấu đỏ ló ra từ cặp thầy Tùng — câu trả lời chắc chắn nằm ngay trong khe hang phía trước.',
          targetNodeId: 'ch9_cave_journal',
          effects: { clues: 12 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_cave_journal',
      defaultCustomReaction:
        'Bạn kịp thời kéo bé Linh thoát khỏi làn sương đỏ đang cuộn tới, rồi cùng Hứa Kiên dẫn toàn bộ đoàn người tránh gió vào sâu trong ngách hang đá vôi.',
    },

    ch8_linh_hallucination: {
      id: 'ch8_linh_hallucination',
      chapter: 8,
      chapterTitle: 'Tiếng mẹ gọi ngoài màn sương đỏ',
      location: 'Rìa vách đá · Giữa vòng sương đặc (23:55)',
      paragraphs: [
        'Luồng khí mang mùi ngọt lợ pha lẫn mùi lưu huỳnh ấm ẩm trườn từ đáy khe lên nhanh hơn bạn tưởng. Vừa quay lại mép mái đá trú ẩn, bạn đã thấy bé Linh đứng dậy từ lúc nào, đôi giày đi rừng vứt chỏng chơ bên cạnh, bàn chân trần đi tất trắng đang chậm rãi bước từng bước vô hồn ra khỏi vành đai muối lưu huỳnh hướng thẳng vào màn sương đỏ quánh.',
        '“Linh! Đứng lại!” Bạn suýt buột miệng gọi to nhưng kịp nhớ tới dòng chữ răn trên tấm bia cổ — *Đêm sương đỏ chớ gọi tên người* — nên vội nuốt ngược âm thanh xuống cổ họng, chỉ nghiến răng lao vút tới vòng tay ôm chặt ngang eo cô bé kéo giật về phía sau. Thế nhưng sức vùng vẫy của cô gái nhỏ nhắn lại mạnh đến đáng sợ; Linh bật khóc nức nở, tay chỉ ra khoảng không mờ đục trước mặt: “Chị My thả em ra! Mẹ em đứng ngay kia kìa! Mẹ đang gọi tên ở nhà của em kìa chị không nghe thấy à?!”',
        'Trong một tích tắc đầu óc hơi quay cuồng vì hít phải luồng khí nặng mùi, chính tai bạn cũng thoáng nghe thấy giữa tiếng lá trúc xào xạc một giọng phụ nữ dịu dàng, thổn thức gọi vang từ sâu trong bóng tối — khiến sống lưng bạn dựng lạnh. Hứa Kiên lập tức đổ nước sạch lên hai chiếc khăn mặt, một chiếc áp nhanh lên mũi miệng bé Linh, một chiếc buộc vòng qua mặt bạn: “Nín thở ba giây rồi hít qua khăn ướt! Khí độc địa chất đang đánh vào thính giác đấy, không có ai ngoài đó cả!”',
        'Vừa lúc bé Linh nôn khan rồi òa khóc tỉnh táo lại trong vòng tay bạn, thầy Tùng từ phía trong mái đá bỗng nổi điên quát ầm lên: “Thấy chưa?! Ở đây toàn khí độc với ma quỷ! Tôi không ở lại thêm một phút nào nữa! Minh, thu gọn máy móc chạy ngược về phía Tây với tôi ngay — ai muốn chui vào cái hang chết tiệt kia thì tự đi mà chết!”',
        'Kỹ sư Minh lắc đầu nguầy nguậy bám lấy cánh tay Hứa Kiên không chịu đi theo thầy Tùng. Trong cơn giằng co đầy hoảng loạn, thầy Tùng trượt gót giày trên rêu ướt, ngã ngồi xuống đất làm chiếc cặp da đen tuột khỏi tay đập mạnh vào tảng đá vôi một tiếng *cốp* vang dội. Nắp khóa đồng bật hở một khe nhỏ, nhưng ông ta lập tức bò lết tới ôm ghì lấy nó như ôm mạng sống, ánh mắt hoảng hốt tột độ trước khi Hứa Kiên lạnh lùng ra lệnh cho cả sáu người rút sâu vào ngách hang khô phía trên mực khí nặng.',
      ],
      briefParagraphs: [
        'Bé Linh trúng luồng khí độc gây ảo giác, bỏ giày đi chân trần định bước thẳng vào màn sương đỏ theo tiếng gọi dịu dàng giả giọng mẹ ruột. Bạn kịp nhớ quy luật không gọi to tên người, lao tới ôm giữ Linh lại trong khi Hứa Kiên áp khăn ướt giải độc cho cả hai.',
        'Thầy Tùng hoảng loạn đòi bỏ mặc tất cả để kéo Minh chạy ngược về đường cũ phía Tây, nhưng bị Minh từ chối. Trong lúc giằng co, ông ta làm rơi chiếc cặp da đen khóa số xuống đá, để lộ thái độ giấu giếm đầy mờ ám.',
      ],
      choices: [
        {
          id: 'r8b_comfort_enter',
          text: 'Ôm vai trấn an bé Linh, buộc khăn ẩm cho cả đội rồi theo Hứa Kiên tiến lên ngách hang đá vôi cao ráo tránh tầng khí độc sát mặt đất',
          nextNodeId: 'ch9_cave_journal',
          highlight: true,
          effects: { trust: 8, sanity: 5, clues: 0 },
        },
        {
          id: 'r8b_note_briefcase',
          text: 'Ghi nhớ ngay vết khóa bật hở trên cặp da của thầy Tùng và thì thầm với Hứa Kiên hãy để mắt đến ông ta khi cả đoàn tiến vào hang đá vôi',
          nextNodeId: 'ch9_cave_journal',
          effects: { clues: 8, trust: -2, sanity: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_cave_journal',
      defaultCustomReaction:
        'Giữ chặt chiếc khăn ướt che mũi cho bé Linh, bạn cùng Hứa Kiên kiên quyết dẫn cả sáu người rời khỏi tầng khí độc sát đáy khe để tiến lên ngách hang khô ráo.',
    },
    ch9_cave_journal: {
      id: 'ch9_cave_journal',
      chapter: 9,
      chapterTitle: 'Nhật ký năm 1998 dưới lòng hang đá vôi',
      location: 'Ngách tránh gió trong hang đá vôi (00:30)',
      paragraphs: [
        'Vừa leo lên bậc đá vôi cao hơn mặt suối chừng bốn mét sâu trong lòng hang, không khí đặc quánh mùi lưu huỳnh lập tức loãng hẳn nhờ luồng gió tự nhiên lùa xuống từ những khe hở nhỏ trên vòm đá. Hứa Kiên lấy bình oxy y tế mini trong ba lô sơ cứu cho anh Quang và bé Linh hít vài hơi sâu, rồi thận trọng giơ cao chiếc đèn pin lần theo tiếng gõ *cốc-cốc-cốc* vẫn vang lên đều đặn ở góc sâu nhất của ngách hang.',
        'Luồng sáng dừng lại trên một cảnh tượng vừa làm bạn nhẹ nhõm vừa khiến sống lưng ớn lạnh. Treo lủng lẳng bên cạnh khe gió hẹp là một chiếc bi-đông inox quân đội đã móp méo, buộc bằng đoạn dây dù sờn rách; mỗi khi luồng khí ngầm từ đáy hang phun lên theo chu kỳ áp suất đều đặn, chiếc bi-đông lại đung đưa gõ đúng ba nhịp vào vách đá vôi — nhưng bên dưới nó là một chiếc ba lô vải bạt quân nhu rêu mốc, một chiếc máy bộ đàm sóng ngắn đã chảy pin, và chiếc biển tên bằng đồng hoen gỉ của người đội trưởng biên phòng mất tích năm năm trước.',
        'Đôi vai rộng của Hứa Kiên khẽ chùng xuống trong giây lát. Anh quỳ một gối xuống đất, cẩn thận nhấc từ ngăn trong chiếc ba lô cũ ra một túi vải dầu chống thấm nước vẫn còn nguyên vẹn. Bên trong là cuốn sổ nhật ký công tác ố vàng ghi chép từ cuộc điều tra hồ sơ năm 1998 đến chuyến truy quét cuối cùng năm 2021. Bạn ghé đèn pin đọc lướt từng trang chữ viết tay run rẩy bằng bút chì, và lần đầu tiên suốt ba đêm kinh hoàng, hai mảnh ghép tưởng như đối nghịch hoàn toàn của khu rừng cấm bỗng khớp lại với nhau rợn người.',
        'Nửa thứ nhất là khoa học địa chất thuần túy: đáy thung lũng suối cạn này nằm đè lên một túi khí mê-tan và hydro sunfua rò rỉ từ đứt gãy đá vôi, mỗi khi sương đêm lạnh hạ thấp áp suất sẽ đọng sát mặt đất gây ảo giác thính giác cực mạnh, kích hoạt nỗi sợ nguyên thủy và khiến người yếu tim nghe tiếng người thân gọi; kết hợp với mỏ quặng sắt manhetit khổng lồ ngay dưới lòng suối làm tê liệt toàn bộ GPS, la bàn và sóng vô tuyến.',
        'Nhưng nửa thứ hai lại không một công thức địa chất nào giải thích nổi. Trang cuối cuốn nhật ký vẽ lại vụ thảm sát và chôn vùi nhóm lâm tặc phá rừng trái phép năm 1998 khi chúng đập phá ngôi miếu đá cổ để mở đường chở gỗ trắc rồi bị trận lũ quét bùn đỏ chôn sống cả bảy tên dưới lòng suối cấm. Dòng mực chì cuối cùng của người đội trưởng tiền nhiệm Hứa Kiên gạch chân hai lần đầy tuyệt vọng: “Đừng tin kẻ trả tiền mở đường. Khí độc chỉ là nửa chuyện — oán khí dưới suối chưa bao giờ tan. Nếu sương đỏ dâng mà thấy bóng dư, tuyệt đối không gọi tên ai; phải trả đồ về miếu cổ hoặc men theo mạch nước ngầm hướng Đông ra trạm kiểm lâm trước bình minh.”',
      ],
      briefParagraphs: [
        'Lên ngách hang đá vôi cao ráo tránh khí độc, Hứa Kiên phát hiện nguồn tiếng gõ Morse là chiếc bi-đông quân đội treo cạnh khe gió — đặt ngay bên chiếc ba lô cũ và cuốn nhật ký chống thấm của đội trưởng biên phòng mất tích năm năm trước.',
        'Cuốn nhật ký ghép nối hai nửa sự thật: túi khí mê-tan/lưu huỳnh gây ảo giác kèm mỏ quặng sắt phá sóng GPS — và lời nguyền từ vụ bảy tên lâm tặc phá miếu cổ bị lũ bùn đỏ chôn vùi năm 1998 dưới suối cấm.',
        'Dòng cảnh báo cuối cùng khiến bạn và Hứa Kiên lạnh gáy: “Đừng tin kẻ trả tiền mở đường. Đừng gọi tên trong sương đỏ. Trả vật lên miếu cổ hoặc theo mạch nước ngầm hướng Đông trước bình minh.”',
      ],
      choices: [
        {
          id: 'r9_check_briefcase',
          text: 'Bừng tỉnh trước câu “Đừng tin kẻ trả tiền mở đường” — lợi dụng lúc thầy Tùng quay đi kiểm tra cổ chân anh Quang, liếc nhìn tờ giấy vừa tuột khỏi khe cặp da bị bung khóa của ông ta',
          nextNodeId: 'ch10_secret_dossier',
          highlight: true,
          effects: { clues: 8, sanity: 2, trust: -2 },
        },
        {
          id: 'r9_confront_tung',
          text: 'Đọc lớn dòng cảnh báo trong nhật ký trước mặt cả đoàn và chất vấn thẳng thầy Tùng về bản đồ đã bị xóa trắng miếu cổ lẫn mục đích thật của chuyến khảo sát',
          nextNodeId: 'ch10_tung_confrontation',
          isPenaltyTrap: true,
          effects: { clues: 6, trust: -18, sanity: 4 },
        },
        {
          id: 'r9_private_kien',
          text: 'Kéo Hứa Kiên sang góc hang xem lại vết sẹo cũ trên cẳng tay anh và đối chiếu cuốn nhật ký 1998 với bản đồ vẽ tay của bạn trước khi đối chất thầy Tùng',
          nextNodeId: 'ch10_kien_scar',
          effects: { trust: 8, clues: 2, sanity: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['ho so', 'cap', 'tung', 'kiem tra', 'giay'],
          response:
            'Dòng cảnh báo “Đừng tin kẻ trả tiền mở đường” như gáo nước lạnh dội thẳng vào nhận thức của bạn — ánh mắt bạn lập tức khóa chặt vào chiếc cặp da bị bung khóa của thầy Tùng.',
          targetNodeId: 'ch10_secret_dossier',
          effects: { clues: 12 },
        },
        {
          keywords: ['hua kien', 'noi chuyen', 'doi chieu', 'ban do', 'tam su'],
          response:
            'Bạn hiểu Hứa Kiên đang đè nén nỗi đau khi tìm thấy di vật người đội trưởng cũ — bạn bước lại sát bên anh, cùng đối chiếu sự thật trước khi bước vào trận chiến cuối.',
          targetNodeId: 'ch10_kien_scar',
          effects: { trust: 12, clues: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_secret_dossier',
      defaultCustomReaction:
        'Những dòng chữ viết tay từ năm 1998 khiến mọi mảnh ghép mờ ám trong đầu bạn lập tức nối lại với chiếc cặp da bí ẩn của thầy Tùng.',
    },

    ch10_secret_dossier: {
      id: 'ch10_secret_dossier',
      chapter: 10,
      chapterTitle: 'Tập hồ sơ mật rơi ra từ cặp da',
      location: 'Hang đá vôi · Ánh đèn pin vàng vọt (01:05)',
      paragraphs: [
        'Ánh đèn pin vàng vọt trong ngách hang đá vôi hắt bóng dài lên bức tường ẩm ướt. Giả vờ cúi xuống lấy cuộn băng gạc y tế đặt cạnh balô của anh Quang, bạn nhận ra phần khóa đồng bị va đập ban nãy trên chiếc cặp da đen của thầy Tùng đã bung hẳn chốt. Từ khe hở tối om, một xấp ảnh vệ tinh bóng loáng kèm tập tài liệu đóng dấu mật đỏ chót trượt hẳn nửa thân ra nền đá vôi lạnh ngắt.',
        'Bạn chỉ cần đưa mũi đèn pin quét qua đúng ba giây — nhưng từng dòng chữ in đậm trên trang bìa đủ khiến máu trong huyết quản bạn đông cứng lại. Đây hoàn toàn không phải “Dự án khảo sát địa chất bảo tồn sinh thái” như hợp đồng trả lương gấp ba mà bạn ký ở Hà Nội! Tấm bản đồ phụ lục bên trong ghi rõ rành rành: *Đề án Nổ Mìn Phá Đá Vôi & San Lấp 400 Hecta Lõi Rừng Nguyên Sinh — Hạng Mục Khai Thác Quặng Sắt Lộ Thiên Kèm Khu Nghỉ Dưỡng Cao Cấp*.',
        'Toàn thân bạn run bắn không phải vì lạnh nữa, mà vì cơn phẫn nộ nghẹt thở. Bên dưới bản vẽ mặt cắt là biên bản ghi chú mật viết tay của chính thầy Tùng: *“Cần chứng minh khu vực không có di tích văn hóa hay mạch khí nguy hiểm để thông qua giấy phép phá rừng trước quý III. Đã trả thêm phụ cấp cho Minh thu gom sạch cổ vật, bia đá nhỏ quanh miếu cổ. Thuê kỹ sư mới ra trường cần tiền (Hà My) ký khống số liệu đồng mức, và thuê lính biên phòng giải ngũ (Hứa Kiên) dẫn đường vượt trạm kiểm lâm.”*',
        '“Trả lại cho tôi!” Thầy Tùng phát hiện ra ngay khi bạn cầm tập hồ sơ đứng thẳng dậy. Ông ta lao tới định giật phắt xấp giấy trên tay bạn, nhưng cánh tay rắn như thanh sắt của Hứa Kiên đã chặn ngang ngực ông ta chỉ trong tích tắc. Ánh đèn từ tay bé Linh và anh Quang đồng loạt dồn lên xấp ảnh vệ tinh và từng dòng chữ bẩn thỉu bày ra giữa nền hang đá.',
        'Bé Linh che miệng bật khóc nức nở vì bị người thầy mình kính trọng nhất lừa dối trắng trợn. Kỹ sư Minh khuỵu hai gối xuống đất, mặt tái cắt không còn giọt máu, lắp bắp nhận tội rằng đúng là thầy Tùng đã hứa chia thêm hai trăm triệu nếu gã lén dọn sạch những vật tế cổ ở ngôi miếu đá để đoàn thẩm định sau này phủ nhận yếu tố di tích tâm linh. Hứa Kiên nhìn trân trân vào xấp hồ sơ trên tay bạn, giọng anh trầm đục đến đáng sợ: “Thảo nào rừng này không tha cho chúng ta… Hai mươi tám năm trước là lâm tặc cầm cưa máy. Đêm nay là bọn chúng cầm bút ký.”',
      ],
      briefParagraphs: [
        'Tập hồ sơ đóng dấu mật trượt ra từ chiếc cặp da bung khóa của thầy Tùng phơi bày sự thật kinh hoàng: chuyến khảo sát lương gấp ba thực chất là dự án nổ mìn phá 400 hecta rừng nguyên sinh khai thác quặng và xây khu nghỉ dưỡng trái phép!',
        'Cả bạn lẫn Hứa Kiên đều bị lừa làm bình phong hợp thức hóa số liệu — còn kỹ sư Minh được thầy Tùng trả thêm tiền để lén trộm mảnh chuông đồng xóa sạch dấu tích ngôi miếu cổ.',
        'Bị vạch trần trước cả đoàn, Minh suy sụp nhận tội, còn Hứa Kiên siết chặt tập hồ sơ với ánh mắt đầy phẫn nộ và quyết tâm.',
      ],
      choices: [
        {
          id: 'r10a_climb_shrine',
          text: 'Giấu kỹ tập hồ sơ mật vào túi chống nước áo khoác, kiên quyết buộc cả đoàn mang mảnh chuông đồng leo ngược dốc lên ngôi miếu đá cổ trả lễ đúng quy luật rừng thiêng',
          nextNodeId: 'ch11_red_ascent',
          highlight: true,
          effects: { clues: 4, trust: 6, sanity: -4 },
        },
        {
          id: 'r10a_follow_stream',
          text: 'Cất chặt bằng chứng phá rừng rồi đề nghị cả đoàn lội theo dòng suối ngầm hướng Đông trong hang đá vôi để vòng lên phía sau gốc đa cổ thụ, tránh tầng sương độc ngoài thung lũng',
          nextNodeId: 'ch11_underground_stream',
          effects: { clues: 8, sanity: 2, trust: -2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_red_ascent',
      defaultCustomReaction:
        'Bạn gấp gọn tập hồ sơ phá rừng trái phép giấu chặt vào lớp áo chống thấm, quyết định trước khi mang sự thật ra ánh sáng phải đưa cả sáu người sống sót trả mảnh chuông về ngôi miếu đá cổ.',
    },

    ch10_tung_confrontation: {
      id: 'ch10_tung_confrontation',
      chapter: 10,
      chapterTitle: 'Lời thú nhận giữa tiếng gió rít',
      location: 'Ngách đá vôi · Cuộc đối chất (01:05)',
      paragraphs: [
        'Bạn khép cuốn nhật ký ố vàng của năm 1998 lại, bước thẳng tới trước mặt thầy Tùng dưới ánh sáng lạnh lẽo của hai chiếc đèn pin. “Thầy Tùng,” giọng bạn vang rõ giữa tiếng gió rít qua khe đá, “trên tấm bia cổ ngoài kia vẽ rõ ngôi miếu đá và hệ thống hang ngầm chứa khí độc. Tại sao trên bản đồ kỹ thuật thầy phát cho đoàn trước ngày xuất phát, toàn bộ vùng này bị xóa trắng và đánh dấu sẵn lưới điểm khoan nổ mìn?”',
        'Không khí trong ngách hang lập tức đông cứng lại. Kỹ sư Minh giật mình đánh rơi chai nước, còn anh Quang dù cổ chân đau nhức vẫn cố ngóc đầu dậy nhìn chằm chằm vào người trưởng đoàn. Thầy Tùng lùi sát vào vách đá vôi, bàn tay run bần bật ôm chặt chiếc cặp da khóa số đã bung nửa chốt: “Cô… cô ăn nói hàm hồ gì thế?! Bản đồ dự án do công ty tư vấn gửi xuống, tôi chỉ làm theo đúng hợp đồng thôi! Mấy người lo mà tìm đường ra khỏi cái chỗ chết tiệt này đi!”',
        '“Nếu chỉ là bản đồ khảo sát bình thường, sao thầy lại hoảng loạn như sắp mất mạng khi làm rơi chiếc cặp da lúc nãy?” Hứa Kiên bước lên đúng một bước. Chiều cao và khí chất cứng rắn của cựu lính biên phòng ép thẳng xuống khiến thầy Tùng thở hổn hển không dám nhúc nhích. “Đội trưởng cũ của tôi đã chết ở thung lũng này năm năm trước. Ông còn giấu gì nữa thì bỏ ra đây, đừng để sáu cái mạng đêm nay chết oan vì tiền bẩn của ông!”',
        'Sức ép tâm lý giữa ngách hang tối om rốt cuộc đã đánh sập lớp vỏ bọc đạo mạo của thầy Tùng. Chiếc cặp da tuột xuống nền đá, làm bung tung hàng loạt ảnh chụp không ảnh và bản thiết kế đóng dấu mật đỏ chót. Ông ta cười gằn trong tuyệt vọng pha lẫn nỗi khiếp đảm: “Phải! Là dự án san lấp phá rừng khai thác mỏ sắt và làm khu nghỉ dưỡng đấy thì sao?! Họ trả tôi hai tỷ để xóa sạch hồ sơ di tích tâm linh vùng lõi này! Tôi thuê cô vì cô đang ngập nợ học phí chẳng dám hỏi nhiều, thuê cậu Kiên vì cậu ta biết đường luồn rừng né kiểm lâm, còn thằng Minh — chính nó nhận hai trăm triệu để dọn sạch chuông đồng ở miếu cổ đấy!”',
        'Bé Linh òa khóc lùi xa khỏi thầy Tùng như gặp rắn độc, còn anh Quang siết chặt nắm tay gầm gừ đầy căm phẫn. Bạn cúi xuống nhặt sạch xấp hồ sơ mật và ảnh vệ tinh kẹp chặt vào túi chống nước bên trong áo khoác. Giờ thì bạn đã hiểu trọn vẹn vì sao cả khu rừng thiêng này lại nổi giận dữ dội đến vậy ngay đêm thứ ba — và càng hiểu rằng sống sót ra khỏi đây không còn chỉ là chuyện giữ mạng mình nữa.',
      ],
      briefParagraphs: [
        'Đối chất thẳng mặt thầy Tùng dựa trên bản đồ bị xóa trắng và cuốn nhật ký năm 1998, bạn và Hứa Kiên ép ông ta sụp đổ tâm lý, làm bung toàn bộ xấp hồ sơ mật đóng dấu đỏ xuống nền hang.',
        'Thầy Tùng thú nhận toàn bộ sự thật bẩn thỉu: chuyến khảo sát lương gấp ba là vỏ bọc cho dự án nổ mìn phá 400 hecta rừng nguyên sinh khai thác quặng; Minh được thuê trộm cổ vật xóa dấu tích miếu cổ, còn bạn và Hứa Kiên bị lợi dụng làm bình phong.',
        'Bạn thu giữ toàn bộ bằng chứng phạm pháp vào áo chống nước. Bên ngoài miệng hang, tiếng gió gầm rít báo hiệu màn sương đỏ đang dâng lên đợt dữ dội nhất trong đêm.',
      ],
      choices: [
        {
          id: 'r10b_shrine_ascent',
          text: 'Buộc dây nối cả sáu người thành một hàng, áp tải thầy Tùng và Minh cùng leo ngược dốc sương đỏ lên ngôi miếu đá cổ trả lại mảnh chuông đồng ngay lập tức',
          nextNodeId: 'ch11_red_ascent',
          highlight: true,
          effects: { trust: 6, clues: 2, sanity: -4 },
        },
        {
          id: 'r10b_stream_route',
          text: 'Dùng sơ đồ trên bia đá và sổ vẽ đồng mức của bạn dẫn cả đội lội dọc dòng suối ngầm hướng Đông bên trong hang để tiến thẳng lên chân gốc đa ngàn năm',
          nextNodeId: 'ch11_underground_stream',
          isPenaltyTrap: true,
          effects: { clues: 8, sanity: 4, trust: -18 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_red_ascent',
      defaultCustomReaction:
        'Giữ chặt tập bằng chứng trong ngực áo, bạn lập tức cùng Hứa Kiên chỉnh đốn đội hình sáu người chuẩn bị vượt qua chặng leo dốc sinh tử lên ngôi miếu đá cổ.',
    },

    ch10_kien_scar: {
      id: 'ch10_kien_scar',
      chapter: 10,
      chapterTitle: 'Vết sẹo biên phòng và sự thật bị che giấu',
      location: 'Bờ ngầm hang đá · Phút lặng lẽ trước bão (01:05)',
      paragraphs: [
        'Lợi dụng lúc thầy Tùng và Minh vẫn đang mải lục lọi bình nước ở phía cửa hang, bạn kéo Hứa Kiên ngồi xuống cạnh vách đá gần dòng suối ngầm. Khi anh xắn tay áo khoác để buộc lại mảnh dây đỏ quanh cổ tay bị rách vì bẩy đá cứu anh Quang, ánh đèn pin của bạn chiếu trúng một vết sẹo dài ngoằn ngoèo, sẫm màu như vết đá sắc cắt sâu chạy dọc từ khuỷu tay xuống gần cổ tay phải của anh.',
        'Hứa Kiên không giấu giếm nữa. Anh vuốt nhẹ bìa cuốn nhật ký ố vàng của người đội trưởng tiền nhiệm, giọng trầm ấm mà chất chứa nỗi day dứt suốt năm năm: “Vết này anh nhận được đêm rời khỏi thung lũng năm 2021. Đội trưởng Toàn đẩy anh trượt qua bờ suối cạn đúng lúc bình minh ló dạng, còn anh ấy quay lại kéo một cậu chiến sĩ trẻ bị vấp ngã… rồi màn sương đỏ nuốt gọn cả hai. Từ ngày giải ngũ, anh nhận làm dẫn đường tự do cũng chỉ để chờ có dịp quay lại tìm di vật của anh ấy mang về cho gia đình.”',
        'Sống mũi bạn cay xè. Giữa đêm rừng núi đầy sát khí, sự tin cậy lặng lẽ giữa hai người bỗng trở nên vững chãi hơn bất cứ bức tường đá nào. Bạn khẽ kéo vạt áo khoác, đưa cho Hứa Kiên xem tờ phụ lục mật đóng dấu đỏ mà bạn vừa kịp rút ra từ khe khóa bị bung của chiếc cặp da thầy Tùng lúc hỗn loạn dưới mái đá: tấm bản đồ quy hoạch nổ mìn san lấp bốn trăm hecta rừng nguyên sinh kèm ghi chú thuê Minh đánh cắp cổ vật miếu đá và lợi dụng bạn cùng Hứa Kiên làm người ký khống số liệu.',
        'Đôi mắt Hứa Kiên thoáng tối sầm lại như mây giông trước cơn bão lớn. Anh đọc chậm từng dòng ghi chú, các khớp ngón tay siết chặt đến trắng bệch rồi hít một hơi dài kìm nén cơn thịnh nộ: “Ra là vậy… Thầy Tùng không chỉ lừa em vì món nợ học phí, mà còn biến chính chúng ta thành đồng phạm phá nát nơi đồng đội anh từng nằm xuống. Thảo nào từ lúc Minh nhặt mảnh chuông đồng ở miếu, rừng thiêng đã khóa kín lối về.”',
        'Khi hai người quay ra đối diện với nhóm còn lại và giơ tập tài liệu mật trước ánh đèn, thầy Tùng chết trân không thốt nổi một lời biện hộ còn kỹ sư Minh bật khóc quỳ sụp xuống xin tha. Anh Quang và bé Linh lập tức đứng dạt sang phía bạn và Hứa Kiên. Lúc này, mặt đồng hồ dạ quang trên cổ tay Hứa Kiên chỉ 1 giờ 25 sáng — phía cửa hang bên dưới, làn sương đỏ đang bắt đầu tràn ngược lên bậc đá như thủy triều sống.',
      ],
      briefParagraphs: [
        'Trong phút lắng lại bên dòng suối ngầm, Hứa Kiên chia sẻ vết sẹo từ đêm năm 2021 khi đội trưởng Toàn hy sinh để đẩy anh thoát qua ranh giới suối — lý do anh chấp nhận quay lại khu rừng cấm này.',
        'Bạn đưa Hứa Kiên xem tờ hồ sơ mật vừa rút được từ cặp da bung khóa của thầy Tùng, vạch trần dự án nổ mìn san lấp 400 hecta rừng nguyên sinh và âm mưu thuê Minh trộm chuông cổ để xóa di tích.',
        'Sự thật được phơi bày khiến thầy Tùng câm lặng và Minh suy sụp nhận tội. Sương đỏ bắt đầu dâng tràn vào hang — đã đến lúc cả đoàn hành động trước hai giờ sáng.',
      ],
      choices: [
        {
          id: 'r10c_ascent',
          text: 'Cùng Hứa Kiên dẫn đội hình nối dây thừng băng ra khỏi hang, leo thẳng con dốc sương đỏ lên ngôi miếu đá dưới gốc đa ngàn năm để trả lại mảnh chuông đồng',
          nextNodeId: 'ch11_red_ascent',
          highlight: true,
          effects: { trust: 8, clues: 2, sanity: -2 },
        },
        {
          id: 'r10c_underground',
          text: 'Phối hợp bản đồ đồng mức viết tay của bạn với dấu khắc cũ của đơn vị biên phòng, dẫn cả sáu người lội dọc suối ngầm hướng Đông trồi lên ngay chân miếu đá',
          nextNodeId: 'ch11_underground_stream',
          effects: { clues: 8, trust: 2, sanity: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_red_ascent',
      defaultCustomReaction:
        'Trao cho nhau một cái gật đầu không cần lời nói, bạn và Hứa Kiên lập tức buộc dây an toàn cho cả sáu người, sẵn sàng tiến lên ngôi miếu đá cổ.',
    },

    ch11_red_ascent: {
      id: 'ch11_red_ascent',
      chapter: 11,
      chapterTitle: 'Mười lăm phút ngược dốc sương đỏ',
      location: 'Đường mòn thượng nguồn lên miếu đá (01:35)',
      paragraphs: [
        'Mười lăm phút leo ngược con dốc đất đỏ dẫn lên thượng nguồn trong làn sương đỏ đặc quánh tưởng chừng kéo dài lê thê như cả một thế kỷ. Hứa Kiên buộc chắc sợi dây thừng leo núi nối liền eo cả sáu người theo thứ tự chặt chẽ: anh đi đầu cầm dao phát dây leo và đèn pha chính, kế đến là kỹ sư Minh cùng anh Quang đang chống gậy gỗ khập khiễng, bạn đi giữa dìu bé Linh và cầm bản đồ đồng mức kiểm soát góc dốc, cuối cùng là thầy Tùng lầm lũi bước theo với vẻ mặt thất thần.',
        'Tầm nhìn ngoài cánh rừng giờ đã tụt xuống dưới ba mét. Màn sương đỏ ẩm lạnh không còn lơ lửng bình thường mà quấn lấy ống chân từng người nặng trĩu như dải lụa ướt đẫm nước. Từng chiếc khăn thấm nước buộc ngang mặt mọi người chỉ cản được phần nào thứ mùi bùn tanh nồng lẫn vị sắt gỉ xộc thẳng vào khoang mũi. Trong túi áo ngực bạn, mảnh chuông đồng bọc kín bằng hai lớp vải thô bỗng trở nên lạnh buốt xuyên qua cả lớp áo phao, thi thoảng lại khẽ rung lên từng nhịp rền rĩ như mạch đập của một sinh vật sống.',
        'Đi được nửa con dốc, bé Linh bỗng nắm chặt lấy cánh tay bạn run lên bần bật. Dưới chân cả sáu người chỉ có đất ướt và lá mục, thế nhưng ngay sát phía sau gót giày thầy Tùng — người đi cuối hàng — lại vang lên tiếng bước chân lẹp xẹp thứ bảy đều đặn bám riết từng nhịp một! Cứ mỗi lần cả đoàn dừng lại lấy hơi ba giây, tiếng bước chân ấy lại cố tình bước trễ thêm đúng một bước rồi mới im bặt.',
        '“Đừng ai quay đầu đếm bóng! Cũng tuyệt đối không ai gọi tên người khác!” Giọng Hứa Kiên vang lên đanh thép từ đầu dây, kéo giật nhẹ sợi dây thừng hai cái theo quy ước giữ nhịp. “Cứ nhìn thẳng vào gót giày người đi trước mình mà bước! Càng gần miếu cổ sương càng dày, giữ chặt tinh thần!”',
        'Khi bắp chân bạn mỏi nhừ tưởng chừng sắp chuột rút và vạch pin trên đèn đeo trán bắt đầu chớp nháy màu cam báo yếu, bầu không khí ngột ngạt trước mặt bỗng giãn rộng ra một khoảng sân đá bằng phẳng. Vượt qua màn sương cuộn đỏ rực như máu loãng, thân cây đa ngàn năm khổng lồ với hàng trăm rễ phụ rủ xuống như bức rèm đen sừng sững hiện ra — và nép sâu trong hốc rễ cổ thụ chính là ngôi miếu đá rêu phong từ thuở hồng hoang.',
      ],
      briefParagraphs: [
        'Cả sáu người buộc dây thừng nối eo nhau leo ngược con dốc 15 phút nghẹt thở giữa làn sương đỏ đặc quánh tầm nhìn dưới ba mét. Trong túi áo bạn, mảnh chuông đồng lạnh buốt và rung nhẹ như có nhịp tim.',
        'Ngay sau gót chân thầy Tùng ở cuối hàng vang lên tiếng bước chân lẹp xẹp thứ bảy bám sát không rời. Hứa Kiên nhắc cả đoàn tuyệt đối không quay đầu, không gọi tên nhau.',
        'Khi đèn pin bắt đầu nhấp nháy vạch yếu, bóng dáng khổng lồ của gốc đa ngàn năm và ngôi miếu đá cổ cuối cùng cũng hiện ra trước mắt.',
      ],
      choices: [
        {
          id: 'r11a_steady_enter',
          text: 'Hít sâu giữ nhịp thở qua khăn ẩm, kiểm tra lại mảnh chuông đồng và tập hồ sơ mật rồi bước thẳng qua bậc thềm miếu đá cùng Hứa Kiên',
          nextNodeId: 'ch12_shrine_two_am',
          highlight: true,
          effects: { sanity: 4, trust: 4, clues: 0 },
        },
        {
          id: 'r11a_inspect_roots',
          text: 'Dừng lại hai giây trước bậc thềm đá, quét nhanh ánh đèn kiểm tra hướng đường mòn thoát sang sườn Đông theo đúng sơ đồ trên bia đá cổ',
          nextNodeId: 'ch12_shrine_two_am',
          effects: { clues: 6, sanity: -4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_shrine_two_am',
      defaultCustomReaction:
        'Giữ chặt bàn tay đang run rẩy của bé Linh và nắm chắc sợi dây nối với Hứa Kiên, bạn đặt bước chân đầu tiên lên bậc thềm rêu phong của ngôi miếu đá cổ.',
    },

    ch11_underground_stream: {
      id: 'ch11_underground_stream',
      chapter: 11,
      chapterTitle: 'Dòng suối ngầm hướng Đông',
      location: 'Lòng khe đá ngầm dẫn lên sườn miếu (01:35)',
      paragraphs: [
        'Thay vì phơi cả sáu người giữa thung lũng ngập khí độc ngoài trời, bạn mở cuốn sổ đường đồng mức vẽ tay đối chiếu kỹ với sơ đồ trên bia đá cổ rồi đề xuất men theo mạch suối ngầm chạy chìm trong khe đá vôi. Đúng như tính toán địa chất của bạn, mặt nước lạnh buốt chảy xiết hòa tan phần lớn khí hydro sunfua nặng hơn không khí, giúp tầng không khí sát vòm hang dễ thở hơn hẳn ngoài rừng đêm.',
        'Nước suối đen ngòm ngập tới ngang đầu gối, lạnh buốt như kim châm xuyên qua lớp quần chống nước khiến anh Quang phải cắn chặt răng chịu đựng trong khi Hứa Kiên và kỹ sư Minh thay nhau dìu hai bên vai anh. Đi được chừng hai trăm mét sâu vào lòng khe, ánh đèn pin của bạn bắt được một loạt dấu mũi tên khắc vội bằng lưỡi lê biên phòng trên vách đá vôi — đúng dấu đường mở lối năm năm trước của đội trưởng Toàn!',
        'Theo sát chuỗi mũi tên chỉ dẫn leo ngược lên một ống khói đá tự nhiên có bậc đá bậc thang đục thô từ hàng trăm năm trước, cả đoàn nghe rõ tiếng rì rào trầm đục của gió đêm ngay phía trên đầu. Nhưng vừa lúc Hứa Kiên kéo bạn và bé Linh chui qua miệng hốc đá phủ đầy dương xỉ trồi trở lại mặt đất, nụ cười nhẹ nhõm trên môi bạn lập tức vụt tắt.',
        'Miệng lối ra bí mật của dòng suối ngầm hóa ra lại trổ thẳng ngay dưới bộ rễ phụ khổng lồ của gốc đa ngàn năm trên thượng nguồn! Trong túi áo khoác có khóa kéo của bạn, mảnh chuông đồng gỉ sét đột ngột rung lên bần bật va lạch cạch vào chiếc la bàn hỏng, lạnh buốt đến tê cả mảng xương sườn. Không khí ngoài mặt đất lúc này đặc quánh một màu sương đỏ sẫm như khói lửa chiến trường.',
        'Cách vị trí cả sáu người đứng chưa đầy năm bước chân, giữa lòng gốc đa đen ngòm cao vút khuất trong mây sương, ngôi miếu đá cổ rêu phong hiện lên lờ mờ. Bất chấp trời đêm ẩm ướt không một tia lửa, ngay phía trên bát hương đá lạnh lẽo bỗng lóe lên ba đốm sáng đỏ li ti như ba con mắt vừa đồng loạt mở ra nhìn thẳng về phía các bạn!',
      ],
      briefParagraphs: [
        'Bạn dẫn cả đoàn lội qua dòng suối ngầm lạnh buốt trong khe đá vôi để né tầng khí độc ngoài thung lũng, lần theo những mũi tên khắc bằng lưỡi lê từ năm 2021 của đội biên phòng tiền nhiệm.',
        'Lối thoát tự nhiên dẫn cả sáu người trồi lên ngay dưới bộ rễ khổng lồ của gốc đa ngàn năm trên thượng nguồn. Mảnh chuông đồng trong áo bạn rung bần bật lạnh buốt.',
        'Trước mặt các bạn hiện ra ngôi miếu đá cổ — nơi ba đốm lửa đỏ li ti vừa bất ngờ lóe sáng giữa màn đêm ẩm ướt!',
      ],
      choices: [
        {
          id: 'r11b_step_shrine',
          text: 'Đánh dấu nhanh miệng lối mòn hướng Đông ngay sau lưng gốc đa rồi cùng Hứa Kiên dẫn đoàn bước lên sân miếu đá đối diện lời nguyền',
          nextNodeId: 'ch12_shrine_two_am',
          highlight: true,
          effects: { clues: 6, trust: 2 },
        },
        {
          id: 'r11b_keep_calm',
          text: 'Dặn cả đội buộc chặt khăn ẩm, tuyệt đối giữ im lặng không thốt tên ai rồi chậm rãi bước qua bậc thềm miếu đá',
          nextNodeId: 'ch12_shrine_two_am',
          effects: { sanity: 6, trust: 4, clues: 0 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_shrine_two_am',
      defaultCustomReaction:
        'Bám sát lưng Hứa Kiên bước ra khỏi hốc rễ đa cổ thụ, bạn hít một hơi thật sâu chuẩn bị bước vào khoảnh khắc quyết định nhất của đêm rừng cấm.',
    },

    ch12_shrine_two_am: {
      id: 'ch12_shrine_two_am',
      chapter: 12,
      chapterTitle: 'Hai giờ sáng tại ngôi miếu đá cổ',
      location: 'Miếu đá cổ dưới gốc đa ngàn năm (02:00)',
      paragraphs: [
        'Chiếc đồng hồ kim dạ quang trên cổ tay Hứa Kiên chỉ đúng 2 giờ 00 phút sáng. Khoảnh khắc sáu đôi giày lấm bùn cùng bước qua bậc đá xanh rêu phong tiến vào khoảng sân nhỏ trước ngôi miếu cổ, một luồng gió lạnh buốt từ đâu ập xuống rồi tắt lịm. Trên bệ thờ bằng đá ong nứt nẻ, ba nén hương mục lạnh ngắt đã cắm sẵn từ bao giờ bất chợt tự bén đốm lửa đỏ rực, tỏa ra ba sợi khói thẳng tắp không hề nghiêng ngả, mang theo mùi trầm cổ lẫn mùi đất mới đào nồng nặc.',
        'Hứa Kiên chậm rãi quét chùm đèn pin đi một vòng quanh khoảng sân hẹp — và hơi thở của cả sáu người lập tức đông cứng. Bao bọc bên ngoài vòng rễ đa khổng lồ, ngay sát ranh giới luồng sáng yếu ớt của đèn pin, ít nhất năm cái bóng đen cao gầy, mảnh khảnh đến kỳ dị đang đứng lặng lẽ thành một vòng tròn khép kín. Chúng không gào thét, không lao bổ vào tấn công, chỉ nghiêng đầu bất động với góc nghiêng y hệt cái bóng thứ bảy bên bếp lửa đêm nay, bịt kín hoàn toàn mọi con đường quay xuống thung lũng.',
        'Trên mặt bàn đá chính giữa ngôi miếu hiện rõ một hốc tròn đục sâu tinh xảo, đường kính và vết nứt ở mép khớp từng milimét với mảnh chuông đồng đang nằm trong túi áo khoác bạn. Nhưng ngay lúc bạn bước lên một bước, một luồng khí lạnh ngắt pha mùi lưu huỳnh nồng nặc bất ngờ phả mạnh lên từ khe nứt ngay dưới bệ miếu. Đôi mắt bạn chợt hoa đi; ánh sáng đèn pin của thầy Tùng và kỹ sư Minh phía sau đồng loạt nhấp nháy kịch liệt rồi sụt xuống chỉ còn vạch pin đỏ cuối cùng!',
        'Trong cơn choáng váng kéo tới như sóng ngầm, màng nhĩ bạn bỗng ù đặc rồi vang lên hàng trăm giọng nói chồng chéo lên nhau — có giọng đàn ông khàn đục của người dẫn đường, có giọng thổn thức giống hệt mẹ bạn ở quê nhà, lại có cả tiếng cười khẽ lạnh toát của bóng sương giả dạng anh Quang — tất cả cùng gọi vang chính xác tên bạn: “Hà My ơi… ở lại đây đếm tiếp đi… trả lại rừng đi… Hà My… quay đầu lại nhìn xem có mấy người…”',
        'Đầu gối bạn mềm nhũn, bàn tay vô thức định buông mảnh chuông đồng ra để quay ngoắt về phía sau tìm xem ai đang gọi mình. Đúng khoảnh khắc lý trí sắp tuột khỏi tầm kiểm soát, hai bàn tay to lớn, nóng hổi của Hứa Kiên lập tức nắm ghì lấy hai bên vai bạn, lay mạnh kéo bạn thẳng về thực tại. Anh cúi sát xuống, đôi mắt đen sâu thẳm ánh lên sự kiên định sắt đá cắt ngang cơn thôi miên của màn sương đỏ: “Hà My, nhìn thẳng vào mắt anh! Đừng đáp lời chúng! Đừng nghe tiếng gọi tên! Đặt chuông lại theo lệ cổ, đốt pháo sáng phá vòng vây, hay nói ra lời cam kết với khu rừng này — em chọn đi, anh theo em tới cùng!”',
      ],
      briefParagraphs: [
        'Đúng 2 giờ sáng tại ngôi miếu đá cổ dưới gốc đa ngàn năm: ba nén hương lạnh tự bén lửa đỏ rực; năm cái bóng đen cao gầy lặng lẽ vây kín thành vòng tròn bên ngoài tầm đèn pin đang sụt xuống vạch pin đỏ cuối cùng.',
        'Luồng khí độc từ khe đá dưới bệ miếu bốc lên khiến đầu óc bạn choáng váng, bên tai vang hàng trăm giọng thì thầm gọi đúng tên “Hà My…” dụ bạn quay đầu lại.',
        'Hứa Kiên nắm chặt vai kéo bạn tỉnh táo giữa cơn thôi miên: trên bàn đá có hốc tròn vừa khít mảnh chuông đồng — anh đặt trọn niềm tin vào quyết định cuối cùng của bạn.',
      ],
      choices: [
        {
          id: 'r12_return_bell',
          text: 'Nhìn thẳng vào mắt Hứa Kiên lấy lại bình tĩnh, trịnh trọng đặt mảnh chuông đồng vào hốc đá rồi dùng cán dao gõ ba tiếng xin đường theo đúng lời răn bia cổ',
          nextNodeId: 'ch13_bell_return',
          highlight: true,
          effects: { sanity: 6, trust: 6, clues: 0 },
        },
        {
          id: 'r12_flare_break',
          text: 'Thấy đèn pin sắp tắt hẳn và màn sương đỏ đang cuộn thành bức tường ập tới — bảo Hứa Kiên giật hai ống pháo sáng magiê chặn khí độc trong khi bạn đặt nhanh chuông rồi dẫn đoàn phá vòng vây hướng Đông',
          nextNodeId: 'ch13_red_surge',
          isPenaltyTrap: true,
          effects: { sanity: -22, trust: -14, clues: 0 },
        },
        {
          id: 'r12_oath_truth',
          text: 'Vừa đặt mảnh chuông đồng ngay ngắn vào hốc đá, vừa rút tập hồ sơ mật phá rừng của thầy Tùng giơ trước ba nén hương — cất lời thề vạch trần âm mưu và bảo vệ nguyên vẹn khu rừng thiêng',
          nextNodeId: 'ch13_oath_truth',
          highlight: true,
          requires: { stat: 'clues', min: 65 },
          lockedHint: 'Cần Manh mối rừng cấm ≥ 65 để ghép trọn sự thật & đối thoại cùng rừng thiêng',
          effects: { clues: 10, trust: 6, sanity: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['chuong', 'tra', 'dat', 'go', 'ba tieng', 'xin duong'],
          response:
            'Bạn hít sâu neo chặt thần trí vào ánh mắt Hứa Kiên, bước thẳng tới bệ đá thực hiện đúng nghi thức trả chuông và gõ ba tiếng xin đường khắc trên bia cổ.',
          targetNodeId: 'ch13_bell_return',
          effects: { sanity: 10, trust: 8 },
        },
        {
          keywords: ['phao sang', 'pha', 'chay', 'dong', 'lua'],
          response:
            'Không để màn sương đỏ nuốt chửng cả đoàn khi pin cạn, bạn lập tức ra hiệu cho Hứa Kiên kích hoạt pháo sáng magiê mở đường máu sang sườn Đông!',
          targetNodeId: 'ch13_red_surge',
          effects: { trust: 8, sanity: 5 },
        },
        {
          keywords: ['the', 'bao ve', 'ho so', 'su that', 'hua'],
          response:
            'Bạn nhận ra khu rừng không chỉ đòi lại một mảnh đồng — nó đòi lại công lý trước những kẻ định xóa sổ nó. Bạn rút tập hồ sơ mật bước lên trước bệ đá.',
          targetNodeId: 'ch13_oath_truth',
          effects: { clues: 12, sanity: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_bell_return',
      defaultCustomReaction:
        'Giữ chặt lý trí không đáp lại những tiếng gọi ma mị, bạn rút mảnh chuông đồng bước thẳng tới bệ đá giữa ngôi miếu cổ.',
    },

    ch13_bell_return: {
      id: 'ch13_bell_return',
      chapter: 13,
      chapterTitle: 'Ba tiếng chuông xin đường',
      location: 'Sân miếu đá · Vạch pin đỏ cuối cùng (02:45)',
      paragraphs: [
        'Bạn không để đôi mắt rời khỏi ánh nhìn kiên định của Hứa Kiên lấy một tích tắc cho tới khi tiếng ù tai dịu bớt. Hít một hơi thật sâu qua lớp khăn ẩm, bạn tháo khóa túi áo ngực, hai tay nâng mảnh chuông đồng lạnh buốt như băng bước lên bậc thềm cao nhất của ngôi miếu đá. Đúng khoảnh khắc ấy, chiếc đèn pin của thầy Tùng và kỹ sư Minh đồng loạt chớp tắt cái phụt; chỉ còn lại duy nhất ngọn đèn đeo trán vạch đỏ yếu ớt của bạn và chiếc đèn phụ sắp cạn kiệt trong tay Hứa Kiên.',
        'Màn sương đỏ ngoài rìa gốc đa lập tức cuộn trào thành một con sóng đặc quánh ập thẳng vào sân miếu! Thầy Tùng khuỵu gối hét thất thanh khi luồng hơi lạnh táp trúng gáy, còn năm cái bóng đen cao gầy ngoài vòng sáng đồng loạt nghiêng người tiến sát thêm đúng hai bước chân. “Nhanh lên, Hà My!” Hứa Kiên đứng chắn ngay sau lưng bạn, một tay vung nắm muối lưu huỳnh cuối cùng tạo thành bức màn bụi sáng xanh ngăn làn sương tràn qua bậc đá.',
        'Hai bàn tay bạn run lên nhưng vẫn đặt mảnh chuông đồng khớp khít tuyệt đối vào hốc tròn trên mặt bàn đá. Ngay khi phần đồng chạm đáy đá, lớp nước đỏ sẫm rỉ trên mặt chuông đột ngột khô cong như chưa từng tồn tại. Bạn nhận lấy con dao đi rừng từ tay Hứa Kiên, đảo ngược phần sống cán bằng đồng đặc rồi trịnh trọng gõ lên vành chuông đúng ba tiếng chậm rãi, rành mạch theo lời răn trên tấm bia đá trăm năm.',
        '*BOONG… BOONG… BOONG…* Không còn thứ âm thanh rền rĩ rợn người như ở bãi trại ban nãy — ba tiếng chuông ngân lên trong vắt, vang xa xuyên qua tầng mây sương dày đặc rồi tan dần vào vách núi đá vôi. Ba nén hương trên bệ thờ bỗng bùng sáng một tia lửa vàng ấm rồi dịu lại. Đợt sóng sương đỏ đang chực nuốt chửng cả đoàn đột ngột khựng lại giữa không trung, lùi ngược ra xa như gặp phải bức tường kính vô hình.',
        'Phía bên trái gốc đa ngàn năm, hai cái bóng đen đứng chắn hướng mặt trời mọc lặng lẽ trượt sang hai bên, để lộ rõ một con đường mòn nhỏ hẹp chạy dọc sườn đá về phía Đông đúng như nét vẽ trên cuốn sổ tay đường đồng mức của bạn. “Đi! Không ai được ngoái đầu lại!” Hứa Kiên quát nhỏ nhưng đầy uy lực, cùng kỹ sư Minh sốc vai anh Quang lên trong khi bạn nắm chặt cổ tay bé Linh và lôi mạnh thầy Tùng đang cứng đờ rời khỏi sân miếu cổ trước khi ánh đèn cuối cùng hoàn toàn tắt lịm.',
      ],
      briefParagraphs: [
        'Giữa lúc đèn pin sụt xuống vạch đỏ cuối cùng và sóng sương đỏ ập thẳng vào sân miếu, Hứa Kiên rắc nắm lưu huỳnh cuối cùng chắn lưng cho bạn bước lên bệ thờ.',
        'Bạn đặt mảnh chuông đồng khớp vào hốc đá rồi dùng cán dao gõ đúng ba tiếng xin đường. Tiếng chuông vang lên trong vắt đẩy lùi cơn sóng sương đỏ; hai bóng đen chắn hướng Đông lặng lẽ dạt sang hai bên mở lối thoát!',
        'Cả sáu người lập tức bám dây bước nhanh sang đường mòn hướng Đông, tuyệt đối không ngoái nhìn lại.',
      ],
      choices: [
        {
          id: 'r13a_lead_east',
          text: 'Dựa vào trí nhớ về đường đồng mức và hướng dòng suối chảy, dẫn đầu giữ nhịp bước đều đặn cho cả sáu người vượt đêm sang cửa rừng hướng Đông',
          nextNodeId: 'ch14_dawn_gate',
          highlight: true,
          effects: { trust: 4, sanity: 4, clues: 2 },
        },
        {
          id: 'r13a_guard_rear',
          text: 'Đổi vị trí với thầy Tùng, đi sát phía sau cạnh Hứa Kiên để giữ tập hồ sơ mật an toàn và trông chừng không để ai mềm lòng ngoái đầu lại',
          nextNodeId: 'ch14_dawn_gate',
          effects: { trust: 6, sanity: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_dawn_gate',
      defaultCustomReaction:
        'Giữ chặt quy luật sinh tồn đến hơi thở cuối cùng, bạn dẫn đội hình sáu người men theo con đường mòn hướng Đông tiến về phía bình minh.',
    },

    ch13_red_surge: {
      id: 'ch13_red_surge',
      chapter: 13,
      chapterTitle: 'Đợt cuộn cuối cùng của màn sương đỏ',
      location: 'Sườn Đông gốc đa · Đèn pin cạn sạch (02:45)',
      paragraphs: [
        'Ngay khi chiếc đèn pin cuối cùng của cả đoàn nhấp nháy vạch đỏ lần thứ ba rồi phụt tắt hoàn toàn, bóng tối đặc quánh lập tức sập xuống sân miếu như nắp quan tài. Trong nửa giây mù lòa ấy, luồng sương đỏ pha khí lưu huỳnh bùng nổ thành một cơn lốc lạnh buốt cuộn thẳng từ rễ đa vào giữa đội hình! Thầy Tùng ngã sóng soài xuống bậc đá, hai tay ôm đầu gào khóc thảm thiết xin tha mạng, còn kỹ sư Minh suýt tuột tay khỏi vai anh Quang.',
        '“Nín thở! Đừng bỏ dây!” Bạn hét vang át tiếng gió gầm, dồn hết sức lao tới bậc bàn đá trong ánh sáng lập lòe của ba đốm hương đỏ. Mò mẫm bằng xúc giác trong bóng tối, bàn tay lạnh cóng của bạn chạm đúng hốc tròn trên phiến đá, lập tức ấn chặt mảnh chuông đồng trả lại vị trí cũ rồi gõ vội ba tiếng *boong-boong-boong* bằng cán đèn pin hết điện.',
        'Cùng khoảnh khắc ấy, một tiếng *phựt* chói tai vang lên sau lưng bạn! Hứa Kiên vừa giật chốt hai ống pháo sáng magiê cứu hộ cuối cùng mang theo từ thời còn ở đơn vị biên phòng. Luồng sáng trắng rực pha viền đỏ chói lòa như mặt trời thu nhỏ lập tức bùng cháy, thiêu đốt luồng khí ẩm nặng mùi xung quanh thành tiếng xèo xèo dữ dội! Những dải bóng đen đang vươn dài như xúc tu khói trên mặt sân miếu lập tức co rúm lại, tản rã ra ngoài vòng ánh sáng chói mắt.',
        '“Lối Đông mở rồi! Chạy qua rễ đa bên trái!” Bạn gào lên, nhờ ánh pháo sáng rực rỡ mà nhìn rõ mồn một con đường mòn cắt qua sườn đá vôi dẫn xuống mạch suối hướng Đông — khớp hoàn toàn với đường đồng mức bạn đã thuộc nằm lòng. Bạn một tay kéo phắt bé Linh đứng dậy, một tay túm cổ áo thầy Tùng lôi xềnh xệch về phía trước trong khi Hứa Kiên tay trái cầm cây pháo sáng rực lửa quét chắn phía sau, tay phải đỡ anh Quang lao vọt qua khoảng hở giữa hai thân rễ đa khổng lồ.',
        'Hai phút sau, khi ống pháo sáng cuối cùng chỉ còn những tia lửa tàn rơi lả tả xuống lớp lá ướt rồi tắt ngấm, cả sáu người đã lọt hẳn vào hẻm núi đá vôi đổ dốc sang hướng Đông. Tiếng gió gầm phía sau ngôi miếu cổ dần lắng xuống thành những tiếng rì rầm trầm đục — nhưng màn sương đỏ vẫn lặng lẽ trườn theo sát gót chân cuối cùng của đoàn như chưa chịu buông tha dễ dàng.',
      ],
      briefParagraphs: [
        'Đèn pin cạn sạch pin tắt ngấm, màn sương đỏ bùng lên thành cơn lốc lạnh buốt định nuốt chửng cả đoàn. Bạn lần theo ánh đốm hương đặt nhanh mảnh chuông đồng vào hốc đá và gõ ba tiếng xin đường.',
        'Hứa Kiên lập tức giật hai ống pháo sáng magiê cuối cùng chiếu rực cả sân miếu, đốt tan làn sương độc và đẩy lùi vòng vây bóng đen.',
        'Tận dụng ánh pháo sáng, bạn dùng trí nhớ bản đồ đồng mức dẫn cả sáu người phá vòng vây thoát vào con đường mòn sườn Đông trước khi ánh sáng cuối cùng tắt hẳn.',
      ],
      choices: [
        {
          id: 'r13b_compass_memory',
          text: 'Dùng độ dốc dòng nước và ký ức bản đồ đường đồng mức dẫn đường trong bóng tối, giữ mọi người bám sát dây thừng tiến thẳng tới bình minh',
          nextNodeId: 'ch14_dawn_gate',
          highlight: true,
          effects: { sanity: 4, trust: 2, clues: 4 },
        },
        {
          id: 'r13b_protect_group',
          text: 'Chia sẻ chai nước cuối cùng cho bé Linh và anh Quang, nhắc thầy Tùng im lặng bước tiếp để cả sáu người cùng chạm tới cửa rừng hướng Đông',
          nextNodeId: 'ch14_dawn_gate',
          effects: { trust: 6, sanity: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_dawn_gate',
      defaultCustomReaction:
        'Thoát khỏi cơn lốc sương đỏ trong gang tấc, bạn siết chặt sợi dây thừng dẫn toàn đội bám theo độ dốc sườn Đông hướng về nơi mặt trời sắp mọc.',
    },

    ch13_oath_truth: {
      id: 'ch13_oath_truth',
      chapter: 13,
      chapterTitle: 'Bản đồ máu và lời tuyên thệ giữa vòng vây',
      location: 'Trước bàn đá miếu cổ · Vòng vây sương đỏ (02:45)',
      paragraphs: [
        'Bạn hít một hơi dài để nén tiếng tim đập dồn dập trong lồng ngực. Giữa lúc ánh đèn pin trên tay mọi người sụt xuống vạch đỏ cuối cùng và luồng khí lạnh thấu xương cuộn quanh mắt cá chân, bạn không chỉ rút mảnh chuông đồng ra khỏi áo — mà còn lấy cả tập hồ sơ mật đóng dấu đỏ về dự án nổ mìn phá bốn trăm hecta rừng nguyên sinh mà thầy Tùng đã cố giấu nhẹm.',
        'Đứng hiên ngang trước bậc thềm đá dưới ánh sáng lập lòe của ba đốm hương đỏ rực, bạn nhẹ nhàng đặt mảnh chuông đồng khớp khít vào hốc tròn trên bàn đá, rồi dùng hai tay nâng tập bản đồ quy hoạch bẩn thỉu lên cao. Đằng sau lưng bạn, thầy Tùng chết lặng lắp bắp phản đối nhưng lập tức im bặt trước ánh mắt lạnh băng của Hứa Kiên. Tiếng thì thầm gọi tên bạn từ năm cái bóng đen quanh gốc đa vẫn đang rì rầm như thủy triều đen sắp ập tới.',
        '“Chúng tôi bị lừa mới bước qua con suối này,” giọng bạn cất lên, ban đầu hơi run nhưng càng nói càng trong trẻo, vang rõ giữa đêm rừng núi lặng phắc. “Tôi là kỹ sư trắc địa, không phải kẻ phá rừng. Năm 1998, những kẻ tham lam đã xúc phạm đất thiêng này; hôm nay lại có kẻ định dùng giấy tờ giả để nổ mìn san phẳng cả thung lũng. Tôi lấy danh dự và mạng sống của mình thề trước đất rừng này: chỉ cần cả sáu người chúng tôi sống sót ra ngoài, tôi sẽ công bố toàn bộ hồ sơ này, báo cáo đầy đủ mạch khí độc và di tích cổ để đóng cửa vĩnh viễn vùng lõi rừng thiêng!”',
        'Kỳ diệu đến sởn gai ốc — câu nói cuối cùng vừa dứt khỏi môi bạn, hàng trăm giọng nói chồng chéo gọi tên “Hà My…” đang đánh thẳng vào màng nhĩ bỗng tắt bặt cùng một lúc! Trên bát hương đá rêu phong, ba đốm lửa đỏ rực như máu đột ngột chuyển sang ánh vàng ấm áp, tỏa lên ba dải khói trắng thanh khiết thoảng mùi nhựa thông tươi mới. Bạn gõ nhẹ ba tiếng *boong… boong… boong…* lên vành chuông đồng vừa trả về chỗ cũ.',
        'Một luồng gió mát lạnh thổi xuống từ đỉnh núi cao, xé toạc bức tường sương đỏ đang bủa vây quanh gốc đa như vén một tấm rèm khổng lồ. Năm cái bóng đen đứng lặng ngoài vòng rễ không còn vẻ dọa nạt đầy sát khí nữa; chúng đồng loạt khẽ cúi đầu một nhịp rất chậm rồi giãn rộng ra phía sườn Đông, để lộ con đường mòn sạch sương thẳng tắp hướng về phía bầu trời sắp hửng sáng. Hứa Kiên bước lên nắm chặt lấy bàn tay lạnh ngắt của bạn, ánh mắt anh rực lên niềm khâm phục không cần lời nói.',
      ],
      briefParagraphs: [
        'Trước bàn đá miếu cổ giữa lúc đèn pin cạn sạch, bạn đặt trả mảnh chuông đồng ngay ngắn rồi giơ cao tập hồ sơ mật phá rừng của thầy Tùng, dõng dạc thề sẽ vạch trần dự án nổ mìn và bảo vệ vĩnh viễn vùng lõi rừng thiêng.',
        'Ngay khoảnh khắc lời thề vang lên, tiếng thì thầm gọi tên bạn tắt bặt; ba nén hương đổi từ lửa đỏ sang ánh vàng ấm, gió núi thổi tan sương đỏ và năm cái bóng đen khẽ cúi đầu dạt sang hai bên mở lối mòn hướng Đông.',
      ],
      choices: [
        {
          id: 'r13c_march_dawn',
          text: 'Cất chặt tập hồ sơ mật làm bằng chứng không thể chối cãi, nắm tay Hứa Kiên dẫn toàn đội sáu người bước thẳng theo con đường mở lối sang cửa rừng hướng Đông',
          nextNodeId: 'ch14_dawn_gate',
          highlight: true,
          effects: { clues: 6, trust: 6, sanity: 4 },
        },
        {
          id: 'r13c_silent_bow',
          text: 'Khẽ cúi đầu đáp lễ ngôi miếu cổ lần cuối rồi nhắc cả đoàn giữ trọn im lặng bước nhanh về phía ánh rạng đông sắp ló dạng',
          nextNodeId: 'ch14_dawn_gate',
          effects: { clues: 4, sanity: 6, trust: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_dawn_gate',
      defaultCustomReaction:
        'Giữ trọn lời hứa vừa cất lên giữa đêm rừng thiêng, bạn cất chặt tập hồ sơ mật rồi cùng Hứa Kiên dẫn cả sáu người tiến về cửa rừng hướng Đông.',
    },

    ch14_dawn_gate: {
      id: 'ch14_dawn_gate',
      chapter: 14,
      chapterTitle: 'Ranh giới trước bình minh',
      location: 'Cửa rừng hướng Đông · Bờ suối ranh giới (05:15)',
      paragraphs: [
        'Hơn hai tiếng đồng hồ cuối cùng lê bước qua những triền đá vôi trơn trượt và đoạn suối đá lạnh buốt như vắt cạn từng giọt sức lực cuối cùng khỏi cơ thể cả sáu người. Đôi giày đi rừng của bạn rách bươm mũi, hai bắp chân nặng như đeo chì, còn hơi thở của anh Quang và bé Linh đã yếu đi thấy rõ vì kiệt sức. Phía sau lưng đoàn, những dải sương đỏ mỏng vẫn lặng lẽ bám sát gót chân như chiếc đuôi khổng lồ chưa chịu đứt hẳn; thi thoảng từ khoảng tối mù mịt ấy lại thoảng qua tiếng gọi tên ngọt lịm hệt giọng người thân, kiên nhẫn chờ đợi một cái ngoái cổ mềm lòng duy nhất.',
        'Hứa Kiên đi cuối hàng bọc hậu suốt chặng đường dài. Bờ vai rộng của anh ướt sũng sương đêm, cánh tay mang vết sẹo cũ gồng lên đỡ lấy trọng lượng của anh Quang khi kỹ sư Minh đã kiệt sức đến mức bước chân loạng choạng — thế nhưng từng bước chân của người cựu lính biên phòng vẫn vững chãi như tảng đá giữa dòng thác. Thầy Tùng đi sát phía trước anh, đầu cúi gằm không còn chút kiêu ngạo nào, đôi mắt thâm quầng chỉ dán chặt xuống từng viên đá cuội dưới chân.',
        'Đúng khoảnh khắc chiếc đèn dự phòng cuối cùng chớp tắt vĩnh viễn và cả khu rừng tưởng chừng sắp chìm vào bóng đêm không đáy, một vệt sáng xanh xám thanh khiết của rạng đông bất ngờ rạch ngang tán lá thông phía trước! Làn gió sớm tinh khôi mang theo mùi nhựa thông tươi mới và mùi đất ẩm bình minh ùa thẳng vào mặt các bạn, thổi bay thứ mùi bùn ngai ngái lẫn khí lưu huỳnh cay xè đã ám ảnh suốt ba đêm liền. Chiếc máy GPS trên cổ tay bạn chợt phát ra một tiếng *BÍP!* giòn tan — tín hiệu vệ tinh đã kết nối trở lại, hiển thị chính xác khoảng cách tới Trạm Kiểm lâm số 4 chỉ còn đúng hai cây số đường mòn!',
        'Trước mặt các bạn là con suối đá ranh giới cuối cùng của vùng lõi rừng cấm, dòng nước cạn hẹp ánh lên sắc bạc mờ ảo của buổi sớm mai. Thế nhưng ngay khi năm người kia bước dần xuống lòng suối cạn, làn sương đỏ phía sau lưng bạn đột ngột dừng lại ngay sát mép bờ cây bên này, lắng xuống phẳng lặng đến kỳ bí. Không còn tiếng rít giận dữ, không còn sát khí lạnh sống lưng — thay vào đó, bạn cảm nhận rõ mồn một một ánh nhìn trầm mặc, sâu thẳm đang dõi thẳng vào tấm lưng ướt đẫm mồ hôi của mình ngay trước ranh giới sinh tử.',
        'Bước qua bờ suối này là thế giới của người sống, của ánh mặt trời và cuộc đời phía trước. Hứa Kiên vừa đỡ anh Quang qua giữa dòng đá cuội, quay nửa người đưa bàn tay chai sần về phía bạn, đôi mắt sâu thẳm ánh lên sắc bình minh dịu dàng mà kiên định: “Hà My, bước nốt sang đây đi em. Xong hết rồi.” Thế nhưng tập hồ sơ mật trong ngực áo bạn vẫn còn nặng trịch, và phía sau gáy bạn, làn sương đỏ tĩnh lặng kia dường như vẫn đang chờ một hành động cuối cùng từ chính bạn.',
      ],
      briefParagraphs: [
        '5 giờ 15 sáng tại cửa rừng hướng Đông. Sau nhiều giờ kiệt sức tuân thủ quy luật không quay đầu, vệt rạng đông xanh xám cuối cùng cũng rạch ngang tán lá thông! Mùi nhựa thông tươi ùa tới, máy GPS kêu BÍP báo kết nối trở lại chỉ cách Trạm Kiểm lâm số 4 hai cây số.',
        'Nhưng ngay trước ranh giới con suối cuối cùng, màn sương đỏ phía sau bỗng dừng lại tĩnh lặng đến kỳ bí, như mang một ánh nhìn trầm mặc dõi theo bước chân cuối cùng của bạn.',
        'Hứa Kiên đã đứng giữa lòng suối đưa tay chờ bạn bước qua đón mặt trời — lựa chọn cuối cùng của bạn sẽ định đoạt số phận cả đoàn và khu rừng thiêng này.',
      ],
      choices: [
        {
          id: 'r14_guardian_oath',
          text: 'Dừng lại đúng một nhịp trước vệt nắng đầu tiên nhưng tuyệt đối không quay đầu: rút tập hồ sơ mật phá rừng giơ cao giữa rạng đông, tuyên thệ công bố toàn bộ sự thật và đóng cửa bảo tồn vĩnh viễn vùng lõi rừng thiêng',
          nextNodeId: 'end_guardian_oath',
          highlight: true,
          requires: { stat: 'clues', min: 75 },
          lockedHint: 'Cần Manh mối rừng cấm ≥ 75 để thấu hiểu trọn vẹn sự thật & mở khóa Kết cục Ẩn',
        },
        {
          id: 'r14_true_survival',
          text: 'Siết chặt bàn tay chai sần của Hứa Kiên, giữ vững đội hình cùng cả sáu thành viên bước dứt khoát qua bờ suối đón ánh bình minh — tuyệt đối không ngoái nhìn lại dù chỉ một giây',
          nextNodeId: 'end_true_survival',
          highlight: true,
          requires: { stat: 'trust', min: 60 },
          lockedHint: 'Cần Tin cậy đồng đội ≥ 60 để giữ vững tinh thần cả 6 người vượt qua ranh giới bình minh',
        },
        {
          id: 'r14_seventh_shadow',
          text: 'Nghĩ rằng ánh mặt trời đã ngay trước mắt nên không còn nguy hiểm nữa — sự tò mò không thể kìm nén khiến bạn ngoái cổ nhìn lại đúng một giây xem cái bóng thứ bảy sau làn sương thực sự mang khuôn mặt nào',
          nextNodeId: 'end_seventh_shadow',
        },
        {
          id: 'r14_lost_mist',
          text: 'Một cuộn sương đỏ mỏng cuối cùng bất ngờ tạt ngang che khuất bóng Hứa Kiên phía trước — nỗi sợ bị bỏ rơi ập tới khiến bạn hoảng hốt quay người gọi vang tên anh và từng đồng đội để điểm danh',
          nextNodeId: 'end_lost_mist',
        },
      ],
      customReactions: [
        {
          keywords: ['quay lai', 'ngoai', 'nhin lai', 'xem mat'],
          response:
            'Chỉ một giây tò mò ngay trước vạch đích ánh sáng… chiếc cổ bạn vô thức xoay ngược lại đối diện thẳng với màn sương đỏ đứng im sau lưng.',
          targetNodeId: 'end_seventh_shadow',
        },
        {
          keywords: ['goi ten', 'het', 'hua kien oi', 'diem danh'],
          response:
            'Nỗi sợ lạc nhau ngay giây cuối cùng khiến bạn quên bẵng điều cấm kỵ trên tấm bia đá cổ — tiếng gọi tên bạn bật ra vang dội vào vách núi.',
          targetNodeId: 'end_lost_mist',
        },
        {
          keywords: ['buoc qua', 'nam tay', 'binh minh', 'ra khoi', 'thoat'],
          response:
            'Bạn không để bất cứ nỗi tò mò nào níu bước chân — bạn nắm chặt bàn tay Hứa Kiên, bước dứt khoát sang bờ suối tràn ngập ánh nắng sớm.',
          targetNodeId: 'end_true_survival',
        },
      ],
      defaultCustomTargetNodeId: 'end_true_survival',
      defaultCustomReaction:
        'Bạn siết chặt lấy bàn tay ấm nóng của Hứa Kiên, dứt khoát bước qua con suối ranh giới để đưa cả đoàn tiến về phía ánh mặt trời.',
    },

    end_true_survival: {
      id: 'end_true_survival',
      chapter: 15,
      chapterTitle: 'Kết cục · Bình minh ngoài rừng cấm',
      location: 'Trạm Kiểm lâm số 4 · 6 giờ sáng',
      paragraphs: [
        'Bạn nắm chặt lấy bàn tay chai sần, nóng ấm của Hứa Kiên rồi bước dứt khoát qua con suối đá cạn, mắt hướng thẳng về vầng sáng vàng rực đang trồi lên sau rặng thông xanh ngắt. Phía sau lưng, tiếng gió rít trầm đục đột ngột ngắt lịm như chưa từng tồn tại. Hai cây số đường mòn dẫn ra khỏi rừng diễn ra trong sự im lặng nghẹn ngào của sáu con người vừa bước ra từ cõi chết, mỗi bước chân trên nền đất khô ấm nắng đều nhẹ bẫng đến khó tin.',
        'Đúng 6 giờ 15 sáng, cổng gỗ của Trạm Kiểm lâm số 4 hiện ra với cột khói bếp buổi sớm bay lững lờ giữa bầu trời trong xanh. Những tia nắng vàng rực đầu tiên chiếu thẳng xuống khoảng sân đất rộng, hắt dài những chiếc bóng sắc nét dưới chân cả đoàn. Theo phản xạ cuối cùng còn sót lại từ đêm kinh hoàng, bạn nín thở cẩn thận đếm từng bóng một trên nền sân: thầy Tùng, anh Quang, bé Linh, kỹ sư Minh, Hứa Kiên và bạn — tròn trĩnh sáu con người, đúng sáu chiếc bóng gọn ghẽ không thừa một ai.',
        'Bé Linh òa khóc nức nở chạy tới ôm chầm lấy chiếc ghế gỗ ngoài hiên, còn anh Quang lập tức được các anh kiểm lâm băng bó lại cổ chân và gọi xe y tế tuyến huyện lên đón. Bạn ngồi bệt xuống bậc thềm gỗ còn đẫm sương mai, đôi bàn tay vẫn còn hơi run vì hạ đường huyết nhưng lồng ngực nhẹ hẫng như vừa được sinh ra lần thứ hai. Ngay khi cán bộ kiểm lâm trưởng bước ra, bạn lặng lẽ rút tập hồ sơ mật nổ mìn phá rừng từ túi áo chống thấm đặt lên bàn trước ánh mắt tái xám không còn đường chối cãi của thầy Tùng và kỹ sư Minh.',
        'Mười phút sau, Hứa Kiên bước ra từ khu bếp nhỏ, trên tay cầm hai chiếc ca men cũ bốc khói nghi ngút mùi cà phê đen rang mộc thơm nồng của vùng cao. Anh đưa cho bạn một ca, tựa vai vào cột gỗ nhìn ra rặng núi xa xăm giờ đã phủ đầy nắng trắng. Trên gò má rám nắng đầy vết xước dăm của người cựu lính biên phòng lần đầu tiên thoáng hiện một nụ cười ấm áp, hiếm hoi: “Kỹ sư sợ ma mà gan phết đấy. Giữ được đầu óc tỉnh táo suốt đêm sương đỏ, đến lính cũ đơn vị anh ngày xưa cũng chưa chắc trụ vững bằng em.”',
        'Bạn nhấp một ngụm cà phê đắng ngọt làm ấm ran cả lồng ngực, bật cười thành tiếng giữa nắng sớm rực rỡ — lần đầu tiên thấy món nợ học phí kia chẳng còn đáng sợ chút nào so với giá trị của việc còn được thở bầu không khí buổi sáng. Hứa Kiên cụng nhẹ ca men vào tay bạn, ánh mắt cười trầm tĩnh: “Lần sau mà còn nhận hợp đồng đi rừng lương gấp ba nữa, nhớ gọi anh đi cùng — để anh đếm bóng hộ cho.” Bạn gật đầu, thầm quyết tâm sẽ gửi trọn bản báo cáo địa chất kèm khuyến nghị niêm phong vĩnh viễn vùng lõi rừng thiêng.',
      ],
      briefParagraphs: [
        'Nắm chặt tay Hứa Kiên bước qua bờ suối không ngoái đầu, bạn đưa toàn bộ 6 thành viên trở về Trạm Kiểm lâm số 4 lúc bình minh rực nắng. Trên sân đất rộng, bạn cẩn thận đếm lại: đúng sáu con người, đúng sáu chiếc bóng gọn ghẽ.',
        'Anh Quang được cấp cứu kịp thời, còn tập hồ sơ mật phá rừng trái phép của thầy Tùng và Minh được giao nộp ngay cho kiểm lâm trưởng.',
        'Hứa Kiên đưa bạn ca cà phê đen nóng hổi, mỉm cười hiếm hoi: “Kỹ sư sợ ma mà gan phết đấy. Lần sau có hợp đồng nào nữa nhớ rủ anh đi cùng — để anh đếm bóng hộ cho.”',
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
      chapter: 15,
      chapterTitle: 'Kết cục · Lời thề giữ rừng',
      location: 'Cửa rừng hướng Đông · Một tháng sau trên đỉnh đèo',
      paragraphs: [
        'Bạn dừng lại đúng một nhịp thở ngay mép con suối ranh giới, lưng quay về phía rừng sâu nhưng tuyệt đối không ngoái đầu lại. Giữa luồng ánh sáng hồng nhạt đầu tiên của buổi bình minh, bạn giơ cao tập hồ sơ mật đóng dấu đỏ về dự án nổ mìn san lấp bốn trăm hecta rừng nguyên sinh lên ngang tầm mắt, cất giọng rõ ràng, trang trọng để cả những tán cây cổ thụ phía sau cùng lắng nghe: “Tôi lấy danh dự người làm nghề trắc địa thề rằng không một tấc đất nào của thung lũng này sẽ bị nổ mìn phá bỏ. Sự thật về mạch khí độc, về ngôi miếu cổ và những người đã nằm xuống nơi đây sẽ được đưa ra ánh sáng để vùng đất này được yên nghỉ vĩnh viễn.”',
        'Lời thề vừa tan vào gió sớm, một cảnh tượng kỳ vĩ chưa từng có bỗng diễn ra ngay sau lưng các bạn. Toàn bộ làn sương đỏ rờn rợn đang bủa vây vùng lõi rừng cấm đột ngột rút ngược vào lòng núi nhanh như thủy triều rút ra biển lớn. Hứa Kiên đứng bên kia bờ suối khẽ sững người — trong ánh sáng bình minh xuyên qua lớp sương đang tan loãng, anh thoáng thấy năm chiếc bóng cao gầy cùng một bóng dáng mặc quân phục biên phòng quen thuộc khẽ đưa tay chào rồi tan biến hoàn toàn vào những tia nắng bạc. Dưới lòng suối vốn cạn trơ đáy suốt ba ngày, một dòng nước trong vắt bỗng róc rách tràn về, ngân vang trong trẻo như tiếng chuông đồng giải oan.',
        'Một tháng sau, bản báo cáo địa chất khoa học kèm chứng cứ túi khí mê-tan, mỏ quặng từ trường, ảnh chụp tấm bia đá cổ hàng trăm năm tuổi và toàn bộ hồ sơ dự án san lấp trái phép do bạn và Hứa Kiên cùng nộp lên thanh tra đã tạo nên cơn địa chấn trên báo chí. Thầy Tùng và đường dây doanh nghiệp đứng sau bị khởi tố; dự án phá rừng bị đình chỉ vĩnh viễn, còn toàn bộ thung lũng suối cấm được chính thức đưa vào danh sách Khu Bảo Tồn Thiên Nhiên Nghiêm Ngặt cấm mọi hoạt động khai thác.',
        'Nhờ công bố phát hiện địa chất – sinh thái giá trị ấy, Viện Khoa học Địa chất cấp cho bạn một suất học bổng nghiên cứu kèm khoản tiền thưởng bảo tồn vừa đủ thanh toán sạch món nợ học phí ngày nào bằng chính danh dự nghề nghiệp của mình. Gia đình người đội trưởng biên phòng mất tích năm năm trước cũng nhận lại được cuốn nhật ký công tác và chiếc biển tên bằng đồng từ tay Hứa Kiên — khép lại nỗi day dứt đeo đẳng anh suốt nửa thập kỷ.',
        'Một buổi sáng mùa thu lộng gió, bạn và Hứa Kiên đứng cạnh nhau trên đỉnh đèo cao nhìn xuống dãy núi xanh thẫm mênh mông nơi con suối cạn ngày nào giờ phủ đầy mây trắng bình yên. Gió núi thổi tung mái tóc bạn, mang theo mùi nhựa thông tinh khiết không còn chút hơi sương đỏ nào. Hứa Kiên khẽ siết lấy bàn tay bạn đặt trên lan can gỗ, giọng trầm ấm hòa vào tiếng rừng reo: “Có những vùng đất không hề thù ghét con người, Hà My ạ — chúng chỉ chờ đúng người biết lắng nghe và đứng về phía chúng thôi.”',
      ],
      briefParagraphs: [
        'Lời thề công bố tập hồ sơ mật phá rừng và bảo vệ vĩnh viễn vùng lõi rừng thiêng khiến làn sương đỏ lập tức rút sạch như thủy triều. Năm chiếc bóng đen cùng bóng dáng người đồng đội cũ của Hứa Kiên tan biến vào ánh nắng sớm, dòng suối cạn bỗng róc rách nước trong trở lại.',
        'Một tháng sau, bằng chứng của bạn khiến dự án san lấp bị đình chỉ vĩnh viễn, thầy Tùng bị khởi tố và cả khu rừng trở thành khu bảo tồn nghiêm ngặt; bạn trả sạch nợ học phí nhờ học bổng nghiên cứu bảo tồn đầy tự hào.',
        'Đứng cạnh Hứa Kiên trên đỉnh đèo nhìn xuống thung lũng xanh thẫm bình yên, bạn hiểu rằng rừng thiêng chưa từng thù ghét con người — nó chỉ chờ người biết lắng nghe.',
      ],
      choices: [],
      ending: {
        id: 'rtnd_guardian_oath',
        code: 'SECRET ENDING · 2/4',
        title: 'Lời Thề Giữ Rừng',
        subtitle: 'Hóa giải oán niệm trăm năm, vạch trần âm mưu phá rừng và bảo vệ trọn vẹn khu rừng nguyên sinh.',
        tier: 'secret',
        summary:
          'Bạn đã ghép đủ manh mối khoa học lẫn linh dị của rừng cấm, vạch trần âm mưu bẩn thỉu và chọn bảo vệ thiên nhiên thay vì khuất phục trước nỗi sợ.',
      },
    },

    end_seventh_shadow: {
      id: 'end_seventh_shadow',
      chapter: 15,
      chapterTitle: 'Kết cục · Người thứ bảy',
      location: 'Trạm Kiểm lâm số 4 · Giữa trưa nắng đứng bóng',
      paragraphs: [
        'Ánh mặt trời rạng đông đã chiếu ngay trên đỉnh đầu, mùi nhựa thông tươi đã tràn đầy khoang phổi — trong một tích tắc chủ quan chết người, bạn tự nhủ rằng mọi quy luật đáng sợ của đêm tối hẳn đã chấm dứt rồi. Chỉ cần liếc lại đúng một giây thôi, bạn muốn biết suốt một đêm dài chạy trốn trong kinh hoàng, rốt cuộc thứ gì đã đứng ngay sau lưng mình bên vách rễ đa cổ thụ kia. Chiếc cổ bạn khẽ xoay ngược về phía bờ suối phủ sương mỏng.',
        'Đúng khoảnh khắc ánh mắt bạn chạm thẳng vào khoảng tĩnh lặng phía sau ranh giới cây rừng, một luồng gió lạnh buốt như băng tuyết bất ngờ xộc thẳng từ lòng suối vào sâu trong hai đồng tử. Giữa màn sương đỏ nhạt còn sót lại, cái bóng thứ bảy hoàn toàn không hề gớm ghiếc, không có móng vuốt hay khuôn mặt biến dạng nào cả. Nó mang chính xác từng đường nét gương mặt của bạn, mặc đúng chiếc áo khoác trắc địa màu rêu dính bùn đỏ, đeo đúng chiếc túi sổ đo đạc bên hông — đang đứng yên dưới tán đa, đôi môi cong lên mỉm cười rất hiền rồi giơ bàn tay lên vẫy chào bạn.',
        'Trong nửa giây thế giới đảo lộn không phát ra lấy một tiếng động, tầm nhìn của bạn bỗng lùi tít ra phía sau lớp sương dày đặc như bị hút ngược vào mặt gương lạnh ngắt. Bạn muốn hét lên gọi Hứa Kiên đang giơ tay phía trước, nhưng cổ họng chỉ bật ra tiếng gió xào xạc qua kẽ lá đa; còn “bạn” — cô gái mặc áo khoác màu rêu kia — đã nhẹ nhàng bước qua con suối đá, đặt bàn tay lạnh ngắt vào lòng bàn tay Hứa Kiên và mỉm cười thật ngoan.',
        'Sáng hôm sau, Trạm Kiểm lâm số 4 đón trọn vẹn một đoàn khảo sát sáu người kiệt sức trở ra từ bìa rừng nguyên sinh. Hứa Kiên cau mày cẩn thận điểm danh từng thành viên ngồi trên hiên gỗ: thầy Tùng tái mét, anh Quang băng chân, bé Linh đang uống nước đường, kỹ sư Minh mệt lả, và Hà My đang ngồi ngay bên cạnh anh, đôi mắt trong veo lặng lẽ nhấp từng ngụm cà phê nóng. Cô kỹ sư trẻ thậm chí chẳng còn giật mình khi thấy con nhện rừng bò ngang vách gỗ như mọi khi nữa — mọi thứ trông đều bình thường đến hoàn hảo.',
        'Chỉ trừ một chi tiết nhỏ đến rợn người mà mãi đến đúng 12 giờ trưa, khi mặt trời lên cao đứng bóng rọi thẳng xuống khoảng sân đất trạm kiểm lâm, Hứa Kiên mới chết lặng đánh rơi chiếc ca men xuống đất. Sáu con người đang đứng trước hiên tiễn xe y tế đều in rõ từng vệt bóng đen đậm đặc dưới gót giày — duy chỉ có dưới đôi giày leo núi màu rêu của “Hà My”, khoảng sân nắng chói chang lại trống trơn, hoàn toàn không hề có một chiếc bóng đổ nào. Và ngay khi cảm nhận được ánh nhìn kinh hoàng của anh, cô gái ấy chậm rãi nghiêng cổ sang một bên một góc bất thường, mỉm cười khẽ hỏi: “Anh Kiên… sao anh lại đếm lại thế?”',
      ],
      briefParagraphs: [
        'Chỉ một giây tò mò ngoái đầu lại ngay trước bình minh, luồng gió lạnh buốt xộc thẳng vào mắt bạn: cái bóng thứ bảy mang chính gương mặt của bạn, mặc đúng áo khoác trắc địa màu rêu đang mỉm cười vẫy tay.',
        'Sáng hôm sau, Trạm Kiểm lâm số 4 đón đủ sáu người trở ra nguyên vẹn — kể cả cô kỹ sư Hà My ngoan ngoãn ngồi bên cạnh Hứa Kiên.',
        'Mãi đến 12 giờ trưa nắng đứng bóng, Hứa Kiên mới đánh rơi ca cà phê khi nhận ra dưới chân “Hà My” không hề có bóng đổ — và cô ta khẽ nghiêng cổ mỉm cười: “Anh Kiên… sao anh lại đếm lại thế?”',
      ],
      choices: [],
      ending: {
        id: 'rtnd_seventh_shadow',
        code: 'HORROR ENDING · 3/4',
        title: 'Người Thứ Bảy',
        subtitle: 'Cú twist rợn người khi bạn phá vỡ quy luật cuối cùng ngay trước ánh bình minh.',
        tier: 'dark',
        summary:
          'Rừng thiêng chưa từng thiếu người — nó chỉ luôn kiên nhẫn chờ một kẻ ngoảnh đầu lại trước ranh giới suối để đổi chỗ.',
      },
    },

    end_lost_mist: {
      id: 'end_lost_mist',
      chapter: 15,
      chapterTitle: 'Kết cục · Vọng giữa sương mù',
      location: 'Vòng lặp thung lũng sương đỏ · Đêm thứ 3 (21:15)',
      paragraphs: [
        'Một dải sương đỏ cuối cùng tạt ngang bờ suối như cơn gió lạc, trong chớp mắt che khuất bóng lưng Hứa Kiên và ánh bình minh phía trước. Cơn kiệt sức tích tụ suốt cả đêm dài khiến lý trí từng kiên cường của bạn bỗng sụp đổ đúng giây phút tưởng chừng đã an toàn nhất. Nỗi hoảng loạn bị bỏ lại một mình trong rừng cấm siết chặt lấy lồng ngực; bạn quên bẵng dòng chữ khắc sâu trên tấm bia đá cổ, xoay người gào lên hết sức vào khoảng mờ đục phía trước: “Anh Kiên ơi! Anh Quang! Bé Linh ơi! Mọi người đâu hết rồi?!”',
        'Tiếng gọi tên của bạn xé toạc bầu không khí tĩnh lặng trước bình minh, dội mạnh vào những vách đá vôi dựng đứng quanh thung lũng. Nó vang lên một lần… rồi hai lần… rồi đột nhiên, từ khắp bốn phương tám hướng sau màn sương đỏ đang cuộn đặc trở lại, không chỉ có một người trả lời — mà có tới bảy giọng nói giống hệt nhau vang lên đồng thanh, ngọt ngào nhưng lạnh ngắt như vọng từ đáy giếng sâu: “Ơi, Hà My… bọn anh ở ngay đây này… quay lại bên bếp lửa đi em…”',
        'Vệt sáng xanh xám của rạng đông phía chân trời lập tức khép sập lại như cánh cửa sắt bị ai đó kéo mạnh đóng kín. Mùi nhựa thông tinh khôi tan biến trong nháy mắt, nhường chỗ cho thứ mùi bùn đáy suối ngai ngái lẫn hương trầm mục nát quen thuộc đến nghẹt thở. Tiếng *BÍP* báo có sóng vệ tinh trên chiếc GPS cổ tay bạn đột ngột tắt ngấm; các chữ số tọa độ giật loạn xạ rồi dừng phắt lại ở con số kinh hoàng năm nào: một vùng biển hoang cách thực tế đúng bốn trăm cây số.',
        'Bạn loạng choạng chạy ngược vài bước tìm con đường mòn hướng Đông, nhưng cả bờ suối bạc lẫn hàng thông đón nắng đều đã biến mất không còn dấu vết. Thay vào đó, xuyên qua màn sương đỏ dày đặc trước mặt bạn lại hiện ra ánh lửa đỏ cam đang nổ lép bép dưới bức tường rễ của một gốc đa ngàn năm khổng lồ. Quanh đống củi đang cháy leo lét, thầy Tùng đang ôm cặp da, bé Linh ngồi co ro cạnh kỹ sư Minh, anh Quang lặng thinh ở mép tối, và Hứa Kiên đang cúi đầu nhìn xuống đám lửa.',
        'Chân bạn nặng trĩu bước tới ngồi xuống chỗ trống duy nhất còn lại bên cạnh Hứa Kiên, trong khi chiếc đồng hồ dạ quang trên cổ tay anh vừa nhảy đúng về con số 21 giờ 15 phút. Bạn vô thức ngước mắt nhìn lên vách rễ đa phía sau lưng cả đoàn để đếm những cái bóng đen dài ngoằng đổ chồng lên nhau: một, hai, ba, bốn, năm, sáu… bảy. Ngay giây phút cổ họng bạn nghẹn cứng định bật ra tiếng kêu, bàn tay chai sần của Hứa Kiên lại siết chặt lấy cổ tay bạn, thì thầm câu nói mà bạn đã nghe không biết bao nhiêu lần trong vòng lặp không lối thoát này: “Đừng đếm lại. Nó biết em vừa thấy nó rồi.”',
      ],
      briefParagraphs: [
        'Nỗi hoảng loạn giây cuối khiến bạn phá vỡ điều cấm kỵ trên bia đá cổ: bạn gọi to tên Hứa Kiên và đồng đội giữa làn sương đỏ. Từ bốn phương bóng tối, bảy giọng nói giống hệt nhau đồng loạt đáp lại: “Ơi, Hà My, anh ở đây này!”',
        'Ánh rạng đông đóng sập lại, mùi nhựa thông biến mất, máy GPS nhảy ngược về vùng biển cách đây 400 cây số. Đường mòn hướng Đông hoàn toàn tan biến.',
        'Trước mắt bạn lại hiện ra gốc đa cổ thụ, bếp lửa đêm thứ ba và bảy chiếc bóng đen — bàn tay Hứa Kiên lại siết chặt cổ tay bạn trong vòng lặp vĩnh viễn không bao giờ thấy sáng.',
      ],
      choices: [],
      ending: {
        id: 'rtnd_lost_mist',
        code: 'DARK ENDING · 4/4',
        title: 'Lạc Giữa Sương Mù',
        subtitle: 'Phá vỡ điều cấm kỵ ngay trước bình minh khiến cả đoàn mắc kẹt trong vòng lặp rừng thiêng.',
        tier: 'dark',
        summary:
          'Gọi tên giữa sương đỏ đã đánh thức vòng lặp địa giới của rừng cấm. Hãy thử quay lại chương trước và giữ vững quy luật của tấm bia đá cổ.',
      },
    },
  },
  statCollapseEndings: [
    {
      statKey: 'sanity',
      threshold: 15,
      chapterTitle: 'Kết cục U Ám · Lạc mất linh hồn giữa sương đỏ',
      location: 'Lòng thung lũng sương đỏ · Nửa đêm không còn thời gian',
      paragraphs: [
        'Chuỗi biến cố kinh hoàng liên tiếp cộng với luồng khí độc ngai ngái từ lòng suối cạn đã đánh sập hoàn toàn phòng tuyến lý trí cuối cùng của bạn. Trước mắt Hà My, vách rễ đa cổ thụ bỗng vặn xoắn như hàng trăm cánh tay đen đúa vươn ra níu lấy vai áo, còn tiếng côn trùng đã tắt lịm từ lâu bỗng thay bằng tiếng chuông đồng rền rĩ vang thẳng vào tận hai màng nhĩ đến mức mũi bạn rỉ ra một dòng máu ấm nóng.',
        'Trong màn sương đỏ gạch quánh đặc như nhung máu, mọi ranh giới giữa thực và ảo tan biến sạch sẽ. Bạn không còn phân biệt nổi đâu là ánh đèn pin của Hứa Kiên đang gọi khản giọng phía sau, đâu là đôi mắt trắng dã của cái bóng thứ bảy đang mỉm cười dịu dàng vẫy tay từ phía thượng nguồn ngôi miếu cổ. Đôi chân tê cứng của bạn tự động bước đi theo tiếng nước chảy róc rách hư ảo, bỏ lại cuốn sổ đường đồng mức rơi rụng từng trang xuống lớp bùn lạnh.',
        'Khi Hứa Kiên liều mạng băng qua màn sương tóm lấy cánh tay bạn, ánh sáng đèn đeo trán của anh chỉ kịp soi thấy đôi đồng tử giãn rộng vô hồn và nụ cười trống rỗng lạnh ngắt trên gương mặt người kỹ sư trẻ. Bạn không hề nhận ra anh nữa — miệng chỉ khe khẽ lẩm bẩm đếm đi đếm lại những con số vô tận: “Một, hai, ba, bốn, năm, sáu… bảy… đủ rồi, đừng quay lại nữa…”',
        'Sáng hôm sau, đội cứu hộ tìm thấy chiếc áo khoác trắc địa và máy đo khoảng cách laser bỏ lại ngay trước bậc thềm ngôi miếu rêu phong, kim la bàn bên cạnh vẫn quay ngược vòng không nghỉ. Giữa vùng lõi rừng thiêng nước độc, thân xác có thể chưa gục xuống, nhưng linh hồn của kẻ để nỗi sợ nuốt chửng lý trí đã mãi mãi ở lại làm bạn với màn sương đỏ.',
      ],
      briefParagraphs: [
        'Tinh thần kiệt quệ trước những pha đối mặt liều lĩnh với dị tượng và luồng khí độc khiến lý trí của bạn hoàn toàn sụp đổ giữa màn sương đỏ gạch dày đặc.',
        'Đôi mắt trống rỗng lạc vào tiếng chuông đồng hư ảo, bạn đánh rơi sổ đo đạc rồi bước sâu vào bóng tối ngôi miếu cổ — vĩnh viễn đánh mất linh hồn giữa vùng lõi rừng thiêng.',
      ],
      ending: {
        id: 'rtnd_sad_madness',
        code: 'DARK ENDING · 5/6',
        title: 'Lạc Mất Linh Hồn Giữa Sương Đỏ',
        subtitle: 'Tinh thần chạm đáy khiến ảo giác và oán khí rừng sâu nuốt trọn lý trí của bạn.',
        tier: 'dark',
        summary:
          'Những quyết định mạo hiểm đánh đổi sự tỉnh táo đã khiến bạn gục ngã trước màn sương đỏ. Hãy bảo vệ tinh thần và giữ nhịp thở bình tĩnh ở lượt chơi tiếp theo.',
      },
    },
    {
      statKey: 'trust',
      threshold: 15,
      chapterTitle: 'Kết cục Buồn · Tan rã giữa rừng sâu',
      location: 'Ngã ba lùm trúc đen · Bóng tối nuốt chửng ánh đèn',
      paragraphs: [
        'Sự nghi kỵ, những màn chất vấn gay gắt và các quyết định tách rời ý chí chung cuối cùng đã xé toạc sợi dây liên kết mỏng manh cuối cùng của đoàn khảo sát sáu người. Trong đêm sương đỏ nghẹt thở, nỗi sợ hãi không còn cần đến bóng ma nào thúc đẩy — chính con người tự quay sang hoảng loạn, đổ lỗi và xô đẩy nhau giữa vòng ánh sáng đang thu hẹp từng giây.',
        'Kỹ sư Minh giật phắt đèn pin bỏ chạy ngược về hướng bờ suối cũ hòng tự tìm lối thoát; thầy Tùng ôm khư khư chiếc cặp da loạng choạng trượt chân lăn xuống triền đá tối đen, còn bé Linh thì òa khóc bất chấp mọi lời can ngăn rồi lao vào màn sương mù mịt theo tiếng gọi vọng lại từ sau lùm trúc. Dù Hứa Kiên gào lên khàn cả cổ yêu cầu giữ nguyên đội hình, chẳng còn một ai chịu lắng nghe hay tin tưởng người đứng bên cạnh mình nữa.',
        'Trong tích tắc hỗn loạn ấy, sáu luồng sáng đèn pin tản ra bốn phương tám hướng rồi lần lượt bị bức tường sương đỏ gạch dày đặc nuốt chửng từng tia một như những ngọn nến bị gió độc thổi tắt. Tiếng bước chân chạy tán loạn thưa dần, rồi chỉ còn lại tiếng gió rít lạnh buốt lùa qua kẽ lá đa và màn đêm đặc quánh im lặng đến rợn người.',
        'Bạn đứng trơ trọi giữa ngã ba rừng nguyên sinh khi đèn đeo trán bắt đầu chớp nháy cạn pin, tay nắm chặt sợi dây thừng sinh mệnh đã bị ai đó cắt đứt lửng lơ. Ở chốn rừng thiêng nước độc này, thứ giết chết một đoàn người nhanh hơn cả lời nguyền trăm năm chính là khoảnh khắc niềm tin giữa những người đồng hành vỡ vụn hoàn toàn.',
      ],
      briefParagraphs: [
        'Nghi kỵ và bất đồng liên tiếp khiến đoàn khảo sát 6 người hoàn toàn tan rã giữa đêm sương đỏ. Mọi người hoảng loạn bỏ chạy tán loạn về bốn phía, bất chấp mệnh lệnh tập hợp của Hứa Kiên.',
        'Từng ánh đèn pin lần lượt tắt lịm trong làn sương dày đặc, để lại bạn đơn độc giữa rừng sâu với sợi dây thừng đã đứt — bài học đắt giá khi niềm tin đồng đội sụp đổ.',
      ],
      ending: {
        id: 'rtnd_sad_split',
        code: 'SAD ENDING · 6/6',
        title: 'Tan Rã Giữa Rừng Sâu',
        subtitle: 'Mất sạch tin cậy khiến đoàn khảo sát chia rẽ, chạy tán loạn và bị bóng tối rừng cấm chia cắt từng người một.',
        tier: 'sad',
        summary:
          'Không ai có thể tự mình vượt qua rừng thiêng khi đồng đội tan rã. Hãy giữ vững sự đoàn kết và phối hợp ăn ý cùng Hứa Kiên ở lần chơi lại.',
      },
    },
  ],
}
