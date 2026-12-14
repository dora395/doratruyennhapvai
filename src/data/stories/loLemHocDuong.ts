import type { StoryDefinition } from '../../types/story'

export const loLemHocDuong: StoryDefinition = {
  id: 'lo-lem-hoc-duong',
  slug: 'lo-lem-hoc-duong',
  title: 'Lọ Lem Học Đường',
  genre: 'Học Đường',
  genreSlug: 'hoc-duong',
  subgenres: ['Học Đường', 'Xuyên Sách', 'Hài Hước · Lãng Mạn'],
  accentColor: '#f0c040',
  glowColor: 'rgba(240, 192, 64, 0.36)',
  coverImage: './covers/lo-lem-hoc-duong.svg',
  protagonist: 'Trịnh Bảo Ngân',
  protagonistAge: '17 tuổi',
  protagonistSummary:
    'Cô sinh viên đại học 20 tuổi ngủ quên khi đọc truyện teen rồi xuyên vào đúng nữ chính Lọ Lem con gái cô bếp trưởng trường quý tộc Vân Sơn — hai tuần trước màn bị vu oan ăn cắp đồng hồ nửa tỷ.',
  readCountDisplay: '1.765',
  estimatedMinutes: 12,
  totalEndings: 4,
  hook: 'Bạn tỉnh dậy trong cuốn truyện teen mình đọc dở đêm qua — thành Lọ Lem Trịnh Bảo Ngân, con gái cô bếp trưởng nhà ăn trường quý tộc Vân Sơn. Hai tuần nữa bạn sẽ bị vu ăn cắp đồng hồ nửa tỷ của cậu ấm Kiều Nam Phong và bị đuổi học. Sáng nay hắn bắt bạn làm trợ lý riêng, y như trong sách. Rồi hắn cúi xuống thì thầm một câu sách không hề có: “Tuần sau, đừng mở cặp khi không có tôi đứng cạnh.”',
  synopsis:
    'Ngủ quên khi đọc dở cuốn tiểu thuyết teen “Lọ Lem Học Đường”, bạn — một sinh viên đại học 20 tuổi — bỗng tỉnh dậy trong thân xác nữ chính 17 tuổi Trịnh Bảo Ngân, học trường quý tộc Vân Sơn theo suất con nhân viên vì mẹ cô là bếp trưởng nhà ăn. Bạn thuộc lòng kịch bản: thứ Sáu tuần trước Ngân lỡ tay làm rơi điện thoại của cậu ấm Kiều Nam Phong vào nồi canh chua; sáng nay hắn bắt cô làm trợ lý riêng trừ nợ; và đúng hai tuần nữa chiếc đồng hồ nửa tỷ của hắn sẽ “biến mất” khỏi tủ đồ rồi nằm gọn trong cặp cô, khiến cô bị đuổi học và mẹ mất việc. Nhưng ngay sáng đầu tiên, Kiều Nam Phong lại cúi xuống nói một câu hoàn toàn không có trong nguyên tác.',
  openingTip:
    'Kiều Nam Phong đang hành xử khác nguyên tác! Hãy giữ sự lanh trí của một sinh viên 20 tuổi để dò xem hắn chỉ đang cảnh giác kẻ gian — hay chính hắn cũng biết trước kịch bản — đồng thời bảo vệ mẹ ở nhà ăn trường.',
  characters: [
    {
      name: 'Trịnh Bảo Ngân',
      role: 'Bạn nhập vai · Nữ sinh xuyên sách',
      tagline: 'Vỏ ngoài 17 tuổi nhưng bên trong là linh hồn sinh viên 20 tuổi tỉnh táo, không dễ bị bắt nạt.',
      avatarInitials: 'BN',
      accent: '#f0c040',
    },
    {
      name: 'Kiều Nam Phong',
      role: 'Cậu ấm nhà họ Kiều · Lớp 11A1',
      tagline: 'Đẹp trai, miệng độc, nổi tiếng ngang tàng — nhưng câu thì thầm sáng nay lại khiến mọi kịch bản đảo lộn.',
      avatarInitials: 'NP',
      accent: '#60b8f0',
    },
    {
      name: 'Lâm Khả Vy',
      role: 'Hoa khôi trường Vân Sơn',
      tagline: 'Nụ cười ngọt ngào như thiên thần, nhưng trong nguyên tác chính cô ta là kẻ nhét chiếc đồng hồ vào cặp bạn.',
      avatarInitials: 'KV',
      accent: '#e86080',
    },
  ],
  stats: [
    {
      key: 'wit',
      label: 'Lanh trí',
      initial: 55,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'affection',
      label: 'Tâm ý Nam Phong',
      initial: 40,
      min: 0,
      max: 100,
      color: '#e86080',
    },
    {
      key: 'reputation',
      label: 'Uy tín ở trường',
      initial: 45,
      min: 0,
      max: 100,
      color: '#40d888',
    },
  ],
  startNodeId: 'ch1_whisper',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết học đường xuyên sách hài hước lãng mạn "Lọ Lem Học Đường". Người chơi nhập vai Trịnh Bảo Ngân (linh hồn sinh viên 20 tuổi xuyên vào nữ chính 17 tuổi con gái cô bếp trưởng trường quý tộc Vân Sơn), đối diện cậu ấm Kiều Nam Phong miệng độc nhưng bí mật bảo vệ cô, và hoa khôi mưu mô Lâm Khả Vy. Văn phong trẻ trung, dí dỏm, có cao trào đấu trí học đường và rung động ngọt ngào.',
  nodes: {
    ch1_whisper: {
      id: 'ch1_whisper',
      chapter: 1,
      chapterTitle: 'Câu thoại không có trong nguyên tác',
      location: 'Lớp 11A1 · Trường quý tộc Vân Sơn (Tiết 1)',
      paragraphs: [
        'Nắng sáng hắt qua khung cửa kính sát trần của lớp 11A1, chiếu thẳng lên bảng tên vàng chói “Học viện Quốc tế Vân Sơn”. Bạn nhìn xuống bộ đồng phục váy xếp ly xanh navy trên người mình mà vẫn chưa hết bàng hoàng: đêm qua bạn còn đang cằn nhằn tác giả cuốn truyện teen “Lọ Lem Học Đường” viết nữ chính quá ngây thơ, sáng nay mở mắt đã thành chính Trịnh Bảo Ngân 17 tuổi!',
        'Theo đúng kịch bản bạn thuộc làu, thứ Sáu tuần trước nguyên chủ lỡ làm rơi điện thoại của cậu ấm Kiều Nam Phong vào nồi canh chua của mẹ cô ở căng tin. Sáng nay hắn đến bàn bạn ném xuống một tờ giấy nợ bắt làm trợ lý riêng một tháng — và đúng hai tuần nữa, hoa khôi Lâm Khả Vy sẽ lén nhét chiếc đồng hồ Thụy Sĩ trị giá nửa tỷ của hắn vào cặp bạn để ép đuổi học, khiến mẹ bạn mất luôn việc bếp trưởng.',
        'Cả lớp đang nín thở hóng kịch hay khi Kiều Nam Phong chống hai tay lên bàn học của bạn, bóng dáng cao lớn phủ kín trang vở. Hắn nhướng mày hất cằm ra vẻ đại thiếu gia ngang ngược: “Trịnh Bảo Ngân, từ hôm nay tan học phải đi mua trà sữa ít đường cho tôi trừ nợ cái điện thoại ngâm canh chua.” Nhưng đúng lúc nghiêng người sát tai bạn để cả lớp tưởng hắn đang dọa nạt, giọng hắn bỗng hạ thấp xuống trầm hẳn, lạnh mà cực kỳ nghiêm túc: “Tuần sau, đừng bao giờ mở cặp khi không có tôi đứng cạnh.”',
      ],
      briefParagraphs: [
        'Bạn xuyên vào cuốn truyện teen thành nữ chính Lọ Lem Trịnh Bảo Ngân — con gái cô bếp trưởng trường quý tộc Vân Sơn, hai tuần trước màn bị vu oan ăn cắp chiếc đồng hồ nửa tỷ của cậu ấm Kiều Nam Phong.',
        'Sáng nay hắn chống tay lên bàn bắt bạn làm trợ lý riêng y như nguyên tác — nhưng bất ngờ cúi sát tai thì thầm một câu sách không hề có: “Tuần sau, đừng mở cặp khi không có tôi đứng cạnh.”',
      ],
      choices: [
        {
          id: 'll1_probe',
          text: 'Giữ vẻ bình tĩnh, hạ giọng đáp lại vừa đủ để hai người nghe: “Cậu cũng biết tuần sau chiếc đồng hồ trên tay mình sẽ đi lạc à?”',
          nextNodeId: 'ch2_rooftop_talk',
          highlight: true,
          effects: { wit: 20, affection: 20 },
        },
        {
          id: 'll1_standup',
          text: 'Đứng thẳng dậy đối mặt trước cả lớp thay vì cúi đầu: đòi lập hợp đồng trợ lý có bảng giá trừ nợ minh bạch từng ly trà sữa',
          nextNodeId: 'ch2_contract_banter',
          effects: { wit: 15, reputation: 20, affection: 10 },
        },
        {
          id: 'll1_watch_vy',
          text: 'Lờ đi vẻ trêu chọc của hắn, liếc ngay sang bàn hoa khôi Lâm Khả Vy xem cô ta phản ứng thế nào khi thấy Nam Phong đứng sát mình',
          nextNodeId: 'ch2_canteen_trap',
          effects: { wit: 20, reputation: 10 },
        },
      ],
      customReactions: [
        {
          keywords: ['dong ho', 'xuyen', 'sach', 'biet truoc', 'tai sao'],
          response:
            'Câu hỏi đánh thẳng vào tim đen của bạn khiến đồng tử Kiều Nam Phong khẽ co lại trong nửa giây — khóe môi hắn đột ngột cong lên vẻ thú vị chưa từng có.',
          targetNodeId: 'ch2_rooftop_talk',
          effects: { wit: 20, affection: 20 },
        },
        {
          keywords: ['hop dong', 'tien', 'tra sua', 'ca lop', 'cong bang'],
          response:
            'Màn trả giá sòng phẳng kiểu sinh viên đại học của bạn khiến cả lớp 11A1 bật cười ồ lên, còn Kiều Nam Phong thì ngẩn ra rõ lâu.',
          targetNodeId: 'ch2_contract_banter',
          effects: { reputation: 20, wit: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_rooftop_talk',
    },

    ch2_rooftop_talk: {
      id: 'ch2_rooftop_talk',
      chapter: 2,
      chapterTitle: 'Bí mật trên sân thượng lộng gió',
      location: 'Sân thượng tòa nhà A · Giờ nghỉ trưa',
      paragraphs: [
        'Vừa nghe bạn nhắc khẽ tới “chiếc đồng hồ sẽ đi lạc”, Kiều Nam Phong sững người đúng ba giây, sau đó trực tiếp kéo cổ tay áo khoác của bạn đi thẳng lên sân thượng tòa nhà A ngay khi chuông nghỉ trưa vang lên.',
        'Gió trưa thổi tung mái tóc đen mềm của hắn. Hắn thả tay ra, dựa lưng vào lan can nhìn chằm chằm vào bạn với ánh mắt hoàn toàn khác hẳn chàng thiếu gia nông nổi trong sách: “Nói đi, Trịnh Bảo Ngân. Tại sao cậu biết chuyện chiếc đồng hồ? Đừng nói với tôi là cậu đoán mò — chiếc đồng hồ đó sáng nay tôi còn chưa đeo đi học.”',
        'Tim bạn đập thình thịch! Đúng rồi — trong sách hắn chỉ mới nhận chiếc đồng hồ kỷ niệm đó vào sinh nhật Chủ nhật này! Bạn chợt nảy ra một nghi vấn động trời: nếu hắn chưa từng nhắc đến chiếc đồng hồ mà lại dặn bạn “tuần sau đừng mở cặp một mình”, phải chăng Kiều Nam Phong đã **trọng sinh** từ tương lai sau khi biết bạn bị oan, hoặc đã nghe lén được kế hoạch của Lâm Khả Vy?',
      ],
      briefParagraphs: [
        'Nghe bạn nhắc đến chiếc đồng hồ, Kiều Nam Phong kéo thẳng bạn lên sân thượng gặng hỏi: sáng nay hắn thậm chí còn chưa đeo nó đi học, sao bạn lại biết trước?',
        'Bạn chợt nhận ra một khả năng chấn động: lý do hắn dặn bạn đừng mở cặp tuần sau có thể là vì hắn đã biết trước tương lai — hoặc đã phát hiện mưu đồ của Lâm Khả Vy!',
      ],
      choices: [
        {
          id: 'll2a_test_rebirth',
          text: 'Thử thả một câu mồi cực chuẩn từ chương cuối cuốn sách: “Vì tôi mơ thấy mình bị đuổi học, còn cậu thì đứng dưới mưa trước cổng nhà ăn cả tiếng đồng hồ”',
          nextNodeId: 'ch3_plot_alliance',
          highlight: true,
          effects: { affection: 30, wit: 15 },
        },
        {
          id: 'll2a_stay_sharp',
          text: 'Giấu chuyện xuyên sách, điềm nhiên đáp rằng mình nghe loáng thoáng vài nữ sinh bàn tán chuyện giấu đồ giá trị vào cặp mình để gài bẫy',
          nextNodeId: 'ch3_locker_setup',
          effects: { wit: 25, reputation: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_plot_alliance',
    },

    ch2_contract_banter: {
      id: 'ch2_contract_banter',
      chapter: 2,
      chapterTitle: 'Bản hợp đồng trà sữa 14 trang',
      location: 'Căng tin trường Vân Sơn · Giờ ăn trưa',
      paragraphs: [
        'Thay vì rưng rưng nước mắt như nữ chính nguyên tác, bạn đứng phắt dậy rút sổ ghi chép ra tính toán rành rọt trước cả lớp: “Điện thoại cậu đời mới nhất trừ khấu hao rơi canh chua còn 28 triệu. Lương trợ lý học sinh chuẩn thị trường là 150 nghìn một tiếng. Tôi chỉ làm ngoài giờ học, cấm sai vặt vô lý và không chịu trách nhiệm nếu cậu tự đánh mất đồ đạc cá nhân như… đồng hồ chẳng hạn.”',
        'Cả lớp 11A1 ồ lên cười khoái chí. Lần đầu tiên có người dám cò kè bảng giá sòng phẳng với đại thiếu gia Kiều Nam Phong! Bản thân hắn cũng không hề tức giận — ngược lại, đôi mắt sáng rực lên vẻ kinh ngạc pha lẫn thích thú: “Khá lắm, Trịnh Bảo Ngân. Chốt luôn điều khoản cuối của cậu — nếu tôi mất đồng hồ, tôi tự đền gấp đôi cho cậu.”',
        'Trưa hôm đó xuống căng tin phụ mẹ chia khay cơm, bạn thấy Lâm Khả Vy đang ngọt ngào đứng cạnh tủ đựng đồ của đội bóng — ngay sát dãy tủ cá nhân của lớp 11A1 — mắt liếc liên tục về phía chiếc cặp vải của bạn đang treo trên móc.',
      ],
      briefParagraphs: [
        'Bạn đứng thẳng dậy tính khấu hao điện thoại và lập hợp đồng trừ nợ rành rọt trước cả lớp, khiến ai nấy bật cười thán phục còn Kiều Nam Phong thì cực kỳ thích thú.',
        'Buổi trưa phụ mẹ ở căng tin, bạn bắt gặp Lâm Khả Vy lén lút quan sát dãy tủ cá nhân của lớp 11A1 và chiếc cặp của bạn.',
      ],
      choices: [
        {
          id: 'll2b_trap_vy',
          text: 'Báo ngay cho Kiều Nam Phong biết hành tung đáng ngờ của Lâm Khả Vy để hai người cùng giăng bẫy ngược lại cô ta',
          nextNodeId: 'ch3_locker_setup',
          highlight: true,
          effects: { wit: 25, affection: 20 },
        },
        {
          id: 'll2b_protect_mom',
          text: 'Ưu tiên ghé qua bếp gặp mẹ, khéo léo nhắc mẹ gắn thêm khóa tủ cá nhân và giữ hóa đơn nhập thực phẩm cẩn thận phòng bị chơi xấu',
          nextNodeId: 'ch2_canteen_trap',
          effects: { reputation: 20, wit: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_locker_setup',
    },

    ch2_canteen_trap: {
      id: 'ch2_canteen_trap',
      chapter: 2,
      chapterTitle: 'Cơn sóng ngầm ở nhà ăn Vân Sơn',
      location: 'Khu bếp căng tin · Chiều muộn',
      paragraphs: [
        'Quả nhiên không ngoài dự đoán của một độc giả đọc thuộc từng chương! Trước khi màn vu oan chiếc đồng hồ diễn ra, Lâm Khả Vy luôn thích khởi động bằng cách gây áp lực lên mẹ bạn — cô bếp trưởng hiền lành ở nhà ăn trường.',
        'Chiều hôm đó, nhóm bạn thân của Lâm Khả Vy cố tình kêu ca rằng món súp gà trong khay bị bỏ quá nhiều tiêu gây dị ứng, kéo cả thầy giám thị xuống căng tin đòi kỷ luật mẹ bạn. Mẹ bạn cuống quýt cúi đầu xin lỗi dù bà chẳng hề bỏ tiêu vào nồi súp trẻ nhỏ.',
        'Bạn bước ra chắn ngay trước mặt mẹ, bình tĩnh mở điện thoại quay lại khay đồ ăn: trên miệng bát súp còn nguyên hạt tiêu xay khô nổi lềnh bềnh chưa hề ngấm nước nóng — chứng tỏ vừa mới bị ai đó rắc thẳng từ lọ tiêu trên bàn ăn xuống cách đây chưa đầy một phút! Đúng lúc đó, Kiều Nam Phong sải bước từ cửa căng tin tiến vào, tiện tay cầm ngay lọ tiêu trên bàn của nhóm Khả Vy giơ lên trước mặt thầy giám thị.',
      ],
      briefParagraphs: [
        'Nhóm bạn của Lâm Khả Vy cố tình rắc tiêu vào bát súp gà rồi gọi giám thị tới đòi kỷ luật mẹ bạn ở nhà ăn.',
        'Bạn lập tức bước ra vạch trần hạt tiêu còn khô nổi trên mặt nước chưa kịp ngấm — đúng lúc Kiều Nam Phong xuất hiện, cầm ngay lọ tiêu trên bàn nhóm kia làm bằng chứng minh oan cho mẹ bạn.',
      ],
      choices: [
        {
          id: 'll2c_teamup',
          text: 'Cảm ơn Nam Phong bằng một hộp cơm sườn mẹ nấu cực ngon, nhân tiện hẹn hắn bàn cách đối phó màn “đồng hồ biến mất” tuần tới',
          nextNodeId: 'ch3_plot_alliance',
          highlight: true,
          effects: { affection: 25, reputation: 20 },
        },
        {
          id: 'll2c_camera',
          text: 'Đề nghị thầy giám thị trích xuất camera hành lang căng tin để răn đe nhóm Lâm Khả Vy công khai trước toàn khối',
          nextNodeId: 'ch3_locker_setup',
          effects: { reputation: 25, wit: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_plot_alliance',
    },

    ch3_plot_alliance: {
      id: 'ch3_plot_alliance',
      chapter: 3,
      chapterTitle: 'Đồng minh phá đảo kịch bản',
      location: 'Quán trà sữa góc phố gần trường · Chiều thứ Sáu',
      paragraphs: [
        'Khi nghe bạn nhắc đến cảnh “đứng dưới mưa trước cổng nhà ăn cả tiếng đồng hồ”, cả người Kiều Nam Phong như bị điện giật! Cốc trà sữa ít đường trên tay hắn suýt rơi xuống bàn. Hắn nhìn bạn thật lâu rồi bất giác bật cười đầy nhẹ nhõm, đưa tay xoa nhẹ mái tóc đang hơi rối của mình.',
        '“Trời đất ơi… vậy ra không phải chỉ mình tôi phát điên,” hắn hạ giọng cười khẽ, ánh mắt long lanh vẻ chân thành hiếm thấy. “Kiếp trước, sau khi cậu bị đuổi học vì chiếc đồng hồ, mãi hai năm sau tôi mới xem được đoạn camera cũ chứng minh Lâm Khả Vy tự tay bỏ nó vào cặp cậu. Tôi chạy tới cổng nhà ăn cũ dưới trời mưa thì hai mẹ con cậu đã chuyển đi mất rồi. Mở mắt quay lại đúng tuần này, tôi thề bằng mọi giá sẽ không để kịch bản khốn kiếp đó lặp lại.”',
        'Trái tim sinh viên 20 tuổi tưởng đã chai sạn của bạn bất ngờ lỡ mất một nhịp! Thì ra cậu ấm miệng độc trước mặt là một kẻ trọng sinh quay về chỉ để chuộc lỗi và bảo vệ bạn! Bạn mỉm cười chìa tay ra qua bàn trà sữa: “Vậy hợp tác nhé, Kiều đại thiếu gia — lần này chúng ta diễn cho Lâm Khả Vy một vở kịch để đời luôn.”',
      ],
      briefParagraphs: [
        'Kiều Nam Phong chấn động khi nghe bạn nhắc đúng cảnh đứng dưới mưa ở kiếp trước — hóa ra hắn thật sự đã trọng sinh từ hai năm sau khi biết bạn bị Lâm Khả Vy đổ oan!',
        'Hai người chính thức bắt tay lập liên minh phá vỡ nguyên tác: tuần sau khi chiếc đồng hồ xuất hiện, chính kẻ gài bẫy sẽ tự chui vào lưới.',
      ],
      choices: [
        {
          id: 'll3p_smart_trap',
          text: 'Đặt một chiếc đồng hồ mô hình giống hệt kèm thẻ định vị mini vào tủ đồ của Nam Phong để bắt quả tang Lâm Khả Vy ngay tại trận',
          nextNodeId: 'ch4_showdown_hall',
          highlight: true,
          effects: { wit: 25, affection: 20, reputation: 15 },
        },
        {
          id: 'll3p_tease_him',
          text: 'Nhân cơ hội trêu ngược cậu ấm trọng sinh: “Vậy chuyện bắt tôi mua trà sữa trừ nợ điện thoại là cậu cố tình kiếm cớ ở cạnh tôi đúng không?”',
          nextNodeId: 'ch4_showdown_hall',
          effects: { affection: 30, wit: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_showdown_hall',
    },

    ch3_locker_setup: {
      id: 'ch3_locker_setup',
      chapter: 3,
      chapterTitle: 'Chiếc bẫy trong phòng thay đồ',
      location: 'Dãy tủ cá nhân tầng 2 · Thứ Hai tuần sau',
      paragraphs: [
        'Sáng thứ Hai — đúng ngày định mệnh trong cuốn tiểu thuyết. Kiều Nam Phong cố tình đeo chiếc đồng hồ Thụy Sĩ phiên bản giới hạn rồi tháo ra cất vào tủ đồ trước tiết Thể dục, dưới ánh mắt sáng rực đầy toan tính của Lâm Khả Vy.',
        'Nhưng cô hoa khôi hoàn toàn không biết rằng, bên trong chiếc cặp vải của bạn hôm nay không chỉ có sách vở mà còn có một chiếc camera hành trình siêu nhỏ mượn từ câu lạc bộ nhiếp ảnh, và khóa kéo cặp đã được bạn rắc nhẹ một lớp phấn huỳnh quang vô hình chỉ phát sáng dưới đèn UV!',
        'Cuối tiết Thể dục, đúng y như nguyên tác: Lâm Khả Vy hớt hải chạy tới báo với giáo viên chủ nhiệm rằng tủ đồ của Kiều Nam Phong bị cạy mở và chiếc đồng hồ nửa tỷ đã biến mất — rồi đầy “vô tình” chỉ tay về phía chiếc cặp của bạn.',
      ],
      briefParagraphs: [
        'Đúng thứ Hai định mệnh, Lâm Khả Vy dẫn giáo viên chủ nhiệm tới tố cáo chiếc đồng hồ nửa tỷ của Kiều Nam Phong biến mất và chỉ thẳng vào cặp của bạn.',
        'Cô ta không hề biết khóa kéo cặp bạn đã rắc sẵn phấn huỳnh quang vô hình và chiếc camera mini trong góc tủ đã ghi trọn mọi thứ.',
      ],
      choices: [
        {
          id: 'll3l_expose_all',
          text: 'Mỉm cười mở cặp ngay trước mặt toàn lớp, sau đó bật chiếc đèn UV mini soi thẳng vào đầu ngón tay đang phát sáng xanh lè của Lâm Khả Vy',
          nextNodeId: 'ch4_showdown_hall',
          highlight: true,
          effects: { wit: 30, reputation: 25 },
        },
        {
          id: 'll3l_let_phong',
          text: 'Nháy mắt ra hiệu cho Kiều Nam Phong bước lên giơ chiếc đồng hồ thật vẫn đang đeo ngay dưới tay áo khoác của hắn ra trước toàn trường',
          nextNodeId: 'ch4_showdown_hall',
          effects: { affection: 25, reputation: 20, wit: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_showdown_hall',
    },

    ch4_showdown_hall: {
      id: 'ch4_showdown_hall',
      chapter: 4,
      chapterTitle: 'Cú lật kèo rúng động Vân Sơn',
      location: 'Hội trường nhỏ & Hành lang hoàng hôn · Trường Vân Sơn',
      paragraphs: [
        'Màn kịch hạ màn ngoạn mục hơn cả phim truyền hình! Khi Kiều Nam Phong thản nhiên kéo tay áo lên để lộ chiếc đồng hồ thật vẫn yên vị trên cổ tay, còn bạn trình chiếu đoạn clip rõ nét cảnh Lâm Khả Vy lén nhét chiếc đồng hồ giả vào cặp bạn kèm đôi bàn tay lấp lánh bột huỳnh quang, cả lớp 11A1 vỡ òa kinh ngạc.',
        'Hiệu trưởng trực tiếp xin lỗi hai mẹ con bạn, thăng chức quản lý dinh dưỡng cho mẹ bạn và hủy bỏ hoàn toàn mọi đồn đoán ác ý. Từ cô Lọ Lem bị coi thường, Trịnh Bảo Ngân trở thành nữ sinh đỉnh cao trí tuệ được cả trường nể phục.',
        'Hoàng hôn nhuộm vàng dọc hành lang tầng hai vắng người. Kiều Nam Phong đi sóng vai bên bạn, cầm hai ly trà sữa ít đường, bất chợt dừng bước nhìn thẳng vào mắt bạn: “Kịch bản gốc kết thúc ở đây rồi đấy, Trịnh Bảo Ngân. Không còn nợ điện thoại, cũng không còn ai dám bắt nạt cậu nữa… Vậy từ ngày mai, tôi còn được phép đứng cạnh cậu mở cặp nữa không?”',
      ],
      briefParagraphs: [
        'Màn vạch trần với đồng hồ thật, bột huỳnh quang và video bằng chứng khiến Lâm Khả Vy sụp đổ hoàn toàn. Mẹ bạn được trường xin lỗi và thăng chức quản lý dinh dưỡng.',
        'Dưới nắng hoàng hôn hành lang vắng, Kiều Nam Phong đưa bạn ly trà sữa, hỏi khẽ: “Kịch bản cũ kết thúc rồi… từ ngày mai, tôi còn được đứng cạnh cậu nữa không?”',
      ],
      choices: [
        {
          id: 'll4_true_couple',
          text: 'Cầm lấy ly trà sữa cười rạng rỡ: “Hợp đồng trợ lý hết hạn rồi, nhưng vị trí bạn trai chính thức thì còn đang tuyển đấy — cậu dám ứng tuyển không?”',
          nextNodeId: 'end_rewrite_destiny',
          highlight: true,
          requires: { stat: 'affection', min: 70 },
          lockedHint: 'Cần Tâm ý Nam Phong ≥ 70 để mở khóa kết cục Chân Tình',
        },
        {
          id: 'll4_secret_duo',
          text: 'Nâng ly trà sữa cụng nhẹ với hắn: “Hai kẻ phá đảo nguyên tác mà không về một đội thì phí cả màn xuyên sách lẫn trọng sinh này!”',
          nextNodeId: 'end_plot_breakers',
          requires: { stat: 'wit', min: 80 },
          lockedHint: 'Cần Lanh trí ≥ 80 để mở khóa kết cục Ẩn Phá Đảo Nguyên Tác',
        },
        {
          id: 'll4_scholar',
          text: 'Mỉm cười đặt mục tiêu lớn hơn: “Đợi tôi giật học bổng toàn phần thủ khoa Vân Sơn trước đã, lúc đó đứng ngang hàng với cậu mới oai!”',
          nextNodeId: 'end_top_scholar',
        },
        {
          id: 'll4_sweet_slow',
          text: 'Khẽ gật đầu đầy dịu dàng: “Không cần vội — chúng ta cứ bắt đầu từ bạn cùng bàn mỗi ngày đi học cùng nhau trước đã nhé.”',
          nextNodeId: 'end_glass_slipper_free',
        },
      ],
      defaultCustomTargetNodeId: 'end_glass_slipper_free',
    },

    end_rewrite_destiny: {
      id: 'end_rewrite_destiny',
      chapter: 5,
      chapterTitle: 'Kết cục · Phá sách viết lại duyên',
      location: 'Cổng trường Vân Sơn · Ngày lễ tốt nghiệp',
      paragraphs: [
        'Vành tai cậu ấm Kiều Nam Phong đỏ bừng dưới nắng chiều — dáng vẻ ngượng ngùng hiếm có mà bạn chắc chắn cuốn tiểu thuyết gốc chưa bao giờ miêu tả nổi. Hắn khẽ cười, cầm lấy chiếc cặp vải của bạn khoác lên vai mình một cách cực kỳ tự nhiên.',
        'Từ ngày hôm đó, câu chuyện “Lọ Lem Học Đường” không còn là câu chuyện về cô gái yếu đuối chờ hoàng tử cứu nữa — mà là thanh xuân rực rỡ của hai người luôn đứng ngang vai nhau, cùng ôn thi đại học, cùng ăn cơm sườn ở căng tin mẹ nấu, và viết tiếp một cái kết ngọt ngào hơn nguyên tác gấp trăm lần.',
      ],
      briefParagraphs: [
        'Kiều Nam Phong đỏ tai mỉm cười khoác cặp lên vai bạn. Hai người viết lại hoàn toàn cuốn truyện thanh xuân — không còn Lọ Lem yếu đuối, chỉ có cặp đôi ngang tài ngang sức rực rỡ nhất Vân Sơn.',
      ],
      choices: [],
      ending: {
        id: 'llhd_rewrite',
        code: 'TRUE ENDING · 1/4',
        title: 'Phá Sách Viết Lại Duyên',
        subtitle: 'Thoát khỏi bi kịch nguyên tác, bảo vệ mẹ và chạm tới tình yêu thanh xuân trọn vẹn.',
        tier: 'true',
        summary:
          'Bạn đã dùng sự lanh trí của mình lật ngược hoàn toàn màn vu oan và biến cậu ấm trọng sinh thành người đồng hành chân thành nhất.',
      },
    },

    end_plot_breakers: {
      id: 'end_plot_breakers',
      chapter: 5,
      chapterTitle: 'Kết cục · Cặp đôi phá đảo Vân Sơn',
      location: 'Sân thượng tòa nhà A · Gió mùa hạ',
      paragraphs: [
        'Một người xuyên sách nắm giữ toàn bộ kịch bản, một người trọng sinh mang theo ký ức tương lai — khi hai bạn chính thức về chung một đội, cả học viện quý tộc Vân Sơn được phen đi từ bất ngờ này đến bất ngờ khác.',
        'Hai bạn lần lượt bóc phốt những quy định phân biệt con em nhân viên, giành giải nhất cuộc thi tranh biện quốc gia và biến câu lạc bộ học thuật thành nơi sôi nổi nhất trường. Dưới hoàng hôn mùa hạ, Nam Phong cười ghé tai bạn: “Tác giả viết cuốn truyện này mà thấy chúng ta chắc tức đến ngất mất!”',
      ],
      briefParagraphs: [
        'Cặp đôi xuyên sách + trọng sinh khuấy đảo toàn bộ học viện Vân Sơn, xóa bỏ định kiến trường quý tộc và viết nên huyền thoại thanh xuân có một không hai.',
      ],
      choices: [],
      ending: {
        id: 'llhd_breakers',
        code: 'SECRET ENDING · 2/4',
        title: 'Cặp Đôi Phá Đảo Nguyên Tác',
        subtitle: 'Liên minh “xuyên sách x trọng sinh” đỉnh cao nhất lịch sử trường Vân Sơn.',
        tier: 'secret',
        summary:
          'Trí tuệ sắc bén giúp bạn không chỉ cứu mình mà còn đổi mới cả ngôi trường quý tộc cùng Kiều Nam Phong.',
      },
    },

    end_top_scholar: {
      id: 'end_top_scholar',
      chapter: 5,
      chapterTitle: 'Kết cục · Học bá tự lập không cần hoàng tử',
      location: 'Lễ trao học bổng Thủ khoa · Đại học Quốc gia',
      paragraphs: [
        'Mang sẵn kiến thức đại học cộng thêm ý chí sắt đá, bạn bứt tốc ngoạn mục trở thành thủ khoa đầu ra của trường quý tộc Vân Sơn, giành học bổng toàn phần và giúp mẹ mở một chuỗi bếp ăn sạch vô cùng đắt khách.',
        'Ngày bạn nhận bằng khen trên sân khấu, dưới hàng ghế đầu vẫn có một chàng trai quen thuộc ôm bó hoa hướng dương rực rỡ cười híp mắt: “Thủ khoa Trịnh, giờ tôi đủ tiêu chuẩn xếp hàng làm trợ lý riêng cho cậu chưa?”',
      ],
      briefParagraphs: [
        'Bạn trở thành thủ khoa rực rỡ của Vân Sơn, giúp mẹ mở chuỗi bếp ăn riêng — còn Kiều Nam Phong tình nguyện ôm hoa hướng dương xếp hàng xin làm trợ lý ngược lại cho bạn.',
      ],
      choices: [],
      ending: {
        id: 'llhd_scholar',
        code: 'GOOD ENDING · 3/4',
        title: 'Nữ Vương Học Bá',
        subtitle: 'Tỏa sáng bằng chính thực lực của mình, để hoàng tử phải tự nguyện đuổi theo.',
        tier: 'good',
        summary:
          'Bạn ưu tiên tự chủ bản thân và gia đình, biến thân phận Lọ Lem thành câu chuyện truyền cảm hứng của cả ngôi trường.',
      },
    },

    end_glass_slipper_free: {
      id: 'end_glass_slipper_free',
      chapter: 5,
      chapterTitle: 'Kết cục · Thanh xuân dịu dàng bên nhau',
      location: 'Bàn cuối cạnh cửa sổ · Lớp 12A1',
      paragraphs: [
        'Không cần những lời hứa hẹn quá phô trương, hai bạn chọn làm bạn cùng bàn thân thiết nhất suốt những năm cấp ba rực rỡ. Mỗi sáng đi học có hai ly sữa đậu nành nóng mẹ bạn chuẩn bị, mỗi chiều tan học có bóng hai chiếc xe đạp đổ dài dưới hàng phượng vĩ.',
        'Giày thủy tinh có thể vỡ, nhưng sự tin tưởng chậm rãi lớn lên từng ngày giữa Trịnh Bảo Ngân và Kiều Nam Phong thì vững bền theo năm tháng.',
      ],
      briefParagraphs: [
        'Hai bạn chọn bước chậm rãi từ bạn cùng bàn thân thiết, gom góp từng kỷ niệm ngọt ngào suốt những năm tháng cấp ba đẹp nhất.',
      ],
      choices: [],
      ending: {
        id: 'llhd_sweet',
        code: 'SWEET ENDING · 4/4',
        title: 'Lọ Lem Không Cần Giày Thủy Tinh',
        subtitle: 'Nhẹ nhàng, trong trẻo và ấm áp như một buổi chiều mùa hạ.',
        tier: 'good',
        summary:
          'Tình cảm bắt đầu từ sự đồng hành giản dị và tôn trọng nhau, khép lại bằng một tuổi thanh xuân không chút tiếc nuối.',
      },
    },
  },
}
