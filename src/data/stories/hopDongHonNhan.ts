import type { StoryDefinition } from '../../types/story'

export const hopDongHonNhan: StoryDefinition = {
  id: 'hop-dong-hon-nhan',
  slug: 'hop-dong-hon-nhan',
  title: 'Hợp Đồng Hôn Nhân',
  genre: 'Ngôn Tình',
  genreSlug: 'ngon-tinh',
  subgenres: ['Trọng Sinh', 'Đô Thị', 'Cưới Trước Yêu Sau'],
  accentColor: '#e86080',
  glowColor: 'rgba(232, 96, 128, 0.35)',
  coverImage: './covers/hop-dong-hon-nhan.jpg',
  protagonist: 'Diệp Vân Thư',
  protagonistAge: '25 tuổi',
  protagonistSummary:
    'Thư ký riêng thẳng tính, sắc sảo của CEO Mặc Cảnh Thâm — mang ký ức kiếp trước quay về đúng chiều ký bản hợp đồng hôn nhân định mệnh.',
  readCountDisplay: '9.788',
  estimatedMinutes: 12,
  totalEndings: 4,
  hook: 'Kiếp trước, bạn tự viết thêm điều khoản số bảy: “Anh không được yêu tôi.” Rồi chính bạn phá luật trước, nhận đơn ly hôn đúng hạn và mất mẹ một tuần sau. Mở mắt quay về đúng chiều ký giấy, anh lại hỏi: “Còn nếu em phá trước thì sao?”',
  synopsis:
    'Diệp Vân Thư, 25 tuổi, thư ký riêng thẳng tính và lanh mồm của CEO tập đoàn Mặc thị Mặc Cảnh Thâm — đẹp trai, lạnh như tủ đá, miệng độc nhưng chưa từng nợ lương ai. Kiếp trước, vì cần gấp tiền mổ tim cho mẹ, cô ký hợp đồng hôn nhân hai năm để anh giữ cổ phần theo di chúc ông nội, tự tay viết thêm “Điều khoản số bảy: anh không được yêu tôi.” Nhưng cuối cùng chính cô lại rung động trước. Đúng ngày hợp đồng hết hạn, anh đặt đơn ly hôn lên bàn không lời giải thích; một tuần sau mẹ cô mất vì biến chứng sau ca mổ. Sống lại đúng buổi chiều ký hợp đồng, cánh cửa phòng làm việc chợt bật mở — bà nội anh bước vào, tay cầm đúng tập hồ sơ bệnh án của mẹ cô.',
  openingTip:
    'Giữ bình tĩnh trước bà nội Mặc và Mặc Cảnh Thâm để khai thác sự thật kiếp trước: tại sao anh lại đưa đơn ly hôn đúng ngày đó, và ai đã động tay vào ca phẫu thuật của mẹ bạn?',
  characters: [
    {
      name: 'Diệp Vân Thư',
      role: 'Bạn nhập vai · Thư ký riêng',
      tagline: 'Tỉnh táo sau một đời trả giá, không còn để trái tim đi trước lý trí.',
      avatarInitials: 'VT',
      accent: '#e86080',
    },
    {
      name: 'Mặc Cảnh Thâm',
      role: 'CEO Tập đoàn Mặc thị',
      tagline: 'Lạnh lùng, kiệm lời, giấu quá nhiều bí mật sau bản hợp đồng 2 năm.',
      avatarInitials: 'CT',
      accent: '#f0c040',
    },
    {
      name: 'Bà nội Mặc',
      role: 'Trưởng bối nhà họ Mặc',
      tagline: 'Ánh mắt sắc như dao, nắm quyền chi phối cổ phần và bệnh viện quốc tế.',
      avatarInitials: 'BN',
      accent: '#b088f0',
    },
  ],
  stats: [
    {
      key: 'composure',
      label: 'Bản lĩnh',
      initial: 55,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'affection',
      label: 'Tâm ý Cảnh Thâm',
      initial: 40,
      min: 0,
      max: 100,
      color: '#e86080',
    },
    {
      key: 'truth',
      label: 'Manh mối kiếp trước',
      initial: 20,
      min: 0,
      max: 100,
      color: '#60b8f0',
    },
  ],
  startNodeId: 'ch1_start',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết tương tác ngôn tình trọng sinh "Hợp Đồng Hôn Nhân". Nhân vật chính là Diệp Vân Thư (người chơi nhập vai), đối diện với CEO Mặc Cảnh Thâm lạnh lùng nhưng ẩn tình, và Bà nội Mặc đầy quyền uy trong bối cảnh đô thị thượng lưu Việt Nam/hiện đại. Giữ không khí căng thẳng, tinh tế, lời thoại sắc bén, giàu cảm xúc ẩn giấu.',
  nodes: {
    ch1_start: {
      id: 'ch1_start',
      chapter: 1,
      chapterTitle: 'Chiều ký hợp đồng',
      location: 'Phòng Chủ tịch tầng 38 · Tập đoàn Mặc thị',
      paragraphs: [
        'Mưa tháng Mười một gõ lách tách lên mặt kính sát trần tầng ba mươi tám, phản chiếu ánh đèn vàng ấm từ chiếc đèn bàn bằng đồng đặt cạnh cây bút máy Montblanc. Trước mặt bạn là bản hợp đồng hôn nhân dài mười hai trang — từng dòng chữ đen nhánh vẫn y nguyên như ký ức cay đắng của hai năm về sau.',
        'Mặc Cảnh Thâm đứng đối diện qua mặt bàn gỗ tối màu, cổ áo sơ mi cài kín đến nút trên cùng. Đầu ngón tay anh gõ nhẹ vào dòng chữ bạn vừa tự tay bổ sung bằng mực xanh: “Điều khoản số bảy: Trong hai năm hôn nhân, anh không được yêu tôi.” Khóe môi anh nhếch lên một đường cong lạnh nhạt nhưng đáy mắt lại sâu hun hút: “Còn nếu em phá trước thì sao, thư ký Diệp?”',
        'Kiếp trước, câu hỏi này khiến bạn đỏ mặt đáp bừa rồi rơi vào lưới tình không lối thoát — để đến đúng ngày hết hạn, anh đặt đơn ly hôn lên bàn không một lời giải thích, và một tuần sau mẹ bạn qua đời vì biến chứng ca mổ tim. Ngay khoảnh khắc bạn siết chặt cán bút, cánh cửa gỗ lim chợt bật mở. Bà nội Mặc chống cây gậy đầu bạc bước vào, trên tay là tập hồ sơ bệnh án in rõ tên mẹ bạn.',
      ],
      briefParagraphs: [
        'Mưa rơi nặng hạt ngoài kính tầng 38. Trước mặt bạn là bản hợp đồng hôn nhân hai năm với dòng mực xanh bạn vừa thêm: “Điều khoản số bảy: Anh không được yêu tôi.”',
        'Mặc Cảnh Thâm gõ nhẹ ngón tay lên tờ giấy, giọng trầm lạnh: “Còn nếu em phá trước thì sao, thư ký Diệp?” — đúng câu hỏi định mệnh của kiếp trước, trước khi anh đưa đơn ly hôn và mẹ bạn mất vì biến chứng ca mổ.',
        'Chưa kịp trả lời, cửa phòng bật mở. Bà nội Mặc bước vào, tay cầm chính xác tập hồ sơ bệnh án của mẹ bạn.',
      ],
      choices: [
        {
          id: 'c1_direct',
          text: 'Nhìn thẳng vào mắt Mặc Cảnh Thâm, chủ động hỏi thẳng vì sao hồ sơ bệnh án của mẹ mình lại nằm trong tay bà nội anh',
          nextNodeId: 'ch2_confront',
          effects: { composure: 15, truth: 20, affection: 5 },
        },
        {
          id: 'c1_calm',
          text: 'Giữ nét mặt bình thản, đáp lại câu hỏi của anh bằng một lời vừa gần vừa giữ khoảng cách để dò xét phản ứng cả hai người',
          nextNodeId: 'ch2_composed',
          effects: { composure: 10, affection: 15, truth: 10 },
        },
        {
          id: 'c1_sign',
          text: 'Đặt bút ký ngay lập tức nhưng thêm một điều kiện bảo vệ độc lập cho ca phẫu thuật của mẹ, chấp nhận bước lại vào ván cờ',
          nextNodeId: 'ch2_bargain',
          highlight: true,
          effects: { composure: 12, truth: 15, affection: 10 },
        },
      ],
      customReactions: [
        {
          keywords: ['me', 'benh an', 'ba noi', 'tai sao', 'sao lai'],
          response:
            'Lời chất vấn thẳng thắn của bạn làm không khí trong phòng đông cứng. Ánh mắt Mặc Cảnh Thâm thoáng sầm xuống — không phải nhắm vào bạn, mà liếc nhanh về phía tập hồ sơ trên tay bà nội.',
          targetNodeId: 'ch2_confront',
          effects: { composure: 15, truth: 20 },
        },
        {
          keywords: ['ky', 'hop dong', 'dieu kien', 'tien', 'dong y'],
          response:
            'Bạn không hề nao núng trước sự xuất hiện của bà nội Mặc, dứt khoát dùng chính bản hợp đồng làm lá chắn cho mình và mẹ.',
          targetNodeId: 'ch2_bargain',
          effects: { composure: 15, affection: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_composed',
    },

    ch2_confront: {
      id: 'ch2_confront',
      chapter: 2,
      chapterTitle: 'Bóng tối sau tập bệnh án',
      location: 'Phòng Chủ tịch · Mưa nặng hạt',
      paragraphs: [
        'Bạn đặt cây bút xuống mặt bàn, tiếng kim loại chạm gỗ vang lên gọn gàng. Thay vì cúi đầu chào theo phép lịch sự như kiếp trước, bạn nhìn thẳng vào tập bìa trắng trên tay bà nội Mặc rồi quay sang Mặc Cảnh Thâm: “Mặc tổng, hồ sơ bệnh án của mẹ tôi là tài liệu bảo mật ở bệnh viện Tim mạch. Nếu nhà họ Mặc có thể lấy nó dễ dàng như vậy, thì chữ ký của tôi hôm nay là hợp tác — hay là bị ép buộc?”',
        'Bà nội Mặc hơi nheo mắt, khóe môi lộ nét tán thưởng lẫn dè chừng: “Thư ký Diệp khẩu khí không nhỏ. Ta chỉ muốn biết cháu trai ta định cưới người thế nào, và bác sĩ nào đang cầm dao mổ cho mẹ cô.” Bà đặt tập hồ sơ lên bàn, đầu ngón tay dừng ngay tên vị phó giám đốc bệnh viện — bác sĩ Trịnh Khải. Tim bạn chợt thắt lại: kiếp trước, chính bác sĩ Trịnh là người phụ trách ca mổ của mẹ bạn, và ông ta lại là bạn thân lâu năm của chú út nhà họ Mặc — kẻ luôn muốn cướp ghế Chủ tịch từ tay Cảnh Thâm.',
        'Mặc Cảnh Thâm bước vòng qua bàn, đứng chắn nửa bước giữa bạn và bà nội. Giọng anh trầm hẳn xuống, lạnh lẽo nhưng rõ ràng là đang bảo vệ: “Bà nội, chuyện hôn nhân là điều kiện trong di chúc ông nội. Còn mẹ của Vân Thư, cháu đã chuyển hồ sơ sang giáo sư Lâm ở viện Quốc tế từ sáng nay rồi.”',
      ],
      briefParagraphs: [
        'Bạn đặt bút xuống, hỏi thẳng: “Hồ sơ bệnh án của mẹ tôi là tài liệu bảo mật. Chữ ký hôm nay là hợp tác hay ép buộc?”',
        'Bà nội Mặc đặt tập hồ sơ lên bàn, chỉ vào tên bác sĩ Trịnh Khải. Ký ức kiếp trước ập về: chính bác sĩ Trịnh là người mổ cho mẹ bạn — và là thân tín của chú út nhà họ Mặc.',
        'Mặc Cảnh Thâm bất ngờ bước lên nửa bước chắn trước mặt bạn: “Bà nội, mẹ của Vân Thư đã được cháu chuyển sang giáo sư Lâm từ sáng nay rồi.”',
      ],
      choices: [
        {
          id: 'c2a_probe',
          text: 'Nắm bắt chi tiết về bác sĩ Trịnh Khải, hỏi khéo bà nội xem ai trong gia tộc đã giới thiệu ông ta cho mẹ mình',
          nextNodeId: 'ch3_family_banquet',
          effects: { truth: 25, composure: 10 },
        },
        {
          id: 'c2a_trust',
          text: 'Ngước nhìn Mặc Cảnh Thâm — nhận ra kiếp trước anh có lẽ đã âm thầm bảo vệ mình theo cách vụng về nhất',
          nextNodeId: 'ch3_rain_drive',
          effects: { affection: 25, truth: 10 },
        },
        {
          id: 'c2a_clause',
          text: 'Yêu cầu xé bỏ điều khoản số bảy cũ và thay bằng điều khoản mới: cả hai phải minh bạch mọi âm mưu liên quan đến gia tộc',
          nextNodeId: 'ch3_alliance',
          highlight: true,
          effects: { composure: 15, affection: 15, truth: 15 },
        },
      ],
      customReactions: [
        {
          keywords: ['bac si', 'trinh', 'chu ut', 'ai', 'am muu'],
          response:
            'Nghe bạn nhắc đến cái tên Trịnh Khải với ánh mắt như đã biết trước mọi chuyện, đồng tử của bà nội Mặc thoáng co lại.',
          targetNodeId: 'ch3_family_banquet',
          effects: { truth: 25, composure: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_rain_drive',
    },

    ch2_composed: {
      id: 'ch2_composed',
      chapter: 2,
      chapterTitle: 'Khoảng cách vừa đủ',
      location: 'Phòng Chủ tịch · Ánh đèn vàng',
      paragraphs: [
        'Bạn khẽ mỉm cười, nụ cười chuẩn mực đến từng milimet của một thư ký hạng A, nhưng sâu trong đáy mắt đã chẳng còn vẻ rung động ngây thơ năm nào. “Nếu tôi phá luật trước, tôi tự nguyện rời khỏi Mặc thị không nhận một xu tiền bồi thường. Nhưng Mặc tổng yên tâm — người biết giá của một trái tim đã vỡ sẽ không bao giờ đem nó ra đặt cược lần hai.”',
        'Không hiểu vì sao, câu nói tưởng chừng bình thản ấy lại khiến hàng mày của Mặc Cảnh Thâm khẽ nhíu. Anh nhìn sâu vào mắt bạn như muốn tìm xem từ bao giờ cô thư ký hay cãi ngang bướng của mình lại mang ánh nhìn mệt mỏi đến thế. Đúng lúc ấy, bà nội Mặc gõ gậy xuống sàn, bước lại đặt tập bệnh án xuống cạnh hợp đồng: “Cô Diệp thông minh đấy. Nhưng đã bước vào cửa nhà họ Mặc, đừng chỉ nghĩ đến tiền lương — hãy nghĩ xem ai đang chờ cô sơ hở.”',
        'Khi bà nội rời đi sau vài lời căn dặn lạnh lùng về buổi tiệc gia tộc tối thứ Bảy, trong phòng chỉ còn tiếng mưa. Mặc Cảnh Thâm bất ngờ đưa tay giữ lấy cổ tay bạn khi bạn định thu dọn tài liệu. Lòng bàn tay anh ấm đến lạ, trái ngược hẳn với giọng nói kìm nén: “Diệp Vân Thư, em vừa nói ‘lần hai’. Trước tôi… đã có ai làm em tổn thương sao?”',
      ],
      briefParagraphs: [
        'Bạn mỉm cười chuẩn mực: “Người biết giá của một trái tim đã vỡ sẽ không bao giờ đem nó ra đặt cược lần hai.”',
        'Mặc Cảnh Thâm thoáng sững người. Bà nội Mặc đặt tập bệnh án lên bàn, nhắc nhở đầy ẩn ý về buổi tiệc gia tộc tối thứ Bảy rồi rời đi.',
        'Cửa vừa khép, anh bất ngờ nắm lấy cổ tay bạn, giọng khàn nhẹ: “Em vừa nói ‘lần hai’. Trước tôi… đã có ai làm em tổn thương sao?”',
      ],
      choices: [
        {
          id: 'c2b_tease',
          text: 'Rút tay về thật khẽ, nửa đùa nửa thật đáp: “Một người đàn ông rất giống anh — nên tôi mới viết điều khoản số bảy”',
          nextNodeId: 'ch3_rain_drive',
          effects: { affection: 25, composure: 10 },
        },
        {
          id: 'c2b_business',
          text: 'Giữ vững ranh giới công việc, chuyển hướng sang hỏi về thế lực của chú út Mặc Minh trong buổi tiệc thứ Bảy',
          nextNodeId: 'ch3_family_banquet',
          effects: { composure: 15, truth: 20 },
        },
        {
          id: 'c2b_deal',
          text: 'Thẳng thắn đề nghị biến hôn nhân hợp đồng thành liên minh chiến lược có chia lợi ích rõ ràng',
          nextNodeId: 'ch3_alliance',
          effects: { composure: 20, truth: 10, affection: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_rain_drive',
    },

    ch2_bargain: {
      id: 'ch2_bargain',
      chapter: 2,
      chapterTitle: 'Điều khoản sinh tử',
      location: 'Phòng Chủ tịch · Trước mặt trưởng bối',
      paragraphs: [
        'Bạn không nhìn tập bệnh án trên tay bà nội Mặc lâu hơn hai giây. Ngòi bút Montblanc lướt nhanh, bạn viết thêm một dòng rõ ràng ngay dưới Điều khoản số bảy rồi ký tên gọn ghẽ: “Điều khoản số tám: Mọi quyết định y tế liên quan đến mẹ bên B do bên B toàn quyền phê duyệt, bên A cam kết bảo vệ an toàn tuyệt đối cho ca phẫu thuật.”',
        'Cả Mặc Cảnh Thâm lẫn bà nội anh đều khựng lại. Bà nội Mặc bước đến đọc dòng chữ vừa ráo mực, rồi bật cười thành tiếng: “Cảnh Thâm, cháu chọn người khá lắm. Không khóc lóc, không cầu xin, lại nhìn thẳng vào chỗ hiểm.” Bà quay sang bạn, hạ giọng chỉ đủ hai người nghe: “Đêm thứ Bảy đến nhà chính ăn cơm. Chú út của Cảnh Thâm rất thích sắp đặt bác sĩ cho người nhà đối thủ đấy.”',
        'Câu nói ấy như tia chớp xé toạc màn sương ký ức hai năm kiếp trước. Thì ra cái chết của mẹ bạn không phải biến chứng ngẫu nhiên! Sau khi bà nội rời khỏi phòng, Mặc Cảnh Thâm nhìn dòng Điều khoản số tám rất lâu rồi ký tên anh ngay bên cạnh chữ ký của bạn. “Em biết điều gì đó về chú út, đúng không?” — anh hỏi, ánh mắt không còn chút xa cách nào của sếp và thư ký.',
      ],
      briefParagraphs: [
        'Bạn ký dứt khoát và ghi thêm Điều khoản số tám: toàn quyền quyết định y tế cho mẹ, bên A phải đảm bảo an toàn tuyệt đối.',
        'Bà nội Mặc bật cười tán thưởng, trước khi đi còn thì thầm cảnh báo: “Chú út của Cảnh Thâm rất thích sắp đặt bác sĩ cho người nhà đối thủ đấy.”',
        'Ký ức kiếp trước sáng tỏ — mẹ bạn không mất vì ngẫu nhiên! Mặc Cảnh Thâm ký ngay dưới tên bạn, hỏi khẽ: “Em biết chuyện gì về chú út, đúng không?”',
      ],
      choices: [
        {
          id: 'c2c_ally',
          text: 'Bắt tay lập liên minh thật sự với anh, chia sẻ mối nghi ngờ về bác sĩ Trịnh Khải để kịp thời chặn tay chú út',
          nextNodeId: 'ch3_alliance',
          highlight: true,
          effects: { truth: 25, affection: 20, composure: 10 },
        },
        {
          id: 'c2c_solo',
          text: 'Giấu lại quân bài chủ lực, chỉ nói mình cần dự tiệc nhà chính thứ Bảy để tự mắt xác nhận vài chuyện',
          nextNodeId: 'ch3_family_banquet',
          effects: { composure: 20, truth: 15 },
        },
        {
          id: 'c2c_ask_divorce',
          text: 'Thử hỏi anh một câu tưởng như vô cớ: “Nếu có ngày phải chọn giữa cổ phần Mặc thị và người ký hợp đồng này, anh chọn gì?”',
          nextNodeId: 'ch3_rain_drive',
          effects: { affection: 20, truth: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_alliance',
    },

    ch3_rain_drive: {
      id: 'ch3_rain_drive',
      chapter: 3,
      chapterTitle: 'Chuyến xe trong mưa đêm',
      location: 'Bãi đỗ xe ngầm · Đại lộ ven sông',
      paragraphs: [
        'Tám giờ tối, mưa vẫn chưa dứt. Mặc Cảnh Thâm tự mình lái chiếc sedan đen đưa bạn thẳng tới bệnh viện Tim mạch thăm mẹ, từ chối cả tài xế riêng. Trong khoang xe ấm mùi gỗ tuyết tùng, ánh đèn đường trượt qua gương mặt sắc nét của anh từng vệt sáng tối.',
        '“Kiếp… à, trước đây tôi từng thấy quá nhiều người đổi lòng khi lợi ích thay đổi,” bạn nhìn ra ngoài cửa kính ướt mưa, khẽ nói. Mặc Cảnh Thâm dừng xe trước đèn đỏ, ngón tay siết nhẹ vô-lăng. Im lặng kéo dài gần nửa phút trước khi anh mở lời bằng giọng rất thấp: “Ba năm trước, khi em mới vào Mặc thị và ngất xỉu vì trực đêm ở phòng hồ sơ, người ký lệnh tăng trợ cấp y tế cho toàn bộ nhân viên chính là tôi.”',
        'Bạn quay phắt sang nhìn anh. Kiếp trước anh chưa từng nói điều đó! Trong ngăn hộc xe hơi hé mở, bạn vô tình nhìn thấy một tập bìa màu xám có dán nhãn “Báo cáo điều tra nội bộ — Mặc Minh & Bệnh viện ĐK”. Hóa ra ngay từ thời điểm này, Mặc Cảnh Thâm đã đang âm thầm thu thập chứng cứ chống lại chú út của mình.',
      ],
      briefParagraphs: [
        'Mặc Cảnh Thâm tự lái xe đưa bạn tới bệnh viện thăm mẹ. Trong khoang xe yên tĩnh mùi gỗ tuyết tùng, anh bất ngờ thú nhận người âm thầm ký lệnh trợ cấp y tế năm bạn ngất xỉu ở công ty chính là anh.',
        'Tim bạn khẽ rung động. Đúng lúc ấy, bạn thấy trong hộc xe một tập hồ sơ mật mang tên “Điều tra Mặc Minh & Bệnh viện ĐK”. Anh đã âm thầm đối đầu với chú út từ rất sớm.',
      ],
      choices: [
        {
          id: 'c3r_open',
          text: 'Chủ động hỏi về tập hồ sơ điều tra và đề nghị cùng anh tới bữa tiệc nhà họ Mặc với tư cách đồng minh thật sự',
          nextNodeId: 'ch4_banquet_showdown',
          highlight: true,
          effects: { affection: 20, truth: 25 },
        },
        {
          id: 'c3r_heart',
          text: 'Đặt tay lên mu bàn tay anh đang đặt trên cần số, hỏi thật lòng xem chiếc nhẫn trên hợp đồng có nghĩa gì với anh',
          nextNodeId: 'ch4_midnight_confession',
          effects: { affection: 30, composure: 5 },
        },
        {
          id: 'c3r_guard',
          text: 'Ghi nhớ tên tập hồ sơ trong đầu, giả vờ không thấy để tự mình điều tra đường dây bệnh viện trước',
          nextNodeId: 'ch4_hospital_secret',
          effects: { composure: 20, truth: 20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_banquet_showdown',
    },

    ch3_family_banquet: {
      id: 'ch3_family_banquet',
      chapter: 3,
      chapterTitle: 'Hồng môn yến ở nhà chính',
      location: 'Biệt thự cổ nhà họ Mặc · Tối thứ Bảy',
      paragraphs: [
        'Tối thứ Bảy, biệt thự cổ nhà họ Mặc sáng rực dưới dàn đèn pha lê. Bạn mặc chiếc váy lụa đen cổ vuông giản dị nhưng sắc sảo, sánh vai bên Mặc Cảnh Thâm bước vào sảnh tiệc. Vừa thấy bạn, chú út Mặc Minh đã cười hào sảng nâng ly: “Thì ra đây là cháu dâu tương lai! Nghe nói bác gái đang chờ lịch mổ ở chỗ bác sĩ Trịnh — người quen của chú cả, cháu cứ yên tâm.”',
        'Cả bàn tiệc im lặng trong một tích tắc. Lời nói tưởng chừng quan tâm ấy thực chất là lời đe dọa trắng trợn ngay trước mặt Cảnh Thâm: mạng sống của mẹ bạn đang nằm trong tầm tay ông ta. Kiếp trước, bạn đã ngây thơ cảm ơn rối rít. Nhưng hôm nay, bạn chỉ thong thả đặt ly nước chanh xuống, mỉm cười vừa đủ lễ phép.',
        '“Cảm ơn chú út đã bận tâm,” giọng bạn trong trẻo vang khắp bàn ăn, “nhưng sáng nay giáo sư Lâm ở viện Quốc tế đã tiếp nhận hồ sơ mẹ cháu rồi. Còn về bác sĩ Trịnh, nghe nói thanh tra sở Y tế đang rà soát lại mấy lô thuốc chống đông máu ông ấy nhập về quý trước — chú út quen thân vậy, chắc nên nhắc ông ấy giữ gìn sức khỏe.” Nụ cười trên mặt Mặc Minh cứng đờ như tượng sáp.',
      ],
      briefParagraphs: [
        'Tại tiệc gia tộc, chú út Mặc Minh cười nói đầy ẩn ý, nhắc đến việc bác sĩ Trịnh Khải sẽ trực tiếp mổ cho mẹ bạn — một lời uy hiếp ngầm.',
        'Bạn bình tĩnh mỉm cười đáp trả ngay trước cả họ: mẹ bạn đã chuyển sang giáo sư Lâm, đồng thời khéo léo bóng gió về chuyện thanh tra đang rà soát lô thuốc chống đông máu của bác sĩ Trịnh. Sắc mặt Mặc Minh lập tức tái xanh.',
      ],
      choices: [
        {
          id: 'c3f_corner',
          text: 'Lợi dụng lúc Mặc Minh bối rối rời bàn nghe điện thoại, lặng lẽ bám theo ra hành lang vườn sau để ghi âm bằng chứng',
          nextNodeId: 'ch4_hospital_secret',
          effects: { truth: 30, composure: 15 },
        },
        {
          id: 'c3f_partner',
          text: 'Nắm tay Mặc Cảnh Thâm dưới gầm bàn — cảm nhận bàn tay anh siết chặt đáp lại đầy ăn ý giữa vòng vây gia tộc',
          nextNodeId: 'ch4_banquet_showdown',
          highlight: true,
          effects: { affection: 25, composure: 15 },
        },
        {
          id: 'c3f_grandma',
          text: 'Tranh thủ ra trà thất nói chuyện riêng với bà nội Mặc để thương lượng quyền bảo hộ tuyệt đối',
          nextNodeId: 'ch4_midnight_confession',
          effects: { composure: 20, truth: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_banquet_showdown',
    },

    ch3_alliance: {
      id: 'ch3_alliance',
      chapter: 3,
      chapterTitle: 'Bản giao ước mới',
      location: 'Căn hộ penthouse của Mặc Cảnh Thâm',
      paragraphs: [
        'Mười giờ đêm, ánh đèn thành phố trải dài như dải ngân hà ngoài ban công căn hộ tầng áp mái. Trên bàn trà không phải rượu vang tân hôn mà là hai chiếc laptop, sơ đồ cổ phần Mặc thị và lịch sử chuyển khoản lòng vòng của công ty thiết bị y tế do Mặc Minh đứng sau.',
        'Khi bạn chỉ ra đúng lỗ hổng trong lô thuốc chống đông máu sẽ được dùng cho bệnh nhân tim mạch vào cuối năm sau — thứ ký ức đánh đổi bằng cả sinh mạng mẹ bạn ở kiếp trước — Mặc Cảnh Thâm dừng gõ bàn phím, nhìn bạn chằm chằm. “Diệp Vân Thư, ngay cả bộ phận kiểm toán của tôi cũng mới chỉ nghi ngờ công ty đó. Sao em lại nhìn ra chính xác tên hoạt chất?”',
        'Bầu không khí bỗng trở nên tĩnh lặng đến mức nghe rõ tiếng đồng hồ tích tắc. Anh không nghi ngờ bạn hại anh — trái lại, trong mắt người đàn ông luôn lạnh băng ấy ánh lên một nỗi xót xa khó gọi tên khi thấy đầu ngón tay bạn hơi run lúc nhắc đến thuốc chống đông.',
      ],
      briefParagraphs: [
        'Tại penthouse, bạn và Mặc Cảnh Thâm trải sơ đồ cổ phần và hồ sơ tài chính ra bàn. Khi bạn chỉ chính xác lô thuốc chống đông máu gian lận của phe Mặc Minh, anh sững sờ hỏi làm sao bạn biết chi tiết đến vậy.',
        'Thấy đầu ngón tay bạn khẽ run, ánh mắt lạnh băng của anh dịu hẳn xuống, pha lẫn sự xót xa.',
      ],
      choices: [
        {
          id: 'c3a_halftruth',
          text: 'Nói thật một nửa rằng mình từng trải qua một cơn ác mộng quá chân thực, và hỏi thẳng anh về tờ đơn ly hôn tương lai',
          nextNodeId: 'ch4_midnight_confession',
          highlight: true,
          effects: { affection: 30, truth: 15 },
        },
        {
          id: 'c3a_plan',
          text: 'Giữ kín bí mật trọng sinh, tập trung vạch kế hoạch giăng bẫy Mặc Minh ngay tại buổi tiệc nhà chính',
          nextNodeId: 'ch4_banquet_showdown',
          effects: { composure: 20, truth: 25 },
        },
        {
          id: 'c3a_hospital',
          text: 'Đề nghị anh cùng đến bệnh viện kiểm tra trực tiếp ê-kíp mổ của mẹ ngay trong đêm để triệt tiêu mọi rủi ro',
          nextNodeId: 'ch4_hospital_secret',
          effects: { affection: 15, truth: 20, composure: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_midnight_confession',
    },

    ch4_banquet_showdown: {
      id: 'ch4_banquet_showdown',
      chapter: 4,
      chapterTitle: 'Ván cờ lật ngửa',
      location: 'Đại sảnh nhà họ Mặc · Đêm quyết định',
      paragraphs: [
        'Trước mặt toàn bộ hội đồng gia tộc và bà nội Mặc, Mặc Minh cố gắng phản công bằng cách tung ra tin đồn cuộc hôn nhân giữa bạn và Cảnh Thâm chỉ là giao dịch giả tạo nhằm qua mặt di chúc ông nội. Cả căn phòng xôn xao, mọi ánh mắt đổ dồn về phía bạn.',
        'Bạn chưa kịp lên tiếng thì Mặc Cảnh Thâm đã đứng dậy. Anh không đưa ra bản hợp đồng, mà đặt lên bàn chiếc phong bì niêm phong chứa chứng từ biển thủ công quỹ y tế của Mặc Minh — thứ hai người đã hoàn thiện trong suốt ba ngày qua. “Chú út lo cho hôn nhân của cháu quá nhỉ,” giọng anh sắc như lưỡi dao, “trong khi thanh tra kinh tế đang đợi chú giải trình về bảy mươi tỷ thất thoát ở chuỗi cung ứng bệnh viện.”',
        'Bà nội Mặc gõ mạnh cây gậy đầu bạc xuống sàn đá hoa cương, tuyên bố đình chỉ ngay toàn bộ chức vụ của Mặc Minh. Nhưng ngay khi chiến thắng vừa ngã ngũ, bà lại quay sang nhìn bạn thật lâu: “Cháu gái, bây giờ mối nguy đã dẹp xong. Nếu Cảnh Thâm không còn cần bản hợp đồng này nữa… cháu tính đi hay ở?”',
      ],
      briefParagraphs: [
        'Mặc Minh tố cáo cuộc hôn nhân của hai bạn là giả tạo trước toàn gia tộc. Ngay lập tức, Mặc Cảnh Thâm tung ra bằng chứng biển thủ 70 tỷ từ chuỗi cung ứng y tế, khiến Mặc Minh bị bà nội đình chỉ chức vụ ngay tại chỗ.',
        'Cơn bão qua đi, bà nội Mặc nhìn sâu vào bạn: “Mối nguy đã dẹp xong. Nếu không còn cần bản hợp đồng nữa… cháu tính đi hay ở?”',
      ],
      choices: [
        {
          id: 'c4s_stay_love',
          text: 'Nắm chặt tay Mặc Cảnh Thâm trước mặt cả gia tộc, thừa nhận mình sẵn sàng viết lại một khởi đầu không có điều khoản số bảy',
          nextNodeId: 'ch5_final_choice',
          highlight: true,
          effects: { affection: 25, composure: 10 },
        },
        {
          id: 'c4s_equal',
          text: 'Đáp rõ ràng: tôi ở lại hay rời đi không phụ thuộc vào hợp đồng, mà phụ thuộc vào việc anh có thật lòng đối đãi bình đẳng hay không',
          nextNodeId: 'ch5_final_choice',
          effects: { composure: 25, affection: 15 },
        },
        {
          id: 'c4s_independent',
          text: 'Mỉm cười cúi chào bà nội, nói rằng sau khi mẹ xuất viện an toàn, bạn muốn đứng trên đôi chân của riêng mình',
          nextNodeId: 'end_independent',
          effects: { composure: 30 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_final_choice',
    },

    ch4_midnight_confession: {
      id: 'ch4_midnight_confession',
      chapter: 4,
      chapterTitle: 'Sự thật sau đơn ly hôn',
      location: 'Ban công tầng áp mái · 1 giờ sáng',
      paragraphs: [
        'Gió đêm thổi nhẹ qua mái tóc bạn. Khi bạn hỏi khẽ liệu có ngày anh sẽ đặt một tờ đơn ly hôn không lời giải thích lên bàn hay không, Mặc Cảnh Thâm đột nhiên đứng lặng rất lâu. Ánh đèn từ dưới phố hắt lên gương mặt góc cạnh của anh một vẻ cô độc hiếm thấy.',
        '“Nếu có một ngày tôi buộc phải đẩy em ra xa,” anh nói chậm từng chữ, “thì chỉ có một lý do duy nhất: kẻ thù của nhà họ Mặc đã nhắm vào người bên cạnh tôi, và ở lại cạnh tôi sẽ khiến em và mẹ gặp nguy hiểm.” Một cơn rùng mình chạy dọc sống lưng bạn. Mảnh ghép cuối cùng của kiếp trước rơi đúng vào vị trí!',
        'Kiếp trước, đúng ngày hợp đồng hết hạn, anh đưa đơn ly hôn không phải vì hết tình hay lạnh máu — mà vì Mặc Minh đã nắm được điểm yếu của mẹ bạn, nên anh muốn cắt đứt ràng buộc để đổi lấy an toàn cho mẹ con bạn, nhưng vẫn chậm một bước trước tay bác sĩ Trịnh! Đôi mắt bạn chợt cay xè khi nhìn người đàn ông trước mặt.',
      ],
      briefParagraphs: [
        'Khi bạn hỏi liệu anh có bao giờ đặt đơn ly hôn lên bàn không lời giải thích, Mặc Cảnh Thâm trầm giọng đáp: nếu anh buộc phải đẩy bạn ra xa, chỉ vì muốn cắt đứt ràng buộc để bảo vệ bạn và mẹ khỏi kẻ thù nhà họ Mặc.',
        'Mảnh ghép cuối cùng của kiếp trước vỡ òa! Năm xưa anh ly hôn để bảo vệ bạn, chỉ tiếc là đã chậm một bước trước âm mưu của Mặc Minh.',
      ],
      choices: [
        {
          id: 'c4m_embrace',
          text: 'Bước lại gần nắm lấy vạt áo anh, dặn dò: “Kiếp này đừng bao giờ tự ý quyết định thay tôi nữa. Có bão thì cùng nhau gánh”',
          nextNodeId: 'ch5_final_choice',
          highlight: true,
          effects: { affection: 30, truth: 25 },
        },
        {
          id: 'c4m_expose',
          text: 'Lau khô khóe mắt, kéo anh quay lại bàn làm việc để dứt điểm hoàn toàn đường dây của Mặc Minh ngay sáng mai',
          nextNodeId: 'ch5_final_choice',
          effects: { truth: 30, composure: 20, affection: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_final_choice',
    },

    ch4_hospital_secret: {
      id: 'ch4_hospital_secret',
      chapter: 4,
      chapterTitle: 'Hành lang phòng hồi sức',
      location: 'Bệnh viện Quốc tế · Rạng sáng',
      paragraphs: [
        'Nhờ sự cảnh giác của bạn, đoạn ghi âm cuộc gọi giữa Mặc Minh và bác sĩ Trịnh Khải ở vườn sau đã bị tóm gọn. Nhưng chưa kịp thở phào, y tá trực đêm báo có người lạ tìm cách tráo khay thuốc trước ca mổ sớm của mẹ bạn.',
        'Bạn lao đến hành lang tầng năm thì thấy đội vệ sĩ của Mặc Cảnh Thâm đã khống chế gọn gàng kẻ giả dạng điều dưỡng ngay trước cửa phòng bệnh. Bản thân anh đứng đó, áo vest còn vương nước mưa, trên tay cầm bản báo cáo kiểm nghiệm thuốc sạch đã được giáo sư Lâm ký xác nhận.',
        '“Ca mổ của bác gái vừa bắt đầu, mọi thông số đều ổn định,” anh thở phào một hơi thật dài, lần đầu tiên lộ rõ vẻ mệt mỏi trước mặt bạn. “Diệp Vân Thư, cảm ơn em vì lần này đã không chịu thua số phận.”',
      ],
      briefParagraphs: [
        'Đoạn ghi âm ở vườn sau lật tẩy âm mưu của Mặc Minh, và ngay rạng sáng, vệ sĩ của Mặc Cảnh Thâm bắt quả tang kẻ định tráo thuốc của mẹ bạn.',
        'Anh đứng ngoài phòng mổ với áo vest ướt mưa, khẽ nói: “Ca mổ của bác gái đang tiến triển rất tốt. Cảm ơn em vì đã không chịu thua số phận.”',
      ],
      choices: [
        {
          id: 'c4h_together',
          text: 'Tựa nhẹ vai vào anh trên hàng ghế chờ phòng mổ, để trái tim hai người thực sự đến gần nhau sau cơn bão',
          nextNodeId: 'ch5_final_choice',
          highlight: true,
          effects: { affection: 30, truth: 20 },
        },
        {
          id: 'c4h_power',
          text: 'Chuyển ngay đoạn ghi âm cho cơ quan điều tra và yêu cầu Mặc thị công khai minh bạch toàn bộ quỹ y tế',
          nextNodeId: 'ch5_final_choice',
          effects: { composure: 25, truth: 25 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_final_choice',
    },

    ch5_final_choice: {
      id: 'ch5_final_choice',
      chapter: 5,
      chapterTitle: 'Gạch bỏ điều khoản số bảy',
      location: 'Vườn nắng bệnh viện Quốc tế · Một tháng sau',
      paragraphs: [
        'Một tháng trôi qua nhanh như một giấc mơ đẹp. Ca phẫu thuật tim của mẹ bạn thành công mỹ mãn; bà đang ngồi sưởi nắng ngoài vườn bệnh viện, mỉm cười nhìn Mặc Cảnh Thâm vụng về gọt táo — cảnh tượng mà kiếp trước bạn có nằm mơ cũng không dám tin sẽ xảy ra.',
        'Mặc Minh đã phải trả giá trước pháp luật, vị trí Chủ tịch Mặc thị hoàn toàn vững vàng. Chiều hôm đó, dưới hàng cây phong vàng rực, Mặc Cảnh Thâm lấy từ túi áo trong ra bản hợp đồng hôn nhân năm nào — giờ đã hơi sờn mép vì anh luôn mang theo bên mình. Anh chìa ra cây bút Montblanc.',
        '“Điều khoản số bảy, tôi phá luật từ rất lâu rồi — thậm chí còn trước cả ngày em viết nó xuống,” giọng anh trầm ấm, ánh mắt không còn chút băng giá nào. “Giờ quyền quyết định ở trong tay em, Diệp Vân Thư. Em muốn xé bản hợp đồng này đi, muốn nâng cấp nó thành một đế chế chung, hay muốn ký lại một tờ giấy không có thời hạn?”',
      ],
      briefParagraphs: [
        'Một tháng sau, ca mổ của mẹ bạn thành công rực rỡ, Mặc Minh đã bị xử lý trước pháp luật.',
        'Dưới nắng chiều vườn bệnh viện, Mặc Cảnh Thâm lấy ra bản hợp đồng cũ và cây bút máy, nhìn thẳng vào bạn: “Điều khoản số bảy, tôi đã phá từ trước cả ngày em viết. Giờ em muốn xé bỏ nó, đồng hành trên thương trường, hay ký một tờ giấy không thời hạn?”',
      ],
      choices: [
        {
          id: 'c5_true_love',
          text: 'Dùng bút gạch ngang Điều khoản số bảy, mỉm cười đáp: “Không cần hợp đồng hai năm nữa — đi đăng ký lại cho đàng hoàng đi, Mặc tổng”',
          nextNodeId: 'end_true_love',
          highlight: true,
          requires: { stat: 'affection', min: 70 },
          lockedHint: 'Cần Tâm ý Cảnh Thâm ≥ 70 để mở khóa Chân Tình',
        },
        {
          id: 'c5_power_couple',
          text: 'Xé đôi hợp đồng hôn nhân cũ và đề nghị một hợp đồng đồng sáng lập quỹ y tế cộng đồng — vừa là bạn đời, vừa là đối tác ngang hàng',
          nextNodeId: 'end_power_couple',
          requires: { stat: 'composure', min: 75 },
          lockedHint: 'Cần Bản lĩnh ≥ 75 để mở khóa Ván Cờ Lật Ngược',
        },
        {
          id: 'c5_independent',
          text: 'Mỉm cười gập bản hợp đồng trả lại anh: cảm ơn vì đã cùng nhau cứu mẹ, nhưng bạn muốn tự bước đi một thời gian để tìm lại chính mình',
          nextNodeId: 'end_independent',
        },
        {
          id: 'c5_bittersweet',
          text: 'Giữ lại một khoảng lặng dịu dàng: “Hãy bắt đầu lại từ con số không, như hai người chưa từng nợ nhau bản hợp đồng nào”',
          nextNodeId: 'end_new_beginning',
        },
      ],
      defaultCustomTargetNodeId: 'end_new_beginning',
    },

    end_true_love: {
      id: 'end_true_love',
      chapter: 6,
      chapterTitle: 'Kết cục · Vượt qua điều khoản số bảy',
      location: 'Sở Tư pháp · Nắng cuối thu',
      paragraphs: [
        'Nét mực xanh gạch ngang qua dòng “Anh không được yêu tôi” dứt khoát như cách bạn khép lại toàn bộ nỗi đau của kiếp trước. Mặc Cảnh Thâm bật cười — nụ cười hiếm hoi làm bừng sáng cả góc vườn — rồi kéo bạn vào lòng trước ánh nhìn trêu ghẹo đầy hạnh phúc của mẹ bạn phía xa.',
        'Hai tháng sau, không còn bản hợp đồng mười hai trang nào nữa, chỉ có hai cuốn sổ kết hôn đỏ thắm và một căn nhà luôn sáng đèn mỗi tối mưa về. Đôi khi, anh vẫn thích ghé sát tai bạn hỏi đùa câu cũ: “Nếu em phá luật trước thì sao?” — và lần nào bạn cũng có thể mỉm cười đáp lại, rằng người thua cuộc trước chưa từng là bạn.',
      ],
      briefParagraphs: [
        'Bạn gạch bỏ Điều khoản số bảy, khép lại mọi tiếc nuối kiếp trước. Mẹ bạn khỏe mạnh, Mặc Cảnh Thâm mỉm cười kéo bạn vào lòng.',
        'Không còn hợp đồng hai năm, chỉ còn một cuộc hôn nhân thật sự — nơi cả hai không bao giờ phải giấu giếm tình cảm hay tự gánh bão một mình nữa.',
      ],
      choices: [],
      ending: {
        id: 'hdhn_true_love',
        code: 'TRUE ENDING · 1/4',
        title: 'Chân Tình Vượt Hợp Đồng',
        subtitle: 'Tất cả hiểu lầm kiếp trước được hóa giải, mẹ bình an và tình yêu trọn vẹn.',
        tier: 'true',
        summary:
          'Bạn đã cứu được mẹ, lật tẩy âm mưu của Mặc Minh và chạm tới trái tim chân thành sau lớp vỏ băng giá của Mặc Cảnh Thâm.',
      },
    },

    end_power_couple: {
      id: 'end_power_couple',
      chapter: 6,
      chapterTitle: 'Kết cục · Nữ chủ nhân mới của thương trường',
      location: 'Hội trường ra mắt Quỹ Y tế Diệp - Mặc',
      paragraphs: [
        'Bạn xé gọn bản hợp đồng hôn nhân thành hai mảnh trước ánh mắt kinh ngạc rồi dần chuyển sang ngưỡng mộ sâu sắc của Mặc Cảnh Thâm. “Tôi không làm vợ trên giấy, cũng không chỉ làm thư ký riêng. Nếu anh muốn tôi ở lại, hãy cho tôi vị trí ngang hàng.”',
        'Một năm sau, Quỹ Y tế Minh Bạch do bạn đồng sáng lập cùng tập đoàn Mặc thị trở thành chỗ dựa cho hàng nghìn bệnh nhân tim mạch nghèo. Trên sân khấu ánh đèn rực rỡ, Mặc Cảnh Thâm đứng cạnh bạn — không còn là vị sếp đứng trên cao nhìn xuống, mà là người bạn đời tự hào nắm tay nữ hoàng do chính bản lĩnh của bạn tạo nên.',
      ],
      briefParagraphs: [
        'Bạn xé bỏ hợp đồng cũ và bước lên vị thế ngang hàng. Một năm sau, Quỹ Y tế Minh Bạch do bạn điều hành cứu sống hàng nghìn bệnh nhân, còn Mặc Cảnh Thâm trở thành người đồng hành tự hào nhất bên cạnh bạn.',
      ],
      choices: [],
      ending: {
        id: 'hdhn_power_couple',
        code: 'POWER ENDING · 2/4',
        title: 'Ván Cờ Lật Ngược',
        subtitle: 'Tình yêu bình đẳng, sự nghiệp rực rỡ và công lý được thực thi.',
        tier: 'secret',
        summary:
          'Bằng bản lĩnh sắc bén của mình, bạn không chỉ cứu mẹ mà còn tái định nghĩa mối quan hệ từ cấp trên - cấp dưới thành cặp đôi quyền lực ngang hàng.',
      },
    },

    end_independent: {
      id: 'end_independent',
      chapter: 6,
      chapterTitle: 'Kết cục · Bầu trời của riêng Diệp Vân Thư',
      location: 'Thành phố biển · Sáng sớm',
      paragraphs: [
        'Bạn gập gọn bản hợp đồng đặt lại vào tay anh, ánh mắt trong trẻo và nhẹ nhõm chưa từng thấy. “Cảm ơn anh vì tất cả, Cảnh Thâm. Nhưng hai năm kiếp trước tôi đã sống vì nỗi sợ mất mát quá lâu rồi. Lần này, tôi muốn thử sống vì chính mình trước.”',
        'Nửa năm sau, bạn mở một văn phòng tư vấn quản trị nhỏ bên bờ biển, mỗi chiều dạo bộ cùng mẹ dưới hàng dừa lộng gió. Thi thoảng, vẫn có những bó hoa hồng trắng không ghi tên gửi tới trước cửa — cùng một tấm thiệp ngắn vỏn vẹn nét chữ quen thuộc: “Anh vẫn đang xếp hàng đợi em.”',
      ],
      briefParagraphs: [
        'Bạn chọn tự do cho chính mình sau khi mẹ bình phục. Nửa năm sau bên thành phố biển, bạn gây dựng sự nghiệp riêng thanh thản — còn Mặc Cảnh Thâm vẫn kiên nhẫn gửi hoa và chờ đợi bạn từ xa.',
      ],
      choices: [],
      ending: {
        id: 'hdhn_independent',
        code: 'GOOD ENDING · 3/4',
        title: 'Nữ Vương Tự Do',
        subtitle: 'Độc lập, thanh thản và mở ra cánh cửa tương lai theo nhịp tim của riêng bạn.',
        tier: 'good',
        summary:
          'Bạn ưu tiên bình an của mẹ và tự do của bản thân, rời khỏi vòng xoáy hào môn để làm chủ cuộc đời mình.',
      },
    },

    end_new_beginning: {
      id: 'end_new_beginning',
      chapter: 6,
      chapterTitle: 'Kết cục · Chậm rãi yêu lại từ đầu',
      location: 'Quán cà phê nhỏ góc phố mưa',
      paragraphs: [
        'Bạn không ký tiếp, cũng không quay lưng bỏ đi. Bạn đặt bút xuống, mỉm cười nhẹ: “Hợp đồng kết thúc ở đây. Nếu Mặc tổng muốn theo đuổi Diệp Vân Thư, vậy hãy mời tôi một ly cà phê như hai người bình thường xem sao.”',
        'Chiều mưa cuối tuần hôm đó, vị CEO vốn chưa từng biết xếp hàng lại đứng cầm ô chờ bạn suốt hai mươi phút trước quán cà phê nhỏ. Không có di chúc, không có cổ phần, cũng chẳng có điều khoản số bảy — câu chuyện của hai người cuối cùng cũng được viết lại từ trang giấy trắng tinh khôi.',
      ],
      briefParagraphs: [
        'Bạn chọn khép lại hợp đồng để cả hai bắt đầu lại từ con số không. Cuối tuần đó, vị CEO lạnh lùng cầm ô đứng đợi bạn trước quán cà phê nhỏ — viết lại tình yêu từ trang giấy trắng.',
      ],
      choices: [],
      ending: {
        id: 'hdhn_new_beginning',
        code: 'SWEET ENDING · 4/4',
        title: 'Trang Giấy Trắng Tinh Khôi',
        subtitle: 'Rời bỏ mọi ràng buộc cũ để yêu nhau một cách bình thường và dịu dàng nhất.',
        tier: 'good',
        summary:
          'Không vội vàng, không toan tính — bạn cho cả hai cơ hội làm quen và yêu nhau lại từ đầu hoàn toàn trong sáng.',
      },
    },
  },
}
