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
  estimatedMinutes: 38,
  totalEndings: 6,
  hook: 'Kiếp trước, bạn tự viết thêm điều khoản số bảy: “Anh không được yêu tôi.” Rồi chính bạn phá luật trước, nhận đơn ly hôn đúng hạn và mất mẹ một tuần sau. Mở mắt quay về đúng chiều ký giấy, anh lại hỏi: “Còn nếu em phá trước thì sao?”',
  synopsis:
    'Diệp Vân Thư, 25 tuổi, thư ký riêng thẳng tính và sắc sảo của CEO tập đoàn Mặc thị Mặc Cảnh Thâm — đẹp trai, lạnh như tủ đá, miệng độc nhưng chưa từng nợ lương ai. Kiếp trước, vì cần gấp tiền mổ tim cho mẹ, cô ký hợp đồng hôn nhân hai năm để anh giữ cổ phần theo di chúc ông nội, tự tay viết thêm “Điều khoản số bảy: anh không được yêu tôi.” Nhưng cuối cùng chính cô lại rung động trước. Đúng ngày hợp đồng hết hạn, anh đặt đơn ly hôn lên bàn không lời giải thích; một tuần sau mẹ cô mất vì biến chứng sau ca mổ. Sống lại đúng buổi chiều ký hợp đồng, cánh cửa phòng làm việc chợt bật mở — bà nội anh bước vào, tay cầm đúng tập hồ sơ bệnh án của mẹ cô.',
  openingTip:
    'Giữ bình tĩnh trước bà nội Mặc, Mặc Cảnh Thâm và những cạm bẫy hào môn để lần ra sự thật kiếp trước: tại sao anh đưa đơn ly hôn đúng ngày đó, và ai thực sự đứng sau ca phẫu thuật của mẹ bạn?',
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
      tagline: 'Lạnh lùng, kiệm lời, giấu quá nhiều vết thương và bí mật sau bản hợp đồng hai năm.',
      avatarInitials: 'CT',
      accent: '#f0c040',
    },
    {
      name: 'Bà nội Mặc',
      role: 'Trưởng bối nhà họ Mặc',
      tagline: 'Ánh mắt sắc như dao, nắm quyền chi phối cổ phần gia tộc và mạng lưới bệnh viện quốc tế.',
      avatarInitials: 'BN',
      accent: '#b088f0',
    },
    {
      name: 'Mặc Minh',
      role: 'Chú út nhà họ Mặc · Phó Chủ tịch',
      tagline: 'Nụ cười hào sảng che giấu dã tâm cướp ghế Chủ tịch và đường dây dược phẩm đen.',
      avatarInitials: 'MM',
      accent: '#f07060',
    },
    {
      name: 'Bạch Nhược Hy',
      role: 'Thiên kim nhà họ Bạch · Vị hôn thê hờ',
      tagline: 'Kiêu kỳ, mưu mô, luôn xem ghế Mặc phu nhân là chiến lợi phẩm định sẵn của mình.',
      avatarInitials: 'NH',
      accent: '#f090c0',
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
    'Bạn là người dẫn truyện cho tiểu thuyết tương tác ngôn tình trọng sinh kết hợp thương chiến "Hợp Đồng Hôn Nhân". Nhân vật chính là Diệp Vân Thư (người chơi nhập vai), đối diện với CEO Mặc Cảnh Thâm lạnh lùng nhưng ẩn tình, Bà nội Mặc đầy quyền uy, chú út Mặc Minh thâm độc và Bạch Nhược Hy kiêu ngạo trong bối cảnh đô thị thượng lưu hiện đại. Giữ nhịp truyện hồi hộp, tinh tế, lời thoại sắc bén và giàu cảm xúc ẩn giấu.',
  nodes: {
    ch1_start: {
      id: 'ch1_start',
      chapter: 1,
      chapterTitle: 'Chiều ký hợp đồng',
      location: 'Phòng Chủ tịch tầng 38 · Tập đoàn Mặc thị',
      paragraphs: [
        'Mưa tháng Mười một gõ lách tách lên mặt kính sát trần tầng ba mươi tám, kéo theo từng vệt nước dài mờ đục che lấp cả đường chân trời xám bạc của thành phố. Trong phòng Chủ tịch rộng thênh thang, ánh đèn vàng ấm từ chiếc đèn bàn bằng đồng hắt xuống mặt gỗ óc chó sẫm màu, làm nổi bật bản hợp đồng hôn nhân dài mười hai trang nằm cạnh cây bút máy Montblanc viền bạch kim. Mùi giấy mới hòa lẫn hương gỗ tuyết tùng nhàn nhạt khiến sống lưng bạn bỗng lạnh toát — mọi chi tiết đều giống hệt buổi chiều định mệnh của hai năm trước.',
        'Mặc Cảnh Thâm đứng đối diện qua mặt bàn rộng, cổ áo sơ mi trắng cài kín đến tận nút trên cùng, bộ vest đen cắt may hoàn hảo tôn lên bờ vai thẳng tắp và khí chất xa cách như băng tuyết đầu đông. Đầu ngón tay thon dài của anh gõ nhẹ hai nhịp lên dòng chữ mực xanh mà chính tay bạn vừa bổ sung ở cuối trang mười một: “Điều khoản số bảy: Trong hai năm hôn nhân, anh không được yêu tôi.” Khóe môi anh khẽ nhếch lên một đường cong vừa giễu cợt vừa khó đoán, đôi mắt đen sâu thẳm khóa chặt lấy ánh nhìn của bạn: “Còn nếu em phá trước thì sao, thư ký Diệp?”',
        'Trong khoảnh khắc ấy, ký ức đẫm nước mắt của kiếp trước ùa về như thủy triều vỡ đê. Năm xưa, chính câu hỏi này đã khiến trái tim hai mươi lăm tuổi non nớt của bạn loạn nhịp, để rồi bạn đỏ mặt trả lời bừa và tự đẩy mình vào lưới tình không lối thoát. Hai năm sống chung, bạn yêu anh đến mức quên cả tự tôn — để rồi đúng ngày bản hợp đồng đáo hạn, anh đặt tờ đơn ly hôn đã ký sẵn lên bàn mà không để lại một lời giải thích. Đau đớn hơn tất cả, chỉ đúng một tuần sau ngày ly hôn, mẹ bạn qua đời đột ngột vì biến chứng sau ca phẫu thuật tim, để lại bạn trơ trọi giữa hành lang bệnh viện lạnh ngắt mùi thuốc sát trùng.',
        'Bạn hít một hơi thật sâu, ép đầu ngón tay đang siết chặt cán bút máy ngừng run rẩy. Mình đã quay lại rồi — quay lại đúng thời điểm chưa có gì quá muộn, mẹ vẫn đang sống, và ván cờ hai năm này mới chỉ vừa đặt quân đầu tiên. Nhưng ngay khi bạn sắp mở miệng đáp lại câu hỏi của Mặc Cảnh Thâm, cánh cửa gỗ lim nặng nề phía sau bỗng bật mở không một tiếng gõ báo trước.',
        'Tiếng đầu gậy bọc bạc chạm xuống nền đá hoa cương vang lên trầm đục, đầy uy áp. Bà nội Mặc trong bộ sườn xám nhung xanh mực bước vào phòng, mái tóc búi cao điểm bạc không một sợi rối, ánh mắt sắc như dao cạo quét ngang gương mặt bạn. Trên tay bà không phải túi xách hay trà cụ, mà là một tập bìa hồ sơ y tế màu trắng in rõ họ tên mẹ bạn — Diệp Minh Lan — cùng con dấu đỏ của Bệnh viện Tim mạch trung ương.',
      ],
      briefParagraphs: [
        'Mưa tháng Mười một gõ nặng lên khung kính tầng 38. Trước mặt bạn là bản hợp đồng hôn nhân hai năm với dòng mực xanh bạn vừa tự tay viết thêm: “Điều khoản số bảy: Trong hai năm hôn nhân, anh không được yêu tôi.”',
        'Mặc Cảnh Thâm gõ nhẹ ngón tay lên tờ giấy, giọng trầm lạnh: “Còn nếu em phá trước thì sao, thư ký Diệp?” — đúng câu hỏi mở đầu cho bi kịch kiếp trước, khi bạn yêu trước, nhận đơn ly hôn đúng hạn và mất mẹ chỉ một tuần sau ca mổ tim.',
        'Chưa kịp trả lời, cửa phòng bật mở. Bà nội Mặc chống gậy đầu bạc bước vào, tay cầm chính xác tập hồ sơ bệnh án của mẹ bạn.',
      ],
      choices: [
        {
          id: 'c1_direct',
          text: 'Đặt bút xuống bàn, nhìn thẳng vào cả hai người và hỏi vì sao bệnh án bảo mật của mẹ mình lại nằm trong tay bà nội Mặc',
          nextNodeId: 'ch2_confront',
          effects: { composure: 4, truth: 7, affection: 0 },
        },
        {
          id: 'c1_calm',
          text: 'Giữ nét mặt bình thản hoàn hảo, đáp lại câu hỏi của Cảnh Thâm bằng lời nói vừa gần vừa xa để dò xét phản ứng của hai bà cháu',
          nextNodeId: 'ch2_composed',
          effects: { composure: 2, affection: 5, truth: 3 },
        },
        {
          id: 'c1_sign',
          text: 'Không hề nao núng, cầm bút viết thêm Điều khoản số tám bảo vệ độc lập cho ca mổ của mẹ rồi ký tên ngay trước mặt bà nội',
          nextNodeId: 'ch2_bargain',
          highlight: true,
          effects: { composure: 4, truth: 5, affection: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['me', 'benh an', 'ba noi', 'tai sao', 'sao lai', 'bao mat'],
          response:
            'Lời chất vấn sắc bén không hề e dè quyền thế của bạn làm bầu không khí trong phòng đông cứng lại. Ánh mắt Mặc Cảnh Thâm thoáng tối sầm — không phải bực bội với bạn, mà quét nhanh sang tập hồ sơ trên tay bà nội.',
          targetNodeId: 'ch2_confront',
          effects: { composure: 6, truth: 8 },
        },
        {
          keywords: ['ky', 'hop dong', 'dieu kien', 'dieu khoan', 'tien', 'dong y'],
          response:
            'Trước sức ép từ trưởng bối nhà họ Mặc, bạn chẳng những không lùi bước mà còn dùng chính ngòi bút và điều khoản ràng buộc làm lá chắn cho mẹ mình.',
          targetNodeId: 'ch2_bargain',
          effects: { composure: 7, affection: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_composed',
      defaultCustomReaction:
        'Bạn thu lại mọi cảm xúc dậy sóng nơi đáy mắt, giữ đúng phong thái điềm tĩnh của một thư ký hạng A để quan sát nước cờ tiếp theo của hai bà cháu nhà họ Mặc.',
    },

    ch2_confront: {
      id: 'ch2_confront',
      chapter: 2,
      chapterTitle: 'Bóng tối sau tập bệnh án',
      location: 'Phòng Chủ tịch · Mưa nặng hạt',
      paragraphs: [
        'Bạn thong thả đặt cây bút Montblanc xuống mặt bàn, tiếng kim loại chạm gỗ vang lên gọn gàng, lạnh lẽo như tiếng chốt an toàn vừa bật mở. Kiếp trước, thấy bà nội Mặc xuất hiện đột ngột, bạn đã luống cuống cúi đầu chào rồi run rẩy che giấu tờ hợp đồng như kẻ làm điều khuất tất. Nhưng hôm nay, bạn chỉ đứng thẳng lưng, ánh mắt bình tĩnh lướt từ tập bìa trắng trên tay bà sang gương mặt trầm mặc của Mặc Cảnh Thâm.',
        '“Mặc tổng, hồ sơ bệnh án của mẹ tôi thuộc diện thông tin bảo mật tại Bệnh viện Tim mạch,” giọng bạn trong trẻo, không cao không thấp nhưng từng chữ đều rơi trúng trọng tâm. “Nếu nhà họ Mặc có thể lấy ra dễ dàng như lấy một tờ báo sáng, vậy xin hỏi chữ ký của tôi hôm nay là hợp tác đôi bên cùng có lợi — hay là một cuộc ép buộc có tính toán?”',
        'Căn phòng im phăng phắc đến mức nghe rõ tiếng hạt mưa đập lộp bộp vào kính cường lực. Bà nội Mặc hơi nheo đôi mắt tinh anh, nét kinh ngạc lướt qua rất nhanh rồi chuyển thành một nụ cười nhạt vừa tán thưởng vừa dè chừng: “Thư ký Diệp khẩu khí không nhỏ. Ba năm làm việc cạnh cháu trai ta, quả nhiên không phải loại bình hoa di động chỉ biết pha cà phê.” Bà bước tới, đặt tập hồ sơ lên bàn rồi xoay về phía bạn, đầu ngón tay đeo chiếc nhẫn ngọc phỉ thúy gõ nhẹ ngay dòng chữ in tên bác sĩ phụ trách: Phó giám đốc Trịnh Khải.',
        'Tim bạn chợt thắt lại một nhịp đau nhói. Cái tên ấy như lưỡi dao cùn cứa thẳng vào vết sẹo cũ! Kiếp trước, chính bác sĩ Trịnh Khải là người trực tiếp cầm dao mổ cho mẹ bạn, cũng chính ông ta ký giấy xác nhận “biến chứng đông máu ngoài ý muốn” khiến bạn ôm hận suốt đời. Mãi đến tận lúc sắp nhắm mắt ở kiếp trước, bạn mới nghe phong phanh rằng Trịnh Khải vốn là bạn đánh golf thân tín hơn mười năm của chú út Mặc Minh — kẻ luôn coi Mặc Cảnh Thâm như cái gai trong mắt.',
        'Trước khi bạn kịp giấu đi tia lạnh lẽo nơi đáy mắt, Mặc Cảnh Thâm bất ngờ bước vòng qua góc bàn, đứng chắn nửa bước giữa bạn và bà nội. Hương gỗ tuyết tùng mát lạnh bao phủ lấy khoảng không trước mặt, còn giọng anh trầm hẳn xuống, nghiêm nghị đến mức hiếm thấy khi nói chuyện với trưởng bối: “Bà nội, chuyện hôn nhân là điều kiện trong di chúc ông nội, cháu tự có chừng mực. Còn mẹ của Vân Thư, cháu đã hoàn tất thủ tục chuyển toàn bộ hồ sơ sang giáo sư Lâm ở Bệnh viện Quốc tế từ tám giờ sáng nay rồi. Bác sĩ Trịnh sẽ không bao giờ được chạm vào ca mổ này.”',
      ],
      briefParagraphs: [
        'Bạn đặt bút xuống bàn, thẳng thắn chất vấn việc hồ sơ bệnh án bảo mật của mẹ bị lọt vào tay nhà họ Mặc, hỏi đây là hợp tác hay ép buộc.',
        'Bà nội Mặc hơi bất ngờ trước khí thế của bạn, đặt tập hồ sơ lên bàn và chỉ vào tên bác sĩ Trịnh Khải — người mổ cho mẹ bạn ở kiếp trước và là thân tín của chú út Mặc Minh.',
        'Mặc Cảnh Thâm bất ngờ bước lên nửa bước chắn trước mặt bạn, giọng trầm lạnh: “Bà nội, mẹ của Vân Thư đã được cháu chuyển sang giáo sư Lâm ở viện Quốc tế từ sáng nay rồi.”',
      ],
      choices: [
        {
          id: 'c2a_probe',
          text: 'Chớp lấy cái tên Trịnh Khải, hỏi khéo bà nội xem ai trong gia tộc đã “tốt bụng” chuyển tập hồ sơ này đến tận tay bà',
          nextNodeId: 'ch3_study_secret',
          effects: { truth: 8, composure: 4, affection: 0 },
        },
        {
          id: 'c2a_trust',
          text: 'Ngước nhìn bờ vai anh đang chắn trước mình, chấp nhận ký tên và dọn vào penthouse ngay tối nay để quan sát con người thật của anh',
          nextNodeId: 'ch3_penthouse_rules',
          effects: { affection: 6, truth: 3, composure: 0 },
        },
        {
          id: 'c2a_clause',
          text: 'Đề nghị bổ sung phụ lục minh bạch: nếu đã cưới hợp đồng, anh không được giấu tôi bất kỳ biến động nào từ phía gia tộc',
          nextNodeId: 'ch3_study_secret',
          highlight: true,
          effects: { composure: 4, affection: 4, truth: 5 },
        },
      ],
      customReactions: [
        {
          keywords: ['trinh khai', 'bac si', 'chu ut', 'mac minh', 'ai dua'],
          response:
            'Nghe bạn nhắc đến cái tên Trịnh Khải với giọng điệu như đã sớm nhìn thấu lớp vỏ bọc thiện lương, đồng tử của bà nội Mặc thoáng co lại một tia sắc bén.',
          targetNodeId: 'ch3_study_secret',
          effects: { truth: 9, composure: 5 },
        },
        {
          keywords: ['cam on', 'tin', 'ky', 'chuyen vao', 'nha'],
          response:
            'Ánh mắt dịu lại thoáng chốc của bạn khiến bờ vai căng cứng của Mặc Cảnh Thâm hơi thả lỏng. Anh không nói thêm, chỉ khẽ gật đầu như vừa ký thêm một lời hứa vô thanh.',
          targetNodeId: 'ch3_penthouse_rules',
          effects: { affection: 8, composure: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_penthouse_rules',
      defaultCustomReaction:
        'Bạn thu gọn cảm xúc, dứt khoát đặt bút ký tên để khép lại màn thăm dò đầu tiên, đồng thời chuẩn bị bước vào lãnh địa riêng của Mặc Cảnh Thâm.',
    },

    ch2_composed: {
      id: 'ch2_composed',
      chapter: 2,
      chapterTitle: 'Khoảng cách vừa đủ',
      location: 'Phòng Chủ tịch · Ánh đèn vàng',
      paragraphs: [
        'Bạn không vội quay đầu nhìn phía cửa mà trước hết mỉm cười với Mặc Cảnh Thâm — một nụ cười chuẩn mực đến từng milimet của nữ thư ký hạng A đã quen xử lý những cuộc đàm phán nghìn tỷ, nhưng đáy mắt lại phẳng lặng như mặt hồ mùa đông không còn chút gợn sóng. “Nếu tôi phá luật trước, tôi tự nguyện rời khỏi Mặc thị, không nhận một đồng bồi thường nào. Nhưng Mặc tổng cứ yên tâm — người đã từng biết cái giá của một trái tim vỡ nát sẽ không bao giờ ngu ngốc đem nó ra đặt cược lần hai.”',
        'Không hiểu vì sao, câu nói tưởng chừng nhẹ tênh ấy lại khiến hàng mày sắc nét của Mặc Cảnh Thâm khẽ nhíu sâu. Anh nhìn chằm chằm vào gương mặt bạn như đang cố giải mã xem từ khi nào cô thư ký hay cãi bướng, mắt sáng rực mỗi lần giành được dự án của mình lại mang vẻ mệt mỏi tang thương đến thế. Ngay khoảnh khắc im lặng ấy, đầu gậy bạc của bà nội Mặc gõ nhẹ hai tiếng xuống sàn đá hoa cương.',
        '“Cô Diệp thông minh lắm,” bà nội tiến lại gần, đặt tập hồ sơ bệnh án của mẹ bạn xuống cạnh bản hợp đồng mà không hề tỏ ý giấu giếm. “Đầu óc tỉnh táo như vậy mới xứng bước vào cửa nhà họ Mặc. Nhưng ta nhắc trước một câu: đã cầm bút ký tờ giấy này, đừng chỉ tính toán tiền lương hay viện phí — hãy tính xem có bao nhiêu cặp mắt trong dòng họ đang chờ cô sơ hở để ra tay với người thân của cô.”',
        'Sau vài lời căn dặn lạnh lùng yêu cầu cả hai có mặt đúng giờ tại buổi tiệc gia tộc tối thứ Bảy ở biệt thự cổ, bà nội Mặc quay gót rời đi, để lại mùi trầm hương cổ điển phảng phất trong phòng. Tiếng cửa gỗ đóng lại chưa đầy ba giây, khi bạn cúi xuống định thu xếp tập bệnh án và hợp đồng, một bàn tay ấm nóng bất ngờ vươn tới nắm lấy cổ tay bạn.',
        'Bạn khựng người. Nhiệt độ từ lòng bàn tay Mặc Cảnh Thâm trái ngược hoàn toàn với vẻ lạnh băng thường ngày của anh. Anh không siết mạnh, nhưng đủ giữ bạn đứng yên đối diện với ánh mắt sâu hun hút ấy. Giọng anh trầm xuống, mang theo một chút khàn khó nhận ra: “Diệp Vân Thư, ban nãy em nói ‘lần hai’. Ba năm nay em làm việc bên cạnh tôi gần như mười bốn tiếng mỗi ngày — trước tôi… đã có ai làm em tổn thương đến mức đó sao?”',
      ],
      briefParagraphs: [
        'Bạn mỉm cười chuẩn mực đáp lại Cảnh Thâm: “Người biết cái giá của một trái tim vỡ nát sẽ không bao giờ đặt cược lần hai.” Câu nói ấy khiến anh khẽ nhíu mày sâu.',
        'Bà nội Mặc đặt tập bệnh án xuống bàn, ẩn ý cảnh báo về những kẻ trong gia tộc đang rình rập điểm yếu của bạn, dặn cả hai dự tiệc tối thứ Bảy rồi rời đi.',
        'Cửa vừa khép, Mặc Cảnh Thâm bất ngờ giữ lấy cổ tay bạn, lòng bàn tay ấm nóng trái ngược giọng nói trầm khàn: “Em vừa nói ‘lần hai’. Trước tôi… có ai đã làm em tổn thương sao?”',
      ],
      choices: [
        {
          id: 'c2b_tease',
          text: 'Rút tay về thật khẽ, nửa đùa nửa thật đáp: “Một người đàn ông rất giống anh — nên tôi mới viết Điều khoản số bảy”',
          nextNodeId: 'ch3_penthouse_rules',
          effects: { affection: 7, composure: 0, truth: 3 },
        },
        {
          id: 'c2b_business',
          text: 'Giữ nguyên ranh giới chuyên nghiệp, mở tập bệnh án ra chỉ vào tên bác sĩ Trịnh Khải để hỏi về thế lực của chú út Mặc Minh',
          nextNodeId: 'ch3_study_secret',
          isPenaltyTrap: true,
          effects: { composure: 4, truth: 6, affection: -14 },
        },
        {
          id: 'c2b_deal',
          text: 'Thẳng thắn nhìn vào mắt anh: “Chuyện quá khứ không quan trọng. Muốn hợp tác thắng lợi, tối nay tôi cần xem rõ quy tắc sống chung của anh”',
          nextNodeId: 'ch3_penthouse_rules',
          highlight: true,
          effects: { composure: 3, affection: 4, truth: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['anh', 'giong anh', 'dieu khoan', 'yeu', 'ton thuong'],
          response:
            'Câu trả lời lấp lửng như mũi kim mảnh chạm đúng vào lớp vỏ lạnh lùng của Mặc Cảnh Thâm. Yết hầu anh khẽ trượt lên xuống, bàn tay buông cổ tay bạn ra chậm rãi một cách kỳ lạ.',
          targetNodeId: 'ch3_penthouse_rules',
          effects: { affection: 8, composure: 4 },
        },
        {
          keywords: ['bac si', 'trinh', 'chu ut', 'mac minh', 'benh an'],
          response:
            'Thấy bạn lập tức gạt chuyện riêng tư sang một bên để xoáy thẳng vào tập bệnh án, ánh mắt Mặc Cảnh Thâm thoáng lóe lên tia sắc lạnh đồng điệu.',
          targetNodeId: 'ch3_study_secret',
          effects: { truth: 8, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_penthouse_rules',
      defaultCustomReaction:
        'Bạn khéo léo giữ một khoảng cách vừa đủ lịch thiệp, ký hoàn tất hai bản hợp đồng và đồng ý chuyển đồ sang căn hộ của anh ngay trong tối nay.',
    },

    ch2_bargain: {
      id: 'ch2_bargain',
      chapter: 2,
      chapterTitle: 'Điều khoản sinh tử',
      location: 'Phòng Chủ tịch · Trước mặt trưởng bối',
      paragraphs: [
        'Bạn không nhìn tập bệnh án trên tay bà nội Mặc lâu hơn hai giây. Trong kiếp trước, chính sự hoảng loạn khi thấy điểm yếu bị phơi bày đã khiến bạn đánh mất thế chủ động ngay từ ván đầu. Lần này thì khác. Bạn cúi xuống, ngòi bút máy Montblanc lướt trên mặt giấy trắng nghe sột soạt dứt khoát, viết thẳng một hàng chữ sắc nét ngay bên dưới Điều khoản số bảy.',
        '“Điều khoản số tám: Mọi quyết định y tế, chuyển viện và lựa chọn bác sĩ điều trị cho mẹ bên B do bên B toàn quyền phê duyệt. Bên A có nghĩa vụ chi trả đầy đủ chi phí và bảo vệ an toàn tuyệt đối cho ca phẫu thuật bằng toàn bộ nguồn lực của mình.” Viết xong, bạn ký tên Diệp Vân Thư gọn ghẽ, đặt bút xuống rồi ngẩng đầu nhìn thẳng vào bà nội Mặc: “Thưa bà nội, nếu nhà họ Mặc lo lắng cho sức khỏe mẹ cháu, cháu rất cảm kích. Từ hôm nay, đây là điều kiện tiên quyết để cháu giữ trọn chữ tín trong hai năm tới.”',
        'Không gian trong phòng như ngưng đọng vài giây. Cả Mặc Cảnh Thâm lẫn bà nội anh đều khựng lại trước nước cờ táo bạo ấy. Bà nội Mặc chống gậy tiến thêm hai bước, cúi xuống đọc dòng mực xanh vừa mới ráo rồi bất ngờ bật cười thành tiếng — tiếng cười sang sảng không giấu nổi vẻ hài lòng: “Cảnh Thâm, mắt nhìn người của cháu không tệ chút nào. Không khóc lóc, không cầu xin, lại nhìn thẳng vào đúng chỗ hiểm mà khóa cửa trước.”',
        'Khi đi ngang qua bên vai bạn để rời khỏi phòng, bà nội Mặc dừng lại một nhịp, hạ giọng đủ nhỏ để chỉ hai người nghe thấy giữa tiếng mưa: “Tối thứ Bảy đến nhà chính ăn cơm. Chú út của Cảnh Thâm rất thích làm người tốt bằng cách giới thiệu bác sĩ cho gia đình đối thủ đấy, cô gái thông minh ạ.” Lời thì thầm ấy như tia sét xé toạc màn sương mờ bao phủ ký ức hai năm kiếp trước. Thì ra cái chết của mẹ bạn căn bản không phải tai biến ngẫu nhiên — đó là một đòn độc được dàn dựng từ rất sớm!',
        'Cửa phòng vừa khép lại, Mặc Cảnh Thâm chậm rãi cầm cây bút máy bạn vừa đặt xuống. Anh nhìn dòng Điều khoản số tám rất lâu, rồi không chút do dự ký tên mình ngay bên cạnh chữ ký của bạn — nét chữ mạnh mẽ, sắc lạnh nhưng vững chãi như một bản cam kết bằng sắt. Anh ngẩng lên, ánh mắt không còn chút khoảng cách sếp và thư ký nào nữa: “Diệp Vân Thư, nói thật đi — em đã biết chuyện gì về chú út và Bệnh viện Tim mạch, đúng không?”',
      ],
      briefParagraphs: [
        'Không hề nao núng, bạn viết thêm Điều khoản số tám: toàn quyền quyết định y tế cho mẹ và buộc bên A bảo vệ an toàn tuyệt đối cho ca mổ, rồi ký tên ngay trước mặt bà nội Mặc.',
        'Bà nội bật cười tán thưởng sự sắc bén của bạn, trước khi rời đi còn ghé tai cảnh báo: “Chú út của Cảnh Thâm rất thích giới thiệu bác sĩ cho người nhà đối thủ đấy.”',
        'Ký ức kiếp trước sáng tỏ — cái chết của mẹ bạn không phải ngẫu nhiên! Mặc Cảnh Thâm ký ngay dưới tên bạn rồi hỏi thẳng: “Em đã biết chuyện gì về chú út, đúng không?”',
      ],
      choices: [
        {
          id: 'c2c_ally',
          text: 'Thừa nhận mình nghi ngờ bác sĩ Trịnh Khải có liên hệ với Mặc Minh và đề nghị tối nay cùng anh rà soát lại toàn bộ hồ sơ chuyển viện',
          nextNodeId: 'ch3_study_secret',
          highlight: true,
          effects: { truth: 7, affection: 5, composure: 3 },
        },
        {
          id: 'c2c_solo',
          text: 'Giấu lại quân bài trọng sinh, chỉ đáp mình nhạy cảm với những lời giúp đỡ miễn phí, rồi bàn chuyện dọn vào sống chung để che mắt gia tộc',
          nextNodeId: 'ch3_penthouse_rules',
          isPenaltyTrap: true,
          effects: { composure: 4, truth: 3, affection: -14 },
        },
        {
          id: 'c2c_ask_divorce',
          text: 'Nhìn thẳng vào chữ ký của anh, thử hỏi một câu tưởng như vu vơ: “Nếu có ngày cổ phần Mặc thị buộc anh phải bỏ rơi người ký hợp đồng này, anh chọn gì?”',
          nextNodeId: 'ch3_penthouse_rules',
          effects: { affection: 7, truth: 3, composure: 0 },
        },
      ],
      customReactions: [
        {
          keywords: ['trinh khai', 'mac minh', 'chu ut', 'hop tac', 'lien minh'],
          response:
            'Ánh mắt Mặc Cảnh Thâm sáng lên một tia trầm ổn đầy tin cậy. Lần đầu tiên, anh không nhìn bạn như một thuộc cấp cần bảo bọc, mà như một đồng minh thực thụ.',
          targetNodeId: 'ch3_study_secret',
          effects: { truth: 8, affection: 6 },
        },
        {
          keywords: ['ly hon', 'co phan', 'bo roi', 'chon gi'],
          response:
            'Câu hỏi bất ngờ khiến đầu ngón tay anh khựng lại trên mép giấy. “Cổ phần mất đi có thể giành lại,” anh nói rất khẽ, “nhưng có những thứ một khi đánh mất sẽ không bao giờ quay về.”',
          targetNodeId: 'ch3_penthouse_rules',
          effects: { affection: 8, truth: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_study_secret',
      defaultCustomReaction:
        'Mặc Cảnh Thâm không ép bạn nói hết ngay lúc này. Anh gấp gọn bản hợp đồng đã ráo mực, ra hiệu cho bạn thu dọn tài liệu để chuẩn bị về căn hộ tầng áp mái.',
    },

    ch3_penthouse_rules: {
      id: 'ch3_penthouse_rules',
      chapter: 3,
      chapterTitle: 'Quy tắc dưới một mái nhà',
      location: 'Căn hộ penthouse tầng 42 · Khu ven sông',
      paragraphs: [
        'Chín giờ tối, thang máy riêng mở thẳng ra sảnh căn hộ tầng áp mái rộng gần bốn trăm mét vuông của Mặc Cảnh Thâm. Kiến trúc tối giản tông xám tro và đá cẩm thạch đen khiến không gian mang vẻ lạnh lẽo đúng như tính cách chủ nhân nó. Kiếp trước, đêm đầu tiên kéo vali vào đây, bạn đã rụt rè đứng nép bên cửa, nghe anh đọc ba quy tắc sống chung khô khốc như văn bản hành chính rồi tự nhủ mình chỉ là kẻ ở trọ hai năm.',
        'Lần này, bạn bước thẳng vào phòng khách, ung dung quan sát từng ngóc ngách bằng con mắt tỉnh táo của người đã từng sống tại đây bảy trăm ba mươi ngày. Mặc Cảnh Thâm cởi áo khoác vest vắt lên lưng ghế sofa, xắn tay áo sơ mi lên khuỷu tay để lộ chiếc đồng hồ cơ dây thép lạnh lùng. “Phòng ngủ chính phía Đông của tôi, phòng phía Tây đã dọn sẵn cho em,” anh nói giọng đều đều. “Bác giúp việc đến dọn vào sáng thứ Hai và thứ Năm. Không tự ý đưa người ngoài vào nhà, không tiết lộ chuyện hợp đồng với bất kỳ ai — kể cả Bạch Nhược Hy nếu cô ta có tìm đến.”',
        'Cái tên Bạch Nhược Hy vừa vang lên, sống lưng bạn khẽ cứng lại. Kiếp trước, vị thiên kim nhà họ Bạch được phe chú út Mặc Minh nâng đỡ làm “vị hôn thê mặc định” của Cảnh Thâm đã bao lần đến tận công ty lẫn bệnh viện gây khó dễ cho bạn. Nhưng điều khiến bạn bất ngờ hơn lại nằm ở trên đảo bếp cách đó vài bước chân.',
        'Trong bếp sạch bong tưởng như chưa từng đỏ lửa, một bình giữ nhiệt màu đen đang mở nắp tỏa ra mùi trà gừng táo đỏ dịu nhẹ — đúng loại trà bạn hay uống mỗi khi bị lạnh bụng ngày mưa. Bên cạnh đó, trên khay sứ nhỏ đặt ngay ngắn một vỉ thuốc dạ dày nhập khẩu có đúng liều lượng bác sĩ từng kê cho bạn hồi tháng trước, và dãy đèn cảm biến dọc hành lang sang phòng Tây vừa được thợ lắp mới tinh để bạn không phải đi trong bóng tối lúc nửa đêm.',
        'Nhận ra ánh mắt bạn dừng lại quá lâu trên đảo bếp, vành tai Mặc Cảnh Thâm thoáng ửng lên một vệt đỏ cực nhạt dưới ánh đèn vàng. Anh quay mặt đi, vờ chỉnh lại khuy măng-sét bằng giọng cứng nhắc: “Thư ký riêng bị cảm hay đau dạ dày giữa tuần họp quý sẽ làm chậm tiến độ của tôi. Uống đi rồi nghỉ sớm, sáng mai tôi có lịch ghé qua Bệnh viện Tim mạch ký giấy chuyển tuyến cho mẹ em.”',
      ],
      briefParagraphs: [
        'Bạn chuyển vào căn hộ penthouse tầng áp mái của Mặc Cảnh Thâm. Ngoài miệng anh vẫn giữ giọng lạnh lùng phổ biến quy tắc sống chung và nhắc bạn dè chừng Bạch Nhược Hy.',
        'Thế nhưng trên đảo bếp, bạn lại phát hiện bình trà gừng táo đỏ ấm nóng, vỉ thuốc dạ dày đúng loại bạn hay dùng và dãy đèn hành lang cảm biến mới lắp sẵn cho phòng bạn.',
        'Bị bạn bắt gặp, vành tai vị CEO băng giá khẽ đỏ, chỉ vụng về chống chế rằng thư ký ốm sẽ ảnh hưởng tiến độ công việc, rồi báo sáng mai sẽ cùng đi làm thủ tục chuyển viện cho mẹ bạn.',
      ],
      choices: [
        {
          id: 'c3p_warm',
          text: 'Rót hai tách trà gừng, đưa anh một tách và mỉm cười hỏi khéo: “Mặc tổng đối xử với thư ký nào cũng chu đáo đến mức nhớ cả tên thuốc sao?”',
          nextNodeId: 'ch4_hospital_clash',
          highlight: true,
          effects: { affection: 7, composure: 0, truth: 2 },
        },
        {
          id: 'c3p_early',
          text: 'Cảm ơn ngắn gọn rồi chủ động đề nghị sáng mai mình sẽ đến Bệnh viện Tim mạch sớm hơn một tiếng để tự kiểm tra bệnh án gốc của mẹ trước',
          nextNodeId: 'ch4_ward_ambush',
          isPenaltyTrap: true,
          effects: { composure: -14, truth: 5, affection: -14 },
        },
        {
          id: 'c3p_bai',
          text: 'Tiện lời hỏi thẳng anh về mối quan hệ với Bạch Nhược Hy — vì sao cô ta luôn tự nhận mình là vị hôn thê tương lai của nhà họ Mặc',
          nextNodeId: 'ch4_hospital_clash',
          effects: { truth: 5, composure: 3, affection: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['tra', 'thuoc', 'chu dao', 'quan tam', 'am ap'],
          response:
            'Mặc Cảnh Thâm đón lấy tách trà gừng ấm nóng từ tay bạn, đầu ngón tay vô tình chạm nhau một tích tắc khiến nhịp thở trong căn bếp tĩnh lặng bỗng chậm lại hẳn.',
          targetNodeId: 'ch4_hospital_clash',
          effects: { affection: 8, composure: 3 },
        },
        {
          keywords: ['benh vien', 'me', 'tu kiem tra', 'som', 'trinh khai'],
          response:
            'Anh nhìn bạn vài giây rồi gật đầu, nhưng vẫn nhắn tin ngay cho tài xế riêng phải chờ sẵn dưới sảnh chung cư từ sáu rưỡi sáng.',
          targetNodeId: 'ch4_ward_ambush',
          effects: { truth: 7, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_hospital_clash',
      defaultCustomReaction:
        'Bạn đón lấy tách trà ấm, trong lòng bỗng nhận ra đằng sau lớp vỏ băng giá kiếp trước bạn từng sợ hãi, hóa ra có rất nhiều chi tiết dịu dàng mà năm xưa mình đã vô tình bỏ lỡ.',
    },

    ch3_study_secret: {
      id: 'ch3_study_secret',
      chapter: 3,
      chapterTitle: 'Chiếc đồng hồ ngừng chạy',
      location: 'Thư phòng tầng áp mái · Đêm muộn',
      paragraphs: [
        'Mười giờ rưỡi đêm, sau khi kéo hành lý vào căn phòng phía Tây tại penthouse của Mặc Cảnh Thâm, bạn gõ cửa thư phòng để gửi lại bản sao phụ lục y tế đã chỉnh sửa. Cánh cửa gỗ sồi khép hờ, bên trong chỉ bật một ngọn đèn bàn ánh vàng ấm trong khi tiếng nước chảy đều đều vang ra từ phòng tắm bên cạnh. Bạn định đặt tập tài liệu lên mép bàn rồi quay ra ngay, nhưng một vật nhỏ đặt trong hộp kính trên kệ sách ngay tầm mắt chợt níu lấy bước chân bạn.',
        'Đó là một chiếc đồng hồ nữ dây da nâu đã sờn cũ, mặt kính nứt một đường mảnh và kim giây dừng chết ở hai giờ mười lăm phút. Phía dưới đế hộp khắc một dòng ngày tháng nhỏ xíu: 14/11 — đúng ba năm trước. Hơi thở bạn đột ngột ngưng lại. Ngày mười bốn tháng Mười một ba năm trước là đêm bạn mới vào Mặc thị làm thực tập sinh, trực hồ sơ đấu thầu đến kiệt sức rồi ngất xỉu ngay cầu thang bộ tầng hai mươi hai. Sáng hôm sau tỉnh dậy trong phòng y tế công ty, chiếc đồng hồ kỷ vật mẹ tặng bạn đã biến mất; bạn cứ ngỡ mình làm rơi mất giữa hành lang hỗn loạn đêm ấy.',
        'Ánh mắt bạn vô thức trượt xuống cuốn sổ tay bìa da màu đen mở dở nằm ngay dưới ánh đèn bàn. Nét chữ cứng cáp quen thuộc của Mặc Cảnh Thâm không chỉ ghi chép lịch kiểm toán các công ty con, mà ở trang gần cuối còn khoanh đỏ hai dòng đậm nét: “Công ty Dược phẩm Khải An — Cổ đông ẩn danh: M.M — Đầu mối cung ứng lô thuốc chống đông máu tại Bệnh viện Tim mạch”. Bên cạnh đó là một tờ giấy nhớ vàng đã hơi quăn mép ghi dòng chữ rất ngắn: “Diệp Vân Thư — dị ứng kháng sinh nhóm sulfa — hay bỏ bữa trưa.”',
        'Tiếng chốt cửa phòng tắm khẽ bật mở. Mặc Cảnh Thâm bước ra trong chiếc áo choàng tối màu, mái tóc còn hơi ẩm nước, và khựng lại ngay khi thấy bạn đang đứng cạnh bàn làm việc, ánh mắt hướng về hộp kính đựng chiếc đồng hồ cũ. Trong khoảnh khắc ngắn ngủi ấy, lớp mặt nạ lạnh lùng bất khả xâm phạm của vị CEO quyền lực bỗng nứt ra một khe hở hiếm hoi.',
        'Anh không nổi giận vì bạn vào thư phòng, cũng không vội gập cuốn sổ lại. Anh chỉ bước tới chậm rãi, cầm chiếc hộp kính đặt sang một bên, giọng trầm thấp pha chút tự giễu: “Thợ sửa đồng hồ bảo bộ máy bên trong vỡ hẳn rồi, không thay linh kiện cũ được nữa. Tôi định giữ lại chờ tìm được bộ kim giống hệt… không ngờ giữ mãi đã thành ba năm.”',
      ],
      briefParagraphs: [
        'Vào thư phòng đặt tài liệu lúc Cảnh Thâm đang tắm, bạn sững sờ thấy chiếc đồng hồ cũ mình làm mất đêm ngất xỉu ba năm trước được cất trân trọng trong hộp kính.',
        'Ngay dưới đèn bàn là cuốn sổ ghi chép mật về Công ty Dược phẩm Khải An do Mặc Minh đứng sau cung ứng thuốc chống đông cho Bệnh viện Tim mạch — kèm tờ giấy nhớ ghi rõ bạn dị ứng kháng sinh gì và hay bỏ bữa.',
        'Cảnh Thâm bước ra bắt gặp, không hề nổi giận mà chỉ trầm giọng giải thích anh đã giữ chiếc đồng hồ suốt ba năm vì muốn tìm đúng bộ linh kiện sửa lại cho bạn.',
      ],
      choices: [
        {
          id: 'c3s_file',
          text: 'Chạm nhẹ vào trang sổ ghi tên Công ty Dược phẩm Khải An, hỏi thẳng anh đang nắm trong tay bao nhiêu bằng chứng về lô thuốc chống đông',
          nextNodeId: 'ch4_ward_ambush',
          highlight: true,
          effects: { truth: 7, composure: 4, affection: 2 },
        },
        {
          id: 'c3s_watch',
          text: 'Nhìn sâu vào mắt anh, khẽ hỏi: “Ba năm trước người đưa tôi vào phòng y tế và giữ chiếc đồng hồ này lại… là anh sao, Mặc Cảnh Thâm?”',
          nextNodeId: 'ch4_hospital_clash',
          isPenaltyTrap: true,
          effects: { affection: 6, truth: 2, composure: -16 },
        },
        {
          id: 'c3s_plan',
          text: 'Giữ nhịp tim bình tĩnh, đề nghị sáng mai mình đến bệnh viện trước một bước để trực tiếp kiểm tra đơn thuốc bác sĩ Trịnh Khải đang kê cho mẹ',
          nextNodeId: 'ch4_ward_ambush',
          effects: { composure: 5, truth: 6, affection: 0 },
        },
      ],
      customReactions: [
        {
          keywords: ['dong ho', 'ba nam', 'ngat', 'yeu', 'giu'],
          response:
            'Ánh mắt Mặc Cảnh Thâm tối sâu như mặt biển đêm. “Đêm đó ngoài hành lang chỉ có một mình tôi tăng ca,” anh đáp nhỏ, “và em sốt gần bốn mươi độ vẫn ôm khư khư tập tài liệu của tôi không chịu buông.”',
          targetNodeId: 'ch4_hospital_clash',
          effects: { affection: 9, truth: 4 },
        },
        {
          keywords: ['khai an', 'thuoc', 'mac minh', 'benh vien', 'bang chung'],
          response:
            'Cảnh Thâm lập tức chuyển sang trạng thái nghiêm trọng, đẩy cuốn sổ về phía bạn: “Nếu Trịnh Khải còn cố tình trì hoãn giấy chuyển viện ngày mai, tôi sẽ cho thanh tra y tế vào cuộc sớm hơn dự kiến.”',
          targetNodeId: 'ch4_ward_ambush',
          effects: { truth: 9, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_ward_ambush',
      defaultCustomReaction:
        'Những mảnh ghép tưởng như rời rạc của ba năm qua bất ngờ nối liền với nhau. Bạn khép cuốn sổ lại, lòng đã quyết sáng mai phải tự tay bảo vệ mẹ ngay tại khoa Tim mạch.',
    },

    ch4_hospital_clash: {
      id: 'ch4_hospital_clash',
      chapter: 4,
      chapterTitle: 'Bóng trắng hành lang Tim mạch',
      location: 'Khoa Tim mạch · Bệnh viện Trung ương',
      paragraphs: [
        'Chín giờ sáng, hành lang khoa Tim mạch sáng rực ánh đèn huỳnh quang và nồng mùi cồn y tế. Vừa bước ra khỏi thang máy cạnh Mặc Cảnh Thâm, bạn đã nghe thấy tiếng giày cao gót nện giòn tan trên nền gạch men. Trước cửa phòng bệnh 408 của mẹ bạn, bác sĩ Trịnh Khải trong chiếc áo blouse trắng là phẳng phiu đang đứng nói chuyện rất thân mật với một cô gái mặc váy dạ tweed màu kem sang trọng — Bạch Nhược Hy.',
        'Vừa trông thấy Mặc Cảnh Thâm, gương mặt kiêu kỳ của Bạch Nhược Hy lập tức nở nụ cười rạng rỡ như hoa nở gặp nắng, cô ta bước nhanh tới định khoác tay anh nhưng bị anh khéo léo lách nửa bước tránh đi. Nụ cười trên môi Bạch Nhược Hy cứng lại một giây, rồi ánh mắt sắc lẹm lập tức đổ dồn sang bạn, đánh giá từ đôi giày bệt giản dị đến chiếc áo trench coat bạn đang mặc.',
        '“Ồ, hóa ra là thư ký Diệp,” Bạch Nhược Hy che miệng cười khẽ, giọng ngọt như mật nhưng lời nào cũng tẩm gai nhọn. “Nghe chú Mặc Minh kể Cảnh Thâm đang vội tìm người ký giấy kết hôn để qua mặt di chúc ông nội, tôi cứ tưởng ít nhất cũng phải là tiểu thư môn đăng hộ đối. Không ngờ cô Diệp lại tận tâm đến mức bán cả hôn nhân để đổi tiền mổ tim cho mẹ cơ đấy.”',
        'Cùng lúc đó, bác sĩ Trịnh Khải đẩy gọng kính vàng, nở nụ cười đạo mạo đưa ra một tập giấy tờ: “Mặc tổng, cô Diệp, tôi nghe nói gia đình muốn chuyển bác gái sang viện Quốc tế. Nhưng với tư cách phó giám đốc chuyên môn, tôi phải cảnh báo: chỉ số đông máu sáng nay của bác gái hơi dao động. Di chuyển đường xa lúc này cực kỳ nguy hiểm. Chi bằng ký xác nhận dùng phác đồ ổn định mới của khoa tôi thêm ba ngày nữa rồi hãy tính.”',
        'Bên trong phòng bệnh, qua ô kính tròn trên cửa, bạn nhìn thấy mẹ mình đang ngồi tựa gối đọc sách, gương mặt gầy gò nhưng hoàn toàn tỉnh táo và hồng hào hơn hôm qua. Mạch máu trong thái dương bạn đập mạnh: chiêu trò trì hoãn chuyển viện bằng “chỉ số đông máu dao động” này giống hệt những gì đã xảy ra ở kiếp trước để giữ mẹ bạn lại cho tới tận ngày mổ! Bạn cảm nhận bàn tay Mặc Cảnh Thâm đặt nhẹ sau lưng mình, ấm áp và vững vàng như một điểm tựa im lặng.',
      ],
      briefParagraphs: [
        'Cùng Mặc Cảnh Thâm đến làm thủ tục chuyển viện cho mẹ, bạn chạm trán ngay Bạch Nhược Hy và bác sĩ Trịnh Khải trước cửa phòng 408.',
        'Bạch Nhược Hy châm chọc bạn “bán hôn nhân đổi tiền mổ tim”, còn bác sĩ Trịnh Khải viện cớ chỉ số đông máu của mẹ bạn dao động để ép ở lại dùng phác đồ mới ba ngày nữa — đúng chiêu trò giữ người của kiếp trước.',
        'Qua ô kính, bạn thấy mẹ vẫn tỉnh táo hồng hào. Bàn tay Cảnh Thâm khẽ đặt sau lưng bạn như một điểm tựa vững vàng chờ bạn phản kích.',
      ],
      choices: [
        {
          id: 'c4h_counter_trinh',
          text: 'Yêu cầu bác sĩ Trịnh Khải in ngay phiếu xét nghiệm gốc có chữ ký trưởng khoa xét nghiệm để đối chiếu với giáo sư Lâm ngay tại chỗ',
          nextNodeId: 'ch5_rain_drive',
          highlight: true,
          effects: { composure: 4, truth: 7, affection: 2 },
        },
        {
          id: 'c4h_counter_bai',
          text: 'Khoác tay Mặc Cảnh Thâm trước mặt Bạch Nhược Hy, mỉm cười sắc lạnh đáp trả cô ta rồi tuyên bố xe cấp cứu chuyên dụng của viện Quốc tế đang chờ sẵn dưới sảnh',
          nextNodeId: 'ch5_rain_drive',
          isPenaltyTrap: true,
          effects: { affection: 5, composure: -16, truth: 0 },
        },
        {
          id: 'c4h_quiet_evidence',
          text: 'Giả vờ cầm đơn thuốc “phác đồ ổn định mới” lên đọc kỹ để ghi nhớ chính xác mã lô thuốc chống đông rồi mới dứt khoát từ chối ký',
          nextNodeId: 'ch5_rain_drive',
          effects: { truth: 8, composure: 4, affection: 0 },
        },
      ],
      customReactions: [
        {
          keywords: ['xet nghiem', 'giao su lam', 'in phieu', 'doi chieu', 'trinh khai'],
          response:
            'Sắc mặt bác sĩ Trịnh Khải thoáng cứng đờ trong hai giây khi bị bạn vạch trúng kẽ hở chuyên môn. Cảnh Thâm lập tức gọi giáo sư Lâm bật loa ngoài, dập tắt hoàn toàn màn kịch trì hoãn.',
          targetNodeId: 'ch5_rain_drive',
          effects: { truth: 8, composure: 7 },
        },
        {
          keywords: ['bach nhuoc hy', 'khoac tay', 'vo', 'chong', 'mac phu nhan'],
          response:
            'Mặc Cảnh Thâm chẳng những không gỡ tay bạn ra mà còn thuận thế đan mười ngón tay vào tay bạn, khiến nụ cười kiêu ngạo trên mặt Bạch Nhược Hy vỡ tan tành.',
          targetNodeId: 'ch5_rain_drive',
          effects: { affection: 8, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_rain_drive',
      defaultCustomReaction:
        'Sự bình tĩnh không thể lay chuyển của bạn kết hợp với uy thế của Mặc Cảnh Thâm khiến bác sĩ Trịnh Khải buộc phải ký giấy xuất viện trong ấm ức, còn Bạch Nhược Hy đành cắn răng bỏ đi.',
    },

    ch4_ward_ambush: {
      id: 'ch4_ward_ambush',
      chapter: 4,
      chapterTitle: 'Bẫy ngọt trước cửa phòng bệnh',
      location: 'Phòng bệnh 408 · Khoa Tim mạch',
      paragraphs: [
        'Bảy giờ ba mươi sáng, bạn một mình đến khoa Tim mạch sớm hơn lịch hẹn với Mặc Cảnh Thâm để tự tay rà soát bệnh án gốc của mẹ trước khi làm thủ tục xuất viện. Nhưng vừa đẩy cánh cửa gỗ phòng 408 ra, hương nước hoa hoa hồng nồng nặc xa lạ đã xộc thẳng vào mũi khiến bước chân bạn khựng lại. Bên mép giường mẹ bạn là một giỏ lan hồ điệp trắng đắt tiền, còn người đang ngồi gọt lê với vẻ mặt dịu dàng giả tạo không ai khác chính là Bạch Nhược Hy.',
        '“Bác gái đừng lo lắng quá,” Bạch Nhược Hy vừa nhìn thấy bạn bước vào liền cố tình nâng giọng ngọt ngào, “cháu nghe nói chị Vân Thư vì áp lực tiền viện phí mà phải ký hợp đồng làm vợ tạm hai năm cho anh Cảnh Thâm. Nhà họ Mặc quy củ khắc nghiệt lắm, nếu bác gái cứ phải chuyển viện tốn kém thế này, cháu sợ chị ấy sẽ bị các trưởng lão chèn ép mất.”',
        'Sắc mặt mẹ bạn lập tức tái đi, bàn tay gầy guộc siết chặt mép chăn trắng, ánh mắt đau lòng nhìn sang bạn: “Vân Thư… con nói mẹ nghe, chuyện cô Bạch vừa nói có thật không?” Ngay sau lưng bạn, bác sĩ Trịnh Khải cũng đúng lúc bước vào, tay cầm bảng kẹp hồ sơ và một khay thuốc tiêm mới: “Cô Diệp đến đúng lúc lắm. Bác gái vừa hơi xúc động nên huyết áp nhích lên, tôi đã chuẩn bị sẵn liều thuốc ổn định tuần hoàn mới. Cô ký xác nhận để điều dưỡng tiêm ngay, còn chuyện chuyển viện chắc phải hoãn lại tuần sau.”',
        'Một đòn phối hợp hoàn hảo đến ghê rợn! Bạch Nhược Hy kích động tinh thần bệnh nhân tim mạch ngay trước khi bác sĩ Trịnh Khải bước vào đẩy mũi tiêm có vấn đề — kiếp trước bạn không có mặt sớm nên mẹ đã bị tiêm đúng loại thuốc ấy mà không ai hay biết. Đôi mắt bạn lập tức lướt xuống nhãn lọ thủy tinh nhỏ trên khay inox: dòng chữ in mã lô KA-04 sáng lên như lửa đốt — chính là ký hiệu của Công ty Dược phẩm Khải An!',
        'Bạn không hoảng loạn gào lên, mà bước nhanh tới chặn ngay giữa khay thuốc và giường bệnh, một tay nắm lấy bàn tay ấm nhưng đang run của mẹ, tay kia rút điện thoại bấm ghi hình thẳng vào mã lô thuốc trên khay. Giọng bạn lạnh băng như lưỡi thép rút khỏi vỏ: “Mẹ đừng nghe người ngoài bịa chuyện — con và Cảnh Thâm đã đăng ký kết hôn hợp pháp, chiều nay anh ấy tự đến đón mẹ sang viện Quốc tế. Còn bác sĩ Trịnh, tại sao thuốc tiêm cho bệnh nhân tim mạch lại dùng lô KA-04 của Khải An, vốn không nằm trong danh mục bảo hiểm tiêu chuẩn của bệnh viện?”',
      ],
      briefParagraphs: [
        'Đến viện sớm một mình, bạn bắt gặp Bạch Nhược Hy đang cố tình tung tin hợp đồng hôn nhân để kích động bệnh tim của mẹ bạn, ngay lúc bác sĩ Trịnh Khải mang vào mũi tiêm lạ hòng hoãn chuyển viện.',
        'Bạn tinh mắt phát hiện nhãn lọ thuốc mang mã KA-04 của Công ty Dược phẩm Khải An — chính là đầu mối đen trong sổ mật của Cảnh Thâm.',
        'Bạn lập tức chắn trước giường mẹ, giơ điện thoại quay thẳng vào mã thuốc và chất vấn gắt gao khiến cả bác sĩ Trịnh lẫn Bạch Nhược Hy biến sắc.',
      ],
      choices: [
        {
          id: 'c4w_record',
          text: 'Lưu ngay đoạn video làm bằng chứng, gọi thẳng đường dây nóng của giáo sư Lâm và yêu cầu bảo vệ bệnh viện mời Bạch Nhược Hy rời khỏi phòng bệnh',
          nextNodeId: 'ch5_rain_drive',
          highlight: true,
          effects: { truth: 8, composure: 5, affection: 0 },
        },
        {
          id: 'c4w_call_mo',
          text: 'Bật loa ngoài gọi trực tiếp cho Mặc Cảnh Thâm để mẹ yên tâm và để anh nghe rõ cái tên Bạch Nhược Hy cùng mã thuốc KA-04 ngay tại hiện trường',
          nextNodeId: 'ch5_rain_drive',
          isPenaltyTrap: true,
          effects: { affection: 5, truth: 2, composure: -16 },
        },
        {
          id: 'c4w_calm_mom',
          text: 'Dịu dàng trấn an mẹ trước, lạnh lùng tịch thu tờ chỉ định thuốc có chữ ký của Trịnh Khải rồi tự tay đẩy xe lăn đưa mẹ xuống sảnh gặp đội y tế viện Quốc tế',
          nextNodeId: 'ch5_rain_drive',
          effects: { composure: 4, truth: 5, affection: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['goi', 'canh tham', 'loa ngoai', 'quay video', 'ka-04'],
          response:
            'Nghe giọng Mặc Cảnh Thâm vang lên lạnh như băng qua loa ngoài rằng xe y tế viện Quốc tế và luật sư riêng của anh đã có mặt dưới sảnh, mặt Trịnh Khải cắt không còn giọt máu.',
          targetNodeId: 'ch5_rain_drive',
          effects: { truth: 8, affection: 7 },
        },
        {
          keywords: ['me', 'tran an', 'duoi', 'bach nhuoc hy'],
          response:
            'Sự bình tĩnh đầy uy lực của bạn khiến mẹ lập tức thở phào nhẹ nhõm, còn Bạch Nhược Hy giận đến trắng bệch môi phải quay gót bỏ đi giữa ánh nhìn xì xào của hành lang.',
          targetNodeId: 'ch5_rain_drive',
          effects: { composure: 8, truth: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_rain_drive',
      defaultCustomReaction:
        'Bị vạch trần đúng huyệt tử trước mặt nhân chứng và ống kính, bác sĩ Trịnh Khải vội vàng thu khay thuốc rút lui, để bạn đưa mẹ rời khỏi khoa Tim mạch an toàn tuyệt đối.',
    },

    ch5_rain_drive: {
      id: 'ch5_rain_drive',
      chapter: 5,
      chapterTitle: 'Chuyến xe trong mưa đêm',
      location: 'Đại lộ ven sông · Chiếc sedan đen dưới trời mưa',
      paragraphs: [
        'Mẹ bạn đã yên vị trong phòng VIP đầy nắng của Bệnh viện Quốc tế dưới sự theo dõi sát sao của giáo sư Lâm — tảng đá nặng nhất đè lên ngực bạn suốt từ giây phút trọng sinh cuối cùng cũng tạm lắng xuống. Tám giờ tối, sau buổi thử lễ phục kín đáo tại atelier riêng để chuẩn bị cho tiệc gia tộc ngày mai, cơn mưa tháng Mười một lại trút xuống xối xả. Mặc Cảnh Thâm cho tài xế riêng về sớm, tự mình cầm vô-lăng chiếc sedan đen lướt đi dọc đại lộ ven sông loang loáng ánh đèn.',
        'Trong khoang xe kín gió, hương gỗ tuyết tùng ấm áp quyện với mùi mưa lạnh bám trên vạt áo khoác của hai người. Cần gạt nước chuyển động nhịp nhàng, hắt từng vệt sáng vàng đỏ của đèn phố lên sườn mặt sắc nét như tượng tạc của anh. Bạn tựa nhẹ đầu vào cửa kính ướt mưa, nhìn chiếc váy lụa đen vừa đặt may nằm gọn trong túi vải ở ghế sau mà lòng chợt dâng lên cảm giác chênh vênh khó tả.',
        '“Kiếp… à, trước đây tôi từng thấy quá nhiều người thay lòng ngay khi cán cân lợi ích đổi chiều,” bạn nói rất khẽ, như tự nhủ với chính bóng mình trên mặt kính. “Nên khi thấy anh bảo vệ mẹ tôi ở bệnh viện hôm nay, tôi vẫn cứ phải tự nhắc mình rằng tất cả chỉ là để thực hiện Điều khoản số tám.”',
        'Đèn tín hiệu phía trước chuyển sang sắc đỏ. Mặc Cảnh Thâm đạp phanh dừng xe thật êm, nhưng bàn tay anh trên vô-lăng khẽ siết lại đến nổi rõ những khớp xương trắng bệch. Sự im lặng kéo dài gần nửa phút, chỉ còn tiếng mưa rơi lộp bộp trên nóc xe, trước khi anh cất giọng trầm thấp và chân thật đến mức khiến lồng ngực bạn nhói lên: “Ba năm trước, đêm em ngất xỉu ở cầu thang bộ phòng hồ sơ vì tăng ca suốt ba ngày liền, người bế em xuống phòng y tế rồi sáng hôm sau ký lệnh tăng trợ cấp y tế và cấm ép thực tập sinh trực đêm ở Mặc thị chính là tôi. Khi đó giữa chúng ta chưa có bản hợp đồng nào cả, Diệp Vân Thư.”',
        'Bạn quay phắt sang nhìn anh, đôi mắt mở lớn vì chấn động. Suốt hai năm chung sống ở kiếp trước, anh chưa từng hé môi nửa lời về chuyện ấy — anh chỉ lặng lẽ làm rồi để bạn hiểu lầm anh là ông chủ máu lạnh! Đúng lúc chiếc xe khẽ nghiêng khi rẽ vào đoạn đường ven sông, nắp hộc chứa đồ trước ghế phụ vì đóng chưa khít liền bật hé ra. Ánh đèn đường rọi thẳng vào gáy một tập hồ sơ bìa xám dày cộp có dán nhãn in rõ ràng: “BÁO CÁO ĐIỀU TRA NỘI BỘ — MẶC MINH & CHUỖI CUNG ỨNG BỆNH VIỆN ĐK”. Hóa ra từ rất lâu trước khi bạn sống lại, Mặc Cảnh Thâm đã một mình bước vào cuộc chiến sống còn với chính chú út của mình.',
      ],
      briefParagraphs: [
        'Mẹ đã an toàn chuyển sang Bệnh viện Quốc tế. Tối đó sau buổi thử lễ phục cho tiệc gia tộc, Mặc Cảnh Thâm tự lái xe đưa bạn dọc đại lộ ven sông trong mưa.',
        'Trước nỗi dè chừng của bạn, anh bất ngờ thú nhận người đưa bạn đi cấp cứu đêm bạn ngất xỉu ba năm trước và ký lệnh tăng trợ cấp y tế toàn công ty chính là anh — khi cả hai chưa hề có hợp đồng nào.',
        'Ngay lúc tim bạn rung động, hộc xe phía trước bật hé, để lộ tập hồ sơ mật “Điều tra nội bộ — Mặc Minh & Chuỗi cung ứng Bệnh viện ĐK”. Anh đã âm thầm đối đầu với chú út từ rất sớm.',
      ],
      choices: [
        {
          id: 'c5_strike',
          text: 'Chủ động chạm vào tập hồ sơ bìa xám, đề nghị anh cho mình đọc toàn bộ số liệu ngay đêm nay để ngày mai đánh phủ đầu Mặc Minh tại hồng môn yến',
          nextNodeId: 'ch6_banquet_strike',
          highlight: true,
          effects: { truth: 7, composure: 4, affection: 2 },
        },
        {
          id: 'c5_duet',
          text: 'Đặt tay lên mu bàn tay anh đang gác trên cần số, khẽ nói: “Từ mai anh không cần gánh ván cờ này một mình nữa. Chúng ta phối hợp tại tiệc nhà chính”',
          nextNodeId: 'ch6_banquet_duet',
          effects: { affection: 8, composure: 0, truth: 4 },
        },
        {
          id: 'c5_whisper',
          text: 'Ghi nhớ kỹ tên tập hồ sơ rồi nhẹ nhàng đóng hộc xe lại, gợi ý ngày mai nên giả yếu thế để Mặc Minh và Bạch Nhược Hy tự bộc lộ sơ hở trước',
          nextNodeId: 'ch6_banquet_whisper',
          effects: { composure: 5, truth: 6, affection: 0 },
        },
      ],
      customReactions: [
        {
          keywords: ['ho so', 'mac minh', 'xem', 'bang chung', 'danh phu dau'],
          response:
            'Mặc Cảnh Thâm liếc nhìn bàn tay bạn trên tập hồ sơ mật rồi bất ngờ khẽ cười — nụ cười hiếm hoi mang theo sự tán thưởng sâu sắc: “Em đọc đi. Trong đó có đúng thứ chúng ta cần cho bữa tối ngày mai.”',
          targetNodeId: 'ch6_banquet_strike',
          effects: { truth: 8, composure: 6 },
        },
        {
          keywords: ['nam tay', 'cung nhau', 'khong mot minh', 'dong minh', 'cam dong'],
          response:
            'Bàn tay anh lập tức lật ngược lại nắm trọn lấy những ngón tay hơi lạnh của bạn. Giữa cơn mưa đêm ngoài kính, lời hứa không nói thành tiếng ấy ấm hơn bất kỳ lò sưởi nào.',
          targetNodeId: 'ch6_banquet_duet',
          effects: { affection: 9, truth: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_banquet_duet',
      defaultCustomReaction:
        'Giữa màn mưa dày đặc ngoài cửa kính, khoảng cách vô hình giữa hai người lặng lẽ thu hẹp lại — không còn là sếp và thư ký, mà là hai người đồng hành chuẩn bị bước vào hồng môn yến nhà họ Mặc.',
    },

    ch6_banquet_strike: {
      id: 'ch6_banquet_strike',
      chapter: 6,
      chapterTitle: 'Lưỡi dao giữa tiệc rượu',
      location: 'Đại sảnh biệt thự cổ nhà họ Mặc · Tối thứ Bảy',
      paragraphs: [
        'Tối thứ Bảy, biệt thự cổ nhà họ Mặc tọa lạc trên sườn đồi phía Tây sáng rực dưới dàn đèn pha lê hàng trăm bóng. Bạn khoác lên mình chiếc váy lụa đen cổ vuông cắt may sắc nét, mái tóc vấn thấp để lộ chiếc cổ thon gầy cùng đôi khuyên tai ngọc trai giản dị mà kiêu hãnh. Vừa sánh vai Mặc Cảnh Thâm bước vào đại sảnh dài trải thảm đỏ, hàng chục ánh mắt tò mò, dò xét và ganh ghét của họ hàng nhánh phụ lập tức đổ dồn về phía bạn.',
        'Ngồi ở vị trí sát bên tay trái bà nội Mặc, chú út Mặc Minh trong bộ vest xám đậm bật cười hào sảng, đứng dậy nâng ly rượu vang đỏ về phía hai người: “Chà, cuối cùng cũng được diện kiến cháu dâu tương lai! Nghe nói bác gái nhà cháu đang chờ lịch mổ tim ở chỗ phó giám đốc Trịnh Khải — bạn thân hơn chục năm của chú cả. Có chú ở đây, cháu cứ yên tâm, bác sĩ Trịnh nhất định sẽ ‘chăm sóc’ mẹ cháu thật đặc biệt.”',
        'Cả bàn tiệc dài hai mươi chỗ ngồi im bặt trong một tích tắc. Ngồi chếch phía đối diện, Bạch Nhược Hy khẽ nhấp rượu, ánh mắt ánh lên vẻ khoái trá độc địa: “Đúng đấy chị Vân Thư, vào cửa nhà họ Mặc phải biết điều một chút, đừng chỉ dựa vào một tờ giấy mà quên mất ai mới là người nắm mạch máu các mối quan hệ ở thành phố này.” Lời đe dọa trắng trợn được bọc trong lớp vỏ quan tâm ấy từng khiến bạn ở kiếp trước tái mặt, chỉ biết lúng túng cảm ơn rối rít.',
        'Hôm nay, bạn thậm chí không hề chớp mắt. Bạn thong thả đặt ly nước chanh mật ong xuống mặt bàn trải khăn trắng, mỉm cười vừa đủ lễ phép nhưng từng chữ cất lên lại trong trẻo, sắc bén như tiếng pha lê va chạm: “Cảm ơn chú út và cô Bạch đã bận tâm thái quá. Nhưng sáng qua giáo sư Lâm ở Bệnh viện Quốc tế đã trực tiếp tiếp nhận hồ sơ mẹ cháu rồi, không dám phiền đến bác sĩ Trịnh nữa.”',
        'Bạn cố tình ngừng lại đúng hai giây cho cả bàn tiệc nín thở, rồi mới nhã nhặn bồi thêm nhát dao chí mạng: “Với lại, cháu nghe tin thanh tra Sở Y tế đang rà soát lại lô thuốc chống đông máu mã KA-04 mà bác sĩ Trịnh nhập từ Công ty Dược phẩm Khải An hồi quý trước vì có dấu hiệu sai lệch hàm lượng hoạt chất. Chú út quen thân với ông ấy như vậy, cháu nghĩ chú nên nhắc ông ấy chuẩn bị sẵn hồ sơ giải trình hơn là lo cho bệnh nhân của viện khác.” Nụ cười hào sảng trên mặt Mặc Minh lập tức đông cứng như tượng sáp, bàn tay cầm ly rượu vang khẽ rung lên làm vài giọt rượu đỏ bắn ra khăn bàn trắng muốt.',
      ],
      briefParagraphs: [
        'Tại hồng môn yến nhà họ Mặc, chú út Mặc Minh nâng ly uy hiếp ngầm bằng cái tên bác sĩ Trịnh Khải, còn Bạch Nhược Hy hùa theo châm chọc xuất thân của bạn.',
        'Trước ánh nhìn của cả gia tộc, bạn điềm tĩnh thông báo mẹ đã chuyển sang giáo sư Lâm, đồng thời tung thẳng tin thanh tra Sở Y tế đang rà soát lô thuốc chống đông KA-04 của Công ty Khải An mà bác sĩ Trịnh nhập về.',
        'Nụ cười trên mặt Mặc Minh cứng đờ như tượng sáp, rượu đỏ sánh ra khăn bàn. Bà nội Mặc ngồi đầu bàn thoáng nhếch môi tán thưởng.',
      ],
      choices: [
        {
          id: 'c6s_stalk',
          text: 'Thấy Mặc Minh lập tức mượn cớ ra ngoài nghe điện thoại với sắc mặt tái mét, bạn xin phép rời bàn và lặng lẽ bám theo ra vườn sau',
          nextNodeId: 'ch7_garden_stalk',
          highlight: true,
          effects: { truth: 8, composure: 4, affection: 0 },
        },
        {
          id: 'c6s_grandma',
          text: 'Nhận thấy ánh mắt ra hiệu của bà nội Mặc, bạn theo bà bước vào trà thất riêng sau bữa tiệc để thương lượng thế cục gia tộc',
          nextNodeId: 'ch7_teahouse_grandma',
          effects: { composure: 5, truth: 5, affection: 2 },
        },
        {
          id: 'c6s_trap',
          text: 'Ở lại đại sảnh cạnh Cảnh Thâm khi trời đổ mưa bão làm tắc đường xuống núi, buộc cả hai phải nghỉ lại dãy phòng Tây đầy cạm bẫy của biệt thự cổ',
          nextNodeId: 'ch7_manor_trap',
          isPenaltyTrap: true,
          effects: { affection: 4, composure: -16, truth: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['bam theo', 'vuon sau', 'ghi am', 'mac minh', 'dien thoai'],
          response:
            'Bạn trao cho Mặc Cảnh Thâm một ánh nhìn ngắn gọn. Anh lập tức khẽ gật đầu, chủ động giữ chân Bạch Nhược Hy và đám họ hàng để mở đường cho bạn rời khỏi đại sảnh.',
          targetNodeId: 'ch7_garden_stalk',
          effects: { truth: 9, composure: 5 },
        },
        {
          keywords: ['ba noi', 'tra that', 'noi chuyen rieng'],
          response:
            'Bà nội Mặc khẽ gõ đầu gậy xuống sàn, ra hiệu cho quản gia mời bạn vào trà thất cổ yên tĩnh tách biệt khỏi tiếng ồn bữa tiệc.',
          targetNodeId: 'ch7_teahouse_grandma',
          effects: { composure: 7, truth: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_garden_stalk',
      defaultCustomReaction:
        'Đòn đánh phủ đầu của bạn đã phá vỡ hoàn toàn lớp mặt nạ điềm đạm của Mặc Minh. Nhìn ông ta vội vã rời bàn ăn, bạn biết cơ hội nắm thóp kẻ địch đang ở ngay trước mắt.',
    },

    ch6_banquet_duet: {
      id: 'ch6_banquet_duet',
      chapter: 6,
      chapterTitle: 'Cái nắm tay dưới gầm bàn',
      location: 'Đại sảnh biệt thự cổ nhà họ Mặc · Tối thứ Bảy',
      paragraphs: [
        'Bước vào đại sảnh nhà họ Mặc trong ánh đèn pha lê rực rỡ, bạn không còn là cô thư ký e dè thu mình sau lưng Mặc Cảnh Thâm như kiếp trước. Ngược lại, bước chân bạn vững vàng sánh ngang bên anh. Ngay khi hai người vừa ngồi xuống, chú út Mặc Minh đã cười khà khà mở màn công kích: “Cảnh Thâm đúng là bận trăm công nghìn việc, cưới vợ cũng chọn ngay thư ký riêng cho tiện điều hành. Chỉ sợ hội đồng cổ đông lại bàn tán rằng cháu vội ký đại một cuộc hôn nhân cho đủ điều kiện di chúc của ông cụ thôi.”',
        'Một vài trưởng lão nhánh phụ lập tức gật gù hùa theo, còn Bạch Nhược Hy ngồi cạnh Mặc Minh thì vờ thở dài đầy tiếc nuối: “Cháu cũng lo cho anh Cảnh Thâm lắm. Hôn nhân hào môn đâu chỉ có chuyện tình cảm, mà còn là môn đăng hộ đối và sự tin cậy của các đối tác bệnh viện, ngân hàng. Nghe nói mẹ chị Vân Thư còn đang nằm viện, liệu chị ấy có đủ thời gian quán xuyến chuyện nhà họ Mặc không?”',
        'Ngay dưới tấm khăn trải bàn bằng gấm trắng rủ dài, bạn bất ngờ cảm nhận những ngón tay ấm nóng của Mặc Cảnh Thâm trượt sang, đan chặt vào các kẽ ngón tay bạn. Một dòng điện nhẹ chạy qua sống lưng, nhưng đồng thời cũng truyền sang một sự ăn ý tuyệt đối không cần lời nói. Trước khi bạn kịp đáp, giọng nói trầm lạnh đầy áp lực của anh đã vang lên khắp đại sảnh: “Chú út lo xa quá rồi. Cháu cưới Vân Thư không phải để cô ấy làm quản gia hay bình hoa đi xã giao, mà vì trong tập đoàn này, cô ấy là người duy nhất đủ tỉnh táo nhìn ra sai số trong các bản báo cáo mua sắm thiết bị y tế.”',
        'Bạn lập tức tiếp lời mượt mà như đã tập dượt hàng trăm lần, khóe môi giữ nụ cười thanh nhã mà sắc sảo: “Còn về sức khỏe mẹ cháu, cảm ơn cô Bạch đã lo lắng. Giáo sư Lâm ở Bệnh viện Quốc tế đã tiếp nhận ca mổ nên cháu hoàn toàn có thời gian phụ giúp anh Cảnh Thâm rà soát lại mấy lô thuốc chống đông máu do Công ty Khải An cung cấp cho chuỗi bệnh viện liên kết của Mặc thị.”',
        'Cả đại sảnh bỗng lặng đi như tờ. Hai chữ “Khải An” vừa rơi khỏi môi bạn, nụ cười của Mặc Minh vụt tắt, ánh mắt ông ta lóe lên một tia hung ác hiếm thấy trước khi vội vàng che giấu. Ngồi ở vị trí chủ tọa, bà nội Mặc thong thả đặt đôi đũa ngà xuống, ánh mắt tinh tường nhìn đôi bàn tay đang nắm chặt nhau của hai bạn dưới mép khăn bàn rồi khẽ gật đầu hài lòng.',
      ],
      briefParagraphs: [
        'Tại tiệc gia tộc, Mặc Minh và Bạch Nhược Hy liên thủ công kích cuộc hôn nhân của bạn là vội vàng, không môn đăng hộ đối và nghi ngờ bạn chỉ vì tiền viện phí của mẹ.',
        'Dưới gầm bàn, Mặc Cảnh Thâm đan chặt ngón tay vào tay bạn. Cả hai tung hứng ăn ý từng câu: anh khẳng định giá trị năng lực của bạn, còn bạn bất ngờ nhắc thẳng tên Công ty Khải An và các lô thuốc chống đông máu.',
        'Mặc Minh biến sắc dữ dội trước mặt toàn bộ trưởng lão, còn bà nội Mặc nhìn hai bạn đầy tán thưởng.',
      ],
      choices: [
        {
          id: 'c6d_grandma',
          text: 'Nhận lời mời riêng của bà nội Mặc bước vào trà thất uống trà Phổ Nhĩ để tìm hiểu bí mật thật sự đằng sau di chúc của ông nội',
          nextNodeId: 'ch7_teahouse_grandma',
          highlight: true,
          effects: { truth: 6, composure: 4, affection: 2 },
        },
        {
          id: 'c6d_manor',
          text: 'Mưa bão bất ngờ làm ngập con dốc xuống núi; bạn đồng ý cùng Cảnh Thâm ở lại dãy phòng Tây đêm nay để xem Bạch Nhược Hy định giở trò gì',
          nextNodeId: 'ch7_manor_trap',
          isPenaltyTrap: true,
          effects: { affection: 4, composure: -16, truth: 2 },
        },
        {
          id: 'c6d_garden',
          text: 'Tranh thủ lúc tiệc tàn và Mặc Minh tức giận bước ra vườn sau gọi điện, bạn lặng lẽ lần theo để thu thập bằng chứng trực tiếp',
          nextNodeId: 'ch7_garden_stalk',
          effects: { truth: 8, composure: 4, affection: 0 },
        },
      ],
      customReactions: [
        {
          keywords: ['ba noi', 'tra that', 'di chuc', 'ong noi'],
          response:
            'Mặc Cảnh Thâm khẽ siết tay bạn một cái trước khi buông ra: “Bà nội đã muốn nói chuyện riêng nghĩa là bà đã đặt niềm tin vào em. Cứ thẳng thắn với bà.”',
          targetNodeId: 'ch7_teahouse_grandma',
          effects: { truth: 7, affection: 5 },
        },
        {
          keywords: ['o lai', 'bach nhuoc hy', 'bay', 'phong tay'],
          response:
            'Thấy ánh mắt hằn học của Bạch Nhược Hy khi quản gia báo đường xuống núi bị tắc vì mưa lớn, bạn biết đêm nay ở biệt thự cổ chắc chắn sẽ không yên bình.',
          targetNodeId: 'ch7_manor_trap',
          effects: { affection: 7, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_manor_trap',
      defaultCustomReaction:
        'Cơn mưa bão bất ngờ ập xuống sườn đồi khiến con đường rời khỏi biệt thự bị cây đổ chắn ngang — đêm ở lại nhà chính hóa ra lại là hiệp hai căng thẳng hơn cả bàn tiệc.',
    },

    ch6_banquet_whisper: {
      id: 'ch6_banquet_whisper',
      chapter: 6,
      chapterTitle: 'Rượu độc trong chén trà mời',
      location: 'Đại sảnh biệt thự cổ nhà họ Mặc · Tối thứ Bảy',
      paragraphs: [
        'Khác với sự kỳ vọng của mọi người về một màn đấu khẩu nảy lửa, bạn chọn bước vào đại sảnh nhà họ Mặc với dáng vẻ mềm mại, lễ phép và có phần ít lời. Trong bàn tiệc hôm nay không chỉ có chú út Mặc Minh và Bạch Nhược Hy, mà còn có một vị khách đặc biệt ngồi cuối bàn: chính là bác sĩ Trịnh Khải, được Mặc Minh mời tới với danh nghĩa “cố vấn y tế thân thiết của gia tộc”.',
        'Thấy bạn cúi đầu chào trưởng bối ngoan ngoãn, Bạch Nhược Hy lộ rõ vẻ khinh thường, cố tình rót đầy một chén trà lạnh đẩy qua trước mặt bạn: “Thư ký Diệp lần đầu dự tiệc lớn có vẻ hơi khớp nhỉ? Cũng phải thôi, làm quen với giấy tờ văn phòng đâu giống chuyện đối nhân xử thế trong hào môn. Hay là cô kính bác sĩ Trịnh một ly đi, dù sao sau này người nhà có đau ốm cũng phải nhờ vả chỗ quen biết của chú Mặc Minh.”',
        'Mặc Cảnh Thâm ngồi bên cạnh định lên tiếng ngắt lời, nhưng bạn khẽ chạm mũi giày vào gót giày anh ra hiệu cứ để mình xử lý. Bạn nâng chén trà bằng hai tay, ánh mắt trong veo như hoàn toàn vô hại nhìn về phía bác sĩ Trịnh Khải: “Cháu quả thật còn nhiều điều chưa hiểu về ngành dược. Sáng qua khi chuyển hồ sơ mẹ cháu sang viện Quốc tế, giáo sư Lâm có hỏi một câu mà cháu không biết trả lời sao — bác sĩ Trịnh là chuyên gia, bác giải đáp giúp cháu được không ạ?”',
        'Mắc bẫy sự ngây thơ giả tạo của bạn, bác sĩ Trịnh Khải vênh mặt cười tự đắc: “Cô cứ hỏi tự nhiên.” Bạn mỉm cười dịu dàng: “Giáo sư Lâm hỏi loại thuốc chống đông mã KA-04 dùng ở khoa Tim mạch quý trước nhập từ nhà máy nào ở châu Âu mà giá kê khai hải quan lại cao gấp bốn lần đơn giá đấu thầu, còn phiếu kiểm nghiệm lại đóng dấu của một công ty mới thành lập sáu tháng trước — tên là gì nhỉ… Khải An thì phải?”',
        'Tiếng đũa sứ va lạch cạch xuống đĩa làm cả bàn ăn giật mình. Bác sĩ Trịnh Khải sặc ngụm rượu vang, vội vàng thốt lên câu thanh minh đầy sơ hở: “Khải An là công ty phân phối ủy quyền hợp pháp, tất cả giấy phép nhập khẩu đều do phòng mua sắm Tập đoàn Mặc thị phê duyệt chứ tôi đâu tự ý—” Ông ta đột ngột cắn lưỡi im bặt khi nhận ra ánh mắt giết người của Mặc Minh phóng thẳng sang mình! Chỉ bằng một câu hỏi nhẹ tênh, bạn đã ép kẻ đồng lõa tự khai ra mắt xích nội bộ ngay trước mặt bà nội Mặc.',
      ],
      briefParagraphs: [
        'Giữ vẻ ngoài mềm mại vô hại để đánh lạc hướng, bạn cố tình đặt một câu hỏi tưởng như ngây ngô cho bác sĩ Trịnh Khải — vị khách đặc biệt Mặc Minh mời tới tiệc.',
        'Bạn hỏi về giá kê khai hải quan bất thường của lô thuốc chống đông KA-04 từ Công ty Khải An. Sập bẫy, bác sĩ Trịnh hoảng hốt buột miệng khai rằng toàn bộ giấy phép đều do phòng mua sắm Tập đoàn Mặc thị phê duyệt!',
        'Mặc Minh tức giận lườm Trịnh Khải đến tái mặt, còn bà nội Mặc khẽ gõ ngón tay xuống bàn, nhìn bạn bằng ánh mắt hoàn toàn khác hẳn.',
      ],
      choices: [
        {
          id: 'c6w_stalk',
          text: 'Thấy Mặc Minh lập tức kéo bác sĩ Trịnh Khải ra vườn sau mắng nhiếc, bạn khéo léo xin phép đi chỉnh trang rồi bám theo ghi âm',
          nextNodeId: 'ch7_garden_stalk',
          highlight: true,
          effects: { truth: 9, composure: 4, affection: 0 },
        },
        {
          id: 'c6w_grandma',
          text: 'Ở lại cùng bà nội Mặc vào trà thất khi bà muốn hỏi rõ vì sao bạn lại biết tường tận lỗ hổng của phòng mua sắm Mặc thị',
          nextNodeId: 'ch7_teahouse_grandma',
          effects: { composure: 5, truth: 6, affection: 1 },
        },
        {
          id: 'c6w_manor',
          text: 'Cơn mưa bão ập xuống khiến bạn và Cảnh Thâm phải ở lại nhà chính qua đêm — đối mặt với đòn trả đũa hèn hạ của Bạch Nhược Hy trong dãy phòng Tây',
          nextNodeId: 'ch7_manor_trap',
          isPenaltyTrap: true,
          effects: { affection: 4, composure: -16, truth: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['bam theo', 'vuon sau', 'trinh khai', 'mac minh', 'ghi am'],
          response:
            'Bác sĩ Trịnh Khải vừa lỡ lời, chắc chắn Mặc Minh sẽ phải dằn mặt ông ta ngay ngoài vườn sau. Bạn bật sẵn chế độ ghi âm trên điện thoại rồi lặng lẽ men theo hành lang gỗ.',
          targetNodeId: 'ch7_garden_stalk',
          effects: { truth: 9, composure: 6 },
        },
        {
          keywords: ['ba noi', 'tra that', 'thuong luong'],
          response:
            'Bà nội Mặc mỉm cười đầy ẩn ý, vẫy tay gọi bạn đi theo bà qua khung cửa vòm gỗ dẫn vào trà thất phía Đông.',
          targetNodeId: 'ch7_teahouse_grandma',
          effects: { composure: 7, truth: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_teahouse_grandma',
      defaultCustomReaction:
        'Màn mượn gió bẻ măng tinh tế của bạn lập tức lọt vào mắt xanh của bà nội Mặc — người nắm giữ quyền sinh sát tối cao trong dòng họ.',
    },

    ch7_garden_stalk: {
      id: 'ch7_garden_stalk',
      chapter: 7,
      chapterTitle: 'Bóng người sau giàn hoa giấy',
      location: 'Vườn sau biệt thự cổ · Đêm mưa lất phất',
      paragraphs: [
        'Mưa phùn lạnh buốt lất phất rơi qua giàn hoa giấy rậm rạp ở khu vườn phía sau biệt thự cổ. Bạn nép sát sau bức tường đá rêu phong, giữ nhịp thở cực khẽ trong khi chiếc điện thoại giấu trong lòng bàn tay đang chạy thanh sóng âm màu đỏ. Cách bạn chưa đầy năm mét, dưới mái hiên đình lục giác, bóng dáng Mặc Minh hiện lên lờ mờ trong ánh đèn vườn vàng vọt, giọng ông ta trầm đục đầy giận dữ khi nói vào điện thoại.',
        '“Lũ vô dụng! Ai bảo lão Trịnh vác cái mặt sang phòng bệnh gây sự với con ranh họ Diệp đó? Lô hàng số 04 đã ăn chặn gần bảy mươi tỷ từ quỹ nhập khẩu thiết bị y tế suốt hai năm nay, chỉ cần chờ qua đại hội cổ đông tháng tới hất cẳng thằng Cảnh Thâm xuống là mọi sổ sách đều được hợp thức hóa! Bây giờ lại để con thư ký đó đánh hơi thấy tên Khải An!”',
        'Tim bạn đập thình thịch trong lồng ngực. Bảy mươi tỷ! Không chỉ là một vụ gian lận thuốc lẻ tẻ — đó là cả một đường dây rút ruột công quỹ y tế khổng lồ để Mặc Minh mua chuộc cổ đông phe cánh hòng lật đổ Cảnh Thâm! Giọng Mặc Minh hạ thấp thêm một tông nữa, lạnh lẽo đến rợn người: “Bảo Bạch Nhược Hy chuẩn bị tung bản nháp hợp đồng hôn nhân đã chụp trộm lên báo đi. Đợi cổ phiếu Mặc thị rớt thảm, hội đồng quản trị sẽ tự tay ép Cảnh Thâm nhường ghế. Còn mẹ con nhà họ Diệp… cứ đợi ngày lên bàn mổ ở viện Quốc tế, người của ta bên đó vẫn còn một quân cờ chưa dùng.”',
        'Máu trong người bạn như đông cứng lại. Ngay cả trong Bệnh viện Quốc tế cũng có nội gián của Mặc Minh! Đúng giây phút bạn vô thức lùi nửa bước, gót giày cao gót khẽ chạm vào một cành cây khô phát ra tiếng “rắc” nhỏ xíu giữa đêm vắng. Ánh đèn pin chói lòa của vệ sĩ riêng nhà Mặc Minh lập tức quét thẳng về phía giàn hoa giấy: “Ai ở đó?!”',
        'Chưa kịp chạy thoát, một bàn tay mạnh mẽ từ trong bóng tối bỗng vòng qua eo kéo gọn bạn vào hốc tường đá phủ đầy dây thường xuân, đồng thời chiếc áo khoác vest rộng sẫm màu trùm lên che kín chiếc váy và mái tóc bạn. Hơi thở quen thuộc hòa quyện mùi gỗ tuyết tùng áp sát ngay đỉnh đầu bạn — là Mặc Cảnh Thâm! Tiếng bước chân vệ sĩ dừng ngay cách hai người chỉ một bức rèm lá, lồng ngực anh phập phồng sát bên tai bạn, vững chãi và nóng ấm đến mức làm cả nhịp tim bạn loạn hẳn đi. Khi ánh đèn pin cuối cùng quay đi, anh mới khẽ cúi xuống thì thầm sát vành tai bạn: “Diệp Vân Thư, em gan lớn hơn cả tôi tưởng đấy.”',
      ],
      briefParagraphs: [
        'Nấp sau giàn hoa giấy vườn sau, bạn ghi âm trọn vẹn cuộc gọi của Mặc Minh: ông ta thừa nhận biển thủ 70 tỷ qua lô thuốc số 04 của Khải An, sắp nhờ Bạch Nhược Hy tung hợp đồng hôn nhân giả lên truyền thông, và đáng sợ hơn — vẫn còn cài một nội gián ngay tại Bệnh viện Quốc tế!',
        'Tiếng cành khô vỡ dưới gót giày suýt làm bạn bị vệ sĩ phát hiện. Đúng khoảnh khắc ngàn cân treo sợi tóc, Mặc Cảnh Thâm từ bóng tối kéo bạn vào lòng, lấy áo vest che kín cả hai sau rèm dây leo.',
        'Ánh đèn pin rời đi, hơi thở ấm nóng của anh áp sát vành tai bạn giữa cơn mưa đêm: “Diệp Vân Thư, em gan lớn hơn cả tôi tưởng đấy.”',
      ],
      choices: [
        {
          id: 'c7g_audit',
          text: 'Giơ đoạn ghi âm vừa thu được cho anh xem, đề nghị rời khỏi biệt thự ngay lập tức để về penthouse giải mã toàn bộ dòng tiền 70 tỷ và truy lùng nội gián',
          nextNodeId: 'ch8_storm_audit',
          highlight: true,
          effects: { truth: 8, composure: 4, affection: 2 },
        },
        {
          id: 'c7g_close',
          text: 'Vẫn đứng yên trong vòng áo khoác của anh thêm vài giây để lắng nhịp tim đang run rẩy, khẽ nhắc anh về mối nguy Bạch Nhược Hy sắp tung lên báo',
          nextNodeId: 'ch8_storm_penthouse',
          isPenaltyTrap: true,
          effects: { affection: 6, truth: 2, composure: -18 },
        },
        {
          id: 'c7g_trap_back',
          text: 'Bình tĩnh vạch kế hoạch dùng chính thông tin vừa nghe được để kiểm tra lại toàn bộ danh sách điều dưỡng phụ trách phòng mẹ ở viện Quốc tế ngay đêm nay',
          nextNodeId: 'ch8_storm_audit',
          effects: { composure: 5, truth: 7, affection: 0 },
        },
      ],
      customReactions: [
        {
          keywords: ['ghi am', 'noi gian', '70 ty', 'benh vien', 'kiem tra'],
          response:
            'Nghe tới chi tiết có nội gián ngay tại Bệnh viện Quốc tế, ánh mắt Mặc Cảnh Thâm lạnh xuống đáng sợ. Anh lập tức nhắn mã khẩn cho đội an ninh riêng phong tỏa danh sách ra vào tầng năm bệnh viện.',
          targetNodeId: 'ch8_storm_audit',
          effects: { truth: 9, composure: 6 },
        },
        {
          keywords: ['om', 'ao khoac', 'lo lang', 'cam on', 'ben canh'],
          response:
            'Cảm nhận vai bạn hơi run vì mưa lạnh và nỗi sợ mất mẹ, Mặc Cảnh Thâm siết nhẹ vòng tay thêm một chút trước khi cõng bạn tránh khỏi con đường đá trơn để ra xe.',
          targetNodeId: 'ch8_storm_penthouse',
          effects: { affection: 9, truth: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_storm_audit',
      defaultCustomReaction:
        'Có được đoạn ghi âm chấn động và phát hiện âm mưu nội gián, hai bạn lập tức rời khỏi nhà chính trong đêm bão để quay về penthouse đối chiếu toàn bộ sơ đồ tài chính.',
    },

    ch7_teahouse_grandma: {
      id: 'ch7_teahouse_grandma',
      chapter: 7,
      chapterTitle: 'Trà thất đêm sương',
      location: 'Trà thất cổ phía Đông · Biệt thự nhà họ Mặc',
      paragraphs: [
        'Trà thất nằm tách biệt bên hồ sen cuối vườn, ấm áp mùi gỗ đàn hương và làn khói trắng mỏng manh bốc lên từ ấm trà tử sa. Bà nội Mặc không cần người hầu đứng cạnh; bà tự tay rót hai chén trà Phổ Nhĩ nâu đỏ sánh mượt rồi đẩy một chén về phía bạn. Ngoài khung cửa gỗ chạm hoa văn cổ, tiếng mưa bắt đầu nặng hạt dần, gõ nhịp lên những tàu lá chuối sau hiên.',
        '“Ngồi đi, cô Diệp,” bà nội Mặc thong thả nhấp một ngụm trà, ánh mắt sắc bén nhưng không còn vẻ bức người như buổi chiều ở tầng ba mươi tám. “Cả bàn tiệc hôm nay, ngoài cháu trai ta ra, chỉ có cháu nhìn thẳng vào Mặc Minh mà không chớp mắt. Nói thật cho ta nghe — cháu biết gì về bản di chúc năm xưa của ông nội Cảnh Thâm?”',
        'Bạn đón chén trà ấm áp áp vào lòng bàn tay, thành thật lắc đầu: “Cháu chỉ biết theo di chúc, anh Cảnh Thâm phải kết hôn trước tuổi ba mươi mới được thừa kế trọn vẹn quyền biểu quyết cổ phần chi phối.” Bà nội Mặc đặt hai quân cờ vây — một đen, một trắng — xuống mặt bàn gỗ mun, khẽ thở dài một tiếng trầm nặng.',
        '“Người ngoài ai cũng tưởng ông cụ lẩm cẩm ép cháu trai cưới vợ. Kỳ thực không phải,” giọng bà trầm xuống, mở ra bí mật ẩn sâu nhất của gia tộc. “Trước khi mất, ông cụ đã nghi ngờ Mặc Minh cấu kết với bên ngoài rút ruột mảng y tế, nhưng chưa có bằng chứng. Nếu để Cảnh Thâm đơn độc nắm quyền mà không có gia đình ràng buộc, phe Mặc Minh sẽ dễ dàng ép nó cưới Bạch Nhược Hy để nhà họ Bạch thâu tóm luôn cổ phần. Ông cụ cài điều khoản hôn nhân chính là để ép Cảnh Thâm phải tự chọn một người ngoài vòng kiểm soát của Mặc Minh làm hậu phương.”',
        'Tim bạn khẽ rung lên. Hóa ra ngay từ đầu, việc Mặc Cảnh Thâm chọn bạn — một cô thư ký không quyền thế nhưng thẳng tính và tuyệt đối không thuộc phe phái nào — vốn đã là nước cờ bảo vệ cả tập đoàn lẫn chính anh! Bà nội Mặc nhìn sâu vào mắt bạn: “Ta biết hợp đồng hai năm của hai đứa là thật, cũng biết Bạch Nhược Hy đang rình rập chụp lấy sơ hở đó để phá nát danh tiếng Cảnh Thâm. Cô Diệp, nếu sóng gió truyền thông ập xuống nay mai, cháu sẽ ôm tiền bảo toàn cho mẹ rồi rút lui — hay đủ bản lĩnh đứng ngang hàng cùng nó lật ngửa bàn cờ này?”',
      ],
      briefParagraphs: [
        'Trong trà thất cổ, bà nội Mặc tiết lộ sự thật về di chúc của ông nội: điều khoản kết hôn không phải ép cưới, mà là lá chắn để Cảnh Thâm không bị phe Mặc Minh ép liên hôn với nhà họ Bạch hòng thâu tóm cổ phần.',
        'Bà thừa nhận đã biết bản hợp đồng hai năm và cảnh báo Bạch Nhược Hy đang chuẩn bị đòn đánh truyền thông cực độc.',
        'Đặt hai quân cờ trắng đen xuống bàn, bà nội thẳng thắn thử thách bạn: khi bão ập tới, bạn sẽ rút lui an toàn hay đủ bản lĩnh đứng cùng Cảnh Thâm lật ngửa bàn cờ?',
      ],
      choices: [
        {
          id: 'c7t_promise',
          text: 'Đặt quân cờ trắng lên vị trí trung tâm, nhìn thẳng vào bà nội: “Cháu nợ anh ấy một lời hứa công bằng, và cháu cũng có món nợ sinh tử phải tính sổ với Mặc Minh”',
          nextNodeId: 'ch8_storm_penthouse',
          highlight: true,
          effects: { composure: 4, truth: 6, affection: 4 },
        },
        {
          id: 'c7t_bargain',
          text: 'Thẳng thắn đề nghị bà nội hỗ trợ quyền truy cập kho dữ liệu kiểm toán nội bộ của Mặc thị — đổi lại, bạn cam kết sẽ không để Bạch Nhược Hy đụng được vào một sợi tóc của tập đoàn',
          nextNodeId: 'ch8_storm_audit',
          isPenaltyTrap: true,
          effects: { truth: 7, composure: 4, affection: -16 },
        },
        {
          id: 'c7t_honest',
          text: 'Thừa nhận ban đầu mình chỉ muốn cứu mẹ, nhưng sau những gì chứng kiến, bạn không muốn nhìn Mặc Cảnh Thâm phải cô độc chống chọi thêm lần nữa',
          nextNodeId: 'ch8_storm_penthouse',
          effects: { affection: 8, composure: 0, truth: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['kiem toan', 'du lieu', 'bang chung', 'ho tro', 'quyen'],
          response:
            'Bà nội Mặc bật cười hài lòng, rút từ ống tay áo một chiếc thẻ khóa mã hóa màu đồng đặt vào tay bạn: “Đây là chìa khóa kho lưu trữ kiểm toán độc lập của ông cụ. Cầm lấy mà dùng.”',
          targetNodeId: 'ch8_storm_audit',
          effects: { truth: 9, composure: 7 },
        },
        {
          keywords: ['khong bo roi', 'dung canh', 'tin tuong', 'cung anh'],
          response:
            'Ánh mắt sắc lạnh của bà nội dịu đi hẳn. “Cảnh Thâm từ nhỏ đã quen một mình chịu trận. Có người nói được câu đó vì nó, ta yên tâm giao lại nửa ván cờ này cho cháu.”',
          targetNodeId: 'ch8_storm_penthouse',
          effects: { affection: 8, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_storm_penthouse',
      defaultCustomReaction:
        'Rời khỏi trà thất với sự công nhận ngầm của bà nội Mặc, bạn cùng Mặc Cảnh Thâm quay về penthouse giữa đêm bão sắp đổ bộ — sẵn sàng mở ra toàn bộ hồ sơ mật.',
    },

    ch7_manor_trap: {
      id: 'ch7_manor_trap',
      chapter: 7,
      chapterTitle: 'Đêm mưa ở lại nhà chính',
      location: 'Dãy phòng Tây · Biệt thự cổ nhà họ Mặc',
      paragraphs: [
        'Cơn mưa bão tháng Mười một bất ngờ giật mạnh làm đổ một cây xà cừ lớn chắn ngang con dốc độc đạo rời khỏi sườn đồi. Quản gia kính cẩn báo đội cứu hộ phải sáng mai mới dọn xong đường, nên bạn và Mặc Cảnh Thâm buộc phải nghỉ lại dãy phòng Tây của biệt thự cổ. Bên ngoài, sấm chớp chốc chốc lại rạch ngang bầu trời đen kịt, hắt ánh sáng trắng bệch lên những bức tường gỗ cổ kính.',
        'Mười một giờ đêm, khi Mặc Cảnh Thâm đang đứng ngoài hành lang nghe cuộc gọi khẩn từ giám đốc tài chính, một cô hầu gái lạ mặt gõ cửa mang vào hai ly sữa nóng nói là do phu nhân nhánh phụ dặn gửi để hai người dễ ngủ. Vừa chạm tay vào thành ly thủy tinh, bạn chợt khựng lại: ngoài mùi sữa ấm, lẫn bên trong có một mùi thảo mộc hơi chát cực kỳ quen thuộc — thuốc an thần liều nhẹ! Và ngay ngoài góc cầu thang gỗ, bóng dáng Bạch Nhược Hy thấp thoáng sau rèm nhung với chiếc điện thoại giơ sẵn trên tay.',
        'Bạn lập tức hiểu ra màn kịch rẻ tiền nhưng hiểm độc của cô ta: chỉ cần bạn ngủ mê mệt sau khi uống ly sữa này, Bạch Nhược Hy sẽ bày ra cảnh tượng bạn thất lễ hoặc lén lục soát phòng khách phụ — thậm chí đánh cắp điện thoại và bản sao hợp đồng trong túi xách bạn để tung lên mạng! Thật đáng tiếc cho cô ta, kiếp trước bạn đã quá quen với những thủ đoạn bẩn thỉu sau lưng hào môn.',
        'Bạn mỉm cười rất nhạt, nhận lấy khay sữa rồi thản nhiên đổ sạch ly sữa có thuốc vào chậu cây cảnh ngoài ban công, thay vào đó là nước lọc ấm. Mười lăm phút sau, khi tiếng chốt cửa phòng khách phụ khẽ lách cách xoay mở trong bóng tối và Bạch Nhược Hy rón rén bước vào định lục chiếc cặp tài liệu trên bàn, đèn chùm trên trần nhà bỗng đồng loạt bật sáng trưng!',
        'Bạch Nhược Hy giật nảy mình, chiếc điện thoại trên tay suýt rơi xuống sàn. Ngồi ngay trên chiếc ghế bành bọc da đối diện cửa ra vào là Mặc Cảnh Thâm — hoàn toàn tỉnh táo, ánh mắt lạnh lẽo như lưỡi dao kề cổ — còn bạn đứng tựa khung cửa, tay cầm chính chiếc ly sữa còn đọng cặn thuốc trắng dưới đáy. “Cô Bạch nửa đêm không ngủ lại sang phòng vợ chồng tôi tìm gì thế?” giọng bạn thong thả mà sắc lạnh. “Hay là cô muốn tôi gọi quản gia lên lấy mẫu nước trong chậu cây ngoài kia đi xét nghiệm cùng với bảo vệ?” Mặt Bạch Nhược Hy trắng bệch, lần đầu tiên lộ rõ vẻ hoảng loạn mất kiểm soát trước ánh mắt ghê tởm của Mặc Cảnh Thâm.',
      ],
      briefParagraphs: [
        'Mưa bão làm tắc đường xuống núi khiến bạn và Cảnh Thâm phải ở lại nhà chính. Nửa đêm, Bạch Nhược Hy giở trò pha thuốc an thần vào sữa nóng rồi lẻn vào phòng định đánh cắp tài liệu hợp đồng.',
        'Sớm phát hiện mùi lạ, bạn tương kế tựu kế cùng Mặc Cảnh Thâm bật đèn bắt quả tang cô ta ngay tại trận với đầy đủ vật chứng trên tay.',
        'Bị vạch mặt giữa đêm, Bạch Nhược Hy hoảng loạn bỏ chạy dưới ánh nhìn băng giá của Cảnh Thâm — nhưng bạn biết cô ta sẽ càng điên cuồng phản công vào sáng mai.',
      ],
      choices: [
        {
          id: 'c7m_comfort',
          text: 'Đóng cửa khóa chặt lại sau khi đuổi Bạch Nhược Hy đi, pha hai tách trà nóng ngồi cạnh Cảnh Thâm chờ đường thông để cùng phân tích nước cờ tiếp theo của cô ta',
          nextNodeId: 'ch8_storm_penthouse',
          highlight: true,
          effects: { affection: 7, composure: 0, truth: 3 },
        },
        {
          id: 'c7m_trace',
          text: 'Chụp lại bức ảnh dấu vết ly sữa cùng đoạn camera hành lang vừa xin quản gia trích xuất, gửi ngay về hệ thống dữ liệu tại penthouse để khóa đường lui của phe Mặc Minh',
          nextNodeId: 'ch8_storm_audit',
          effects: { truth: 7, composure: 5, affection: 0 },
        },
        {
          id: 'c7m_ask',
          text: 'Nhìn vết căng thẳng nơi chân mày anh, khẽ hỏi thẳng vì sao Bạch Nhược Hy lại biết chính xác mình và anh ký hợp đồng hai năm',
          nextNodeId: 'ch8_storm_penthouse',
          effects: { truth: 6, affection: 5, composure: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['camera', 'xet nghiem', 'bang chung', 'luu lai', 'mac minh'],
          response:
            '“Cô ta làm thế chứng tỏ Mặc Minh đang rất sốt ruột,” Mặc Cảnh Thâm trầm giọng nói khi lưu đoạn trích xuất camera vào máy tính bảng. “Họ sợ chúng ta tìm ra dòng tiền của Khải An trước ngày họp cổ đông.”',
          targetNodeId: 'ch8_storm_audit',
          effects: { truth: 8, composure: 7 },
        },
        {
          keywords: ['tra', 'ngoi canh', 'lo lang', 'ngu', 'hoi tham'],
          response:
            'Căng thẳng tan bớt, Mặc Cảnh Thâm khẽ vén lọn tóc mai rơi xuống má bạn — một cử chỉ dịu dàng tự nhiên đến mức chính anh cũng thoáng sững người vài giây.',
          targetNodeId: 'ch8_storm_penthouse',
          effects: { affection: 9, composure: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_storm_penthouse',
      defaultCustomReaction:
        'Ngay khi con dốc được dọn thông lúc rạng sáng, hai bạn quay về penthouse giữa cơn bão đang lên tới đỉnh điểm — nơi toàn bộ bí mật tài chính lẫn ranh giới trái tim sắp bị phơi bày.',
    },

    ch8_storm_penthouse: {
      id: 'ch8_storm_penthouse',
      chapter: 8,
      chapterTitle: 'Đêm bão ngoài khung kính',
      location: 'Phòng khách tầng áp mái · 11 giờ đêm',
      paragraphs: [
        'Bão cuối thu đổ bộ vào thành phố mang theo gió rít từng cơn đập ầm ầm lên khung kính sát trần tầng bốn mươi hai. Hệ thống điện lưới khu ven sông bất ngờ chớp tắt rồi chuyển sang nguồn dự phòng, khiến cả căn penthouse rộng lớn chìm vào ánh sáng vàng dịu duy nhất tỏa ra từ hai chiếc đèn bàn đặt thấp. Trên tấm thảm len xám trải rộng giữa phòng khách không có rượu vang hay nến thơm tân hôn, mà ngập tràn bản in sơ đồ cổ phần Mặc thị, sao kê ngân hàng và bảng đối chiếu lô hàng của Công ty Dược phẩm Khải An.',
        'Bạn ngồi bệt trên thảm cạnh bàn trà thấp, mái tóc buộc hờ bằng chiếc kẹp càng cua, đôi mắt chăm chú lướt dọc những cột số liệu dày đặc. Chợt, ngón tay bạn dừng khựng lại trên một dòng chữ tiếng Anh nhỏ xíu ở phụ lục kiểm định thuốc chống đông máu: “Lô KA-04 — tá dược ổn định thay thế bằng hợp chất giá rẻ nhóm B, tỷ lệ gây xuất huyết nội tạng chậm sau bảy ngày hậu phẫu tăng gấp sáu lần ở bệnh nhân suy tim.”',
        'Một cơn lạnh buốt chạy dọc xương sống. Đúng rồi! Chính là cái tên hoạt chất chết người ấy — thứ đã âm thầm rút cạn sự sống của mẹ bạn đúng bảy ngày sau ca mổ tim ở kiếp trước, trong khi bệnh viện chỉ ghi một dòng vô cảm “biến chứng tự nhiên”! Bạn đặt ngón tay lên mặt giấy, bất giác run lên bần bật dù trong phòng có máy sưởi. “Họ cố tình đổi tá dược để ăn chênh lệch gần bốn trăm phần trăm giá nhập khẩu… và bác sĩ Trịnh Khải biết rõ điều đó,” giọng bạn khàn đi, mang theo nỗi đau nghẹn ứ từ một kiếp người.',
        'Mặc Cảnh Thâm dừng gõ trên bàn phím laptop. Anh nhìn chằm chằm vào vị trí ngón tay bạn đang chỉ, rồi ngước lên quan sát gương mặt tái nhợt vì xúc động của bạn. “Diệp Vân Thư, ngay cả tổ kiểm toán độc lập của tôi cũng mới chỉ nghi ngờ Khải An kê khống giá — chưa ai tìm ra chính xác sự gian lận nằm ở nhóm tá dược hậu phẫu bảy ngày,” anh nói rất khẽ, nhưng trong giọng không hề có một tia nghi kỵ nào. Trái lại, thấy vai bạn run nhẹ giữa tiếng sấm rền ngoài kính, anh đứng dậy cởi chiếc áo khoác len mỏng khoác lên vai bạn, rồi ngồi xuống ngay bên cạnh.',
        'Khoảng cách giữa hai người bỗng thu hẹp lại chỉ còn một hơi thở. Ánh đèn vàng hắt lên hàng mi dài và đôi mắt đen sâu thẳm của anh, nơi lớp băng lạnh lẽo suốt ba năm qua đã tan chảy hoàn toàn để lộ một nỗi xót xa chân thành đến thắt tim. Đầu ngón tay ấm nóng của anh khẽ chạm vào mu bàn tay đang lạnh ngắt của bạn, bao bọc lấy nó thật dịu dàng: “Tôi không hỏi làm sao em biết chuyện đó. Tôi chỉ hứa với em một điều: những kẻ đã chạm vào thuốc cứu mạng người bệnh — và bất kỳ ai dám đụng tới mẹ em — tôi sẽ bắt chúng trả giá đến đồng cuối cùng.” Ngay khoảnh khắc ánh mắt hai người khóa chặt lấy nhau, ranh giới vô hình của bản hợp đồng hai năm bỗng trở nên mong manh hơn bao giờ hết.',
      ],
      briefParagraphs: [
        'Giữa đêm bão cắt điện chỉ còn ánh đèn vàng dự phòng, bạn và Mặc Cảnh Thâm trải đầy sơ đồ tài chính và hồ sơ dược phẩm Khải An trên sàn penthouse.',
        'Bạn chỉ chính xác hoạt chất tá dược gian lận trong lô thuốc KA-04 gây xuất huyết chậm bảy ngày sau mổ — đúng nguyên nhân cướp đi mẹ bạn ở kiếp trước — khiến đầu ngón tay bất giác run rẩy.',
        'Không hỏi vì sao bạn biết, Mặc Cảnh Thâm khoác áo lên vai bạn, nắm lấy bàn tay lạnh ngắt của bạn ở khoảng cách chỉ còn một hơi thở, thề sẽ bắt kẻ thủ ác trả giá. Ranh giới của bản hợp đồng dần tan biến.',
      ],
      choices: [
        {
          id: 'c8p_lean',
          text: 'Không rút tay về, nhìn thẳng vào mắt anh và khẽ hỏi: “Mặc Cảnh Thâm, Điều khoản số bảy năm ấy… bây giờ với anh còn có ý nghĩa gì nữa không?”',
          nextNodeId: 'ch9_media_scandal',
          isPenaltyTrap: true,
          effects: { affection: 6, truth: 2, composure: -18 },
        },
        {
          id: 'c8p_focus',
          text: 'Siết nhẹ tay anh để cảm ơn rồi lập tức mở laptop chụp lại phụ lục tá dược, gửi bản mã hóa cho giáo sư Lâm và đội luật sư đề phòng biến cố sáng mai',
          nextNodeId: 'ch9_media_scandal',
          effects: { composure: 5, truth: 7, affection: 0 },
        },
        {
          id: 'c8p_warn',
          text: 'Hít sâu giữ tỉnh táo, cảnh báo anh rằng phe Mặc Minh và Bạch Nhược Hy chắc chắn sẽ đánh vào điểm yếu lớn nhất của chúng ta trước: bản hợp đồng hôn nhân',
          nextNodeId: 'ch9_media_scandal',
          effects: { composure: 4, truth: 6, affection: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['dieu khoan', 'yeu', 'cam xuc', 'trai tim', 'nam tay'],
          response:
            'Ánh mắt anh tối sâu lại như sắp muốn nói điều gì đó đã kìm nén suốt nhiều năm, nhưng ngay lúc môi anh khẽ hé, tiếng sấm nổ rền bên ngoài lại kéo cả hai trở về thực tại đầy giông bão phía trước.',
          targetNodeId: 'ch9_media_scandal',
          effects: { affection: 8, truth: 3 },
        },
        {
          keywords: ['bang chung', 'luat su', 'giao su lam', 'hop dong', 'bach nhuoc hy'],
          response:
            'Cảnh Thâm gật đầu đầy ăn ý, lập tức sao lưu toàn bộ tài liệu sang máy chủ độc lập. “Nếu họ muốn đánh bằng dư luận vào sáng mai, chúng ta phải có sẵn thuốc giải độc.”',
          targetNodeId: 'ch9_media_scandal',
          effects: { composure: 7, truth: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_media_scandal',
      defaultCustomReaction:
        'Đêm bão trôi qua trong sự ăn ý lặng lẽ đến lạ thường — nhưng không ai ngờ rằng ngay khi mặt trời vừa ló rạng, cơn bão thật sự trên thương trường mới chính thức giáng xuống.',
    },

    ch8_storm_audit: {
      id: 'ch8_storm_audit',
      chapter: 8,
      chapterTitle: 'Bản đồ dòng tiền đen',
      location: 'Thư phòng penthouse · Rạng sáng mưa bão',
      paragraphs: [
        'Mưa bão gào rít ngoài khung cửa kính dày ba lớp, còn trong thư phòng tầng áp mái lại sáng rực ánh sáng xanh trắng từ hai màn hình máy tính nối tiếp nhau. Bạn và Mặc Cảnh Thâm đã thức trắng suốt bốn tiếng đồng hồ để đối chiếu sổ cái kiểm toán nội bộ với lịch sử chuyển khoản vòng vèo qua ba công ty bình phong của chú út Mặc Minh. Cà phê đen đã nguội ngắt trong hai chiếc cốc sứ, nhưng đầu óc bạn lại tỉnh táo sắc bén chưa từng thấy.',
        '“Nhìn cột chiết khấu quý ba này đi!” bạn bất ngờ reo khẽ, kéo chuột phóng to bảng kê khai thuế giá trị gia tăng của Công ty Dược phẩm Khải An. “Mặc Minh rất cáo già khi dùng ba công ty trung gian ở nước ngoài để rửa bảy mươi tỷ tiền chênh lệch từ lô thuốc chống đông KA-04. Nhưng ông ta lại bỏ sót một chi tiết kế toán nhỏ: hóa đơn vận chuyển lạnh cho lô thuốc cuối cùng được ký duyệt bởi chính thư ký phòng mua sắm thuộc nhóm của ông ta — trùng khớp ngày giờ với chữ ký nhận hàng tại kho dược Bệnh viện Tim mạch của bác sĩ Trịnh Khải!”',
        'Mặc Cảnh Thâm cúi người ghé sát bên vai bạn để nhìn rõ đường dẫn dữ liệu trên màn hình. Hơi ấm từ người anh lan sang thật gần, mùi gỗ tuyết tùng dịu nhẹ hòa lẫn hương cà phê thoang thoảng làm bạn chợt khựng nhịp thở một giây. Khi anh xoay nhẹ ghế để bạn khỏi mỏi cổ, ánh mắt anh dừng lại trên góc bàn — nơi có một xấp giấy nhớ viết tay đã hơi ngả màu được anh kẹp gọn trong bìa nhựa trong suốt.',
        'Bạn ngỡ ngàng nhận ra đó toàn là những tờ giấy nhớ bạn từng dán lên cốc cà phê hoặc bìa hồ sơ cho anh suốt hai năm làm thư ký: “Mặc tổng nhớ ăn trưa trước 13h, đau dạ dày đừng đổ lỗi cho thư ký”, “Họp xong uống nước ấm, trời sắp trở lạnh rồi”. Hóa ra vị CEO lúc nào cũng nhíu mày chê bạn lắm lời kia lại chưa từng vứt đi một mẩu giấy nhỏ nào của bạn!',
        'Bắt gặp ánh mắt kinh ngạc của bạn, Mặc Cảnh Thâm khẽ ho một tiếng che giấu vẻ lúng túng hiếm hoi, nhưng thay vì giấu xấp giấy đi, anh lại nhìn thẳng vào bạn với ánh nhìn sâu thẳm chưa từng có: “Diệp Vân Thư, em cứ nghĩ tôi ký hợp đồng hai năm chỉ để đối phó với di chúc ông nội sao? Nếu chỉ cần một cái tên trên giấy, ngoài kia có hàng trăm thiên kim sẵn sàng ký mà không đòi thêm Điều khoản số bảy hay số tám. Tôi chọn em… vì chỉ khi đứng cạnh em, tôi mới không cảm thấy mình đang đánh trận một mình.”',
      ],
      briefParagraphs: [
        'Thức trắng đêm bão trong thư phòng, bạn và Cảnh Thâm lần ra lỗ hổng chí mạng trong chuỗi rửa tiền 70 tỷ của Mặc Minh: hóa đơn vận chuyển lạnh nối thẳng phòng mua sắm Mặc thị với chữ ký nhận thuốc KA-04 của bác sĩ Trịnh Khải.',
        'Ngay góc bàn làm việc, bạn tình cờ thấy anh cất giữ cẩn thận toàn bộ những tờ giấy nhớ nhắc ăn trưa, uống nước ấm bạn từng viết cho anh suốt hai năm qua.',
        'Cảnh Thâm nhìn sâu vào mắt bạn, lần đầu thổ lộ: anh không chọn bạn chỉ vì di chúc, mà vì chỉ khi có bạn bên cạnh, anh mới không còn đơn độc giữa thương trường khốc liệt.',
      ],
      choices: [
        {
          id: 'c8a_file_first',
          text: 'Đè nén nhịp tim đang rung mạnh, nhanh chóng sao lưu toàn bộ chuỗi hóa đơn sang hai ổ cứng bảo mật và lên phương án ứng phó nếu Mặc Minh đánh đòn dư luận',
          nextNodeId: 'ch9_media_scandal',
          effects: { composure: 5, truth: 7, affection: 0 },
        },
        {
          id: 'c8a_touch',
          text: 'Chạm nhẹ vào xấp giấy nhớ cũ, mỉm cười thật dịu dàng với anh: “Vậy từ nay về sau, bất kể là thương trường hay giông bão, chúng ta cùng đánh trận”',
          nextNodeId: 'ch9_media_scandal',
          isPenaltyTrap: true,
          effects: { affection: 6, truth: 2, composure: -18 },
        },
        {
          id: 'c8a_pharmacy',
          text: 'Phân tích thêm rằng sổ sách mới chỉ là bằng chứng gián tiếp — nếu muốn khóa chết đường sống của Trịnh Khải, phải lấy được tận tay một ống mẫu thuốc lô KA-04 còn niêm phong',
          nextNodeId: 'ch9_media_scandal',
          effects: { truth: 8, composure: 5, affection: 0 },
        },
      ],
      customReactions: [
        {
          keywords: ['giay nho', 'cam dong', 'cung anh', 'khong co doc', 'yeu'],
          response:
            'Khóe môi Mặc Cảnh Thâm cong lên một nụ cười rất khẽ nhưng ấm áp đến mức xua tan cả tiếng gió bão ngoài khung kính.',
          targetNodeId: 'ch9_media_scandal',
          effects: { affection: 9, composure: 3 },
        },
        {
          keywords: ['mau thuoc', 'hoa don', 'kiem toan', 'sao luu', 'khoa chet'],
          response:
            '“Tư duy của em sắc bén hơn cả trưởng phòng pháp chế của tôi,” Cảnh Thâm trầm giọng khen ngợi, lập tức đánh dấu đỏ vị trí kho dược Bệnh viện Tim mạch trên màn hình.',
          targetNodeId: 'ch9_media_scandal',
          effects: { truth: 9, composure: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_media_scandal',
      defaultCustomReaction:
        'Bằng chứng tài chính đã dần thành hình, nhưng khi đồng hồ vừa điểm sáu giờ sáng, hàng chục cuộc gọi khẩn từ phòng truyền thông Mặc thị bất ngờ dội tới như bom nổ.',
    },

    ch9_media_scandal: {
      id: 'ch9_media_scandal',
      chapter: 9,
      chapterTitle: 'Bão truyền thông rạng sáng',
      location: 'Phòng họp chiến lược tầng 38 · Tập đoàn Mặc thị',
      paragraphs: [
        'Bảy giờ sáng, cơn bão ngoài trời vừa tan thì một trận cuồng phong truyền thông kinh hoàng hơn gấp trăm lần đã ập xuống toàn bộ Tập đoàn Mặc thị. Trên màn hình lớn giữa phòng họp chiến lược tầng ba mươi tám, hàng loạt trang tin tài chính và mạng xã hội đồng loạt đẩy lên tiêu đề đỏ rực: “CHẤN ĐỘNG: CEO MẶC CẢNH THÂM KÝ HỢP ĐỒNG CƯỚI GIẢ THƯ KÝ RIÊNG ĐỂ GIAN LẬN DI CHÚC THỪA KẾ?” Kèm theo bài viết là bức ảnh chụp mờ nhưng sắc nét một góc trang đầu bản nháp hợp đồng hôn nhân — rõ ràng đã bị cắt ghép khéo léo từ bản thảo cũ để giấu đi phần bảo vệ y tế và tô đậm con số tiền viện phí khổng lồ.',
        'Chưa đầy ba mươi phút sau khi sàn chứng khoán mở cửa, cổ phiếu Tập đoàn Mặc thị lập tức lao dốc hơn sáu phần trăm, thổi bay hàng nghìn tỷ đồng vốn hóa. Ngoài sảnh lớn tầng trệt, hàng chục phóng viên cầm micro và máy ảnh vây kín cửa kính. Người giật dây không cần đoán cũng biết: tài khoản ẩn danh tung ảnh đầu tiên có liên kết trực tiếp với công ty truyền thông của gia đình Bạch Nhược Hy!',
        '“Mặc tổng, tình hình cực kỳ xấu!” Giám đốc Quan hệ công chúng mồ hôi túa đầy trán, tay run run đặt tờ thông báo vừa nhận xuống bàn. “Phó Chủ tịch Mặc Minh vừa liên kết với bốn cổ đông lớn gửi văn bản triệu tập cuộc họp Hội đồng Quản trị bất thường vào chiều nay để bỏ phiếu đình chỉ chức vụ của ngài vì ‘vi phạm đạo đức quản trị và lừa dối cổ đông’. Chưa hết — ông ta còn gây sức ép đòi đóng băng ngay quỹ tài trợ y tế của Mặc thị tại Bệnh viện Quốc tế, nhằm cản trở ê-kíp của giáo sư Lâm trước ca mổ ngày kia của bác gái!”',
        'Một đòn đánh liên hoàn tàn độc đến nghẹt thở! Mặc Minh không chỉ muốn hất cẳng Mặc Cảnh Thâm khỏi ghế Chủ tịch, mà còn muốn dồn bạn vào đường cùng bằng chính sinh mạng mẹ bạn và bêu riếu danh dự bạn trước cả thành phố. Cả phòng họp nặng nề như sắp nổ tung, vài quản lý cấp cao đã bắt đầu liếc nhìn bạn với ánh mắt đầy trách móc pha lẫn nghi ngại.',
        'Giữa vòng vây áp lực nghẹt thở ấy, Mặc Cảnh Thâm vẫn đứng thẳng tắp bên đầu bàn họp, ánh mắt lạnh sắc như băng nhưng lại quay sang nhìn bạn trước tiên. Anh không hề trách móc, cũng không lộ chút hoảng loạn nào, chỉ trầm giọng hỏi một câu đầy tin tưởng trước mặt tất cả ban lãnh đạo: “Họ vừa đánh cả ba mặt trận cùng lúc: truyền thông, hội đồng quản trị và kho chứng cứ y tế. Diệp Vân Thư — với tư cách người đứng chung chiến tuyến với tôi, em muốn chúng ta bẻ gãy mũi nhọn nào trước?”',
      ],
      briefParagraphs: [
        'Rạng sáng, Bạch Nhược Hy tung ảnh cắt ghép trang đầu bản nháp hợp đồng hôn nhân lên hàng loạt trang báo tài chính với cáo buộc Cảnh Thâm cưới giả thư ký để chiếm quyền thừa kế. Cổ phiếu Mặc thị lập tức rơi tự do 6%.',
        'Mặc Minh thừa cơ triệu tập họp Hội đồng Quản trị bất thường trong chiều nay để bãi nhiệm Cảnh Thâm, đồng thời đe dọa phong tỏa quỹ tài trợ Bệnh viện Quốc tế ngay trước ngày mổ của mẹ bạn.',
        'Giữa cơn bão ba mặt trận bủa vây, Mặc Cảnh Thâm quay sang nhìn bạn bằng ánh mắt tin cậy tuyệt đối, hỏi bạn muốn phản công vào tử huyệt nào trước.',
      ],
      choices: [
        {
          id: 'c9_press',
          text: 'Mở họp báo khẩn ngay tại sảnh Mặc thị: cùng anh bước ra trước ống kính, vạch trần ảnh cắt ghép của Bạch Nhược Hy và công bố Quỹ Minh Bạch Y Tế để xoay ngược dư luận',
          nextNodeId: 'ch10_press_counter',
          highlight: true,
          effects: { affection: 6, composure: 3, truth: 3 },
        },
        {
          id: 'c9_boardroom',
          text: 'Xông thẳng vào phòng họp Hội đồng Quản trị cùng giấy ủy quyền của bà nội Mặc, tung sơ đồ dòng tiền Khải An phá vỡ liên minh cổ đông của Mặc Minh ngay tại bàn họp',
          nextNodeId: 'ch10_boardroom_war',
          effects: { composure: 6, truth: 6, affection: 1 },
        },
        {
          id: 'c9_pharmacy',
          text: 'Để Cảnh Thâm kìm chân hội đồng quản trị, còn bạn âm thầm phối hợp với cộng sự của giáo sư Lâm đột nhập kho lưu trữ dược Bệnh viện Tim mạch lấy mẫu thuốc KA-04 trước khi bị tiêu hủy',
          nextNodeId: 'ch10_pharmacy_heist',
          isPenaltyTrap: true,
          effects: { truth: 8, composure: -14, affection: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['hop bao', 'truyen thong', 'phong vien', 'bach nhuoc hy', 'du luan'],
          response:
            '“Muốn dập tin đồn thì không bao giờ được trốn sau cánh cửa kính,” bạn nói dứt khoát. Mặc Cảnh Thâm gật đầu ngay lập tức, lệnh cho bảo vệ mở cửa sảnh đón toàn bộ báo giới.',
          targetNodeId: 'ch10_press_counter',
          effects: { composure: 7, affection: 7 },
        },
        {
          keywords: ['co dong', 'hoi dong', 'mac minh', 'phong hop', 'ba noi'],
          response:
            'Bạn cầm tập sơ đồ dòng tiền 70 tỷ lên, ánh mắt sắc lạnh: “Ông ta muốn họp cổ đông để bãi nhiệm anh? Vậy chúng ta hãy biến cuộc họp đó thành phiên tòa cho chính ông ta.”',
          targetNodeId: 'ch10_boardroom_war',
          effects: { composure: 8, truth: 7 },
        },
        {
          keywords: ['kho duoc', 'mau thuoc', 'ka-04', 'benh vien', 'len vao'],
          response:
            'Mặc Cảnh Thâm thoáng nhíu mày lo cho sự an toàn của bạn, nhưng hiểu rõ đó là vật chứng chí mạng duy nhất khóa miệng Trịnh Khải. Anh lập tức điều hai vệ sĩ tinh nhuệ nhất đi yểm trợ bạn từ xa.',
          targetNodeId: 'ch10_pharmacy_heist',
          effects: { truth: 10, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_press_counter',
      defaultCustomReaction:
        'Không chấp nhận ngồi yên chịu đòn, bạn và Mặc Cảnh Thâm lập tức phát động cuộc phản công chớp nhoáng ngay giữa tâm bão dư luận.',
    },

    ch10_press_counter: {
      id: 'ch10_press_counter',
      chapter: 10,
      chapterTitle: 'Đòn phản công trước ống kính',
      location: 'Đại sảnh Tập đoàn Mặc thị · Họp báo khẩn',
      paragraphs: [
        'Mười giờ sáng, cánh cửa kính đại sảnh Tập đoàn Mặc thị mở toang trong tiếng đèn flash máy ảnh nháy liên hồi như bão sét. Thay vì trốn tránh như dự tính của Bạch Nhược Hy, bạn trong bộ vest trắng thanh lịch sánh vai bên Mặc Cảnh Thâm bước thẳng lên bục phát biểu. Dưới hàng ghế phóng viên chật kín, hàng chục câu hỏi sắc nhọn lập tức bắn tới: “Cô Diệp, có phải cô chấp nhận làm vợ hợp đồng hai năm chỉ để đổi tiền mổ tim cho mẹ không? Mặc tổng, ông giải thích thế nào về tờ giấy bị rò rỉ sáng nay?”',
        'Mặc Cảnh Thâm không vội thanh minh mà cầm lấy micro, bàn tay kia vẫn đặt vững vàng trên chiếc ghế cạnh bạn. Giọng anh trầm vang, lạnh tĩnh và đầy sức nặng áp đảo cả hội trường ồn ào: “Trước hết, tôi và Diệp Vân Thư đã đăng ký kết hôn hợp pháp tại Sở Tư pháp. Thứ hai, bức ảnh lan truyền sáng nay là tài liệu bị đánh cắp và chỉnh sửa ác ý nhằm cắt bỏ hoàn toàn ngữ cảnh — đội ngũ kỹ thuật của chúng tôi đã truy xuất được dữ liệu gốc xuất phát từ máy chủ truyền thông của Tập đoàn nhà họ Bạch.”',
        'Cả hội trường ồ lên kinh ngạc khi trên màn hình LED khổng lồ phía sau hiện rõ biểu đồ siêu dữ liệu và dấu vết chỉnh sửa Photoshop của bức ảnh, kèm cả đoạn trích xuất camera đêm mưa tại biệt thự cổ cho thấy Bạch Nhược Hy lén lút lẻn vào phòng khách phụ! Tiếp ngay nhịp sóng ấy, bạn bước lên nửa bước, ánh mắt bình tĩnh nhìn thẳng vào ống kính đang phát trực tiếp cho hàng triệu khán giả.',
        '“Tờ giấy mọi người thấy một góc bị cắt xén thực chất là phụ lục thỏa thuận tài sản tiền hôn nhân và Điều khoản bảo hộ y tế độc lập,” giọng bạn trong trẻo, đanh thép mà đầy sức thuyết phục. “Tôi yêu cầu đưa điều khoản đó vào vì tôi đang cùng chồng mình rà soát dấu hiệu gian lận chất lượng thuốc chống đông máu tại chuỗi cung ứng y tế có liên quan tới một số cá nhân nội bộ. Nhân hôm nay, vợ chồng tôi chính thức công bố trích mười phần trăm cổ tức cá nhân của Mặc tổng thành lập Quỹ Kiểm Định Minh Bạch Dược Phẩm — chịu sự giám sát công khai của Sở Y tế và báo giới!”',
        'Trong vòng chưa đầy hai mươi phút, làn sóng dư luận đảo chiều ngoạn mục như thủy triều đổi hướng. Từ khóa bôi nhọ bị đẩy tụt xuống đáy, thay vào đó là làn sóng phẫn nộ nhắm thẳng vào Bạch Nhược Hy vì hành vi xâm phạm đời tư và câu hỏi chấn động về đường dây gian lận thuốc y tế. Trên bảng điện tử sàn chứng khoán, mã cổ phiếu Mặc thị không chỉ ngừng rơi mà bật xanh trở lại trong tiếng vỗ tay rần rần. Đứng bên cánh gà sau buổi họp báo, Mặc Cảnh Thâm khẽ thở hắt ra, ánh mắt rực sáng niềm tự hào lẫn dịu dàng nhìn bạn: “Vân Thư, hôm nay em tỏa sáng hơn tất cả những gì họ từng tưởng tượng.”',
      ],
      briefParagraphs: [
        'Bạn và Mặc Cảnh Thâm mở họp báo khẩn, không trốn tránh mà trình chiếu thẳng bằng chứng siêu dữ liệu cho thấy Bạch Nhược Hy cắt ghép ảnh hợp đồng và đột nhập phòng riêng trái phép.',
        'Bạn thẳng thắn đứng trước ống kính công bố bản thỏa thuận y tế độc lập và Quỹ Kiểm Định Minh Bạch Dược Phẩm do hai vợ chồng khởi xướng, hé lộ cuộc điều tra gian lận thuốc chống đông máu.',
        'Dư luận lập tức đảo chiều ngoạn mục, cổ phiếu Mặc thị bật xanh trở lại, còn kế hoạch bôi nhọ của Bạch Nhược Hy phản tác dụng hoàn toàn.',
      ],
      choices: [
        {
          id: 'c10p_truth',
          text: 'Nhân đà dư luận đang ủng hộ, lập tức chuyển toàn bộ hồ sơ dòng tiền Khải An cho Thanh tra kinh tế rồi tối nay cùng anh về penthouse chuẩn bị cho ngày mai mổ của mẹ',
          nextNodeId: 'ch11_balcony_truth',
          highlight: true,
          effects: { truth: 7, affection: 4, composure: 3 },
        },
        {
          id: 'c10p_vow',
          text: 'Nắm chặt bàn tay còn hơi lạnh của anh sau cánh gà, khẽ bảo tối nay trước ngày mẹ lên bàn mổ, bạn muốn anh nói thật hết những điều anh vẫn luôn giấu kín',
          nextNodeId: 'ch11_rain_vow',
          effects: { affection: 8, composure: -1, truth: 3 },
        },
        {
          id: 'c10p_guard',
          text: 'Dặn đội an ninh tăng gấp đôi lớp bảo vệ ở Bệnh viện Quốc tế vì bạn hiểu rõ khi bị dồn đến chân tường, Mặc Minh chắc chắn sẽ làm liều trong đêm nay',
          nextNodeId: 'ch11_balcony_truth',
          effects: { composure: 5, truth: 6, affection: 0 },
        },
      ],
      customReactions: [
        {
          keywords: ['noi that', 'bi mat', 'ly hon', 'yeu', 'om'],
          response:
            'Mặc Cảnh Thâm nhìn sâu vào mắt bạn rồi khẽ gật đầu: “Tối nay về nhà, em muốn hỏi bất cứ chuyện gì, tôi cũng sẽ không giấu em nữa.”',
          targetNodeId: 'ch11_rain_vow',
          effects: { affection: 8, truth: 4 },
        },
        {
          keywords: ['thanh tra', 'benh vien', 'an ninh', 'mac minh', 'bao ve'],
          response:
            'Cảnh Thâm lập tức ra lệnh tăng cường vệ sĩ túc trực cả hai đầu hành lang tầng năm Bệnh viện Quốc tế, không để bất kỳ kẻ khả nghi nào lọt qua.',
          targetNodeId: 'ch11_balcony_truth',
          effects: { composure: 8, truth: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_balcony_truth',
      defaultCustomReaction:
        'Cơn bão truyền thông tạm thời bị đẩy lùi, nhưng đêm trước ca phẫu thuật của mẹ lại mang theo sự tĩnh lặng đầy bất an — và cả lời thú nhận mà bạn đã chờ đợi suốt hai kiếp người.',
    },

    ch10_boardroom_war: {
      id: 'ch10_boardroom_war',
      chapter: 10,
      chapterTitle: 'Chiến trường phòng họp cổ đông',
      location: 'Phòng họp Hội đồng Quản trị tầng 40 · Tập đoàn Mặc thị',
      paragraphs: [
        'Hai giờ chiều, phòng họp Hội đồng Quản trị tầng bốn mươi phủ kín một bầu không khí đặc quánh như thuốc súng. Mười hai vị cổ đông lớn ngồi quanh chiếc bàn bầu dục bằng gỗ gụ, trên tay ai nấy đều cầm bản in bài báo bôi nhọ cuộc hôn nhân của Cảnh Thâm. Ở phía đối diện, Mặc Minh nở nụ cười thắng thế, gõ nhẹ cán bút lên mặt bàn: “Cảnh Thâm à, cổ phiếu rớt thảm vì bê bối hôn nhân giả của cháu. Hội đồng không thể giao tập đoàn cho một Chủ tịch gian dối để qua mặt di chúc được. Theo điều lệ, chú đề nghị bỏ phiếu tạm đình chỉ quyền điều hành của cháu ngay bây giờ!”',
        'Bốn vị cổ đông phe Mặc Minh lập tức giơ tay hưởng ứng. Nhưng trước khi thư ký kịp ghi biên bản, cánh cửa phòng họp bật mở. Bạn bước vào trong bộ vest đen cắt may sắc sảo, không đi với tư cách “thư ký bị đồn cưới giả”, mà đặt thẳng lên giữa bàn họp một văn bản có con dấu đỏ tươi và chữ ký của bà nội Mặc: giấy ủy quyền đại diện toàn bộ ba mươi lăm phần trăm cổ phần gia tộc kiêm quyền giám sát kiểm toán đặc biệt!',
        'Sắc mặt Mặc Minh lập tức tối sầm: “Diệp Vân Thư! Cô lấy tư cách gì bước vào phòng họp cổ đông cấp cao?!” Bạn ung dung kéo ghế ngồi ngay bên cạnh Mặc Cảnh Thâm, bật chiếc điều khiển máy chiếu kết nối với màn hình lớn sau lưng. “Tôi bước vào đây với tư cách người đại diện hợp pháp của cổ đông lớn nhất nhà họ Mặc — và để hỏi các vị một câu trước khi bỏ phiếu: các vị muốn bãi nhiệm người đang bảo vệ tài sản Mặc thị, hay muốn tìm hiểu xem bảy mươi tỷ công quỹ mảng y tế của chính các vị đã chảy vào túi ai?”',
        'Từng trang sao kê ngân hàng, hợp đồng ma qua ba công ty bình phong và hóa đơn vận chuyển lạnh nối thẳng phòng mua sắm dưới quyền Mặc Minh tới Công ty Dược phẩm Khải An lần lượt hiện lên rõ mồn một trên màn hình lớn. Những tiếng xì xào kinh hãi lập tức bùng nổ quanh bàn họp! Hai vị cổ đông trung lập giận dữ đập bàn quay sang chất vấn Mặc Minh, còn hai cổ đông vốn theo phe ông ta vội vàng rụt tay lại như chạm phải than hồng.',
        'Mặc Minh đứng bật dậy, khuôn mặt vốn đạo mạo giờ vặn vẹo giận dữ đến méo mó, gầm lên rằng toàn bộ số liệu là vu khống rồi đùng đùng bỏ ra khỏi phòng họp khi phiếu bãi nhiệm thảm bại hoàn toàn. Khi các cổ đông lục tục đứng dậy xin lỗi và rút lui, căn phòng rộng lớn chỉ còn lại hai người. Mặc Cảnh Thâm nhìn bạn, ánh mắt lấp lánh một ngọn lửa ấm áp khó kìm nén: “Hôm nay bà nội giao cổ phần cho em quả không nhìn lầm người. Nhưng chú út đã bị dồn vào chân tường rồi — đêm nay chúng ta phải tuyệt đối cảnh giác.”',
      ],
      briefParagraphs: [
        'Giữa cuộc họp cổ đông bất thường khi Mặc Minh sắp bỏ phiếu bãi nhiệm Cảnh Thâm, bạn bước vào với giấy ủy quyền 35% cổ phần từ bà nội Mặc, khiến cả hội trường sững sờ.',
        'Bạn trình chiếu thẳng chuỗi sao kê 70 tỷ công quỹ bị rút ruột và hợp đồng ma của Công ty Khải An, khiến liên minh cổ đông của Mặc Minh lập tức tan rã ngay tại bàn họp.',
        'Đòn lật kèo giúp Cảnh Thâm giữ vững ghế Chủ tịch, nhưng sự cuồng nộ của Mặc Minh khi bỏ khỏi phòng báo hiệu ông ta sắp tung ra canh bạc liều mạng cuối cùng.',
      ],
      choices: [
        {
          id: 'c10b_vow',
          text: 'Ngồi lại cạnh anh trong phòng họp yên tĩnh vài phút, chia sẻ cảm giác hồi hộp trước ca mổ sáng mai và lắng nghe điều anh muốn trao cho bạn đêm nay',
          nextNodeId: 'ch11_rain_vow',
          highlight: true,
          effects: { affection: 7, composure: 0, truth: 3 },
        },
        {
          id: 'c10b_balcony',
          text: 'Lập tức niêm phong biên bản cuộc họp chuyển cho Thanh tra kinh tế, tối đó trở về ban công penthouse đối thoại thẳng thắn với anh về bí mật tờ đơn ly hôn',
          nextNodeId: 'ch11_balcony_truth',
          effects: { truth: 7, composure: 4, affection: 2 },
        },
        {
          id: 'c10b_security',
          text: 'Gọi điện cho giáo sư Lâm kiểm tra toàn bộ quy trình bảo quản thuốc trước ca mổ của mẹ, thắt chặt vòng vây không cho Mặc Minh bất cứ kẽ hở nào',
          nextNodeId: 'ch11_rain_vow',
          isPenaltyTrap: true,
          effects: { composure: 4, truth: 5, affection: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['ly hon', 'bi mat', 'ban cong', 'hoi thang', 'thanh tra'],
          response:
            'Cảnh Thâm giúp bạn thu gọn tài liệu kiểm toán vào cặp da. “Tối nay xong việc bệnh viện, chúng ta nói chuyện thật rõ ràng — tôi không muốn giữa hai ta còn bất kỳ bóng ma nào nữa.”',
          targetNodeId: 'ch11_balcony_truth',
          effects: { truth: 8, affection: 6 },
        },
        {
          keywords: ['benh vien', 'giao su lam', 'an toan', 'o ben', 'cam on'],
          response:
            'Anh khẽ siết lấy vai bạn, ánh mắt kiên định: “Mẹ em sẽ an toàn. Tôi đã chuẩn bị xong đường lui và lá chắn vững chắc nhất cho hai mẹ con em rồi.”',
          targetNodeId: 'ch11_rain_vow',
          effects: { affection: 8, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_rain_vow',
      defaultCustomReaction:
        'Giành thắng lợi vang dội trên bàn họp cổ đông, hai bạn bước vào đêm cuối cùng trước ca phẫu thuật tim của mẹ với sự tin tưởng và gắn kết sâu sắc hơn bao giờ hết.',
    },

    ch10_pharmacy_heist: {
      id: 'ch10_pharmacy_heist',
      chapter: 10,
      chapterTitle: 'Mẫu thuốc đối chứng lúc nửa đêm',
      location: 'Kho lưu trữ dược phẩm tầng hầm · Bệnh viện Tim mạch',
      paragraphs: [
        'Tám giờ tối, trong khi Mặc Cảnh Thâm đích thân ngồi trấn giữ cuộc họp cổ đông bất thường để thu hút toàn bộ sự chú ý của Mặc Minh, bạn mặc chiếc áo khoác tối màu đi cùng bác sĩ trẻ Minh Quân — học trò tin cậy nhất của giáo sư Lâm — men theo cầu thang nội bộ xuống tầng hầm B2 của Bệnh viện Tim mạch. Thông tin tình báo vừa báo về cực kỳ khẩn cấp: bác sĩ Trịnh Khải đã ký lệnh nội bộ yêu cầu tiêu hủy toàn bộ số ống thuốc chống đông mã KA-04 còn tồn kho ngay trong đêm nay dưới danh nghĩa “thuốc cận hạn”.',
        'Hành lang tầng hầm lạnh lẽo, ánh đèn neon nhấp nháy phát ra tiếng rè rè khẽ khàng. Nhờ thẻ ra vào tạm thời từ nhóm kiểm định y tế của giáo sư Lâm, cánh cửa thép kho lưu trữ lạnh bật mở với tiếng “tách” khô khốc. Hơi lạnh từ hệ thống điều hòa bảo quản phả thẳng vào mặt khiến bạn rùng mình. Dọc các kệ inox dài hun hút, bạn lướt đèn pin điện thoại cực nhanh qua từng mã thùng cho tới khi bắt gặp hai thùng xốp có dán tem đỏ hủy bỏ: “LÔ KA-04 — KHẢI AN PHARMA”.',
        'Tim bạn đập dồn dập khi mở nắp thùng xốp: bên trong vẫn còn nguyên sáu lọ thủy tinh nhỏ chứa dung dịch trong suốt, tem niêm phong nhà sản xuất chưa hề bóc! Bạn nhanh tay lấy hai lọ cất vào hộp bảo quản lạnh chuyên dụng kèm biên bản chụp ảnh có dấu thời gian. Đúng lúc ấy, ngoài hành lang vang lên tiếng bước chân nặng nề cùng giọng nói hốt hoảng của bác sĩ Trịnh Khải: “Nhanh lên! Chất hết mấy thùng KA-04 lên xe rác y tế trước mười giờ, ông Mặc Minh dặn không được để sót một vỏ lọ nào!”',
        'Ánh đèn hành lang bật sáng loáng qua khe cửa! Không còn đường lùi ra cửa chính, bạn lập tức ra hiệu cho bác sĩ Minh Quân đẩy nhẹ cánh cửa lối thoát hiểm hẹp thông lên khu bãi đỗ xe cấp cứu. Tiếng ổ khóa cửa kho lách cách vang lên ngay sau lưng hai người khi cánh cửa thoát hiểm vừa kịp khép lại trong gang tấc. Vừa chạy ra đến bóng tối ngoài sân sau bệnh viện, chiếc sedan đen quen thuộc đã lặng lẽ tấp sát lề đường, cửa kính hạ xuống để lộ gương mặt căng thẳng đến cực độ của Mặc Cảnh Thâm — anh đã bỏ dở tiệc sau họp cổ đông để tự mình lao tới đón bạn.',
        'Bạn nhảy lên ghế phụ, giơ chiếc hộp bảo quản lạnh chứa hai lọ thuốc niêm phong lên trước ánh đèn taplo mờ ảo, hơi thở vẫn còn dốc vì chạy nhưng khóe môi nở nụ cười rực rỡ như vừa chiến thắng tử thần. Mặc Cảnh Thâm không nói lời nào, đột ngột vươn tay kéo nhẹ bạn vào lòng trong hai giây ngắn ngủi, giọng khàn đặc vì nỗi sợ mất bạn vừa mới tan đi: “Lần sau cấm em một mình liều mạng như thế nữa… Nhưng Diệp Vân Thư, có thứ này trong tay, cả Mặc Minh lẫn Trịnh Khải hết đường sống rồi.”',
      ],
      briefParagraphs: [
        'Trong khi Cảnh Thâm cầm chân Mặc Minh tại cuộc họp cổ đông, bạn phối hợp với cộng sự của giáo sư Lâm lẻn vào kho dược tầng hầm Bệnh viện Tim mạch trước khi bác sĩ Trịnh Khải kịp tiêu hủy lô thuốc KA-04.',
        'Bạn thu được hai lọ thuốc còn nguyên tem niêm phong làm vật chứng thép, thoát ra lối thoát hiểm trong gang tấc ngay khi Trịnh Khải bước vào kho.',
        'Ngoài sân sau, Mặc Cảnh Thâm đã tự lái xe tới đón từ bao giờ. Ôm gọn bạn vào lòng hai giây đầy căng thẳng, anh khàn giọng dặn cấm bạn liều mạng nữa — và khẳng định kẻ thù đã hết đường sống.',
      ],
      choices: [
        {
          id: 'c10h_balcony',
          text: 'Giao ngay hai lọ thuốc cho đội kiểm định độc lập của Sở Y tế ngay đêm nay, rồi trở về ban công penthouse hỏi anh sự thật cuối cùng về nỗi đau kiếp trước',
          nextNodeId: 'ch11_balcony_truth',
          highlight: true,
          effects: { truth: 7, affection: 4, composure: 3 },
        },
        {
          id: 'c10h_vow',
          text: 'Dựa đầu lên vai anh một lát trên đường về cho lắng nhịp tim, cảm nhận rõ ràng người đàn ông này đang bảo vệ mình bằng cả sinh mạng',
          nextNodeId: 'ch11_rain_vow',
          effects: { affection: 8, truth: 3, composure: -1 },
        },
        {
          id: 'c10h_lockdown',
          text: 'Lập tức dùng vật chứng vừa thu được đề nghị thanh tra y tế bố trí người mai phục sẵn tại Bệnh viện Quốc tế đề phòng nội gián ra tay trước giờ mổ sáng mai',
          nextNodeId: 'ch11_balcony_truth',
          isPenaltyTrap: true,
          effects: { composure: 4, truth: 6, affection: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['kiem dinh', 'so y te', 'noi gian', 'mai phuc', 'ban cong'],
          response:
            'Cảnh Thâm gật đầu ngay lập tức, chuyển hộp mẫu niêm phong cho đặc phái viên Sở Y tế đang chờ sẵn rồi đưa bạn thẳng về penthouse nghỉ ngơi trước rạng sáng.',
          targetNodeId: 'ch11_balcony_truth',
          effects: { truth: 9, composure: 7 },
        },
        {
          keywords: ['om', 'tua vai', 'lo lang', 'cam on', 'thuong'],
          response:
            'Bàn tay anh rời cần số khẽ nắm chặt lấy tay bạn suốt quãng đường về nhà — như muốn chắc chắn rằng bạn thực sự vẫn đang bình an ngay bên cạnh anh.',
          targetNodeId: 'ch11_rain_vow',
          effects: { affection: 9, truth: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_balcony_truth',
      defaultCustomReaction:
        'Vật chứng thép đã nằm gọn trong tay cơ quan kiểm định, nhưng đêm nay trước ca phẫu thuật của mẹ, vẫn còn một nút thắt lớn nhất trong trái tim bạn cần được tháo gỡ.',
    },

    ch11_balcony_truth: {
      id: 'ch11_balcony_truth',
      chapter: 11,
      chapterTitle: 'Sự thật sau tờ đơn ly hôn',
      location: 'Ban công tầng áp mái · 1 giờ sáng',
      paragraphs: [
        'Một giờ sáng, thành phố dưới chân tòa nhà bốn mươi hai tầng chìm trong màn sương đêm loãng và hàng vạn ánh đèn vàng lấp lánh như biển sao ngủ quên. Chỉ còn năm tiếng nữa là mẹ bạn bước vào phòng phẫu thuật tại Bệnh viện Quốc tế. Không thể chợp mắt, bạn khoác chiếc áo len mỏng bước ra ban công lộng gió — và thấy Mặc Cảnh Thâm cũng đang đứng đó tựa tay lên lan can kính, giữa hai ngón tay cầm một điếu thuốc chưa hề châm lửa.',
        'Nghe tiếng cửa kính trượt mở, anh quay lại, lập tức cất điếu thuốc đi rồi bước tới kéo cổ áo khoác lên che gió cho bạn. Cử chỉ quá đỗi dịu dàng ấy bất chợt chạm trúng vào vết thương sâu kín nhất mà bạn mang theo từ kiếp trước. Nỗi ám ảnh về tờ đơn ly hôn lạnh ngắt đặt trên bàn ăn hai năm sau bỗng trỗi dậy, khiến cổ họng bạn nghẹn đắng.',
        '“Mặc Cảnh Thâm,” bạn nhìn ra khoảng không đen thẫm phía xa, giọng nhỏ đến mức tưởng như sắp tan vào gió đêm, “giả sử một ngày nào đó… không có báo trước, không có giải thích, liệu anh có đặt một tờ đơn ly hôn đã ký sẵn lên bàn rồi lạnh lùng đẩy tôi ra khỏi cuộc đời anh không?”',
        'Không gian trên ban công đột ngột lặng ngắt. Mặc Cảnh Thâm đứng im rất lâu, ánh đèn từ dưới phố hắt lên đường hàm sắc cạnh của anh một vẻ cô độc và cay đắng đến xé lòng. Khi anh mở lời, từng chữ rơi ra đều nặng như chì: “Nếu có một ngày tôi buộc phải ký vào tờ đơn ly hôn không một lời giải thích và đẩy em đi thật xa… thì trên đời này chỉ tồn tại một lý do duy nhất. Đó là khi tôi phát hiện mình không còn đủ sức chặn lại đòn thù của kẻ địch nhà họ Mặc, rằng ở lại mang họ Mặc bên cạnh tôi sẽ khiến em và bác gái phải chết. Tôi sẽ cắt đứt mọi ràng buộc pháp lý, biến em thành người xa lạ, chấp nhận để em hận tôi suốt đời — miễn là kẻ thù buông tha cho hai mẹ con em.”',
        'Một cơn chấn động dữ dội chạy dọc sống lưng bạn, làm hai bàn tay bạn bất giác siết chặt lấy lan can lạnh buốt. Mảnh ghép cuối cùng — mảnh ghép đau đớn và khó hiểu nhất của kiếp trước — rốt cuộc đã rơi xuống đúng vị trí! Năm xưa, đúng ngày bản hợp đồng hết hạn, anh đặt tờ đơn ly hôn lên bàn không phải vì hết tình, càng không phải vì máu lạnh tàn nhẫn! Mà vì kiếp trước anh chiến đấu một mình trong bóng tối, khi phát hiện Mặc Minh đã nhắm vào ca mổ của mẹ bạn, anh tuyệt vọng ký đơn ly hôn để cắt đứt liên hệ hòng đổi lấy đường sống cho mẹ con bạn — chỉ tiếc là bàn tay độc ác của Mặc Minh và bác sĩ Trịnh Khải đã đi trước anh một bước! Nước mắt bạn bỗng trào ra nóng hổi, nhòe cả ánh đèn thành phố trước mặt.',
      ],
      briefParagraphs: [
        'Một giờ sáng ngoài ban công trước ngày mẹ phẫu thuật, bạn khẽ hỏi liệu anh có bao giờ đặt một tờ đơn ly hôn không lời giải thích lên bàn để đẩy bạn đi hay không.',
        'Mặc Cảnh Thâm im lặng rất lâu rồi đáp từng chữ nặng như chì: lý do duy nhất khiến anh có thể làm vậy là khi kẻ thù nhắm vào người bên cạnh anh — anh thà cắt đứt ràng buộc để bạn hận anh cả đời, miễn là đổi được bình an cho bạn và mẹ.',
        'Mảnh ghép cuối cùng của kiếp trước vỡ òa trong nước mắt! Năm xưa anh ly hôn để bảo vệ bạn, chỉ tiếc là đã chậm một bước trước âm mưu của Mặc Minh và Trịnh Khải.',
      ],
      choices: [
        {
          id: 'c11b_embrace',
          text: 'Bước thẳng tới nắm lấy vạt áo anh, ngước đôi mắt đỏ hoe dặn từng chữ: “Kiếp này cấm anh tự quyết định thay tôi nữa! Có bão thì hai đứa cùng nhau gánh”',
          nextNodeId: 'ch12_hospital_crisis',
          isPenaltyTrap: true,
          effects: { affection: 6, truth: 4, composure: -18 },
        },
        {
          id: 'c11b_steel',
          text: 'Lau khô giọt nước mắt nơi khóe mi, nắm chặt tay anh kéo vào trong: “Chúng ta đã không còn ở thế yếu nữa. Rạng sáng nay hãy cùng nhau bắt gọn con chuột nội gián ở tầng năm”',
          nextNodeId: 'ch12_hospital_crisis',
          effects: { composure: 5, truth: 7, affection: 2 },
        },
        {
          id: 'c11b_confess',
          text: 'Khẽ tựa trán vào ngực anh nghe nhịp tim đập mạnh dưới lớp áo sơ mi: “Cảm ơn anh vì đã từng cố bảo vệ chúng tôi… lần này đến lượt tôi đứng cạnh bảo vệ anh”',
          nextNodeId: 'ch12_hospital_crisis',
          effects: { affection: 7, truth: 4, composure: 1 },
        },
      ],
      customReactions: [
        {
          keywords: ['dung tu quyet', 'cung nhau', 'om', 'khoc', 'xin loi', 'yeu'],
          response:
            'Mặc Cảnh Thâm sững người khi thấy nước mắt bạn rơi, lập tức ôm trọn lấy bạn vào lồng ngực ấm nóng, bàn tay dịu dàng vuốt nhẹ mái tóc bạn như dỗ dành báu vật quý giá nhất trần đời.',
          targetNodeId: 'ch12_hospital_crisis',
          effects: { affection: 10, truth: 7 },
        },
        {
          keywords: ['noi gian', 'benh vien', 'bat gon', 'tra thu', 'chien dau'],
          response:
            'Ánh mắt anh bừng lên vẻ kiên quyết sâu thẳm. “Được. Lần này không ai phải lùi bước nữa. Rạng sáng nay chúng ta kết thúc tất cả.”',
          targetNodeId: 'ch12_hospital_crisis',
          effects: { composure: 8, truth: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_hospital_crisis',
      defaultCustomReaction:
        'Hiểu lầm đè nặng suốt hai kiếp người cuối cùng cũng được hóa giải hoàn toàn. Khi chân trời phương Đông vừa hửng sáng xám bạc, hai bạn lập tức lên đường tới Bệnh viện Quốc tế.',
    },

    ch11_rain_vow: {
      id: 'ch11_rain_vow',
      chapter: 11,
      chapterTitle: 'Lời thề không bỏ lại phía sau',
      location: 'Ban công tầng áp mái · 1 giờ sáng',
      paragraphs: [
        'Một giờ sáng, mưa đã tạnh nhưng sương đêm vẫn phủ một lớp bạc lạnh lên mặt kính ban công penthouse. Không ai trong hai người ngủ được khi chỉ còn vài tiếng nữa mẹ bạn sẽ được đẩy vào phòng mổ tim. Bạn mang hai cốc sữa ấm bước ra ngoài, thấy Mặc Cảnh Thâm đang đứng lặng lẽ nhìn về phía ánh đèn của khu Bệnh viện Quốc tế ở đằng xa, trên tay cầm một chiếc phong bì trắng dày cộp chưa hề dán miệng.',
        'Đón lấy cốc sữa từ tay bạn, anh không uống ngay mà đặt chiếc phong bì trắng ấy vào lòng bàn tay bạn. Bạn ngạc nhiên rút xấp giấy bên trong ra xem dưới ánh đèn hắt từ phòng khách — và đồng tử lập tức co lại. Đó là bản chuyển nhượng toàn bộ bất động sản và quỹ đầu tư cá nhân đứng tên riêng của Mặc Cảnh Thâm — tách biệt hoàn toàn khỏi tài sản Tập đoàn Mặc thị — sang một quỹ tín thác độc lập mang tên mẹ con bạn, kèm một tờ đơn thỏa thuận ly hôn đơn phương chỉ có chữ ký của riêng anh để trống ngày tháng.',
        '“Anh… anh làm cái gì thế này?!” giọng bạn đột ngột run lên, cảm giác lạnh buốt quen thuộc từ kiếp trước tràn ngược về tim. Mặc Cảnh Thâm vội vàng giữ lấy hai vai bạn, ánh mắt đau đáu nhìn thẳng vào đáy mắt bạn như sợ bạn hiểu lầm dù chỉ một giây: “Nghe tôi nói hết đã, Vân Thư. Tôi lập bộ hồ sơ này từ ngày đầu phát hiện Mặc Minh bắt đầu dò hỏi bệnh án mẹ em — không phải vì tôi muốn buông tay em, mà vì tôi sợ nhỡ có biến cố bất ngờ xảy ra với tôi trong cuộc chiến cổ phần, hai mẹ con em sẽ không bị nhà họ Mặc liên lụy hay phong tỏa tài sản.”',
        'Yết hầu anh khẽ trượt lên xuống, giọng nói trầm thấp mang theo nỗi sợ hãi ẩn sâu mà cả đời này vị CEO kiêu ngạo chưa từng để lộ trước ai: “Tôi biết cách bảo vệ kiểu đó rất ngu ngốc và tàn nhẫn — đẩy em đi bằng một tờ đơn ly hôn để kẻ thù buông tha cho em. Nhưng Vân Thư, suốt những năm qua, tôi chỉ có một nỗi sợ duy nhất là làm liên lụy đến người tôi muốn giữ lại bên đời.”',
        'Trong khoảnh khắc ấy, toàn bộ nỗi oán hận âm ỉ suốt hai năm kiếp trước bỗng tan vỡ thành hàng ngàn giọt nước mắt ấm nóng. Thì ra kiếp trước tờ đơn ly hôn lạnh lùng kia chính là tấm lá chắn cuối cùng mà người đàn ông vụng về này dùng để cố cứu lấy bạn khi anh sắp bị Mặc Minh dồn vào đường cùng! Bạn nhìn tờ giấy trắng trên tay anh, trái tim đau nhói mà cũng nhẹ bẫng đi chưa từng thấy.',
      ],
      briefParagraphs: [
        'Một giờ sáng ngoài ban công, Mặc Cảnh Thâm trao cho bạn một phong bì trắng chứa quỹ tín thác tài sản riêng bảo hộ cho mẹ con bạn — kèm tờ đơn ly hôn đơn phương để trống ngày tháng anh từng chuẩn bị phòng khi bản thân gặp bất trắc.',
        'Anh đau đớn thú nhận: cách duy nhất anh từng nghĩ ra để bảo vệ bạn khỏi đòn thù của Mặc Minh là cắt đứt ràng buộc pháp lý, chấp nhận bị bạn hận để giữ bạn an toàn.',
        'Sự thật chấn động hóa giải hoàn toàn vết thương kiếp trước! Năm xưa anh chưa từng phản bội bạn — anh chỉ vụng về gánh cả cơn bão một mình.',
      ],
      choices: [
        {
          id: 'c11v_tear',
          text: 'Cầm tờ đơn ly hôn để trống ngày tháng xé gọn làm đôi ngay trước mặt anh: “Đừng bao giờ chuẩn bị đường lui một mình nữa. Muốn sống thì cùng sống, muốn thắng thì cùng thắng!”',
          nextNodeId: 'ch12_hospital_crisis',
          highlight: true,
          effects: { affection: 8, composure: 3, truth: 4 },
        },
        {
          id: 'c11v_strategy',
          text: 'Gấp tờ giấy trả thẳng vào túi áo anh, mỉm cười sắc sảo dù khóe mắt còn ướt: “Để dành giấy mực viết đơn tố cáo Mặc Minh đi. Sáu giờ sáng nay chúng ta còn phải bắt nội gián ở bệnh viện”',
          nextNodeId: 'ch12_hospital_crisis',
          effects: { composure: 6, truth: 6, affection: 1 },
        },
        {
          id: 'c11v_hug',
          text: 'Vòng tay ôm chặt lấy eo anh giữa gió đêm, khẽ thì thầm rằng từ giây phút này, anh không còn phải cô độc đối đầu với cả thế giới nữa',
          nextNodeId: 'ch12_hospital_crisis',
          isPenaltyTrap: true,
          effects: { affection: 6, truth: 3, composure: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['xe', 'ly hon', 'khong roi', 'cung nhau', 'om'],
          response:
            'Nhìn những mảnh giấy trắng rơi lả tả xuống bàn kính, đôi mắt đen sâu thẳm của Mặc Cảnh Thâm bỗng đỏ lên một tia xúc động khó tả. Anh cúi xuống áp trán mình vào trán bạn thật lâu.',
          targetNodeId: 'ch12_hospital_crisis',
          effects: { affection: 10, composure: 5 },
        },
        {
          keywords: ['mac minh', 'benh vien', 'noi gian', 'tra lai', 'chien thang'],
          response:
            '“Được, nghe theo Mặc phu nhân,” giọng anh trầm ấm pha chút cười khẽ đầy tin cậy khi cất lại tập hồ sơ. “Sáu giờ sáng nay, chúng ta sẽ khép lưới.”',
          targetNodeId: 'ch12_hospital_crisis',
          effects: { composure: 8, truth: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_hospital_crisis',
      defaultCustomReaction:
        'Mọi rào cản cuối cùng giữa hai trái tim đã sụp đổ hoàn toàn. Khi đồng hồ vừa chuyển sang năm giờ rưỡi sáng, cuộc gọi báo động từ đội an ninh Bệnh viện Quốc tế bất ngờ reo vang.',
    },

    ch12_hospital_crisis: {
      id: 'ch12_hospital_crisis',
      chapter: 12,
      chapterTitle: 'Rạng sáng hành lang tầng năm',
      location: 'Khu tiền phẫu tầng 5 · Bệnh viện Quốc tế',
      paragraphs: [
        'Năm giờ bốn mươi lăm phút sáng, hành lang khu tiền phẫu tầng năm Bệnh viện Quốc tế chìm trong ánh đèn trắng lạnh lẽo và tĩnh mịch. Cơn mưa rào đầu ngày vừa bất ngờ đổ xuống ngoài cửa sổ, gõ lộp bộp như nhịp đếm ngược sinh tử. Chỉ còn mười lăm phút nữa mẹ bạn sẽ được tiêm liều thuốc ổn định tiền gây mê trước khi đẩy vào phòng mổ tim do giáo sư Lâm trực tiếp phụ trách.',
        'Bạn vừa bước ra khỏi phòng nghỉ gia đình cầm theo chiếc khăn choàng cho mẹ thì khựng lại: một nam điều dưỡng đeo khẩu trang kín mít, dáng đi hơi vội vã đang đẩy chiếc xe thuốc inox đi thẳng về phía phòng tiền phẫu số 02. Linh cảm sắc bén được tôi luyện qua nỗi đau kiếp trước lập tức gào lên báo động! Ánh mắt bạn quét nhanh qua khay thuốc trên xe — và tim bạn như ngừng đập một nhịp.',
        'Lọ thuốc chống đông tiền phẫu đặt trên khay không mang tem xanh dương chuẩn nhập khẩu Thụy Sĩ của Bệnh viện Quốc tế, mà dưới ánh đèn hành lang lại ánh lên viền bạc mảnh có mã khắc chìm: KA-04! Bị dồn vào đường cùng sau đòn phản công hôm qua, Mặc Minh và bác sĩ Trịnh Khải đã thực sự kích hoạt con bài nội gián cuối cùng để đánh tráo thuốc ngay trước giờ G, hòng hủy hoại sinh mạng mẹ bạn để đánh sập tinh thần cả hai người!',
        '“Đứng lại! Khay thuốc đó không phải của phòng số 02!” tiếng hô lạnh sắc của bạn vang vọng khắp hành lang vắng. Gã điều dưỡng giật bắn mình, ánh mắt lộ vẻ hoảng loạn hung hãn; hắn lập tức định hất mạnh khay thuốc xuống sàn để hủy chứng cứ rồi lao về phía cầu thang bộ. Nhưng chưa kịp chạm tay vào khay inox, hai cánh cửa phòng trực đối diện đã bật mở cùng lúc!',
        'Đội vệ sĩ của Mặc Cảnh Thâm phối hợp với hai cán bộ thanh tra y tế mai phục sẵn từ nửa đêm lập tức lao ra khống chế gọn gàng kẻ giả dạng điều dưỡng, khóa chặt hai tay hắn sau lưng trong khi bác sĩ Minh Quân nhanh tay đỡ trọn khay thuốc làm vật chứng nguyên vẹn! Từ đầu hành lang, Mặc Cảnh Thâm sải bước đi tới — bờ vai áo vest còn vương đầy giọt nước mưa lạnh vì anh vừa chạy thẳng từ xe kiểm định vào, trên tay cầm bản báo cáo kiểm nghiệm thuốc sạch đã có chữ ký trực tiếp của giáo sư Lâm. Khi đèn xanh phía trên cánh cửa phòng mổ sáng lên báo hiệu ca phẫu thuật bắt đầu an toàn tuyệt đối, lần đầu tiên bạn thấy vị CEO kiêu ngạo ấy thở phào một hơi dài đến rũ vai: “Mọi thông số của bác gái đều hoàn hảo rồi, Vân Thư. Cảm ơn em… vì lần này đã không chịu thua số phận.”',
      ],
      briefParagraphs: [
        'Rạng sáng trước giờ mẹ phẫu thuật tại Bệnh viện Quốc tế, bạn kịp thời phát hiện một điều dưỡng nội gián đẩy xe thuốc mang lọ chống đông mã KA-04 bị đánh tráo về phía phòng tiền phẫu.',
        'Tiếng hô của bạn kích hoạt vòng vây: vệ sĩ của Cảnh Thâm và thanh tra y tế mai phục sẵn lập tức ập ra khống chế gọn kẻ nội gián, thu giữ nguyên vẹn vật chứng trước khi hắn kịp tiêu hủy.',
        'Mặc Cảnh Thâm áo vest ướt mưa bước tới cùng bản xác nhận thuốc sạch của giáo sư Lâm. Đèn xanh phòng mổ bật sáng an toàn, anh thở phào khẽ nói: “Cảm ơn em vì lần này đã không chịu thua số phận.”',
      ],
      choices: [
        {
          id: 'c12_tribunal',
          text: 'Nắm chặt bản báo cáo vật chứng cùng lời khai nóng hổi của kẻ nội gián, yêu cầu đưa thẳng vụ việc ra Phiên điều trần Thanh tra Kinh tế ngay chiều nay để khóa chết đường thoát của Mặc Minh và Trịnh Khải',
          nextNodeId: 'ch13_tribunal_verdict',
          isPenaltyTrap: true,
          effects: { truth: 6, composure: 4, affection: -18 },
        },
        {
          id: 'c12_clan',
          text: 'Tựa nhẹ vai vào anh vài giây chờ tin ca mổ ổn định, rồi cùng anh tiến thẳng về Đại hội gia tộc nhà họ Mặc để lật ngửa toàn bộ ván cờ trước mặt bà nội và các trưởng lão',
          nextNodeId: 'ch13_clan_reckoning',
          effects: { affection: 7, composure: 1, truth: 4 },
        },
        {
          id: 'c12_both',
          text: 'Giao đoạn ghi âm vườn sau cùng mẫu thuốc đánh tráo cho cơ quan điều tra trước, đồng thời gọi báo cho bà nội Mặc mở cửa đại sảnh đón phiên phán quyết lịch sử',
          nextNodeId: 'ch13_tribunal_verdict',
          effects: { truth: 6, composure: 4, affection: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['thanh tra', 'phap luat', 'dieu tran', 'bat giu', 'cong ly'],
          response:
            '“Tội ác động tới mạng người không thể giải quyết bằng quy củ nội bộ gia tộc được,” bạn nói sắc lạnh. Mặc Cảnh Thâm gật đầu đồng thuận tuyệt đối, lập tức ký lệnh mở phiên điều trần công khai.',
          targetNodeId: 'ch13_tribunal_verdict',
          effects: { truth: 8, composure: 8 },
        },
        {
          keywords: ['gia toc', 'ba noi', 'dai sanh', 'lat ngua', 'tua vai'],
          response:
            'Anh vòng tay ôm lấy bờ vai bạn trong giây lát ấm áp trước khi hai người đứng dậy chỉnh lại vạt áo vest — sẵn sàng bước vào hồi kết tại nhà họ Mặc.',
          targetNodeId: 'ch13_clan_reckoning',
          effects: { affection: 8, composure: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_tribunal_verdict',
      defaultCustomReaction:
        'Ca phẫu thuật của mẹ được giáo sư Lâm thông báo thành công tốt đẹp chỉ ba tiếng sau đó. Giờ đã đến lúc những kẻ gieo gió phải gặt trọn cơn bão báo ứng.',
    },

    ch13_tribunal_verdict: {
      id: 'ch13_tribunal_verdict',
      chapter: 13,
      chapterTitle: 'Phiên điều trần phán quyết',
      location: 'Hội trường điều trần Tập đoàn Mặc thị · Chiều quyết định',
      paragraphs: [
        'Bốn giờ chiều, sau khi giáo sư Lâm chính thức thông báo ca phẫu thuật tim của mẹ bạn thành công mỹ mãn và các chỉ số hồi sức hoàn toàn ổn định, hội trường tầng ba mươi chín Tập đoàn Mặc thị bước vào phiên điều trần đặc biệt chưa từng có trong lịch sử ba mươi năm của tập đoàn. Ngoài toàn bộ Hội đồng Quản trị và bà nội Mặc ngồi ghế danh dự, hàng ghế đầu còn có đại diện Thanh tra Kinh tế, Sở Y tế thành phố cùng tổ luật sư kiểm toán độc lập.',
        'Mặc Minh vẫn cố giữ dáng vẻ điềm tĩnh giả tạo khi bước vào hội trường, thậm chí còn liếc sang Bạch Nhược Hy — người đang ngồi co rúm ở góc cuối với sắc mặt tái mét sau cú lật kèo truyền thông. “Cảnh Thâm, cháu bày trò mời người ngoài vào tập đoàn làm loạn để đánh lạc hướng dư luận khỏi bê bối hôn nhân giả của cháu sao?” Mặc Minh gằn giọng, cố gắng khích động vài cổ đông cũ. “Bằng chứng đâu mà cháu dám vu khống chú?”',
        'Bạn không cần Mặc Cảnh Thâm lên tiếng mà trực tiếp đứng dậy, bấm điều khiển cho màn hình khổng lồ bật sáng. Lần lượt ba lớp chứng cứ sắt đá hiện ra trước ánh nhìn chấn động của cả hội trường: kết quả kiểm nghiệm chính thức từ Sở Y tế xác nhận lô thuốc chống đông KA-04 của Công ty Khải An chứa tá dược giả nguy hiểm; chuỗi sao kê biển thủ bảy mươi tỷ đồng mang chữ ký phê duyệt ngầm của Mặc Minh; và đòn chí mạng cuối cùng — biên bản ghi hình lời khai nhận tội rạng sáng nay của gã điều dưỡng nội gián cùng bác sĩ Trịnh Khải khai rõ người đứng sau ra lệnh đánh tráo thuốc chính là Mặc Minh!',
        'Cả hội trường nổ tung trong tiếng xì xào kinh hoàng. Bác sĩ Trịnh Khải bị dẫn tới đối chất lập tức đổ sụp xuống ghế, run rẩy chỉ tay về phía Mặc Minh cầu xin khoan hồng. Thấy đại thế đã mất, Bạch Nhược Hy lập tức đứng bật dậy phủi sạch quan hệ trong hoảng loạn: “Tôi không biết gì về chuyện thuốc men hết! Chính ông Mặc Minh đưa bản nháp hợp đồng cho tôi bảo tung lên mạng để hạ bệ anh Cảnh Thâm thôi!” Cú phản bội trơ trẽn ấy làm Mặc Minh điên cuồng đập bàn gầm lên, nhưng ngay khoảnh khắc ấy, cánh cửa hội trường mở ra và đội cảnh sát kinh tế mang lệnh khởi tố cùng lệnh khám xét đã bước vào.',
        'Khi chiếc còng số tám lạnh lẽo khép lại trên cổ tay Mặc Minh và ông ta bị dẫn đi qua những ánh nhìn khinh bỉ, bầu không khí ngột ngạt đè nặng suốt hai kiếp người bỗng tan biến như mây khói. Bà nội Mặc chậm rãi đứng dậy, gõ mạnh đầu gậy bạc xuống sàn tuyên bố cách chức vĩnh viễn Mặc Minh và chuyển giao toàn bộ quỹ y tế tập đoàn sang cơ chế kiểm toán minh bạch. Rồi giữa tiếng vỗ tay vang dội của các cổ đông, ánh mắt sắc bén của bà dừng lại thật lâu trên bạn và Mặc Cảnh Thâm — hai người vẫn đang đứng cạnh nhau hiên ngang không hề nao núng.',
      ],
      briefParagraphs: [
        'Mẹ bạn vừa vượt qua ca phẫu thuật thành công mỹ mãn thì phiên điều trần đặc biệt tại Mặc thị cũng bước vào hồi phán quyết có mặt Thanh tra Kinh tế và Sở Y tế.',
        'Bạn lần lượt tung ra ba lớp bằng chứng thép: kết quả kiểm nghiệm thuốc giả KA-04, chuỗi sao kê 70 tỷ biển thủ và lời khai của kẻ nội gián cùng bác sĩ Trịnh Khải. Bạch Nhược Hy hoảng loạn quay lưng bán đứng Mặc Minh để thoát thân.',
        'Cảnh sát kinh tế bước vào thực thi lệnh bắt giữ Mặc Minh ngay tại hội trường. Công lý được thực thi trọn vẹn, khép lại toàn bộ âm mưu đen tối suốt hai kiếp người.',
      ],
      choices: [
        {
          id: 'c13t_hand',
          text: 'Nắm chặt bàn tay Mặc Cảnh Thâm ngay giữa hội trường, mỉm cười nhẹ nhõm: cuối cùng nợ máu kiếp trước đã trả xong, chỉ còn tương lai phía trước',
          nextNodeId: 'ch14_final_choice',
          highlight: true,
          effects: { affection: 7, composure: 0, truth: 3 },
        },
        {
          id: 'c13t_reform',
          text: 'Đứng trước hội đồng cổ đông đề xuất ngay điều lệ cải tổ toàn diện chuỗi cung ứng dược phẩm của Mặc thị để không bao giờ có bệnh nhân nào phải chịu bi kịch như thế nữa',
          nextNodeId: 'ch14_final_choice',
          effects: { composure: 6, truth: 5, affection: 0 },
        },
        {
          id: 'c13t_mom',
          text: 'Gật đầu chào bà nội Mặc rồi lập tức cùng anh rời hội trường quay về Bệnh viện Quốc tế để ở bên mẹ ngay giây phút bà tỉnh lại sau ca mổ',
          nextNodeId: 'ch14_final_choice',
          effects: { affection: 4, composure: 3, truth: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['cai to', 'quy y te', 'minh bach', 'benh nhan', 'cong ly'],
          response:
            'Cả hội đồng cổ đông lẫn bà nội Mặc đều đồng loạt vỗ tay tán thành đề xuất của bạn. Ánh mắt Mặc Cảnh Thâm nhìn bạn tràn ngập sự khâm phục sâu sắc.',
          targetNodeId: 'ch14_final_choice',
          effects: { composure: 8, truth: 5 },
        },
        {
          keywords: ['nam tay', 'me', 'benh vien', 've ben me', 'xong roi'],
          response:
            'Mặc Cảnh Thâm siết chặt ngón tay bạn: “Đi thôi. Giờ không còn chuyện gì quan trọng hơn việc đón bác gái tỉnh lại.”',
          targetNodeId: 'ch14_final_choice',
          effects: { affection: 7, composure: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_final_choice',
      defaultCustomReaction:
        'Bão tố lớn nhất đời người đã qua đi trong chiến thắng rực rỡ. Một tháng sau, nắng cuối thu ấm áp cuối cùng cũng ghé xuống khu vườn Bệnh viện Quốc tế.',
    },

    ch13_clan_reckoning: {
      id: 'ch13_clan_reckoning',
      chapter: 13,
      chapterTitle: 'Ván cờ lật ngửa giữa đại sảnh',
      location: 'Đại sảnh nhà họ Mặc · Đại hội gia tộc',
      paragraphs: [
        'Bốn giờ chiều, ngay sau khi nhận tin vui ca phẫu thuật tim của mẹ bạn thành công rực rỡ, bạn và Mặc Cảnh Thâm quay trở lại biệt thự cổ nhà họ Mặc — nơi cuộc Đại hội gia tộc khẩn cấp đang diễn ra dưới sự chủ trì của bà nội Mặc. Dù đã thua đau trên mặt trận truyền thông lẫn cổ đông, Mặc Minh vẫn điên cuồng bám lấy lá bài cuối cùng: ông ta tố cáo trước toàn bộ trưởng lão nhánh chính lẫn nhánh phụ rằng cuộc hôn nhân giữa bạn và Cảnh Thâm chỉ là giao dịch giả dối để chiếm đoạt di chúc ông nội.',
        '“Tổ huấn nhà họ Mặc nghiêm cấm hành vi lừa dối trưởng bối!” Mặc Minh gào lên đầy kích động, vung tập ảnh hợp đồng cắt ghép trước mặt các vị chú bác lớn tuổi. “Nếu hôm nay không phế bỏ quyền thừa kế của Mặc Cảnh Thâm, gia phong trăm năm sẽ bị bôi nhọ!” Bạch Nhược Hy ngồi cạnh cũng vội vã hùa theo, nhỏ giọng khóc lóc giả tạo rằng mình chỉ vì xót xa cho thanh danh nhà họ Mặc nên mới để lộ sự thật.',
        'Bạn còn chưa kịp bước lên thì Mặc Cảnh Thâm đã đứng bật dậy. Anh không thèm liếc nhìn tập ảnh giả trên tay Mặc Minh, mà bình tĩnh đặt xuống giữa bàn gỗ mun chiếc phong bì niêm phong dày cộp chứa đầy đủ chứng từ biển thủ bảy mươi tỷ công quỹ y tế, kèm chiếc máy tính bảng đang phát trực tiếp đoạn ghi hình lời khai của kẻ nội gián vừa bị bắt quả tang rạng sáng nay tại Bệnh viện Quốc tế. “Chú út lo cho gia phong nhà họ Mặc quá nhỉ,” giọng anh sắc như lưỡi dao băng cắt ngọt không gian, “trong khi Thanh tra Kinh tế và cảnh sát đang đứng ngay ngoài cổng sắt đợi chú giải trình về tội rút ruột tiền cứu mạng bệnh nhân và chủ mưu đánh tráo thuốc gây nguy hiểm tính mạng người khác.”',
        'Cả đại sảnh nhà họ Mặc chấn động đến chết lặng. Đoạn ghi âm giọng Mặc Minh ngoài vườn sau cùng lời khai tuyệt vọng của bác sĩ Trịnh Khải vang lên rõ mồn một khiến từng trưởng lão vốn nghiêng về phía ông ta đều kinh hãi lùi lại. Bạch Nhược Hy xanh mặt bỏ chạy ra cửa hòng chối tội nhưng lập tức bị đội luật sư gửi tận tay giấy triệu tập về tội xâm phạm đời tư và phát tán thông tin sai lệch. Bà nội Mặc đứng dậy, gõ mạnh cây gậy đầu bạc xuống nền đá hoa cương một tiếng vang rền, tuyên bố tước vĩnh viễn mọi chức vụ cùng quyền thừa kế gia tộc của Mặc Minh rồi lệnh cho quản gia mở cổng giao ông ta cho cơ quan điều tra.',
        'Cơn bão dữ dội cuối cùng cũng khép lại. Khi các trưởng lão đã lục tục ra về và ánh nắng chiều muộn xiên qua những khung cửa kính màu rọi xuống nền đá tĩnh lặng, bà nội Mặc quay sang nhìn bạn thật lâu. Ánh mắt bà không còn chút thử thách lạnh lùng nào nữa, chỉ còn sự tôn trọng sâu sắc dành cho một đối thủ ngang tầm: “Cháu gái, kẻ thù đã dẹp sạch, cổ phần đã yên vị, ca mổ của mẹ cháu cũng bình an rồi. Bây giờ Cảnh Thâm không còn cần bản hợp đồng hai năm để giữ ghế nữa… cháu tính đi hay ở?”',
      ],
      briefParagraphs: [
        'Tại Đại hội gia tộc, Mặc Minh cố tung lá bài cuối tố cáo cuộc hôn nhân của hai bạn là lừa dối tổ huấn để phế truất Cảnh Thâm.',
        'Ngay lập tức, Cảnh Thâm đặt lên bàn chứng cứ biển thủ 70 tỷ cùng video bắt quả tang kẻ nội gián đánh tráo thuốc rạng sáng nay. Bà nội Mặc gõ gậy tuyên bố tước toàn bộ quyền hành của Mặc Minh và giao ông ta cho cảnh sát kinh tế đang đợi ngoài cổng.',
        'Cơn bão qua đi, bà nội Mặc nhìn sâu vào bạn giữa đại sảnh nắng chiều: “Bây giờ Cảnh Thâm không còn cần bản hợp đồng nữa… cháu tính đi hay ở?”',
      ],
      choices: [
        {
          id: 'c13c_stay_love',
          text: 'Nắm chặt tay Mặc Cảnh Thâm trước mặt bà nội, mỉm cười chân thành: “Hợp đồng có thể hết hiệu lực, nhưng câu chuyện thật sự của chúng cháu mới chỉ vừa bắt đầu thôi ạ”',
          nextNodeId: 'ch14_final_choice',
          highlight: true,
          effects: { affection: 7, composure: 0, truth: 3 },
        },
        {
          id: 'c13c_equal',
          text: 'Đáp rõ ràng, dứt khoát với bà nội: “Cháu ở lại hay rời đi chưa bao giờ phụ thuộc vào tờ giấy hợp đồng, mà phụ thuộc vào việc anh ấy có sẵn sàng đối đãi với cháu hoàn toàn bình đẳng hay không”',
          nextNodeId: 'ch14_final_choice',
          effects: { composure: 6, affection: 2, truth: 3 },
        },
        {
          id: 'c13c_wait',
          text: 'Cúi chào lễ phép bà nội, nói rằng lúc này điều bạn muốn nhất là chăm sóc mẹ thật khỏe mạnh suốt một tháng hồi phục rồi mới tự tay đặt dấu chấm cho bản hợp đồng cũ',
          nextNodeId: 'ch14_final_choice',
          isPenaltyTrap: true,
          effects: { composure: 3, truth: 3, affection: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['o lai', 'yeu', 'bat dau', 'nam tay', 'ben anh'],
          response:
            'Bà nội Mặc bật cười hiền hậu hiếm thấy, còn Mặc Cảnh Thâm siết chặt tay bạn đến ấm nóng cả lòng bàn tay.',
          targetNodeId: 'ch14_final_choice',
          effects: { affection: 8, composure: 4 },
        },
        {
          keywords: ['binh dang', 'tu do', 'tu quyet', 'me', 'mot thang'],
          response:
            '“Khẩu khí rất xứng tầm làm chủ cuộc đời mình,” bà nội gật đầu tán thưởng. “Cảnh Thâm, cháu nghe rõ rồi đấy — sau này muốn giữ người thì phải tự dùng chân tâm mà giữ.”',
          targetNodeId: 'ch14_final_choice',
          effects: { composure: 8, affection: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_final_choice',
      defaultCustomReaction:
        'Rời khỏi đại sảnh nhà họ Mặc trong ánh nắng hoàng hôn dịu êm, bạn cuối cùng cũng có thể trút bỏ gánh nặng của hai kiếp người để đón chờ ngày mẹ hoàn toàn bình phục.',
    },

    ch14_final_choice: {
      id: 'ch14_final_choice',
      chapter: 14,
      chapterTitle: 'Gạch bỏ điều khoản số bảy',
      location: 'Vườn nắng Bệnh viện Quốc tế · Một tháng sau',
      paragraphs: [
        'Một tháng trôi qua êm đềm như một giấc mơ dịu dàng mà suốt hai kiếp người bạn mới dám tin là có thật. Nắng cuối thu vàng óng như mật rót qua tán lá phong đỏ rực trong khu vườn rộng của Bệnh viện Quốc tế. Trên chiếc ghế gỗ dưới giàn hoa nắng, mẹ bạn khoác chiếc khăn len màu kem, sắc mặt đã hồng hào khỏe khoắn trở lại. Bà đang mỉm cười hiền hậu nhìn Mặc Cảnh Thâm — vị Chủ tịch tập đoàn nghìn tỷ luôn khiến thương trường khiếp vía — đang tập trung nhíu mày gọt một quả táo sao cho vỏ không bị đứt đoạn, dáng vẻ vụng về mà nghiêm túc đến buồn cười.',
        'Mọi bóng tối của quá khứ đều đã khép lại trọn vẹn. Mặc Minh và bác sĩ Trịnh Khải đã chính thức nhận quyết định truy tố với mức án nghiêm khắc trước pháp luật; gia đình nhà họ Bạch sau bê bối cắt ghép truyền thông bị đối tác đồng loạt quay lưng, khiến Bạch Nhược Hy phải lặng lẽ ra nước ngoài lánh mặt trong ê chề. Dưới sự điều hành minh bạch của Mặc Cảnh Thâm cùng sự hậu thuẫn của bà nội Mặc, cổ phiếu Tập đoàn Mặc thị lập đỉnh cao mới và Quỹ Y tế cộng đồng bắt đầu đi vào hoạt động.',
        'Chiều muộn, sau khi mẹ bạn vui vẻ về phòng nghỉ ngơi cùng điều dưỡng và cố ý nháy mắt chừa lại không gian riêng cho hai người, bạn và Mặc Cảnh Thâm tản bộ dưới hàng cây phong xào xạc lá rơi. Bước chân anh chậm lại hẳn để sánh ngang nhịp bước bạn. Đến bên chiếc ghế đá cuối lối đi, anh dừng lại, đưa tay vào túi áo vest bên ngực trái — nơi sát trái tim nhất — rút ra bản hợp đồng hôn nhân mười hai trang năm nào.',
        'Bốn mép giấy giờ đã hơi sờn mềm đi vì anh luôn mang nó theo bên mình suốt thời gian qua. Cùng với tờ giấy, anh chìa về phía bạn đúng cây bút máy Montblanc viền bạch kim của buổi chiều mưa tháng Mười một hôm ấy. Gió thu khẽ lay những lọn tóc trên trán anh, làm tan biến hoàn toàn vẻ băng giá xa cách năm xưa, chỉ còn lại đôi mắt đen trong trẻo, sâu thẳm và chân thành đến rung động lòng người.',
        '“Diệp Vân Thư, tôi cần tự thú một chuyện,” giọng anh trầm ấm hòa vào tiếng gió lá xào xạc. “Điều khoản số bảy em viết xuống chiều hôm đó… thực ra tôi đã phá luật từ rất lâu rồi — thậm chí còn từ ba năm trước, ngay đêm em ôm tập tài liệu ngất xỉu ngoài hành lang mà miệng vẫn lẩm bẩm sợ trễ lịch họp của tôi. Bây giờ không còn di chúc, không còn Mặc Minh, cũng chẳng còn áp lực viện phí nào trói buộc em nữa. Quyền quyết định hoàn toàn nằm trong tay em: em muốn gạch bỏ điều khoản cũ để viết lại một đời không thời hạn, muốn nâng cấp nó thành một đế chế ngang hàng, muốn tự do tìm bầu trời của riêng mình — hay muốn chúng ta bắt đầu lại chậm rãi từ con số không?”',
      ],
      briefParagraphs: [
        'Một tháng sau, ca mổ tim của mẹ bạn hồi phục hoàn toàn; bà mỉm cười nhìn Mặc Cảnh Thâm vụng về gọt táo dưới vườn nắng bệnh viện. Mặc Minh và Trịnh Khải đã nhận án truy tố, Bạch Nhược Hy rời đi trong ê chề.',
        'Dưới hàng phong đỏ chiều thu, Mặc Cảnh Thâm lấy từ túi áo ngực bản hợp đồng đã sờn mép cùng cây bút máy Montblanc, chân thành thú nhận: “Điều khoản số bảy, tôi đã phá từ trước cả ngày em viết nó xuống.”',
        'Không còn di chúc hay âm mưu nào ràng buộc nữa — anh trao toàn quyền quyết định tương lai và số phận Điều khoản số bảy vào chính tay bạn.',
      ],
      choices: [
        {
          id: 'c14_true_love',
          text: 'Cầm cây bút Montblanc gạch một đường dứt khoát ngang qua Điều khoản số bảy, mỉm cười nhìn anh: “Không cần hợp đồng hai năm nữa — đi đăng ký lại một đời cho đàng hoàng đi, Mặc tổng”',
          nextNodeId: 'end_true_love',
          highlight: true,
          requires: { stat: 'affection', min: 75 },
          lockedHint: 'Cần Tâm ý Cảnh Thâm ≥ 75 để mở khóa Chân Tình Vượt Hợp Đồng',
        },
        {
          id: 'c14_power_couple',
          text: 'Xé gọn bản hợp đồng hôn nhân cũ làm đôi và đề nghị ký một giao ước đồng sáng lập Quỹ Y tế Diệp - Mặc: không còn là sếp và thư ký, mà là bạn đời kiêm đối tác ngang hàng trên thương trường',
          nextNodeId: 'end_power_couple',
          requires: { stat: 'composure', min: 75 },
          lockedHint: 'Cần Bản lĩnh ≥ 75 để mở khóa Ván Cờ Lật Ngược',
        },
        {
          id: 'c14_independent',
          text: 'Mỉm cười dịu dàng gập bản hợp đồng đặt lại vào lòng bàn tay anh: cảm ơn anh vì đã cùng nhau cứu mẹ, nhưng sau hai kiếp sống trong lo âu, bạn muốn tự bước đi một thời gian để tìm lại chính mình',
          nextNodeId: 'end_independent',
        },
        {
          id: 'c14_new_beginning',
          text: 'Đặt cây bút xuống ghế đá, khẽ mỉm cười giữ lại một khoảng lặng ngọt ngào: “Hãy khép bản hợp đồng ở đây, và bắt đầu lại từ con số không như hai người chưa từng nợ nhau tờ giấy nào”',
          nextNodeId: 'end_new_beginning',
        },
      ],
      customReactions: [
        {
          keywords: ['tu do', 'di xa', 'song cho minh', 'tra lai', 'doc lap'],
          response:
            'Ánh mắt Mặc Cảnh Thâm thoáng gợn một nét lưu luyến sâu thẳm nhưng anh vẫn tôn trọng gật đầu, khẽ hứa rằng dù bạn chọn bầu trời nào, anh cũng sẽ luôn ở phía sau chờ đợi.',
          targetNodeId: 'end_independent',
        },
        {
          keywords: ['bat dau lai', 'ca phe', 'tu dau', 'con so khong', 'hen ho'],
          response:
            'Khóe môi anh cong lên một nụ cười dịu dàng chưa từng thấy: “Được. Vậy cuối tuần này, cho phép tôi mời Diệp Vân Thư một buổi hẹn đầu tiên không liên quan gì tới công việc.”',
          targetNodeId: 'end_new_beginning',
        },
      ],
      defaultCustomTargetNodeId: 'end_new_beginning',
      defaultCustomReaction:
        'Gió thu thổi qua hàng phong đỏ, mang theo những trang giấy cũ bay đi để mở ra chương đời hoàn toàn mới do chính trái tim bạn lựa chọn.',
    },

    end_true_love: {
      id: 'end_true_love',
      chapter: 15,
      chapterTitle: 'Kết cục · Vượt qua điều khoản số bảy',
      location: 'Sở Tư pháp & Căn nhà ven sông · Nắng cuối thu',
      paragraphs: [
        'Bạn đón lấy cây bút máy Montblanc còn vương hơi ấm từ tay anh, mở nắp bút rồi không chút do dự gạch một đường mực xanh dài và dứt khoát xuyên qua dòng chữ “Điều khoản số bảy: Trong hai năm hôn nhân, anh không được yêu tôi.” Nét mực xanh ấy như nhát kéo cắt đứt toàn bộ nỗi ám ảnh, sự hoài nghi và những đêm dài cô đơn đẫm nước mắt của kiếp trước — để trả lại cho hai trái tim cơ hội được yêu nhau trọn vẹn dưới ánh mặt trời.',
        'Mặc Cảnh Thâm nhìn nét gạch ngang ấy trong hai giây, rồi bất ngờ bật cười thành tiếng — một nụ cười rạng rỡ, phóng khoáng và không còn chút phòng bị nào làm bừng sáng cả góc vườn phong đỏ. Anh rút cây bút khỏi tay bạn cài lại vào túi áo, rồi không để ý ánh nhìn trêu ghẹo đầy hạnh phúc của mẹ bạn đang đứng bên khung cửa sổ tầng hai nhìn xuống, vòng tay kéo trọn bạn vào lồng ngực vững chãi của mình. Giữa mùi lá phong và hương gỗ tuyết tùng ấm áp, anh cúi xuống đặt lên trán bạn một nụ hôn thật lâu như đóng dấu cho một lời thề vĩnh viễn.',
        'Hai tháng sau, không còn bản hợp đồng mười hai trang giấu giếm nào nữa, chỉ có buổi lễ gia đình ấm cúng giữa vườn hoa trắng với sự chúc phúc chân thành của bà nội Mặc và giọt nước mắt hạnh phúc của mẹ bạn khi nắm tay con gái trao cho chàng rể. Ngay trong buổi chiều ấy, trên cổ tay bạn xuất hiện trở lại chiếc đồng hồ kỷ vật cũ ngày 14/11 — đã được Mặc Cảnh Thâm tự tay nhờ nghệ nhân Thụy Sĩ phục chế lại nguyên vẹn từng bánh răng nhỏ để kim giây lại tích tắc chạy tiếp cho quãng đời mới.',
        'Căn hộ tầng áp mái lạnh lẽo tông xám tro năm nào giờ đã đổi thành một mái nhà luôn sáng ánh đèn vàng ấm áp mỗi tối mưa về, thơm mùi trà gừng táo đỏ trên đảo bếp và đầy ắp tiếng cười của những bữa cơm cuối tuần có mẹ bạn ghé chơi. Không còn những đêm thức trắng một mình gánh bão, không còn tờ đơn ly hôn giấu sau lưng — mọi bí mật đều đã nhường chỗ cho sự sẻ chia bình yên nhất.',
        'Thi thoảng, vào những chiều mưa tháng Mười một gõ lách tách lên khung kính như ngày đầu tiên, Mặc Cảnh Thâm vẫn thích ôm bạn từ phía sau trong thư phòng, ghé sát vành tai bạn hỏi đùa câu hỏi định mệnh năm xưa bằng giọng trầm ấm: “Mặc phu nhân, nếu em phá luật trước thì sao?” Và lần nào bạn cũng có thể thong thả xoay người mỉm cười chạm lên sống mũi anh đáp lại — rằng ván cờ này, người đầu hàng trước chưa từng là bạn.',
      ],
      briefParagraphs: [
        'Bạn dứt khoát gạch ngang Điều khoản số bảy, khép lại hoàn toàn bi kịch và hiểu lầm của kiếp trước. Mặc Cảnh Thâm mỉm cười rạng rỡ kéo bạn vào lòng dưới nắng thu vườn bệnh viện.',
        'Hai tháng sau, chiếc đồng hồ kỷ vật ngày 14/11 được phục chế hoàn hảo trở lại trên cổ tay bạn, mẹ khỏe mạnh bình an, bà nội Mặc chúc phúc cho một cuộc hôn nhân không còn hợp đồng hay giấu giếm.',
        'Căn penthouse lạnh lẽo xưa kia trở thành tổ ấm luôn sáng đèn mỗi tối mưa về — nơi cả hai không bao giờ phải tự gánh bão một mình nữa.',
      ],
      choices: [],
      ending: {
        id: 'hdhn_true_love',
        code: 'TRUE ENDING · 1/4',
        title: 'Chân Tình Vượt Hợp Đồng',
        subtitle: 'Tất cả hiểu lầm kiếp trước được hóa giải, mẹ bình an và tình yêu trọn vẹn không thời hạn.',
        tier: 'true',
        summary:
          'Bạn đã cứu được mẹ, lật tẩy hoàn toàn âm mưu của Mặc Minh và chạm tới trái tim chân thành, chung thủy sau lớp vỏ băng giá của Mặc Cảnh Thâm.',
      },
    },

    end_power_couple: {
      id: 'end_power_couple',
      chapter: 15,
      chapterTitle: 'Kết cục · Nữ chủ nhân mới của thương trường',
      location: 'Hội trường ra mắt Quỹ Y tế Diệp - Mặc · Một năm sau',
      paragraphs: [
        'Trước ánh nhìn đầy chờ đợi của Mặc Cảnh Thâm dưới hàng phong đỏ, bạn không cầm bút ký tiếp mà nhẹ nhàng cầm bản hợp đồng mười hai trang lên — rồi xé gọn nó làm hai mảnh ngay giữa làn gió thu. Trong một giây thoáng qua, đáy mắt anh hiện lên tia hẫng hụt, nhưng ngay khoảnh khắc tiếp theo khi nghe câu nói sắc sảo của bạn, tia hẫng hụt ấy lập tức bùng cháy thành niềm ngưỡng mộ sâu sắc chưa từng có.',
        '“Tôi không làm cô vợ ký giấy hai năm, cũng không muốn cả đời chỉ đứng sau lưng anh làm thư ký riêng,” bạn mỉm cười kiêu hãnh, ánh mắt sáng rực bản lĩnh của người vừa tự tay lật ngược cả hội đồng quản trị. “Nếu Mặc tổng thực sự muốn Diệp Vân Thư ở lại bên cạnh anh, vậy hãy đặt lên bàn một bản giao ước mới: đồng sáng lập Quỹ Y tế Minh Bạch Diệp - Mặc, cổ phần độc lập và vị thế hoàn toàn ngang hàng — trên thương trường lẫn trong cuộc đời.”',
        'Mặc Cảnh Thâm bật cười trầm thấp, giơ tay vuốt gọn lọn tóc bay trên má bạn rồi cúi đầu hôn nhẹ lên mu bàn tay bạn như một hiệp sĩ tuyên thệ trước nữ hoàng của mình: “Được. Từ hôm nay, tôi giao nửa giang sơn này cho Giám đốc Điều hành Diệp — còn nửa trái tim còn lại, vốn đã thuộc về em từ ba năm trước rồi.”',
        'Một năm sau, hội trường trung tâm thành phố rực sáng ánh đèn trong lễ kỷ niệm ra mắt Quỹ Kiểm Định & Hỗ Trợ Phẫu Thuật Tim Mạch Diệp - Mặc. Nhờ hệ thống giám sát dược phẩm minh bạch do chính bạn thiết kế và điều hành, hàng nghìn bệnh nhân tim mạch có hoàn cảnh khó khăn đã được tiếp cận thuốc chuẩn chất lượng và phẫu thuật an toàn — trong đó mẹ bạn chính là vị cố vấn tinh thần đáng mến thường xuyên ghé thăm động viên các gia đình bệnh nhân.',
        'Trên sân khấu rực rỡ giữa tiếng vỗ tay không ngớt của báo giới và giới tài chính, bạn trong bộ vest trắng sắc sảo đứng sánh vai cùng Mặc Cảnh Thâm. Không còn vị sếp đứng trên tầng ba mươi tám lạnh lùng nhìn xuống cô thư ký nhỏ bé năm nào — bên cạnh bạn là người bạn đời đồng điệu trí tuệ, tự hào nắm chặt bàn tay người phụ nữ đã tự viết lại vận mệnh bằng chính bản lĩnh phi thường của mình.',
      ],
      briefParagraphs: [
        'Bạn xé đôi bản hợp đồng hôn nhân cũ và đặt ra luật chơi mới: không làm vợ trên giấy hay thư ký đứng sau, mà bước lên vị thế đồng sáng lập và bạn đời ngang hàng cùng Mặc Cảnh Thâm.',
        'Một năm sau, Quỹ Y tế Minh Bạch Diệp - Mặc do bạn trực tiếp điều hành đã bảo vệ và cứu sống hàng nghìn bệnh nhân tim mạch nghèo, còn mẹ bạn khỏe mạnh đồng hành cùng các gia đình bệnh nhân.',
        'Giữa ánh đèn sân khấu rực rỡ, Mặc Cảnh Thâm tự hào nắm tay bạn — cặp đôi quyền lực bình đẳng cả trên thương trường lẫn trong tình yêu.',
      ],
      choices: [],
      ending: {
        id: 'hdhn_power_couple',
        code: 'POWER ENDING · 2/4',
        title: 'Ván Cờ Lật Ngược',
        subtitle: 'Tình yêu bình đẳng, sự nghiệp rực rỡ và công lý y tế được thực thi bền vững.',
        tier: 'secret',
        summary:
          'Bằng bản lĩnh sắc bén và trí tuệ kiên cường, bạn không chỉ cứu mẹ mà còn tái định nghĩa hoàn toàn mối quan hệ thành cặp đôi quyền lực ngang hàng trên thương trường.',
      },
    },

    end_independent: {
      id: 'end_independent',
      chapter: 15,
      chapterTitle: 'Kết cục · Bầu trời của riêng Diệp Vân Thư',
      location: 'Thành phố biển phía Nam · Sáng sớm nắng trong',
      paragraphs: [
        'Bạn cầm bản hợp đồng mười hai trang đã sờn mép, cẩn thận gập nó lại thật vuông vắn rồi đặt trả vào lòng bàn tay ấm nóng của Mặc Cảnh Thâm. Đôi mắt bạn trong veo và thanh thản hơn bao giờ hết dưới nắng chiều thu. “Cảm ơn anh vì tất cả, Cảnh Thâm — vì đã tin tôi, đã cùng tôi cứu mẹ và đã giúp tôi hiểu rằng năm xưa mình chưa từng bị phản bội. Nhưng suốt hai năm kiếp trước rồi những tháng ngày căng thẳng vừa qua, tôi đã sống trong nỗi sợ mất mát quá lâu rồi. Lần này, tôi muốn thử sống một quãng đời hoàn toàn tự do, chỉ thuộc về Diệp Vân Thư trước đã.”',
        'Trong đáy mắt Mặc Cảnh Thâm lướt qua một đợt sóng sâu kín đầy lưu luyến, bàn tay anh khẽ siết lại quanh tập giấy như muốn níu giữ, nhưng cuối cùng anh lại mỉm cười thật dịu dàng — sự tôn trọng cao nhất mà một người đàn ông trưởng thành dành cho người mình yêu. “Đi đi, Vân Thư. Em xứng đáng với một bầu trời không có bất kỳ bóng tối nào của nhà họ Mặc. Còn tôi sẽ ở lại dọn sạch mọi tàn dư, rồi học cách chờ đợi em bằng sự kiên nhẫn nhất.”',
        'Nửa năm sau, bạn cùng mẹ chuyển về một thành phố biển đầy nắng gió phương Nam, nơi không khí trong lành cực kỳ tốt cho trái tim vừa hồi phục của bà. Bằng kinh nghiệm sắc sảo tích lũy nhiều năm và khoản thù lao tư vấn kiểm toán minh bạch bạn tự kiếm được, bạn mở một văn phòng tư vấn quản trị rủi ro nhỏ xinh nhìn thẳng ra mặt biển xanh biếc. Mỗi sáng làm việc say mê theo đúng nhịp điệu của riêng mình, mỗi chiều thong thả dạo bộ cùng mẹ dưới hàng dừa lộng gió nghe sóng vỗ bình yên.',
        'Bạn không còn thức giấc giữa đêm vì ác mộng hành lang bệnh viện, cũng không còn phải dè chừng bất cứ ánh mắt toan tính nào của chốn hào môn. Thế nhưng, cuộc sống thanh thản ấy vẫn có một nét chấm phá dịu dàng quen thuộc: vào đúng sáng thứ Sáu hàng tuần, trước cửa văn phòng nhỏ luôn xuất hiện một bó hoa hồng trắng tươi đẫm sương không ký tên người gửi.',
        'Kẹp giữa những cánh hoa trắng muốt luôn là một tấm thiệp giấy mỹ thuật dày dặn, bên trên chỉ vỏn vẹn một dòng chữ viết tay cứng cáp bằng mực xanh Montblanc mà bạn nhắm mắt cũng nhận ra: “Báo cáo tiến độ tuần này: Mặc thị ổn định, Quỹ Y tế vừa tài trợ thêm mười hai ca mổ. Còn tôi vẫn đang xếp hàng đợi ngày em gật đầu cho tôi bay vào ngắm biển cùng em.” Bạn đặt tấm thiệp xuống cạnh tách cà phê sáng, khóe môi khẽ cong lên một nụ cười tự do và ấm áp hướng ra chân trời rộng mở.',
      ],
      briefParagraphs: [
        'Bạn nhẹ nhàng gập bản hợp đồng trả lại anh: biết ơn vì tất cả đã qua, nhưng bạn chọn ưu tiên sự bình an của mẹ và tự do cho chính bản thân mình sau quá nhiều năm sống trong lo âu.',
        'Nửa năm sau bên thành phố biển đầy nắng, bạn gây dựng văn phòng tư vấn quản trị riêng thành công, mỗi chiều thanh thản dạo bộ cùng mẹ dưới hàng dừa lộng gió.',
        'Mỗi sáng thứ Sáu, trước cửa văn phòng vẫn đều đặn có bó hoa hồng trắng không ghi tên kèm nét chữ quen thuộc của Mặc Cảnh Thâm: “Anh vẫn đang xếp hàng đợi em.”',
      ],
      choices: [],
      ending: {
        id: 'hdhn_independent',
        code: 'GOOD ENDING · 3/4',
        title: 'Nữ Vương Tự Do',
        subtitle: 'Độc lập, thanh thản và làm chủ tương lai theo đúng nhịp đập trái tim của riêng bạn.',
        tier: 'good',
        summary:
          'Bạn ưu tiên sự bình an của mẹ và tự do nội tại của bản thân, rời khỏi vòng xoáy hào môn để rực rỡ trên bầu trời riêng trong khi tình yêu vẫn kiên nhẫn chờ đợi phía sau.',
      },
    },

    end_new_beginning: {
      id: 'end_new_beginning',
      chapter: 15,
      chapterTitle: 'Kết cục · Chậm rãi yêu lại từ đầu',
      location: 'Quán cà phê nhỏ góc phố mưa · Chiều cuối tuần',
      paragraphs: [
        'Bạn không gạch bỏ dòng chữ cũ, cũng không quay lưng rời đi. Bạn nhẹ nhàng đặt cây bút máy Montblanc xuống mặt ghế đá giữa hai người, ngẩng lên mỉm cười thật dịu dàng với Mặc Cảnh Thâm dưới ánh nắng cuối thu lấp lánh. “Bản hợp đồng hai năm đã hoàn thành sứ mệnh của nó rồi — chúng ta cứ khép nó lại ở đây thôi. Nếu Mặc tổng thật sự muốn theo đuổi Diệp Vân Thư, vậy đừng dùng hợp đồng, đừng dùng cổ phần hay đặc quyền CEO nữa. Hãy thử mời tôi một ly cà phê như hai người bình thường xem sao.”',
        'Trong một khoảnh khắc, vị Chủ tịch từng điều khiển những thương vụ hàng nghìn tỷ thoáng ngẩn người như cậu sinh viên vừa nhận được lời gợi ý hẹn hò đầu đời, rồi khóe môi anh từ từ cong lên một nụ cười ấm áp đến tan chảy. “Được. Nếu em muốn bắt đầu từ vạch xuất phát, vậy tôi sẽ đi từ bước đầu tiên nghiêm túc nhất.”',
        'Chiều Chủ nhật tuần đó, cơn mưa thu bất chợt rơi lất phất trên con phố cổ rợp lá vàng. Khi bạn rẽ qua góc đường quen thuộc tới quán cà phê rang xay nhỏ mà bạn thích, một cảnh tượng khiến cả nhân viên quán lẫn người qua đường phải ngoái nhìn hiện ra trước mắt: vị CEO vốn chưa từng biết kiên nhẫn xếp hàng đang mặc chiếc áo len cổ lọ giản dị thay cho bộ vest nghiêm nghị, một tay cầm chiếc ô đen lớn, tay kia cầm hai chiếc bánh sừng bò nóng hổi đứng chờ bạn suốt hai mươi phút trước mái hiên gỗ.',
        'Vừa thấy bóng bạn bước tới, đôi mắt đen sâu thẳm của anh lập tức sáng lên. Anh bước lại che nghiêng chiếc ô sang hẳn phía bạn, mặc kệ một bên vai áo len thấm ướt hạt mưa mà chỉ khẽ hỏi bằng giọng điệu có chút hồi hộp đáng yêu chưa từng thấy: “Chào em, Diệp Vân Thư. Hôm nay trời hơi lạnh, tôi có thể mời em một ly trà gừng nóng và nghe em kể về những dự định sắp tới của em không?”',
        'Bạn bước vào dưới tán ô đen, cảm nhận hơi ấm bình dị và mùi gỗ tuyết tùng dịu nhẹ lan tỏa giữa chiều mưa phố nhỏ. Không còn di chúc gia tộc, không còn âm mưu thương trường, cũng chẳng còn bóng ma của Điều khoản số bảy — câu chuyện của hai người cuối cùng cũng được lật sang một trang giấy trắng tinh khôi, để yêu nhau lại từ đầu thật chậm rãi, trong sáng và dịu dàng hơn bất kỳ giấc mơ nào.',
      ],
      briefParagraphs: [
        'Bạn chọn khép lại bản hợp đồng cũ ở đúng nơi nó bắt đầu, mỉm cười đề nghị anh hãy bỏ lại chức danh CEO để mời bạn một ly cà phê như hai người bình thường.',
        'Chiều mưa cuối tuần ấy, vị Chủ tịch lạnh lùng vốn chưa từng biết xếp hàng lại mặc áo len giản dị cầm ô đứng đợi bạn suốt hai mươi phút trước quán cà phê góc phố.',
        'Không còn di chúc, cổ phần hay Điều khoản số bảy — câu chuyện tình yêu của hai bạn được viết lại từ trang giấy trắng tinh khôi, chậm rãi và dịu dàng nhất.',
      ],
      choices: [],
      ending: {
        id: 'hdhn_new_beginning',
        code: 'SWEET ENDING · 4/4',
        title: 'Trang Giấy Trắng Tinh Khôi',
        subtitle: 'Rời bỏ mọi ràng buộc quá khứ để làm quen và yêu nhau lại từ đầu thật bình dị, dịu dàng.',
        tier: 'good',
        summary:
          'Không vội vàng, không toan tính hay gánh nặng hào môn — bạn trao cho cả hai cơ hội viết lại tình yêu hoàn toàn trong sáng từ vạch xuất phát.',
      },
    },
  },
  statCollapseEndings: [
    {
      statKey: 'composure',
      threshold: 15,
      chapterTitle: 'Kết cục Buồn · Gục ngã trước hào môn',
      location: 'Hành lang Bệnh viện Tim mạch · Đêm mưa lạnh buốt',
      paragraphs: [
        'Sự mất bình tĩnh nối tiếp những nước cờ vội vàng đã đẩy bạn rơi đúng vào kịch bản mà chú út Mặc Minh và Bạch Nhược Hy dày công giăng sẵn. Chỉ trong một buổi sáng, hàng loạt ảnh cắt ghép từ những khoảnh khắc bạn sơ hở bị tung ngập mặt báo tài chính, kéo cổ phiếu Mặc thị lao dốc và buộc hội đồng quản trị đóng băng toàn bộ quỹ dự phòng mà Mặc Cảnh Thâm đang nắm giữ.',
        'Khi bà nội Mặc triệu tập cuộc họp khẩn giữa đêm, bản lĩnh từng là vũ khí sắc bén nhất của nữ thư ký hạng A đã hoàn toàn sụp đổ dưới sức ép nghẹt thở của chốn hào môn. Bạn không kịp bảo vệ hồ sơ chuyển viện độc lập cho mẹ; bác sĩ Trịnh Khải lập tức vin vào lý do “bệnh nhân không đủ điều kiện chuyển tuyến khẩn” để giữ mẹ bạn lại khoa cũ, còn Mặc Cảnh Thâm bị cô lập trong cuộc chiến cổ phần dữ dội đến mức không thể rời khỏi phòng họp.',
        'Mưa tháng Mười một lại đập dữ dội vào khung kính hành lang bệnh viện lạnh ngắt mùi thuốc sát trùng. Bạn ngồi co ro trên băng ghế inox, hai bàn tay run bần bật nắm chặt tờ thông báo chấm dứt hợp đồng lao động lẫn văn bản vô hiệu hóa bản hợp đồng hôn nhân vừa được luật sư nhà họ Mặc gửi tới. Từ phòng hồi sức cấp cứu phía cuối hành lang, đèn báo đỏ vẫn chớp tắt chậm rãi như nhịp đếm ngược của cơn ác mộng kiếp trước đang quay lại từng chút một.',
        'Trong khoảnh khắc nước mắt nóng hổi rơi nhòe xuống dòng chữ “Điều khoản số bảy” trên bản sao nhàu nát, bạn cay đắng nhận ra: được sống lại một đời không phải tấm vé đảm bảo chiến thắng. Giữa chốn hào môn ăn thịt người không nhả xương này, chỉ cần đánh mất sự tỉnh táo và bản lĩnh của chính mình, ván cờ dù biết trước đáp án vẫn sẽ vỡ tan trong gang tấc.',
      ],
      briefParagraphs: [
        'Liên tiếp đánh mất bình tĩnh khiến bạn rơi trọn vào bẫy truyền thông và thủ tục y tế của phe Mặc Minh – Bạch Nhược Hy. Bản hợp đồng bị vô hiệu hóa, cổ phiếu Mặc thị chao đảo còn mẹ bạn bị kẹt lại khoa cũ trong nguy hiểm.',
        'Ngồi cô độc giữa hành lang bệnh viện lạnh buốt mùi thuốc sát trùng, bạn bật khóc nhận ra: sống lại một đời mà đánh mất bản lĩnh tỉnh táo thì vẫn sẽ gục ngã trước sóng gió hào môn.',
      ],
      ending: {
        id: 'hdhn_sad_broken',
        code: 'SAD ENDING · 5/6',
        title: 'Gục Ngã Trước Hào Môn',
        subtitle: 'Bản lĩnh cạn kiệt khiến bạn đánh mất thế chủ động trước âm mưu tàn khốc của gia tộc họ Mặc.',
        tier: 'sad',
        summary:
          'Những quyết định cảm tính và sơ hở liên tiếp đã khiến bạn kiệt sức trước áp lực hào môn. Hãy giữ vững cái đầu lạnh và bản lĩnh ở lần chơi lại để lật ngược thế cờ.',
      },
    },
    {
      statKey: 'affection',
      threshold: 15,
      chapterTitle: 'Kết cục Buồn · Đơn ly hôn lặp lại',
      location: 'Phòng Chủ tịch tầng 38 · Chiều mưa xám bạc',
      paragraphs: [
        'Suốt chặng đường sống chung dưới một mái nhà, vết thương kiếp trước khiến bạn hết lần này đến lần khác dựng tường băng lạnh lùng, đẩy mọi sự quan tâm vụng về của Mặc Cảnh Thâm ra xa và xem anh đơn thuần như một đối tác giao dịch cần đề phòng. Từng mảnh tin tưởng mỏng manh cuối cùng cũng rạn vỡ khi anh đứng trước áp lực hội đồng quản trị mà người vợ trên danh nghĩa lại hoàn toàn đứng ngoài nhìn anh chống chọi.',
        'Buổi chiều mưa nặng hạt hệt như ngày ký hợp đồng đầu tiên, không khí trong phòng Chủ tịch tầng ba mươi tám lạnh lẽo hơn cả tuyết đầu đông. Mặc Cảnh Thâm đứng sau bàn gỗ óc chó, sắc mặt nhợt nhạt sau nhiều đêm mất ngủ, lặng lẽ đẩy qua mặt bàn hai thứ: một tập hồ sơ xác nhận ca phẫu thuật của mẹ bạn tại Bệnh viện Quốc tế đã được anh âm thầm thanh toán trọn gói bằng tài sản cá nhân — và một tờ đơn ly hôn đã ký sẵn tên anh ở góc dưới.',
        '“Ca mổ của bác gái có giáo sư Lâm bảo đảm, sẽ không ai trong nhà họ Mặc đụng được vào bà nữa,” giọng anh bình thản đến mức nghe như vỡ vụn ở từng âm cuối. “Em thắng rồi, thư ký Diệp. Tôi không phá Điều khoản số bảy, cũng không bao giờ ràng buộc em vào vũng bùn của nhà họ Mặc nữa.” Anh xoay người nhìn ra khung kính mù mưa, để lại hộp kính đựng chiếc đồng hồ cũ ngày 14/11 đã phủ một lớp bụi mờ trên kệ sách mà bạn chưa bao giờ kịp hiểu hết ý nghĩa.',
        'Khi cánh cửa gỗ lim khép lại sau lưng bạn, tờ đơn ly hôn lạnh ngắt trên tay bỗng nặng trĩu như đúng ngày định mệnh của kiếp trước. Mẹ bạn bình an, nhưng trái tim bạn lại trống hoác một khoảng không không gì lấp đầy nổi — hai con người từng mang chung vết thương, cuối cùng vẫn lạc mất nhau chỉ vì chẳng ai dám hạ phòng bị trước một bước.',
      ],
      briefParagraphs: [
        'Quá nhiều lần giữ khoảng cách lạnh lùng và khước từ sự chân thành của Mặc Cảnh Thâm khiến niềm tin giữa hai người hoàn toàn đóng băng. Một chiều mưa tầng 38, anh lặng lẽ trao lại giấy xác nhận đã lo trọn ca mổ cho mẹ bạn — cùng tờ đơn ly hôn đã ký sẵn.',
        'Lịch sử kiếp trước lặp lại trong lặng lẽ đau đớn: không ai phá Điều khoản số bảy, nhưng hai trái tim chưa từng kịp hiểu nhau đã mãi mãi bước qua đời nhau.',
      ],
      ending: {
        id: 'hdhn_sad_divorce',
        code: 'SAD ENDING · 6/6',
        title: 'Đơn Ly Hôn Lặp Lại',
        subtitle: 'Tường băng phòng bị quá dày khiến bạn và Mặc Cảnh Thâm một lần nữa kết thúc bằng tờ đơn ly hôn.',
        tier: 'sad',
        summary:
          'Sự lạnh lùng và nghi kỵ kéo dài đã làm cạn kiệt tâm ý của Mặc Cảnh Thâm. Hãy thử mở lòng và sát cánh cùng anh ở lượt chơi tiếp theo để chạm tới sự thật đằng sau kiếp trước.',
      },
    },
  ],
}
