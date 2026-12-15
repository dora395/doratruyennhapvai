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
  estimatedMinutes: 36,
  totalEndings: 6,
  hook: 'Bạn tỉnh dậy trong cuốn truyện teen mình đọc dở đêm qua — thành Lọ Lem Trịnh Bảo Ngân, con gái cô bếp trưởng nhà ăn trường quý tộc Vân Sơn. Tuần sau bạn sẽ bị vu ăn cắp đồng hồ nửa tỷ của cậu ấm Kiều Nam Phong và bị đuổi học. Sáng nay hắn bắt bạn làm trợ lý riêng, y như trong sách. Rồi hắn cúi xuống thì thầm một câu sách không hề có: “Tuần sau, đừng mở cặp khi không có tôi đứng cạnh.”',
  synopsis:
    'Ngủ quên khi đọc dở cuốn tiểu thuyết teen “Lọ Lem Học Đường”, bạn — một sinh viên đại học 20 tuổi — bỗng tỉnh dậy trong thân xác nữ chính 17 tuổi Trịnh Bảo Ngân, học trường quý tộc Vân Sơn theo suất con nhân viên vì mẹ cô là bếp trưởng nhà ăn. Bạn thuộc lòng kịch bản: thứ Sáu tuần trước Ngân lỡ tay làm rơi điện thoại của cậu ấm Kiều Nam Phong vào nồi canh chua; sáng nay hắn bắt cô làm trợ lý riêng trừ nợ; và đúng thứ Hai tuần sau chiếc đồng hồ nửa tỷ của hắn sẽ “biến mất” khỏi tủ đồ rồi nằm gọn trong cặp cô, khiến cô bị đuổi học và mẹ mất việc. Nhưng ngay sáng đầu tiên, Kiều Nam Phong lại cúi xuống nói một câu hoàn toàn không có trong nguyên tác — mở ra một ván cờ phá đảo kịch bản kéo dài suốt hai tuần đầy tiếng cười, âm mưu trường học và những rung động ngọt ngào.',
  openingTip:
    'Kiều Nam Phong đang hành xử khác nguyên tác! Hãy giữ sự lanh trí của một sinh viên 20 tuổi để dò xem hắn chỉ đang cảnh giác kẻ gian — hay chính hắn cũng nắm giữ ký ức từ tương lai — đồng thời bảo vệ mẹ khỏi những cơn sóng ngầm tại nhà ăn Vân Sơn.',
  characters: [
    {
      name: 'Trịnh Bảo Ngân',
      role: 'Bạn nhập vai · Nữ sinh xuyên sách',
      tagline: 'Vỏ ngoài 17 tuổi nhưng bên trong là linh hồn sinh viên 20 tuổi tỉnh táo, miệng sắc và thương mẹ hết lòng.',
      avatarInitials: 'BN',
      accent: '#f0c040',
    },
    {
      name: 'Kiều Nam Phong',
      role: 'Cậu ấm nhà họ Kiều · Lớp 11A1',
      tagline: 'Đẹp trai, miệng độc, nổi tiếng ngang tàng — nhưng câu thì thầm sáng nay lại ẩn chứa một bí mật động trời.',
      avatarInitials: 'NP',
      accent: '#60b8f0',
    },
    {
      name: 'Lâm Khả Vy',
      role: 'Hoa khôi trường Vân Sơn',
      tagline: 'Nụ cười ngọt ngào như thiên thần, nhưng phía sau là toan tính hãm hại cả bạn lẫn công việc của mẹ bạn.',
      avatarInitials: 'KV',
      accent: '#e86080',
    },
    {
      name: 'Cô Trịnh Ngọc Lan',
      role: 'Mẹ Bảo Ngân · Bếp trưởng nhà ăn Vân Sơn',
      tagline: 'Người phụ nữ tảo tần giữ lửa cho từng khay cơm sạch của học sinh, điểm tựa ấm áp nhất đời Bảo Ngân.',
      avatarInitials: 'NL',
      accent: '#40d888',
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
    'Bạn là người dẫn truyện cho tiểu thuyết học đường xuyên sách hài hước lãng mạn "Lọ Lem Học Đường". Người chơi nhập vai Trịnh Bảo Ngân (linh hồn sinh viên 20 tuổi xuyên vào nữ chính 17 tuổi con gái cô bếp trưởng trường quý tộc Vân Sơn), đối diện cậu ấm Kiều Nam Phong trọng sinh miệng độc nhưng bí mật bảo vệ cô, hoa khôi mưu mô Lâm Khả Vy và Phó phòng quản trị Trương Tấn muốn thay thầu nhà ăn. Văn phong trẻ trung, dí dỏm, có cao trào đấu trí học đường và rung động ngọt ngào.',
  nodes: {
    // =========================================================================
    // CHAPTER 1 — MỞ ĐẦU XUYÊN SÁCH
    // =========================================================================
    ch1_whisper: {
      id: 'ch1_whisper',
      chapter: 1,
      chapterTitle: 'Câu thoại không có trong nguyên tác',
      location: 'Lớp 11A1 · Học viện Quốc tế Vân Sơn (Sáng thứ Hai · Tiết 1)',
      paragraphs: [
        'Nắng sớm tháng Mười tràn qua khung cửa kính sát trần của lớp 11A1, rọi thẳng lên tấm huy hiệu mạ vàng lấp lánh trên ngực áo: “Học viện Quốc tế Vân Sơn”. Bạn nhìn xuống bàn tay thon gầy đang nắm chặt cây bút bi xanh, rồi liếc sang chiếc váy xếp ly xanh navy phẳng phiu trên người mình mà đầu óc vẫn còn ong ong như vừa chạy xong ba cái deadline xuyên đêm. Đêm qua bạn còn nằm trên giường ký túc xá cằn nhằn tác giả cuốn truyện teen “Lọ Lem Học Đường” viết nữ chính quá ngây thơ, dễ bị bắt nạt đến phát bực — vậy mà sáng nay mở mắt ra, bạn đã xuyên thẳng vào thân xác chính Trịnh Bảo Ngân 17 tuổi!',
        'Ký ức của nguyên chủ ùa về khớp từng chữ với những gì bạn vừa đọc. Bố mất sớm, mẹ bạn — cô Trịnh Ngọc Lan — là bếp trưởng khu nhà ăn trường Vân Sơn nên bạn mới được hưởng suất học phí con em nhân viên trong ngôi trường toàn con nhà tài phiệt này. Thứ Sáu tuần trước, nguyên chủ lỡ tay đánh rơi chiếc điện thoại đời mới của cậu ấm Kiều Nam Phong vào nồi canh chua cá lóc đang sôi sùng sục. Theo đúng kịch bản, sáng thứ Hai hôm nay hắn sẽ đập tờ giấy nợ xuống bàn, ép bạn làm trợ lý riêng một tháng — và đúng thứ Hai tuần sau, hoa khôi Lâm Khả Vy sẽ lén nhét chiếc đồng hồ Thụy Sĩ nửa tỷ của hắn vào cặp vải của bạn để vu oan ăn cắp, khiến bạn bị đuổi học còn mẹ bạn mất luôn việc làm.',
        'Chưa kịp hít sâu để tiêu hóa bi kịch đang đếm ngược từng ngày, bầu không khí ồn ã trong lớp 11A1 đột ngột im bặt. Tiếng đế giày da gõ đều đặn trên sàn gỗ lát bóng dừng ngay cạnh bàn cuối dãy cửa sổ của bạn. Một bóng dáng cao lớn phủ xuống trang vở Toán còn thơm mùi giấy mới. Kiều Nam Phong chống hai tay lên mép bàn, đôi mày kiếm nhướng cao đầy vẻ đại thiếu gia bất cần, hương gỗ tuyết tùng thoang thoảng quẩn quanh chóp mũi bạn khiến mấy cô bạn bàn trên khẽ xuýt xoa.',
        'Hắn hất cằm, giọng vang rõ để cả lớp cùng nghe thấy màn ra oai quen thuộc: “Trịnh Bảo Ngân, điện thoại của tôi ngâm canh chua nhà cô xong đã chính thức sang thế giới bên kia rồi. Từ hôm nay tan học phải đi mua trà sữa ít đường cho tôi trừ nợ, làm trợ lý riêng đến khi nào tôi hài lòng thì thôi.” Cả lớp lập tức rộ lên tiếng xì xào hóng kịch hay. Nhưng ngay khoảnh khắc Kiều Nam Phong cúi thấp người xuống sát vành tai bạn — góc khuất khiến ai nhìn vào cũng tưởng hắn đang gằn giọng đe nạt — âm lượng của hắn bỗng hạ xuống trầm hẳn, lạnh mà nghiêm túc đến sởn da gà: “Tuần sau, tuyệt đối đừng bao giờ mở cặp khi không có tôi đứng cạnh.”',
        'Một luồng điện chạy dọc sống lưng bạn! Trong suốt ba trăm chương truyện bạn đã cày sạch sẽ, tuyệt đối không có câu thoại nào như vậy! Kiều Nam Phong trong nguyên tác lúc này phải là tên thiếu gia nông nổi, kiêu ngạo, thậm chí còn tin sái cổ lời vu khống của Lâm Khả Vy. Vậy người đang đứng trước mặt bạn với ánh mắt tối sâu như chứa cả bầu trời giông bão kia… rốt cuộc đang biết những gì?',
      ],
      briefParagraphs: [
        'Đêm qua còn thức khuya đọc truyện teen, sáng nay linh hồn sinh viên 20 tuổi của bạn đã xuyên thẳng vào nữ chính Trịnh Bảo Ngân 17 tuổi — con gái cô bếp trưởng nhà ăn Học viện Quốc tế Vân Sơn. Theo nguyên tác, đúng thứ Hai tuần sau bạn sẽ bị hoa khôi Lâm Khả Vy gài chiếc đồng hồ nửa tỷ vào cặp, bị đuổi học và khiến mẹ mất việc.',
        'Sáng thứ Hai hôm nay, cậu ấm Kiều Nam Phong bước tới chống tay lên bàn bắt bạn làm trợ lý trừ nợ cái điện thoại rơi nồi canh chua y như trong sách. Nhưng khi cúi sát tai bạn cho cả lớp tưởng đang đe dọa, hắn bỗng hạ giọng cực kỳ nghiêm túc nói một câu sách không hề có: “Tuần sau, đừng mở cặp khi không có tôi đứng cạnh.”',
      ],
      choices: [
        {
          id: 'll1_probe',
          text: 'Giữ vẻ mặt điềm tĩnh, hạ giọng đáp vừa đủ hai người nghe: “Cậu cũng biết tuần sau chiếc đồng hồ trên tay mình sẽ đi lạc à?”',
          nextNodeId: 'ch2_watch_probe',
          highlight: true,
          effects: { wit: 5, affection: 5 },
        },
        {
          id: 'll1_standup',
          text: 'Đứng phắt dậy trước cả lớp thay vì cúi đầu: rút sổ tay đòi lập hợp đồng trợ lý 14 trang có bảng giá trừ nợ minh bạch từng ly trà sữa',
          nextNodeId: 'ch2_contract_banter',
          effects: { reputation: 6, affection: 3 },
        },
        {
          id: 'll1_watch_vy',
          text: 'Nén cơn chấn động, giả vờ gật đầu rồi lập tức liếc sang bàn hoa khôi Lâm Khả Vy xem sắc mặt cô ta biến đổi thế nào',
          nextNodeId: 'ch2_observe_vy',
          effects: { wit: 6, reputation: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['dong ho', 'xuyen', 'sach', 'biet truoc', 'tai sao', 'nguyen tac'],
          response:
            'Câu phản đòn đánh thẳng vào tim đen khiến đồng tử Kiều Nam Phong khẽ co lại trong nửa giây — khóe môi hắn đột ngột nhếch lên vẻ kinh ngạc xen lẫn thích thú chưa từng thấy.',
          targetNodeId: 'ch2_watch_probe',
          effects: { wit: 5, affection: 5 },
        },
        {
          keywords: ['hop dong', 'tien', 'tra sua', 'ca lop', 'cong bang', 'bang gia'],
          response:
            'Phong thái trả giá rành mạch như sinh viên làm thêm của bạn khiến cả lớp 11A1 bật cười ồ lên, còn Kiều Nam Phong thì ngẩn người rõ lâu trước cô Lọ Lem đột nhiên cứng cựa này.',
          targetNodeId: 'ch2_contract_banter',
          effects: { reputation: 6, wit: 4, affection: 3 },
        },
        {
          keywords: ['kha vy', 'hoa khoi', 'nhin', 'quan sat', 'de phong'],
          response:
            'Bạn giữ im lặng một nhịp rồi phóng tầm mắt sắc bén về phía dãy bàn đầu — vừa kịp bắt gặp bàn tay siết chặt cây bút máy đến trắng bệch của Lâm Khả Vy.',
          targetNodeId: 'ch2_observe_vy',
          effects: { wit: 6, reputation: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_watch_probe',
      defaultCustomReaction:
        'Phản ứng bình tĩnh khác hẳn vẻ rụt rè thường ngày của bạn khiến Kiều Nam Phong khựng lại một nhịp, ánh mắt hắn lập tức khóa chặt lấy bạn đầy dò xét.',
    },

    // =========================================================================
    // CHAPTER 2 — BA PHẢN ỨNG ĐẦU TIÊN (3 BRANCHES)
    // =========================================================================
    ch2_watch_probe: {
      id: 'ch2_watch_probe',
      chapter: 2,
      chapterTitle: 'Ánh mắt sau câu hỏi lệch kịch bản',
      location: 'Lớp 11A1 · Giờ ra chơi tiết 2',
      paragraphs: [
        'Vừa nghe hai chữ “chiếc đồng hồ” thoát ra từ miệng bạn, bờ vai rộng của Kiều Nam Phong cứng đờ đúng ba giây. Khoảng cách gần đến mức bạn nhìn rõ cả hàng mi dài khẽ run lên và đồng tử đen nhánh của hắn co rút lại như vừa trúng sét giữa trời quang. Cổ tay trái của hắn lúc này hoàn toàn trống trơn — bạn chợt sực nhớ ra một chi tiết cực kỳ chí mạng trong nguyên tác: phải tới tối thứ Bảy tuần này, trong tiệc sinh nhật 18 tuổi, bố hắn mới tặng chiếc đồng hồ Thụy Sĩ phiên bản giới hạn đó!',
        'Nghĩa là sáng thứ Hai hôm nay, đến cả chiếc đồng hồ ấy còn chưa hề xuất hiện trước mặt bất kỳ học sinh nào ở trường Vân Sơn! Hắn thu nhanh vẻ chấn động vào đáy mắt, nhưng bàn tay chống trên mép bàn bạn đã siết chặt đến nổi gân xanh. Tiếng chuông vào tiết 1 vang lên lanh lảnh giải cứu bầu không khí căng như dây đàn. Trước khi rút người đứng thẳng dậy, Kiều Nam Phong thả nhẹ một mẩu giấy gấp tư lên quyển sách giáo khoa của bạn, giọng lại quay về vẻ nhếch mép quen thuộc: “Giỏi lắm, biết trả treo rồi đấy. Đừng để tôi đợi lâu.”',
        'Suốt hai tiết Toán và Văn đầu buổi, bạn vừa nghe giảng vừa thầm rùng mình mở mẩu giấy ra xem. Nét chữ viết tay nghiêng nghiêng phóng khoáng nhưng đầy lực đè trên giấy kẻ ngang: “Trưa nay 11h45, sân thượng tòa nhà A. Không tới tôi xuống tận căng tin công bố cô nợ tôi ba mươi triệu.” Dưới dòng chữ còn có một vết mực chấm mạnh như thể người viết đang rối bời trăm mối.',
        'Giờ ra chơi tiết 2, đám bạn thân của Kiều Nam Phong xúm lại trêu chọc hắn, còn Lâm Khả Vy từ dãy bàn đầu bước xuống, nở nụ cười ngọt ngào như thiên sứ đưa cho bạn một hộp sữa dâu: “Bảo Ngân ơi, cậu đừng sợ Nam Phong nhé, tính cậu ấy hơi nóng nhưng không có ý xấu đâu. Hay là để mình góp thêm tiền giúp cậu đền điện thoại cho cậu ấy nha?” Giọng cô ta vừa đủ to để cả dãy bàn nghe thấy, khéo léo khắc sâu hình ảnh một nàng hoa khôi rộng lượng bên cạnh cô con gái bếp trưởng nghèo khó.',
        'Đầu óc sinh viên năm hai của bạn lập tức bật chế độ cảnh báo cấp độ đỏ. Cô ta đang dò xem Kiều Nam Phong vừa thì thầm gì vào tai bạn, đồng thời phủ đầu tạo dư luận bất lợi! Và câu hỏi lớn hơn cả vẫn xoay vòng trong đầu bạn: tại sao Nam Phong không hề phủ nhận chuyện chiếc đồng hồ, mà lại lập tức hẹn bạn lên sân thượng riêng tư?',
      ],
      briefParagraphs: [
        'Câu nhắc khẽ về “chiếc đồng hồ” khiến Kiều Nam Phong sững người suốt ba giây — cổ tay hắn lúc này hoàn toàn trống trơn vì tới tối thứ Bảy sinh nhật 18 tuổi hắn mới được bố tặng nó! Trước khi về chỗ, hắn thả một mẩu giấy hẹn bạn 11h45 trưa nay lên sân thượng tòa A nói chuyện.',
        'Giờ ra chơi, hoa khôi Lâm Khả Vy giả vờ thân thiện mang sữa dâu xuống ngỏ ý “góp tiền đền hộ”, thực chất để dò xem Nam Phong vừa thì thầm gì với bạn và hạ thấp danh dự bạn trước cả lớp.',
      ],
      choices: [
        {
          id: 'll2a_dismiss_vy',
          text: 'Cười lịch sự từ chối hộp sữa dâu: “Cảm ơn Khả Vy, nợ tự làm tự trả mới ngẩng cao đầu được — cậu giữ tiền mua sách tham khảo đi” rồi chuẩn bị lên sân thượng',
          nextNodeId: 'ch3_rooftop_clash',
          highlight: true,
          effects: { wit: 2, reputation: 5 },
        },
        {
          id: 'll2a_check_canteen',
          text: 'Nhận ra mình cần kiểm chứng cả hiện trường vụ rơi điện thoại thứ Sáu tuần trước — ghé căng tin dò hỏi trước khi gặp Nam Phong',
          nextNodeId: 'ch3_phone_memory',
          effects: { affection: 5, reputation: 4 },
        },
        {
          id: 'll2a_naive_milk',
          text: 'Tin lời ngọt ngào của Lâm Khả Vy, nhận hộp sữa dâu và ngượng ngùng gật đầu để cô ta “góp tiền đền hộ” trước mặt cả lớp cho yên chuyện',
          nextNodeId: 'ch3_rooftop_clash',
          isPenaltyTrap: true,
          effects: { reputation: -18, wit: -6 },
        },
      ],
      customReactions: [
        {
          keywords: ['tu choi', 'sua dau', 'kha vy', 'san thuong'],
          response:
            'Lời từ chối sắc bén mà vẫn giữ trọn lễ độ của bạn khiến nụ cười của Lâm Khả Vy khựng lại trong tích tắc, còn mấy bạn ngồi gần thì thầm gật gù tán thưởng.',
          targetNodeId: 'ch3_rooftop_clash',
          effects: { reputation: 6, wit: 1 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_rooftop_clash',
    },

    ch2_contract_banter: {
      id: 'ch2_contract_banter',
      chapter: 2,
      chapterTitle: 'Bản hợp đồng trừ nợ trà sữa 14 trang',
      location: 'Lớp 11A1 · Giữa giờ ra chơi',
      paragraphs: [
        'Thay vì rưng rưng nước mắt cắn môi chịu nhục như nữ chính nguyên tác, bạn đẩy ghế đứng phắt dậy. Chiều cao 1m63 tuy vẫn thấp hơn Kiều Nam Phong cả một cái đầu, nhưng khí chất của một sinh viên năm hai từng cãi thắng chủ trọ vụ tăng giá điện nước thì hoàn toàn không thể coi thường! Bạn rút ngay cuốn sổ tay bìa kraft và cây bút bi đen đặt lên bàn, giọng trong trẻo vang khắp lớp học đang im phăng phắc.',
        '“Kiều Nam Phong, làm người phải có sổ sách minh bạch,” bạn vừa nói vừa gạch đầu dòng thoăn thoắt. “Điện thoại của cậu mua hồi tháng Tám, trừ khấu hao sử dụng hai tháng cộng rủi ro mang vào khu bếp ăn trơn trượt, giá trị đền bù hợp lý là hai mươi tám triệu. Lương trợ lý học sinh chuẩn thị trường là một trăm năm mươi nghìn một tiếng, không bao gồm phí chạy nắng mua trà sữa ngoài cổng. Tôi sẽ soạn bản hợp đồng dài mười bốn trang gồm phụ lục chấm công, cấm sai vặt vô lý trong giờ học, và đặc biệt: tôi miễn trừ hoàn toàn trách nhiệm nếu cậu tự làm mất bất kỳ tài sản cá nhân nào — ví dụ như… đồng hồ chẳng hạn!”',
        'Cả lớp 11A1 im lặng đúng hai nhịp rồi đồng loạt bật cười ồ lên khoái chí! Cậu bạn lớp trưởng bàn trên suýt sặc nước suối: “Trời ơi Bảo Ngân hôm nay uống nhầm thuốc gì mà gắt thế, chốt đơn còn chuyên nghiệp hơn phòng kế toán nhà mình!” Mấy nam sinh ngồi dãy cuối còn vỗ bàn huýt sáo rần rần. Lần đầu tiên trong lịch sử Học viện Vân Sơn có người dám cò kè bảng giá khấu hao tài sản thẳng mặt đại thiếu gia nhà họ Kiều.',
        'Nhưng phản ứng của Kiều Nam Phong mới là thứ khiến tim bạn khẽ giật thót. Hắn không hề nổi giận hay đập bàn như nguyên tác — trái lại, đôi mắt đen sâu bỗng sáng rực lên một tia kinh ngạc pha lẫn thích thú mãnh liệt. Vành tai hắn hơi ửng đỏ vì bất ngờ, rồi hắn cầm lấy cây bút trên tay bạn, cúi xuống ký xoẹt một chữ ký cực đẹp vào góc tờ giấy nháp. Giọng hắn trầm xuống chỉ đủ hai người nghe thấy khi trả lại bút: “Khá lắm, Trịnh Bảo Ngân. Chốt luôn điều khoản cuối của cậu — nếu tuần sau tôi mất đồng hồ, tôi tự đền gấp đôi cho cậu. Nhưng giờ nghỉ trưa xuống căng tin hoặc lên sân thượng gặp tôi, chúng ta cần nói chuyện nghiêm túc về điều khoản đó.”',
        'Ở bàn đầu dãy giữa, Lâm Khả Vy quay phắt lại nhìn, đôi mắt phượng vốn luôn long lanh vẻ dịu dàng bỗng lóe lên một tia lạnh lẽo khó giấu. Cô ta không thể hiểu nổi tại sao con bé con nhà bếp vốn lầm lì nhút nhát hôm nay lại vừa chọc cười được cả lớp, vừa khiến Kiều Nam Phong tự nguyện xuống nước ký giấy nợ theo ý mình!',
      ],
      briefParagraphs: [
        'Thay vì khóc lóc, bạn đứng phắt dậy tính khấu hao điện thoại ngâm canh chua và tuyên bố lập bản hợp đồng trừ nợ 14 trang với bảng lương trợ lý 150 nghìn một tiếng, kèm điều khoản miễn trừ trách nhiệm nếu hắn mất tài sản như… đồng hồ!',
        'Cả lớp 11A1 bật cười thán phục trước màn trả giá sòng phẳng có một không hai. Kiều Nam Phong không những không giận mà còn sáng mắt ký cái rụp, khẽ hẹn bạn trưa nay nói chuyện riêng về “điều khoản đồng hồ” — khiến hoa khôi Lâm Khả Vy ở bàn trên tối sầm mặt.',
      ],
      choices: [
        {
          id: 'll2b_meet_rooftop',
          text: 'Chấp nhận lời hẹn lên sân thượng tòa A giờ nghỉ trưa — bạn muốn hỏi thẳng tại sao hắn lại nhấn mạnh điều khoản chiếc đồng hồ',
          nextNodeId: 'ch3_rooftop_clash',
          highlight: true,
          effects: { affection: 6, wit: 1 },
        },
        {
          id: 'll2b_meet_canteen',
          text: 'Hẹn hắn ngay tại căng tin giờ trưa để tiện phụ mẹ chia cơm, đồng thời đối chiếu lại hiện trường vụ rơi điện thoại thứ Sáu tuần trước',
          nextNodeId: 'ch3_phone_memory',
          effects: { reputation: 6, wit: 1 },
        },
        {
          id: 'll2b_provoke_crowd',
          text: 'Hưng phấn vì thắng thế, tiện miệng châm chọc ngược lại cả đám con nhà tài phiệt lớp 11A1 khiến nhiều học sinh xung quanh bắt đầu khó chịu và quay lưng',
          nextNodeId: 'ch3_rooftop_clash',
          isPenaltyTrap: true,
          effects: { reputation: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['san thuong', 'hoi thang', 'dong ho'],
          response:
            'Bạn gật đầu dứt khoát hẹn gặp trên sân thượng tòa A — dù hắn đang giấu bí mật gì, hôm nay bạn cũng quyết bóc tách cho bằng hết.',
          targetNodeId: 'ch3_rooftop_clash',
          effects: { affection: 6, wit: 1 },
        },
        {
          keywords: ['cang tin', 'me', 'canh chua', 'dien thoai'],
          response:
            'Bạn chỉ xuống quầy cơm căng tin: vừa giữ đúng giờ phụ mẹ, vừa kiểm tra lại hiện trường vụ tai nạn điện thoại đầy khuất tất tuần trước.',
          targetNodeId: 'ch3_phone_memory',
          effects: { reputation: 6, wit: 1 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_rooftop_clash',
    },

    ch2_observe_vy: {
      id: 'ch2_observe_vy',
      chapter: 2,
      chapterTitle: 'Nụ cười mật ngọt của hoa khôi',
      location: 'Hành lang tầng 2 & Cửa phòng y tế · Giờ ra chơi',
      paragraphs: [
        'Bạn nén chặt nhịp tim đang đập liên hồi, chỉ cúi nhẹ đầu gật một cái như thể sợ sệt đúng chuẩn nguyên tác. Nhưng ngay khi Kiều Nam Phong vừa xoay lưng bước về dãy bàn cuối, ánh mắt bạn đã quét cực nhanh sang phía bàn đầu dãy giữa. Và bạn đã bắt trọn một khoảnh khắc đắt giá: hoa khôi Lâm Khả Vy đang siết chặt cây bút máy nạm ngọc trai đến mức đốt ngón tay trắng bệch, ánh mắt cô ta dính chặt vào khoảng cách quá gần giữa bạn và Nam Phong với vẻ ghen ghét không hề che giấu.',
        'Chỉ một giây sau, khi nhận ra có người nhìn sang, lớp mặt nạ thiên thần lập tức phủ trở lại gương mặt xinh đẹp của cô ta. Giờ ra chơi tiết 2, bạn giả vờ cầm bình nước ra hành lang tầng 2 để lấy nước lọc — con đường đi ngang qua góc khuất cạnh phòng y tế và dãy tủ cá nhân của lớp 11A1. Quả nhiên, giọng nói ngọt như đường phèn của Lâm Khả Vy vang ra từ sau cột đá cẩm thạch, nhỏ nhưng sắc lẹm như dao lam.',
        '“Cậu nhìn thấy bộ dạng của con bé Bảo Ngân lúc nãy chưa? Bình thường thấy Nam Phong là run như cầy sấy, sao hôm nay cứ như giả nai câu kéo ấy!” Giọng Châu Anh — cô bạn thân kiêm loa phát thanh của Khả Vy — hừ lạnh phụ họa: “Thì mẹ nó chỉ là bà đầu bếp quèn, chả tranh thủ bám vào nhà họ Kiều đổi đời à? À mà Vy này, chuyện bên phòng quản trị bố cậu nhờ chú Trương xử lý tới đâu rồi? Nghe bảo chỉ cần nhà bếp có chút phốt kỷ luật là cuối tháng này đổi nhà thầu luôn…”',
        '“Suỵt! Khẽ mồm thôi!” Lâm Khả Vy rít nhẹ, tiếng giày cao gót gõ cộc cộc như đang mất kiên nhẫn. “Tuần này cứ làm căng vụ đồ ăn ở nhà ăn trước cho thầy giám thị để ý. Còn chuyện lớn hơn đợi sau sinh nhật Nam Phong tối thứ Bảy, để xem con bé đó còn mặt mũi nào ở lại Vân Sơn nữa không.”',
        'Bạn nép sát sau khung cửa kính hành lang, hai tay siết chặt bình nước mà sống lưng lạnh toát. Trong nguyên tác, tác giả chỉ viết Lâm Khả Vy gài bẫy bạn vì ghen tình — hoàn toàn không đề cập tới “chú Trương ở phòng quản trị” hay chuyện “đổi nhà thầu nhà ăn”! Hóa ra dưới lớp vỏ kịch bản truyện teen ngọt sến là một âm mưu thực dụng và bẩn thỉu hơn nhiều, nhắm thẳng vào chén cơm của hai mẹ con bạn!',
      ],
      briefParagraphs: [
        'Bạn giả vờ nhún nhường để quan sát Lâm Khả Vy và bắt gặp ánh mắt ghen tức lạnh lẽo thoáng qua sau nụ cười thiên thần của cô ta. Giờ ra chơi, bạn tình cờ nghe lỏm được Khả Vy và bạn thân Châu Anh bàn tán sau cột hành lang tầng 2.',
        'Một chi tiết kinh hoàng không có trong nguyên tác vừa lộ diện: ngoài chuyện gài bẫy sau tiệc sinh nhật Nam Phong, nhóm cô ta còn nhắc tới “chú Trương ở phòng quản trị” và kế hoạch tạo phốt nhà ăn để ép đổi nhà thầu, hất cẳng mẹ bạn!',
      ],
      choices: [
        {
          id: 'll2c_tell_phong_canteen',
          text: 'Bình tĩnh ghi nhớ cái tên “chú Trương”, lập tức xuống căng tin giờ trưa tìm cách ghép manh mối vụ rơi điện thoại tuần trước với Nam Phong',
          nextNodeId: 'ch3_phone_memory',
          highlight: true,
          effects: { wit: 6, reputation: 4 },
        },
        {
          id: 'll2c_confront_phong',
          text: 'Quyết định không giấu giếm nửa lời: giờ nghỉ trưa chủ động kéo Kiều Nam Phong lên sân thượng tòa A hỏi cho ra nhẽ câu thì thầm sáng nay',
          nextNodeId: 'ch3_rooftop_clash',
          effects: { affection: 6, wit: 1 },
        },
        {
          id: 'll2c_confront_blind',
          text: 'Nóng máu vì nghe nhắc tới chuyện hất cẳng mẹ, lập tức bước thẳng ra khỏi cột đá chất vấn Lâm Khả Vy và Châu Anh ngay giữa hành lang khi chưa có bằng chứng',
          nextNodeId: 'ch3_phone_memory',
          isPenaltyTrap: true,
          effects: { wit: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['truong', 'nha an', 'cang tin', 'me', 'thau'],
          response:
            'Bạn siết chặt nắm tay: đã đụng đến công việc cả đời của mẹ bạn thì đừng hòng cô ta yên thân! Bạn quyết xuống ngay căng tin để kiểm tra manh mối.',
          targetNodeId: 'ch3_phone_memory',
          effects: { wit: 6, reputation: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_phone_memory',
    },

    // =========================================================================
    // CHAPTER 3 — SÂN THƯỢNG & KÝ ỨC NỒI CANH CHUA (2 BRANCHES)
    // =========================================================================
    ch3_rooftop_clash: {
      id: 'ch3_rooftop_clash',
      chapter: 3,
      chapterTitle: 'Cuộc đối chất lộng gió trên sân thượng tòa A',
      location: 'Sân thượng tòa nhà A · Giờ nghỉ trưa thứ Hai',
      paragraphs: [
        'Cánh cửa sắt dẫn lên sân thượng tòa nhà A kêu kẽo kẹt khi bạn đẩy ra. Gió trưa tháng Mười từ trên cao thổi ùa tới, hất tung mái tóc đuôi ngựa của bạn và làm tà áo sơ mi trắng của người đang đứng dựa lưng vào lan can bay phần phật. Kiều Nam Phong đã đứng chờ sẵn từ bao giờ, trên tay xoay xoay một hộp sữa tươi không đường chưa cắm ống hút. Nghe tiếng bước chân, hắn quay lại, ánh mắt sắc lạnh quét dọc từ đỉnh đầu xuống đôi giày vải trắng đã hơi bạc màu của bạn.',
        '“Tưởng cô sợ quá trốn xuống bếp với cô Lan rồi chứ,” hắn nhếch môi, nhưng giọng điệu không còn chút nào cái vẻ cợt nhả trước lớp học. Hắn bước tới hai bước, dừng cách bạn đúng một sải tay, ánh mắt khóa chặt không cho bạn né tránh: “Nói đi, Trịnh Bảo Ngân. Tại sao sáng nay cô biết nhắc đến chuyện đồng hồ? Đừng bảo với tôi là cô đoán mò — thứ Bảy này tôi mới nhận nó từ tay bố tôi, cả trường này chưa một ai biết sự tồn tại của chiếc đồng hồ đó.”',
        'Gió lồng lộng rít qua hàng rào lưới thép. Bạn khoanh tay đứng thẳng lưng, không hề nao núng trước áp lực của chàng đại thiếu gia. Bản lĩnh của một sinh viên 20 tuổi giúp bạn giữ nhịp thở đều tăm tắp: “Trước khi tra hỏi tôi, cậu trả lời một câu công bằng đi, Kiều Nam Phong. Cậu cũng chưa hề có chiếc đồng hồ ấy, vậy sáng nay dựa vào đâu cậu cúi xuống dặn tôi tuần sau đừng mở cặp khi không có cậu đứng cạnh? Cậu sợ có thứ gì tự mọc chân chui vào cặp tôi à?”',
        'Bốn mắt nhìn nhau trong khoảng lặng chỉ còn tiếng gió và tiếng chuông báo giờ ăn trưa vọng lên từ sân dưới. Yết hầu Kiều Nam Phong khẽ chuyển động. Hắn nhìn chằm chằm vào đôi mắt trong veo nhưng đầy tỉnh táo trước mặt, bỗng nhiên bật ra một tiếng cười khẽ đầy bất đắc dĩ, đưa tay vò nhẹ mái tóc đen đang rối tung: “Lạ thật đấy… Trịnh Bảo Ngân của trước đây không bao giờ nói chuyện với tôi bằng cái giọng bình tĩnh như đang đàm phán hợp đồng thế này. Cô thay đổi hẳn chỉ sau một cuối tuần, lại còn biết trước chuyện tuần sau.”',
        'Chưa kịp để hắn hỏi tiếp, bạn ném ra thêm một phép thử sắc lẹm: “Còn vụ điện thoại rơi vào nồi canh chua thứ Sáu tuần trước nữa. Hôm đó tay tôi đâu có run — là có người cố tình huých mạnh vào khuỷu tay tôi từ phía góc bàn số bốn, ngay lúc cậu đi qua. Đúng không?” Đồng tử Nam Phong mở lớn trong thoáng chốc, rồi hắn ném hộp sữa tươi sang cho bạn — bạn bắt gọn bằng một tay. “Tạm thời tôi chưa giải thích hết được,” hắn hạ giọng trầm ấm bất ngờ, “nhưng trưa mai ở nhà ăn trường, cô để mắt tới mẹ mình một chút. Có người sắp gây sự với quầy súp của cô Lan đấy.”',
      ],
      briefParagraphs: [
        'Trên sân thượng tòa nhà A lộng gió, Kiều Nam Phong gặng hỏi lý do bạn biết trước chuyện chiếc đồng hồ mà tận tối thứ Bảy hắn mới được bố tặng. Bạn bình tĩnh phản pháo ngược lại câu thì thầm sáng nay của hắn và nhắc thẳng vụ có kẻ cố tình huých tay bạn làm rơi điện thoại thứ Sáu tuần trước.',
        'Nam Phong sửng sốt trước sự sắc sảo khác thường của bạn. Trước khi rời đi, hắn ném cho bạn hộp sữa tươi và buông một lời cảnh báo cực kỳ lạ lùng: trưa mai hãy để mắt tới mẹ bạn ở nhà ăn vì sắp có kẻ bày trò gây sự với quầy súp!',
      ],
      choices: [
        {
          id: 'll3a_guard_hall',
          text: 'Cảm ơn hộp sữa của hắn rồi lên kế hoạch trưa mai trực sẵn ngay sảnh ăn lớn để bắt tận tay kẻ nào dám phá quầy súp của mẹ',
          nextNodeId: 'ch4_canteen_pepper',
          highlight: true,
          effects: { affection: 5, wit: 2 },
        },
        {
          id: 'll3a_prep_kitchen',
          text: 'Ghi nhớ lời cảnh báo của Nam Phong, lập tức xuống bếp dặn mẹ giữ mẫu thức ăn lưu nghiệm có niêm phong cẩn thận ngay từ sáng mai',
          nextNodeId: 'ch4_canteen_kitchen',
          effects: { wit: 2, reputation: 5 },
        },
        {
          id: 'll3a_ignore_warning',
          text: 'Cho rằng Nam Phong chỉ cố ra vẻ bí ẩn để dọa mình, bạn gạt phắt lời cảnh báo về quầy súp ngày mai rồi quay về lớp không báo trước cho mẹ',
          nextNodeId: 'ch4_canteen_pepper',
          isPenaltyTrap: true,
          effects: { wit: -20 },
        },
      ],
      customReactions: [
        {
          keywords: ['trong sinh', 'tuong lai', 'xuyen sach', 'ki uc'],
          response:
            'Bạn cố tình thả nhẹ hai chữ “tương lai” trong ánh mắt dò xét — Kiều Nam Phong khựng lại một nhịp rõ rệt nhưng vẫn cắn răng giữ bí mật, chỉ nhắc bạn nhất định phải bảo vệ mẹ vào trưa mai.',
          targetNodeId: 'ch4_canteen_pepper',
          effects: { wit: 5, affection: 5 },
        },
        {
          keywords: ['me', 'bep', 'mau luu', 'niem phong', 'can than'],
          response:
            'Kiều Nam Phong thoáng ngạc nhiên rồi gật đầu tán thành: phòng bị ngay từ khâu hậu cần nhà bếp chắc chắn sẽ khiến kẻ gian trở tay không kịp.',
          targetNodeId: 'ch4_canteen_kitchen',
          effects: { wit: 2, reputation: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_canteen_pepper',
    },

    ch3_phone_memory: {
      id: 'ch3_phone_memory',
      chapter: 3,
      chapterTitle: 'Phép thử từ nồi canh chua thứ Sáu',
      location: 'Căng tin Học viện Vân Sơn · Trưa thứ Hai',
      paragraphs: [
        'Mùi thơm ấm nồng của sườn ram mật ong và canh chua dọc mùng lan tỏa khắp sảnh căng tin rộng lớn của Học viện Vân Sơn. Khác hẳn những căn bếp trường học bình thường, nhà ăn nơi đây lát gạch men trắng tinh, bàn ăn bằng gỗ sồi sáng bóng, nhưng khu vực bếp nóng vẫn mang dáng vẻ cần mẫn rất quen thuộc. Mẹ bạn — cô Ngọc Lan, buộc chiếc tạp dề xanh sẫm gọn gàng — vừa thấy bạn bước vào liền nở nụ cười hiền hậu, dúi ngay vào tay bạn một hộp sữa đậu nành lá dứa còn ấm nóng.',
        'Đang định giúp mẹ xếp khay inox sạch ra quầy, bạn bỗng nghe tiếng khay nhựa đặt cạch xuống ngay phía đối diện. Ngẩng lên, bạn suýt bật cười: đại thiếu gia Kiều Nam Phong — người mà nguyên tác mô tả là “không bao giờ ăn cơm căng tin vì chê bình dân” — đang đứng chễm chệ trước quầy chia cơm, hai tay đút túi quần tây, ánh mắt liếc thẳng vào nồi canh chua bốc khói nghi ngút. Cô Lan tưởng cậu ấm đến đòi nợ con gái, cuống quýt lau tay vào tạp dề định xin lỗi, nhưng Nam Phong lại cực kỳ lễ phép gật đầu: “Cháu chào cô Lan ạ. Cho cháu một suất cơm sườn nhiều cơm, không hành, với một bát canh chua.”',
        'Bạn tranh thủ bưng hai khay cơm ra góc bàn số bốn — đúng vị trí “hiện trường” vụ tai nạn điện thoại thứ Sáu tuần trước — rồi hất cằm ra hiệu cho hắn ngồi xuống. Khi xung quanh chỉ còn tiếng muỗng đũa lách cách ồn ã của đám học sinh, bạn hạ giọng thử phép: “Này, Kiều Nam Phong. Thứ Sáu tuần trước cậu đứng đúng chỗ này nghe điện thoại, tôi bưng nồi canh nhỏ đi ngang qua. Trong ký ức tôi, có bàn tay ai đó cố tình đẩy mạnh vào lưng tôi ngay góc khuất camera số hai.”',
        'Đũa của Kiều Nam Phong khựng lại giữa không trung, miếng sườn mật ong suýt trượt xuống khay. Hắn ngước lên nhìn bạn đầy kinh ngạc: “Camera số hai ở góc cột kia tuần trước bị báo hỏng đường dây — lúc đó ngay cả tôi cũng chẳng để ý, sao cô lại biết góc đó khuất camera?” Không kịp để hắn che giấu, hắn lại vô thức buột miệng nói thêm một câu mà bạn chắc chắn nguyên tác mãi tới chương 30 mới tiết lộ: “Châu Anh nhóm Lâm Khả Vy hôm đó mặc áo khoác hồng ngồi bàn số ba… Chết tiệt, lẽ ra hôm đó tôi không nên nổi nóng với cô ngay tại chỗ.”',
        'Một tiếng “tách” như bóng đèn vừa bật sáng vang lên trong đầu bạn! Hắn vừa tự nhận lỗi về chuyện hôm thứ Sáu với ánh mắt tràn đầy hối hận, đồng thời gọi chính xác tên vị trí chiếc camera bị hỏng đường dây! Kiều Nam Phong ho khan một tiếng, gắp vội miếng sườn cho vào miệng che giấu vẻ lỡ lời, rồi rướn người nói nhỏ qua bàn ăn: “Nghe đây, trợ lý hợp đồng. Trưa mai nhóm Lâm Khả Vy có thể sẽ giở trò ở chính căng tin này để gây áp lực lên cô Lan. Cô ăn hết hộp cơm đi, tôi với cô chia nhau để mắt tới khu bếp.”',
      ],
      briefParagraphs: [
        'Xuống căng tin phụ mẹ, bạn bất ngờ thấy Kiều Nam Phong xuất hiện cực kỳ lễ phép chào cô Lan và gọi suất cơm sườn. Ngồi lại đúng góc bàn số bốn nơi xảy ra vụ điện thoại rơi canh chua tuần trước, bạn thử nhắc đến cú huých lưng cố ý ở góc khuất camera số hai.',
        'Nam Phong giật mình buột miệng nhắc tới chi tiết chiếc camera hỏng dây và cô bạn Châu Anh của Lâm Khả Vy, ánh mắt thoáng vẻ ân hận kỳ lạ. Hắn nhanh chóng đánh trống lảng nhưng dặn dò nghiêm túc: trưa mai nhóm Khả Vy có thể sẽ bày trò phá đám nhà ăn để làm khó mẹ bạn!',
      ],
      choices: [
        {
          id: 'll3b_ready_hall',
          text: 'Bật cười trêu hắn: “Cậu nhớ kỹ cả màu áo khoác người ngồi bàn số ba cơ à? Được rồi, trưa mai tôi sẽ ngồi rình ngay sảnh ăn đón kịch hay!”',
          nextNodeId: 'ch4_canteen_pepper',
          highlight: true,
          effects: { affection: 6, wit: 1 },
        },
        {
          id: 'll3b_lock_kitchen',
          text: 'Cảm ơn Nam Phong rồi quay vào bếp bàn ngay với mẹ: lập quy trình lưu mẫu thức ăn có tem niêm phong và kiểm tra lại góc quay camera căng tin',
          nextNodeId: 'ch4_canteen_kitchen',
          effects: { reputation: 6, wit: 2 },
        },
        {
          id: 'll3b_yell_chauanh',
          text: 'Vừa nghe tên Châu Anh liền mất bình tĩnh, đứng phắt dậy đi thẳng sang bàn nhóm Lâm Khả Vy giữa căng tin chất vấn lớn tiếng vụ đẩy lưng hôm thứ Sáu',
          nextNodeId: 'ch4_canteen_pepper',
          isPenaltyTrap: true,
          effects: { reputation: -18, affection: -8 },
        },
      ],
      customReactions: [
        {
          keywords: ['camera', 'mau luu', 'me', 'bep', 'niem phong'],
          response:
            'Bạn lập tức quay vào khu bếp cùng mẹ rà soát lại hộp lưu mẫu thức ăn và nhắc mẹ giữ hóa đơn thực phẩm sạch cẩn thận — chuẩn bị sẵn lá chắn thép cho trưa mai.',
          targetNodeId: 'ch4_canteen_kitchen',
          effects: { reputation: 6, wit: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_canteen_pepper',
    },

    // =========================================================================
    // CHAPTER 4 — MÀN PHÁ ĐÁM ĐẦU TIÊN Ở NHÀ ĂN (2 BRANCHES)
    // =========================================================================
    ch4_canteen_pepper: {
      id: 'ch4_canteen_pepper',
      chapter: 4,
      chapterTitle: 'Bát súp gà rắc tiêu khô',
      location: 'Sảnh ăn lớn căng tin Vân Sơn · Trưa thứ Ba',
      paragraphs: [
        'Quả nhiên không ngoài dự đoán của cả một độc giả thuộc lòng nguyên tác lẫn lời cảnh báo đầy bí ẩn của Kiều Nam Phong! Trước khi màn vu oan chiếc đồng hồ bùng nổ, Lâm Khả Vy luôn thích khởi động bằng cách bóp nghẹt điểm yếu lớn nhất của Trịnh Bảo Ngân: công việc bếp trưởng của mẹ cô. Trưa thứ Ba, căng tin đông nghịt học sinh khối 10 và 11 vừa tan tiết thể dục.',
        'Đúng 11 giờ 50 phút, một tiếng thét thanh mảnh kèm theo tiếng ho sặc sụa đột ngột vang lên từ bàn VIP gần cửa sổ. Hạnh Nhi — một tiểu thư trong nhóm bạn thân của Lâm Khả Vy — đẩy mạnh khay cơm inox ra xa, gương mặt đỏ bừng giả vờ ôm cổ: “Ái chà! Súp gà hôm nay cho cả lọ tiêu vào à?! Tôi bị dị ứng hạt tiêu nặng mà! Sao nhà bếp làm ăn cẩu thả thế này? Gọi thầy giám thị xuống đây ngay cho tôi!” Lâm Khả Vy lập tức chạy tới vỗ lưng bạn, giọng mềm mỏng như mật nhưng từng chữ đều như đổ dầu vào lửa: “Trời ơi Hạnh Nhi khó thở rồi kìa! Cô Lan ơi, món súp gà thực đơn trường ghi rõ không bỏ gia vị cay cho học sinh dị ứng mà sao hôm nay lại đặc quánh tiêu thế này?”',
        'Chỉ chưa đầy hai phút sau, thầy giám thị Lâm mặt nghiêm nghị đã sải bước vào sảnh cùng một người đàn ông mặc vest xám đứng tuổi cầm kẹp tài liệu — ánh mắt ông ta liếc mẹ bạn đầy vẻ hài lòng lạnh lẽo. Mẹ bạn từ trong bếp chạy vội ra, hai tay còn dính bột mì, luống cuống cúi đầu giải thích: “Thưa thầy, nồi súp gà nấm hôm nay tôi tự tay nêm nếm, tuyệt đối không hề cho một hạt tiêu nào ạ! Chắc có sự nhầm lẫn nào đó…” Nhưng Hạnh Nhi cứ gào lên đòi lập biên bản đình chỉ bếp trưởng, khiến hàng trăm ánh mắt học sinh đổ dồn vào người phụ nữ nhỏ bé đang run rẩy trước quầy cơm.',
        'Máu nóng của sinh viên 20 tuổi bốc thẳng lên đỉnh đầu, nhưng cái đầu bạn vẫn lạnh như băng! Bạn bước nhanh qua đám đông, chắn ngay trước mặt mẹ rồi nắm chặt bàn tay đang run của bà để trấn an. Sau đó bạn bình tĩnh rút điện thoại ra bật chế độ quay video cận cảnh, tiến sát bàn ăn của nhóm Hạnh Nhi, giọng trong trẻo vang khắp sảnh căng tin bỗng chốc im phăng phắc: “Mọi người nhìn kỹ vào bát súp gà này đi ạ. Nồi súp của mẹ tôi múc ra ở nhiệt độ tám mươi lăm độ C từ năm phút trước. Nếu tiêu được nấu từ trong nồi, hạt tiêu đã thấm nước nở mềm và chìm lẫn vào lớp nước súp sệt rồi. Đằng này…”',
        'Bạn nghiêng nhẹ màn hình điện thoại về phía thầy giám thị: “Trên bề mặt lớp váng súp còn nguyên một mảng hạt tiêu xay khô nguyên vẹn, nổi lềnh bềnh thành vòng tròn chưa hề ngấm nước nóng — thậm chí mép thành bát còn vương vệt bột tiêu khô mới rắc thẳng từ trên cao xuống cách đây chưa đầy ba mươi giây!” Đúng khoảnh khắc mặt Hạnh Nhi tái mét còn Lâm Khả Vy định mở miệng chống chế, một bóng dáng cao lớn rẽ đám đông tiến vào. Kiều Nam Phong thong thả cúi xuống nhấc chiếc lọ tiêu thủy tinh từ dưới gầm khăn ăn trên bàn của nhóm Khả Vy giơ cao lên trước mắt thầy giám thị, khóe môi nhếch lên lạnh băng: “Trùng hợp ghê, nắp lọ tiêu bàn số sáu còn đang mở toang, dính đầy dấu vân tay sơn móng hồng của bạn Hạnh Nhi đây này. Thầy giám thị có muốn soi thêm camera hành lang đối diện không ạ?”',
      ],
      briefParagraphs: [
        'Trưa thứ Ba, nhóm bạn thân của Lâm Khả Vy giả vờ bị dị ứng vì bát súp gà đầy tiêu, kéo thầy giám thị xuống đòi lập biên bản kỷ luật mẹ bạn ngay giữa sảnh ăn đông nghịt học sinh.',
        'Bạn lập tức bước ra chắn trước mặt mẹ, quay video cận cảnh vạch trần lớp bột tiêu còn khô nguyên nổi lềnh bềnh trên mặt súp chưa hề ngấm nước nóng — chứng tỏ vừa mới bị tự rắc vào! Đúng lúc ấy Kiều Nam Phong xuất hiện, giơ ngay lọ tiêu mở nắp dính dấu tay dưới khăn ăn nhóm kia lên trước mặt giám thị, khiến Lâm Khả Vy cứng họng.',
      ],
      choices: [
        {
          id: 'll4a_public_apology',
          text: 'Yêu cầu thầy giám thị buộc Hạnh Nhi xin lỗi công khai mẹ bạn ngay tại căng tin để giữ trọn danh dự cho cô bếp trưởng',
          nextNodeId: 'ch5_rainy_boba',
          highlight: true,
          effects: { reputation: 6, wit: 2 },
        },
        {
          id: 'll4a_thank_phong',
          text: 'Quay sang nháy mắt cảm ơn Kiều Nam Phong, nhân tiện gửi hộp cơm sườn mẹ nấu hẹn gặp hắn sau giờ tan học để hỏi cho rõ mọi chuyện',
          nextNodeId: 'ch5_rainy_boba',
          effects: { affection: 6, reputation: 3 },
        },
        {
          id: 'll4a_note_gray_suit',
          text: 'Ghi nhớ ngay gương mặt người đàn ông mặc vest xám đứng cạnh thầy giám thị vừa lặng lẽ rút lui — rõ ràng ông ta có liên quan tới chuyện này!',
          nextNodeId: 'ch5_rainy_boba',
          effects: { wit: 6, reputation: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['xin loi', 'cong khai', 'me', 'danh du'],
          response:
            'Thầy giám thị lập tức nghiêm giọng bắt Hạnh Nhi phải cúi đầu xin lỗi cô Lan ngay trước hàng trăm học sinh — cả sảnh căng tin vỗ tay rào rào thán phục sự bản lĩnh của bạn.',
          targetNodeId: 'ch5_rainy_boba',
          effects: { reputation: 6, wit: 2 },
        },
        {
          keywords: ['nam phong', 'cam on', 'com suon', 'hen gap'],
          response:
            'Kiều Nam Phong đón lấy ánh mắt biết ơn của bạn, khóe môi khẽ cong lên một nụ cười rất nhẹ trước khi gật đầu hẹn gặp sau giờ tan học.',
          targetNodeId: 'ch5_rainy_boba',
          effects: { affection: 6, wit: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_rainy_boba',
    },

    ch4_canteen_kitchen: {
      id: 'ch4_canteen_kitchen',
      chapter: 4,
      chapterTitle: 'Bức tường chắn trước khu bếp',
      location: 'Khu bếp hậu cần & Sảnh căng tin · Trưa thứ Ba',
      paragraphs: [
        'Nhờ sự chuẩn bị từ trước, ngay từ đầu giờ sáng thứ Ba bạn đã giúp mẹ sắp xếp lại tủ lưu mẫu thực phẩm theo đúng quy chuẩn an toàn vệ sinh: mỗi nồi súp, mỗi khay thức ăn mặn trước khi mở bán đều được múc riêng một hũ thủy tinh, dán tem giấy ghi rõ giờ nấu và có chữ ký xác nhận của nhân viên y tế trực buổi sáng. Mẹ bạn ban đầu còn cười bảo con gái dạo này cẩn thận cứ như thanh tra thực phẩm, nhưng bà vẫn tin tưởng làm theo răm rắp.',
        'Đúng như lời cảnh báo của Kiều Nam Phong, 11 giờ 50 phút trưa, cơn bão ập xuống sảnh ăn lớn. Hạnh Nhi — cô bạn thân hay kè kè bên Lâm Khả Vy — đột nhiên ho sặc sụa rồi đẩy văng khay cơm, ré lên rằng súp gà có hàng đống hạt tiêu làm cô ta lên cơn dị ứng. Lâm Khả Vy nhanh chóng xuất hiện với gương mặt đầy lo âu, dìu bạn đồng thời gọi thẳng thầy giám thị Lâm và một vị cán bộ mặc vest xám bên phòng quản trị xuống “kiểm tra đột xuất vệ sinh an toàn thực phẩm nhà bếp”.',
        'Vị cán bộ vest xám bước vào với nụ cười nửa miệng lạnh lẽo, lập tức lấy biên bản ra tuyên bố nếu súp gà sai thực đơn sẽ kiến nghị tạm đình chỉ bếp trưởng Trịnh Ngọc Lan để chuyển đơn vị cung ứng tạm thời. Mẹ bạn đứng chết trân bên quầy chia cơm, hai mắt đỏ hoe vì uất ức. Cả sảnh căng tin xôn xao bàn tán, không ít tiểu thư con nhà giàu bắt đầu đẩy khay cơm ra xa đầy nghi ngại.',
        'Đúng lúc đó, cánh cửa khu bếp bật mở. Bạn bước ra với dáng vẻ điềm tĩnh lạ thường, một tay bưng chiếc khay inox đặt hũ mẫu súp gà lưu nghiệm còn nguyên tem niêm phong của phòng y tế, tay kia cầm điện thoại đang bật đèn flash. “Thưa thầy giám thị và quý vị,” giọng bạn vang rõ ràng, đĩnh đạc khiến mọi tiếng ồn lắng xuống. “Đây là mẫu súp gà từ chính nồi nấu lúc mười một giờ mười lăm, có chữ ký cô y tế trường — mời thầy mở niêm phong kiểm tra xem có lấy một hạt tiêu nào không. Còn trong bát của bạn Hạnh Nhi, cả lớp có thể nhìn thấy rõ từng hạt tiêu xay khô vẫn đang nổi lềnh bềnh trên mặt váng chưa kịp thấm nước nóng!”',
        'Chưa dừng lại ở đó, Kiều Nam Phong từ cửa hông sải bước tiến tới, tiện tay nhấc bổng chiếc khăn giấy nhăn nhúm cạnh khuỷu tay Hạnh Nhi lên — để lộ ngay lọ tiêu xoay đã vặn lỏng nắp rơi vương vài hạt đen nhánh lên mặt bàn gỗ! “Kỹ năng tự biên tự diễn của mấy cậu hơi ẩu đấy,” Nam Phong cười nhạt, ánh mắt sắc lạnh quét thẳng sang Lâm Khả Vy đang cứng đờ người và vị cán bộ vest xám vừa vội vàng nhét tập biên bản lại vào cặp. Thầy giám thị lập tức quắc mắt yêu cầu nhóm Hạnh Nhi viết bản kiểm điểm và xin lỗi cô Lan ngay tại chỗ!',
      ],
      briefParagraphs: [
        'Nhóm Lâm Khả Vy bày trò rắc tiêu vào bát súp gà rồi kéo thầy giám thị cùng một vị cán bộ vest xám bên phòng quản trị xuống đòi đình chỉ mẹ bạn để thay nhà thầu bếp ăn.',
        'Nhờ đã cùng mẹ chuẩn bị hũ mẫu lưu nghiệm có niêm phong phòng y tế từ sáng, bạn lập tức bước ra đối chứng và vạch trần lớp tiêu khô còn nổi chưa ngấm nước nóng — phối hợp cùng Kiều Nam Phong lật tẩy lọ tiêu giấu dưới khăn giấy ngay trên bàn nhóm kia, buộc bọn họ phải xin lỗi công khai.',
      ],
      choices: [
        {
          id: 'll4b_comfort_mom',
          text: 'Ôm chặt mẹ an ủi trước mặt cả trường rồi cảm ơn thầy giám thị và cô y tế, ghi điểm tuyệt đối về sự chuyên nghiệp của nhà bếp',
          nextNodeId: 'ch5_rainy_boba',
          highlight: true,
          effects: { reputation: 6, wit: 2 },
        },
        {
          id: 'll4b_invite_phong',
          text: 'Nhờ mẹ gói ngay hai phần sườn ram mật ong nóng hổi, mang ra hẹn Kiều Nam Phong ở quán trà sữa góc phố sau giờ tan học',
          nextNodeId: 'ch5_rainy_boba',
          effects: { affection: 6, reputation: 3 },
        },
        {
          id: 'll4b_watch_official',
          text: 'Hỏi nhỏ cô nhân viên phụ bếp danh tính vị cán bộ vest xám vừa lẳng lặng bỏ đi — ông ta mới là kẻ đáng gờm đứng sau màn kịch này!',
          nextNodeId: 'ch5_rainy_boba',
          effects: { wit: 6, reputation: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['vest xam', 'can bo', 'quan tri', 'nha thau'],
          response:
            'Cô phụ bếp khẽ thì thầm cho bạn biết đó là ông Trương Tấn — Phó phòng Quản trị cơ sở vật chất, người mấy tháng nay liên tục gây khó dễ cho nhà bếp của mẹ bạn.',
          targetNodeId: 'ch5_rainy_boba',
          effects: { wit: 6, reputation: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_rainy_boba',
    },

    // =========================================================================
    // CHAPTER 5 — ACT I MIDPOINT: CÚ SỐC TRỌNG SINH
    // =========================================================================
    ch5_rainy_boba: {
      id: 'ch5_rainy_boba',
      chapter: 5,
      chapterTitle: 'Chiều mưa ở Tiệm Mây và kẻ đến từ hai năm sau',
      location: 'Quán trà sữa Tiệm Mây gần cổng trường · Chiều thứ Ba',
      paragraphs: [
        'Tan học chưa đầy mười phút, bầu trời tháng Mười bất chợt đổ xuống một cơn mưa rào xối xả. Những giọt nước nặng hạt gõ lộp bộp lên mái hiên tôn của quán trà sữa Tiệm Mây nằm khuất trong con hẻm nhỏ cách cổng Học viện Vân Sơn hai trăm mét. Bên trong quán ấm áp mùi trân châu đường đen và hương trà nhài dịu nhẹ. Bạn ngồi ở chiếc bàn gỗ sát ô cửa kính loang loáng nước mưa, trước mặt là hộp cơm sườn mật ong mẹ gửi cảm ơn và hai ly trà sữa ít đường ít đá đang tỏa hơi lạnh.',
        'Kiều Nam Phong ngồi đối diện, chiếc áo khoác đồng phục xanh navy vắt hờ trên lưng ghế, vai áo sơ mi trắng còn hơi ẩm vì lúc nãy hắn cố tình nghiêng ô che gần hết về phía bạn trên đoạn đường chạy từ cổng trường sang đây. Thấy bạn nhìn chằm chằm vào mình không chớp, cậu ấm khẽ hắng giọng, đưa tay kéo ly trà sữa về phía trước: “Trưa nay cô phản ứng đỉnh thật đấy, Trịnh Bảo Ngân. Không giống chút nào với con bé hay cúi gằm mặt nhận lỗi ngày xưa.”',
        'Bạn chống cằm, xoay nhẹ ống hút trong ly trà sữa, lắng nghe tiếng mưa rào ngoài khung kính. Đây chính là thời điểm hoàn hảo nhất để lật ngửa quân bài tẩy. Bạn hít một hơi thật sâu, nhìn thẳng vào đôi mắt đen láy của Kiều Nam Phong rồi thả chậm rãi từng chữ — nguyên văn một phân đoạn đau lòng nhất ở gần cuối cuốn tiểu thuyết gốc mà bạn đã đọc đêm qua:',
        '“Kiều Nam Phong… tại sao hôm qua cậu nhắc tôi coi chừng quầy súp của mẹ, và tại sao sáng thứ Hai cậu dặn tôi đừng mở cặp một mình? Có phải… cậu từng đứng dưới một cơn mưa tầm tã giống hệt hôm nay, trước cổng nhà ăn cũ đã khóa trái cả tiếng đồng hồ, nhưng hai mẹ con tôi đã chuyển đi mất rồi không?”',
        '“Cạch!” Chiếc ống hút trên tay Kiều Nam Phong rơi thẳng xuống mặt bàn gỗ. Cả người hắn như vừa bị một luồng điện cực mạnh xuyên qua, gương mặt luôn giữ vẻ điềm nhiên kiêu ngạo bỗng chốc trắng bệch rồi lại ửng đỏ vì chấn động không thể tin nổi. Hắn nhìn bạn thật lâu — mười giây, hai mươi giây — giữa tiếng nhạc acoustic dịu dàng của quán nhỏ, rồi bất ngờ bật cười khẽ, tiếng cười vừa nhẹ nhõm như trút bỏ gánh nặng ngàn cân, vừa run rẩy đến xót xa. Hắn đưa tay vuốt nhẹ mái tóc ẩm mưa, đôi mắt long lanh vẻ chân thành sâu thẳm chưa từng xuất hiện trên khuôn mặt một nam sinh mười bảy tuổi: “Trời đất ơi… vậy ra không phải chỉ mình tôi phát điên. Kiếp trước, sau khi cô bị đuổi học oan vì chiếc đồng hồ vào sáng thứ Hai tuần tới, mãi hai năm sau tôi mới lấy được đoạn dữ liệu camera cũ chứng minh Lâm Khả Vy tự tay bỏ nó vào cặp cô. Ngày tôi phát hiện ra sự thật, tôi chạy như điên tới cổng nhà ăn cũ dưới trời mưa, nhưng cô và cô Lan đã rời khỏi thành phố này rồi. Đêm đó tôi gục xuống trong hối hận… mở mắt ra lại thấy mình đang ngồi trong lớp 11A1 sáng thứ Hai này. Trịnh Bảo Ngân, rốt cuộc cô là ai — sao cô cũng biết cơn mưa của hai năm sau?”',
      ],
      briefParagraphs: [
        'Chiều mưa rào tại quán trà sữa Tiệm Mây, bạn mang hộp cơm sườn mẹ nấu cảm ơn Nam Phong — rồi bất ngờ tung câu mồi từ chương cuối cuốn sách về cảnh hắn đứng một mình dưới mưa trước cổng nhà ăn cũ đã khóa trái.',
        'Kiều Nam Phong chấn động đánh rơi cả ống hút! Hắn thừa nhận bí mật động trời: hắn chính là **kẻ trọng sinh** quay về từ hai năm sau, sau khi phát hiện ra bạn bị Lâm Khả Vy đổ oan ăn cắp đồng hồ và mất dấu hai mẹ con bạn trong hối hận tột cùng!',
      ],
      choices: [
        {
          id: 'll5_reveal_alliance',
          text: 'Mỉm cười chìa tay qua bàn trà sữa: “Coi như tôi vừa đọc xong cuốn nhật ký tương lai của cậu đi — giờ hai chúng ta lập liên minh phá đảo kịch bản nhé, Kiều đại thiếu gia!”',
          nextNodeId: 'ch6_alliance_plan',
          highlight: true,
          effects: { wit: 5, affection: 6 },
        },
        {
          id: 'll5_tease_rebirth',
          text: 'Nheo mắt chống cằm trêu ngược cậu ấm trọng sinh: “Khoan đã! Vậy vụ bắt tôi làm trợ lý mua trà sữa trừ nợ điện thoại là cậu cố tình kiếm cớ bám sát tôi đúng không?”',
          nextNodeId: 'ch6_tease_prince',
          effects: { affection: 7, wit: 1 },
        },
        {
          id: 'll5_business_first',
          text: 'Đập nhẹ cuốn sổ tay xuống bàn đầy khí thế: “Chuyện tôi là ai tính sau — hiện tại kịch bản cũ còn chưa xong, chúng ta phải vạch kế hoạch chặn đứng cả Lâm Khả Vy lẫn kẻ đứng sau nhà ăn!”',
          nextNodeId: 'ch6_alliance_plan',
          effects: { wit: 6, reputation: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['xuyen sach', 'tieu thuyet', 'truyen', 'lien minh', 'hop tac'],
          response:
            'Nghe bạn úp mở về “cuốn truyện có kịch bản dở tệ cần viết lại”, Kiều Nam Phong bật cười thành tiếng, vươn tay nắm gọn bàn tay ấm áp của bạn qua mặt bàn gỗ.',
          targetNodeId: 'ch6_alliance_plan',
          effects: { wit: 5, affection: 6 },
        },
        {
          keywords: ['treu', 'thich', 'bam sat', 'tro ly', 'tra sua'],
          response:
            'Hai vành tai trắng trẻo của đại thiếu gia nhà họ Kiều lập tức đỏ lựng lên như gấc chín — trông chẳng còn chút nào khí thế tổng tài tuổi teen lúc sáng!',
          targetNodeId: 'ch6_tease_prince',
          effects: { affection: 7, wit: 1 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_alliance_plan',
    },

    // =========================================================================
    // CHAPTER 6 — LIÊN MINH “XUYÊN SÁCH x TRỌNG SINH” (2 BRANCHES)
    // =========================================================================
    ch6_alliance_plan: {
      id: 'ch6_alliance_plan',
      chapter: 6,
      chapterTitle: 'Sổ tay phá đảo nguyên tác',
      location: 'Bàn góc cửa sổ · Quán trà sữa Tiệm Mây (Chiều muộn thứ Ba)',
      paragraphs: [
        'Bàn tay to lớn ấm nóng của Kiều Nam Phong nắm lấy tay bạn trong một cái bắt tay vừa trang trọng vừa buồn cười giữa quán trà sữa rộn tiếng nhạc pop. Chẳng hiểu sao, tim cô sinh viên 20 tuổi tưởng đã chai sạn vì bài tiểu luận đại học của bạn lại bất giác đập lỡ hẳn một nhịp. Ánh mắt hắn nhìn bạn lúc này không còn chút phòng bị nào — giống như hai người lính cô độc giữa chiến trường cuối cùng cũng tìm được đồng đội chung chiến tuyến.',
        'Bạn lập tức mở cuốn sổ tay bìa kraft, rút chiếc bút highlight vàng vẽ một đường timeline sắc nét như đang làm slide thuyết trình cuối kỳ. “Nghe kỹ đây, đồng chí trọng sinh,” bạn hạ giọng đầy khí thế. “Từ giờ tới thứ Hai tuần sau chúng ta có đúng bốn cửa ải cần phá đảo sạch sẽ. Một là kỳ thi kiểm tra giữa kỳ khối 11 vào thứ Năm và thứ Sáu — theo trí nhớ của tôi, nguyên chủ tụt hạng vì áp lực tinh thần nên bị hội con nhà giàu mỉa mai là suất con nhân viên ăn bám.”',
        'Kiều Nam Phong ghé sát đầu lại gần quyển sổ, mái tóc đen thoang thoảng mùi dầu gội bạc hà suýt chạm vào thái dương bạn. Hắn chỉ bút xuống dòng thứ hai: “Cửa ải thứ hai là tiệc sinh nhật mười tám tuổi của tôi tối thứ Bảy này tại biệt thự vườn. Bố tôi sẽ trao chiếc đồng hồ Thụy Sĩ phiên bản giới hạn ngay tối đó, và mẹ cô được trường giới thiệu phụ trách quầy bánh ngọt khai vị. Kiếp trước, Lâm Khả Vy đã cố tình đổ rượu làm rách váy cô giữa sảnh tiệc để cô xấu hổ chạy mất, tạo cớ cho lời đồn cô ghen ghét muốn trả thù tôi.”',
        '“Ái chà, đúng bài luôn!” Bạn gật gù rồi khoanh tròn một dấu chấm hỏi to tướng màu đỏ ở góc trang giấy. “Nhưng có một điểm kỳ lạ mà cả hai chúng ta phải cảnh giác: vị cán bộ mặc vest xám trưa nay xuống căng tin cùng thầy giám thị — ông Trương Tấn, Phó phòng Quản trị. Trong kịch bản tôi biết không hề nhắc tới ông ta. Nếu Lâm Khả Vy chỉ ghen tị tình cảm thì tại sao ông ta lại muốn nhân cơ hội bát súp gà để đổi nhà thầu nhà ăn?”',
        'Sắc mặt Kiều Nam Phong lập tức trầm xuống. Hắn gõ nhẹ đầu bút lên mặt bàn: “Kiếp trước tôi quá vô tâm nên chỉ biết sau khi cô rời đi đúng một tuần, nhà ăn trường đổi sang một công ty suất ăn công nghiệp cực đắt đỏ mà đồ ăn tệ hại. Nếu lần này chúng ta vừa phá tan mưu kế ở tiệc sinh nhật, vừa lần ra sợi dây liên kết giữa Lâm Khả Vy và ông Trương Tấn trước thứ Hai tuần sau… thì một mũi tên sẽ bắn rụng cả hai con nhạn!”',
      ],
      briefParagraphs: [
        'Liên minh “Xuyên sách x Trọng sinh” chính thức thành lập! Hai người chụm đầu bên cuốn sổ tay vạch ra bốn cửa ải sinh tử trong tuần tới: kỳ thi giữa kỳ khối 11, đêm dạ hội sinh nhật 18 tuổi, âm mưu thay thầu nhà ăn của ông Trương Tấn, và sáng thứ Hai định mệnh.',
        'Khi ghép mảnh ghép trí nhớ của bạn và ký ức kiếp trước của Nam Phong lại, cả hai nhận ra đằng sau màn gài bẫy chiếc đồng hồ còn ẩn giấu một lợi ích khổng lồ liên quan tới hợp đồng bếp ăn trường Vân Sơn.',
      ],
      choices: [
        {
          id: 'll6a_crush_midterm',
          text: 'Quyết tâm đánh phủ đầu bằng thực lực: tự ôn tập thần tốc để bứt phá Top đầu kỳ thi giữa kỳ, đập tan định kiến về suất con nhân viên!',
          nextNodeId: 'ch7_midterm_slay',
          highlight: true,
          effects: { reputation: 6, wit: 2 },
        },
        {
          id: 'll6a_tutor_phong',
          text: 'Nhìn sang bảng điểm môn Hóa và Anh vốn hơi lệch của Nam Phong rồi cười gian: “Tối mai lên thư viện tôi kèm cậu học — tiện thể rà lại sơ đồ biệt thự sinh nhật!”',
          nextNodeId: 'ch7_private_tutor',
          effects: { affection: 6, wit: 1 },
        },
        {
          id: 'll6a_skip_prep',
          text: 'Chủ quan vì nghĩ đã thuộc lòng kịch bản nguyên tác, bạn quyết định bỏ bê ôn thi giữa kỳ để chỉ tập trung theo dõi Lâm Khả Vy',
          nextNodeId: 'ch7_midterm_slay',
          isPenaltyTrap: true,
          effects: { wit: -20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_midterm_slay',
    },

    ch6_tease_prince: {
      id: 'ch6_tease_prince',
      chapter: 6,
      chapterTitle: 'Hỏi cung đại thiếu gia trọng sinh',
      location: 'Mái hiên quán Tiệm Mây · Hoàng hôn sau mưa',
      paragraphs: [
        'Câu trêu chọc thẳng tưng của bạn trúng tim đen không trượt một ly! Đại thiếu gia Kiều Nam Phong — người bình thường chỉ cần nhíu mày là cả hành lang Vân Sơn dạt ra hai bên — lúc này lại sặc nhẹ một ngụm trà sữa, hai vành tai trắng muốt đỏ bừng lên dưới ánh đèn vàng của quán nhỏ. Hắn quay mặt nhìn ra rèm mưa ngoài cửa sổ, lẩm bẩm chữa ngượng: “Ai… ai thèm bám sát cô chứ! Chẳng qua kiếp trước cô hiền như cục bột, cứ đụng chuyện là cắm đầu chịu thiệt, tôi không bày ra cái cớ trợ lý trừ nợ thì làm sao đường đường chính chính đứng cạnh giữ chừng chiếc cặp của cô được?”',
        'Thấy bộ dạng vừa nghiêm túc vừa lúng túng ấy của hắn, bạn không nhịn được bật cười thành tiếng. Cơn mưa rào bên ngoài dần ngớt, để lại bầu trời hoàng hôn ráng cam tím đẹp nao lòng phản chiếu trên những vũng nước trong sân. Kiều Nam Phong thở dài một hơi, quay lại nhìn bạn với nụ cười bất lực nhưng dịu dàng đến lạ: “Được rồi, cô cười đủ chưa? Cô thay đổi thế này làm tôi còn hơi không quen đấy… nhưng thật lòng mà nói, nhìn cô mạnh mẽ và cười rạng rỡ như bây giờ, tôi thấy nhẹ lòng hơn kiếp trước gấp trăm lần.”',
        'Câu nói chân thành bất ngờ khiến má bạn thoáng nóng ran. Bạn vội vã hớp một ngụm trà sữa để giấu vẻ bối rối, rồi rút cuốn sổ tay ra gõ nhẹ lên bàn kéo câu chuyện về quỹ đạo chính: “Nghiêm túc nào, Kiều thiếu gia! Cậu đã quay về từ hai năm sau, vậy nhớ kỹ lại xem trong tuần này có những sự kiện nào sắp xảy ra, và ai là kẻ có thể tiếp tay cho Lâm Khả Vy ngoài đám bạn thân của cô ta?”',
        'Nam Phong lập tức thu lại vẻ ngượng ngùng, ánh mắt sắc bén hẳn lên: “Trước mắt là kỳ thi kiểm tra giữa kỳ thứ Năm và thứ Sáu tuần này — tụi Khả Vy chắc chắn sẽ canh xem điểm cô tụt dốc để chế giễu suất học bổng con nhân viên. Tiếp theo là tiệc sinh nhật mười tám tuổi của tôi vào tối thứ Bảy, nơi chiếc đồng hồ Thụy Sĩ xuất hiện và mẹ cô làm bánh khai vị. Còn về kẻ tiếp tay…” Hắn nhíu mày trầm tư: “Kiếp trước, đúng một tuần sau khi cô bị đuổi học, trường thay luôn nhà thầu bếp ăn sang một công ty suất ăn lớn. Lúc đó tôi chỉ mải tự trách nên không để ý, giờ nghĩ lại thì vị cán bộ vest xám trưa nay xuống căng tin rất đáng nghi.”',
        'Bạn gật đầu cái rụp, trong lòng đã hình thành ngay một bản kế hoạch phản công hai tầng: vừa phải rạng rỡ chứng minh thực lực học tập để kéo dư luận về phía mình, vừa phải dùng đêm dạ hội thứ Bảy làm mồi câu kéo lộ mặt kẻ đồng phạm sau lưng Lâm Khả Vy!',
      ],
      briefParagraphs: [
        'Bị bạn trêu chuyện cố tình bày trò “trợ lý trà sữa” để bám sát bảo vệ mình, cậu ấm Kiều Nam Phong đỏ bừng tai chữa ngượng cực đáng yêu, nhưng cũng chân thành thừa nhận thấy bạn mạnh mẽ và cười rạng rỡ như hiện tại khiến hắn nhẹ lòng hơn kiếp trước gấp trăm lần.',
        'Sau giây phút rung động dưới nắng sau mưa, hai người nhanh chóng chốt danh sách sự kiện cần phá đảo trong tuần: kỳ thi giữa kỳ khối 11, tiệc sinh nhật 18 tuổi tối thứ Bảy, và điều tra sợi dây liên hệ mờ ám giữa Lâm Khả Vy với chuyện thay thầu nhà ăn.',
      ],
      choices: [
        {
          id: 'll6b_library_date',
          text: 'Kéo hắn lên thư viện trường kèm học riêng chuẩn bị cho kỳ thi giữa kỳ — nhân tiện để sinh viên đại học dạy cậu ấm vài chiêu giải đề thần tốc',
          nextNodeId: 'ch7_private_tutor',
          highlight: true,
          effects: { affection: 6, wit: 1 },
        },
        {
          id: 'll6b_solo_slay',
          text: 'Giao hẹn với Nam Phong: “Kỳ thi giữa kỳ này tôi sẽ tự bứt phá Top 3 toàn khối cho hội tiểu thư câm nín luôn — cậu nhớ đứng đầu bảng chờ tôi đấy!”',
          nextNodeId: 'ch7_midterm_slay',
          effects: { reputation: 6, wit: 2 },
        },
        {
          id: 'll6b_careless_brag',
          text: 'Tự tin thái quá vì có cậu ấm trọng sinh chống lưng, bạn lơ là ôn thi và công khai khiêu khích hội tiểu thư ngay hành lang lớp 11',
          nextNodeId: 'ch7_midterm_slay',
          isPenaltyTrap: true,
          effects: { reputation: -18, wit: -6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_private_tutor',
    },

    // =========================================================================
    // CHAPTER 7 — KỲ THI GIỮA KỲ & MÀN KÈM HỌC (2 BRANCHES)
    // =========================================================================
    ch7_midterm_slay: {
      id: 'ch7_midterm_slay',
      chapter: 7,
      chapterTitle: 'Cú lội ngược dòng giữa kỳ khối 11',
      location: 'Sảnh bảng vàng tòa A · Chiều thứ Sáu',
      paragraphs: [
        'Kỳ thi kiểm tra giữa kỳ của Học viện Quốc tế Vân Sơn vốn nổi tiếng khắt khe chẳng khác gì đề thi học sinh giỏi cấp thành phố, đặc biệt là môn Toán giải tích nâng cao và bài luận tiếng Anh học thuật. Trước giờ phát đề sáng thứ Năm, Châu Anh còn cố tình đi ngang qua bàn bạn cười khẩy: “Nghe bảo ở nhà tối nào cũng phải rửa bát phụ mẹ, chắc đề nâng cao lần này Bảo Ngân bỏ trắng phân nửa nhỉ?”',
        'Bạn chỉ mỉm cười nhấp ngụm nước lọc, trong lòng thầm nhủ: xin lỗi mấy em, chị đây là sinh viên năm hai đại học từng gánh bài luận IELTS 8.0 và cày nát giáo trình Giải tích 1 đại cương rồi! Khi tiếng trống phát đề vang lên, cây bút trong tay bạn lướt trên giấy thi đều đặn như nước chảy mây trôi. Những bài toán tổ hợp hay phương trình lượng giác từng làm nguyên chủ toát mồ hôi lạnh giờ hiện lên trong đầu bạn rõ mồn một như trò chơi xếp hình. Bạn thậm chí còn dư hẳn mười lăm phút để soát lỗi chính tả và trình bày bài luận tiếng Anh bằng cấu trúc phản biện sắc bén.',
        'Chiều thứ Sáu, sảnh tòa nhà A đông nghẹt học sinh chen nhau trước bảng kính công bố kết quả Top 20 toàn khối 11. Lâm Khả Vy đứng giữa nhóm bạn, tay cầm ly cà phê đá, tự tin nhìn lên dòng tên quen thuộc của mình ở hạng 4 — chỉ sau Kiều Nam Phong hạng 1 và hai học sinh lớp chuyên. Nhưng rồi nụ cười trên môi cô ta bỗng cứng đờ lại. Những tiếng ồ lên kinh ngạc bắt đầu lan rộng khắp đại sảnh như sóng triều.',
        'Ngay ở dòng chữ in đậm chói lọi vị trí **Hạng 2 toàn khối 11** — chỉ kém Kiều Nam Phong đúng nửa điểm môn Vật lý — hiện lên rành rành ba chữ: **TRỊNH BẢO NGÂN (11A1) — 9,65 điểm; Tiếng Anh 10/10 tuyệt đối!** Thầy chủ nhiệm lớp 11A1 đứng gần bảng tin mỉm cười tự hào đến sáng cả mắt, còn mấy cậu bạn lớp chuyên Toán thì chỉ trỏ bàn tán rôm rả: “Đỉnh thật sự! Bài luận tiếng Anh của Bảo Ngân vừa được tổ bộ môn photo dán làm bài mẫu kìa!”',
        'Sắc mặt Lâm Khả Vy xanh mét trong hai giây trước khi cố nặn ra nụ cười gượng gạo chúc mừng bạn. Bạn chưa kịp đáp lời thì một chai nước cam mát lạnh đã nhẹ nhàng áp vào má mình. Kiều Nam Phong đứng ngay bên cạnh, hai tay đút túi quần, khóe môi cong lên nụ cười tự hào không thèm giấu giếm trước cả trăm học sinh: “Kém tôi có nửa điểm thôi đấy à, Trịnh Bảo Ngân? Chà, thế này thì tối mai tới tiệc sinh nhật nhà tôi, cô phải nhận luôn suất khách mời danh dự thay vì trợ lý rồi.”',
      ],
      briefParagraphs: [
        'Bất chấp lời mỉa mai của hội tiểu thư trước giờ thi, bạn vận dụng trọn vẹn kiến thức đại học để giải gọn đề Toán nâng cao và viết bài luận tiếng Anh học thuật đạt 10/10 tuyệt đối.',
        'Chiều thứ Sáu, bảng vàng khối 11 dậy sóng khi Trịnh Bảo Ngân nhảy vọt lên **Hạng 2 toàn khối**, chỉ kém Kiều Nam Phong đúng nửa điểm! Uy tín của bạn tăng vọt khắp trường, khiến Lâm Khả Vy tái mặt còn Nam Phong công khai áp chai nước cam vào má bạn đầy tự hào.',
      ],
      choices: [
        {
          id: 'll7a_dress_prep',
          text: 'Nhận chai nước cam rồi cười đáp: “Khách mời danh dự thì tối mai tôi sẽ mặc chiếc váy đơn giản nhất đi dự tiệc sinh nhật 18 tuổi của cậu — và xem Khả Vy định diễn trò gì!”',
          nextNodeId: 'ch8_birthday_dress',
          highlight: true,
          effects: { reputation: 5, affection: 4 },
        },
        {
          id: 'll7a_watch_plan',
          text: 'Hạ giọng bàn nhanh với Nam Phong ngay trước bảng tin: “Tối mai khi chiếc đồng hồ Thụy Sĩ xuất hiện, tôi sẽ giữ khoảng cách sát cậu để quan sát xem ai để mắt tới nó nhất!”',
          nextNodeId: 'ch8_birthday_watch',
          effects: { wit: 6, affection: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['dong ho', 'sinh nhat', 'quan sat', 'de mat'],
          response:
            'Kiều Nam Phong khẽ gật đầu, ánh mắt sắc bén lại: đêm dạ hội sinh nhật tối mai chính là sân khấu đầu tiên để hai bạn giăng lưới dò ra kẻ đồng phạm.',
          targetNodeId: 'ch8_birthday_watch',
          effects: { wit: 6, affection: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_birthday_dress',
    },

    ch7_private_tutor: {
      id: 'ch7_private_tutor',
      chapter: 7,
      chapterTitle: 'Buổi kèm học riêng bất ổn ở thư viện',
      location: 'Phòng tự học tầng 3 · Thư viện Vân Sơn (Chiều thứ Tư)',
      paragraphs: [
        'Ánh nắng xế chiều rót qua những khung cửa sổ vòm cao của thư viện Vân Sơn, nhuộm vàng từng dãy kệ sách gỗ gụ thơm mùi giấy cũ. Mang danh nghĩa “ông chủ gọi trợ lý lên chép bài trừ nợ”, nhưng chỉ sau đúng mười lăm phút ngồi vào bàn tự học tầng 3, trật tự quyền lực giữa hai người đã đảo ngược hoàn toàn. Bạn cầm bút đỏ gõ nhẹ lên đề cương Hóa hữu cơ trước mặt Kiều Nam Phong, nghiêm mặt như một cô gia sư đại học đích thực: “Kiều thiếu gia, phản ứng este hóa này cậu viết thiếu điều kiện xúc tác axit rồi. Mất tập trung thêm lần nữa tôi trừ thẳng hai ly trà sữa vào công nợ đấy nhé!”',
        'Kiều Nam Phong chống cằm nhìn bạn, rõ ràng chẳng thèm nhìn xuống trang vở mà cứ mải ngắm hàng lông mày đang nhíu lại đầy tập trung của cô gái trước mặt. Hắn bật cười khẽ: “Kiếp trước tôi thi đại học xong quên gần sạch Hóa hữu cơ lớp 11 rồi, ai ngờ quay lại vẫn phải học lại từ đầu. Mà lạ thật, sao cô giải đề nhanh hơn cả giáo viên thế, Bảo Ngân? Đừng nói cô học trước chương trình đại học rồi nhé?”',
        '“Bí mật nghề nghiệp!” Bạn cười híp mắt né câu hỏi, nhân tiện vạch cho hắn mấy mẹo tư duy loại trừ trắc nghiệm và cấu trúc viết bài luận tiếng Anh cực gọn gàng. Mỗi lần hắn làm đúng một câu khó, bạn lại thưởng một viên kẹo chanh muối giấu trong túi áo khoác. Không khí phòng tự học vốn tĩnh lặng bỗng trở nên ấm áp đến kỳ lạ — chỉ có tiếng ngòi bút sột soạt, tiếng thì thầm tranh luận và những cái chạm tay vô tình khi cả hai cùng chỉ vào một dòng công thức khiến tim bạn đập thình thịch.',
        'Đúng lúc ấy, ngoài hành lang kính có bóng dáng Lâm Khả Vy đi ngang qua ôm chồng sách tham khảo. Thấy cậu ấm kiêu ngạo nhà họ Kiều đang ngoan ngoãn nghe cô con gái bếp trưởng chấm bài bằng bút đỏ rồi còn cười hiền khô bóc viên kẹo chanh muối bỏ vào miệng, sắc mặt cô hoa khôi lập tức tối sầm lại như mây giông kéo tới. Cô ta đứng khựng lại vài giây rồi quay gót bỏ đi đầy giận dữ.',
        'Và kết quả của buổi kèm học bất ổn ấy bùng nổ ngay chiều thứ Sáu: bảng vàng khối 11 gọi tên Kiều Nam Phong đứng Hạng 1 và Trịnh Bảo Ngân nhảy vọt từ hạng 28 lên **Hạng 3 toàn khối** với điểm Tiếng Anh tuyệt đối 10/10! Hội con nhà giàu vốn chờ chê cười suất con nhân viên được một phen mắt chữ A mồm chữ O. Nam Phong đứng cạnh bảng tin, nghiêng người ghé sát tai bạn thì thầm: “Cô gia sư Trịnh, tối mai sinh nhật mười tám tuổi của tôi, nhớ tới sớm đấy — sân khấu lớn sắp mở màn rồi.”',
      ],
      briefParagraphs: [
        'Lấy cớ hợp đồng trợ lý kéo nhau lên thư viện, cuối cùng linh hồn sinh viên 20 tuổi của bạn lại thành gia sư ngược cho cậu ấm trọng sinh! Hai người vừa tranh luận giải đề, vừa trêu nhau bằng kẹo chanh muối cực kỳ ngọt ngào — lọt thẳng vào ánh mắt ghen tức của Lâm Khả Vy ngoài hành lang.',
        'Kết quả giữa kỳ chiều thứ Sáu gây chấn động: Nam Phong giữ vững Hạng 1 còn bạn bứt tốc lên **Hạng 3 toàn khối** với điểm Tiếng Anh 10/10, dập tắt hoàn toàn lời đàm tiếu trước thềm tiệc sinh nhật 18 tuổi tối thứ Bảy.',
      ],
      choices: [
        {
          id: 'll7b_stay_close_watch',
          text: 'Gật đầu đầy ăn ý: “Tối mai khi bố cậu trao chiếc đồng hồ Thụy Sĩ, tôi sẽ đứng gần để quan sát phản ứng của từng người quanh bàn tiệc!”',
          nextNodeId: 'ch8_birthday_watch',
          highlight: true,
          effects: { wit: 5, affection: 5 },
        },
        {
          id: 'll7b_ready_dress',
          text: 'Mỉm cười chấp nhận lời mời: “Tôi sẽ tới giúp mẹ bày quầy bánh ngọt khai vị sớm, sẵn sàng tiếp chiêu màn váy áo kinh điển của Lâm Khả Vy!”',
          nextNodeId: 'ch8_birthday_dress',
          effects: { affection: 5, reputation: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['dong ho', 'quan sat', 'canh giac', 'sinh nhat'],
          response:
            'Nam Phong nháy mắt tán thành: lần này có hai cặp mắt cùng quét cả sảnh tiệc, kẻ gian dù có mọc cánh cũng khó mà giấu nổi đuôi cáo.',
          targetNodeId: 'ch8_birthday_watch',
          effects: { wit: 5, affection: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_birthday_watch',
    },

    // =========================================================================
    // CHAPTER 8 — ĐÊM DẠ HỘI SINH NHẬT 18 TUỔI (2 BRANCHES)
    // =========================================================================
    ch8_birthday_dress: {
      id: 'ch8_birthday_dress',
      chapter: 8,
      chapterTitle: 'Đêm dạ hội tuổi 18 và ly nước nho đỏ',
      location: 'Biệt thự vườn nhà họ Kiều · Tối thứ Bảy',
      paragraphs: [
        'Ánh đèn chùm pha lê trong đại sảnh biệt thự vườn nhà họ Kiều tỏa sáng lộng lẫy như một tòa lâu đài châu Âu giữa đêm thu. Mẹ bạn — cô Ngọc Lan — được trường và chính phu nhân nhà họ Kiều đích danh mời phụ trách quầy bánh ngọt khai vị thủ công vì tiếng lành đồn xa sau màn minh oan ở căng tin. Bạn mặc chiếc váy trắng kem dáng chữ A giản dị nhưng thanh lịch mà mẹ tự tay may viền ren mới, mái tóc uốn nhẹ buộc nửa đầu, vừa giúp mẹ xếp những chiếc bánh tart dâu bóng bẩy vừa quan sát khách khứa.',
        'Đúng tám giờ tối, tiếng vỗ tay rộ lên khắp đại sảnh khi chủ tịch Kiều bước lên bục gỗ nhỏ, trao cho con trai chiếc hộp nhung xanh đậm đựng quà trưởng thành tuổi 18. Khi nắp hộp bật mở, ánh sáng pha lê phản chiếu lên mặt đồng hồ Thụy Sĩ phiên bản giới hạn trị giá nửa tỷ đồng, sắc thép lạnh lùng mà sang trọng khiến cả hội học sinh Vân Sơn trầm trồ ngưỡng mộ. Kiều Nam Phong đeo nó lên cổ tay trái, ánh mắt từ trên bục lại vô thức tìm đúng bóng dáng bạn bên quầy bánh rồi khẽ nâng ly nước táo chúc mừng từ xa.',
        'Và đúng như kịch bản nguyên tác không sai một ly, ánh mắt ghen tức của Lâm Khả Vy lập tức khóa chặt vào bạn! Chưa đầy mười phút sau, khi bạn đang bưng khay bánh ra bàn phụ, Lâm Khả Vy diện bộ đầm dạ hội đỏ rực bước tới nở nụ cười rạng rỡ. Cô ta giả vờ trượt gót giày cao gót ngay trước mặt đám đông bạn học lớp 11A1, một tay cố tình hất nghiêng ly nước ép nho đỏ sẫm thẳng vào vạt váy trắng của bạn, còn gót giày nhọn hoắt thì dẫm mạnh lên phần viền ren dưới gấu khiến một tiếng “xoẹt” khô khốc vang lên!',
        '“Ôi trời ơi! Bảo Ngân ơi mình xin lỗi quá, sàn nhà trơn quá mình không giữ thăng bằng được!” Lâm Khả Vy lập tức rưng rưng nước mắt như thể chính cô ta mới là nạn nhân, giọng đủ lớn để nửa sảnh tiệc ngoái lại nhìn. “Váy cậu rách mất một mảng dài lại ướt hết rồi kìa… Chết thật, hay cậu lên phòng thay đồ trên lầu đi, chứ đứng giữa tiệc nhà họ Kiều thế này coi sao đặng!” Châu Anh đứng cạnh liền phụ họa đầy ác ý, định tạo cảnh Lọ Lem nhếch nhác bỏ chạy trong nhục nhã y như trong sách.',
        'Nhưng Trịnh Bảo Ngân của tối nay tuyệt đối không phải cô bé yếu đuối chỉ biết khóc! Bạn thậm chí không lùi nửa bước, trái lại còn mỉm cười cực kỳ thong dong, rút ngay chiếc khăn giấy trắng thấm nhẹ mép váy rồi lên tiếng rõ ràng: “Không sao đâu Khả Vy, chỉ là nước ép nho và rách đúng một đoạn chỉ viền thôi — cảm ơn cậu đã nhắc, nhưng mình có mang sẵn kim băng cài áo.” Đúng khoảnh khắc đó, Kiều Nam Phong đã sải bước tới, tháo luôn chiếc trâm cài áo hình chiếc lá bạc đính đá nhỏ trên ve áo vest của chính mình, cúi xuống khéo léo gom phần gấu váy rách kéo lệch lên thành một nếp xếp tà bất đối xứng cực kỳ thời trang rồi cài gọn lại trước mắt toàn bộ khách mời!',
      ],
      briefParagraphs: [
        'Đêm dạ hội sinh nhật 18 tuổi xa hoa của Kiều Nam Phong, bố hắn chính thức trao chiếc đồng hồ Thụy Sĩ phiên bản giới hạn trị giá nửa tỷ trước sự trầm trồ của cả trường.',
        'Giữa sảnh tiệc, Lâm Khả Vy giở đúng chiêu nguyên tác: giả vờ trượt chân đổ nước nho đỏ và dẫm rách viền váy trắng của bạn để làm bạn bẽ mặt. Bạn bình tĩnh giữ phong thái, đúng lúc Nam Phong bước tới tháo trâm cài vest bạc của chính mình cúi xuống cài lại gấu váy thành dáng xẻ tà cực kỳ tinh tế, khiến màn gài bẫy phản tác dụng hoàn toàn!',
      ],
      choices: [
        {
          id: 'll8a_follow_vy',
          text: 'Cảm ơn Nam Phong rồi tinh mắt nhận ra Lâm Khả Vy vừa lén lút tách khỏi đám đông đi về phía hành lang kính vườn hoa hồng — lập tức rủ hắn đi theo xem!',
          nextNodeId: 'ch9_canteen_conspiracy',
          highlight: true,
          effects: { wit: 6, affection: 4 },
        },
        {
          id: 'll8a_graceful_exit',
          text: 'Mỉm cười đáp lễ lời khen của khách mời rồi kéo tay áo Nam Phong ra hành lang phía Tây hóng gió và kiểm tra lại vạt váy — vô tình chạm mặt bí mật động trời',
          nextNodeId: 'ch9_canteen_conspiracy',
          effects: { affection: 5, reputation: 5 },
        },
        {
          id: 'll8a_scene_party',
          text: 'Tức giận vì chiếc váy bị đổ nước nho, bạn lập tức lớn tiếng vạch mặt Lâm Khả Vy giữa đại sảnh tiệc khi chưa có bất kỳ bằng chứng rõ ràng nào',
          nextNodeId: 'ch9_canteen_conspiracy',
          isPenaltyTrap: true,
          effects: { reputation: -20 },
        },
      ],
      customReactions: [
        {
          keywords: ['theo doi', 'kha vy', 'hanh lang', 'vuon hoa'],
          response:
            'Kiều Nam Phong lập tức hiểu ý khi thấy ánh mắt bạn hướng về phía cánh cửa kính vườn hoa hồng — hai người lặng lẽ rời khỏi tiếng nhạc sảnh lớn.',
          targetNodeId: 'ch9_canteen_conspiracy',
          effects: { wit: 6, affection: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_canteen_conspiracy',
    },

    ch8_birthday_watch: {
      id: 'ch8_birthday_watch',
      chapter: 8,
      chapterTitle: 'Ánh thép Thụy Sĩ giữa đèn chùm pha lê',
      location: 'Đại sảnh & Ban công biệt thự nhà họ Kiều · Tối thứ Bảy',
      paragraphs: [
        'Biệt thự vườn nhà họ Kiều đêm thứ Bảy sáng rực như một biển sao giữa khu đồi phía Tây. Bạn nhận lời mẹ phụ bày biện xong quầy bánh ngọt khai vị sớm, sau đó mặc chiếc đầm trắng kem thanh lịch đứng ở góc hành lang có thể bao quát toàn bộ đại sảnh. Khoảnh khắc chủ tịch Kiều mở chiếc hộp nhung xanh trao chiếc đồng hồ Thụy Sĩ phiên bản giới hạn nửa tỷ cho Kiều Nam Phong, cả không gian tràn ngập tiếng vỗ tay. Nhưng thay vì ngắm chiếc đồng hồ, ánh mắt sắc bén của bạn lại quét nhanh khắp hàng khách mời.',
        'Và bạn đã thấy hai thứ cực kỳ đáng giá! Thứ nhất là ánh mắt sáng rực đầy tính toán của Lâm Khả Vy khi nhìn chằm chằm vào cổ tay trái của Kiều Nam Phong — không phải ánh mắt ngưỡng mộ món đồ xa xỉ, mà là ánh mắt của kẻ đang ghi nhớ hình dáng, kích cỡ và màu mặt số của nó. Thứ hai, ở hàng ghế khách mời bên phía đại diện ban giám hiệu trường Vân Sơn, người đàn ông mặc vest xám mà bạn từng thấy ở căng tin — ông Trương Tấn, Phó phòng Quản trị — đang đứng cụng ly cực kỳ thân mật với bố của Lâm Khả Vy!',
        'Vừa bước xuống bục sân khấu, Kiều Nam Phong đi thẳng về phía bạn, đưa cho bạn một ly nước cam ép rồi giả vờ chỉnh lại cổ tay áo: “Chiếc đồng hồ đang trên tay tôi rồi. Cô thấy gì lạ chưa?” Bạn chưa kịp ghé tai báo tin thì Lâm Khả Vy đã uyển chuyển lướt tới với ly nước nho đỏ trên tay. Cô ta giả bộ vấp vào vạt váy bạn, hất nghiêng ly nước và khéo léo giẫm lên mép ren dưới gấu nhằm ép bạn phải bỏ dở vị trí quan sát để chạy vào nhà vệ sinh thay đồ.',
        'Nhưng bạn đã chuẩn bị sẵn phản xạ từ trước! Bạn nghiêng người tránh gọn cú hất nước, chỉ để vài giọt nhỏ bắn lên cổ tay mình, đồng thời giật nhẹ vạt váy ra khiến gót giày của Lâm Khả Vy hụt đà suýt ngã dúi về phía trước. Nam Phong lập tức đưa tay đỡ nhẹ khuỷu tay bạn đầy che chở, giọng trầm lạnh hỏi Lâm Khả Vy: “Sàn gỗ nhà tôi vừa đánh bóng, cậu đi giày cao mười phân thì nhìn đường một chút, kẻo tự làm mình bẽ mặt đấy.”',
        'Trước ánh nhìn châm chọc của vài bạn học xung quanh, gương mặt hoàn hảo của Lâm Khả Vy thoáng cứng lại. Cô ta cười gượng xin lỗi qua loa rồi quay lưng bước nhanh về phía cánh cửa kính mở ra vườn hoa hồng phía Tây — cùng lúc đó, bóng dáng chiếc vest xám của ông Trương Tấn cũng vừa lặng lẽ rời khỏi sảnh tiệc theo đúng hướng ấy! Bạn và Kiều Nam Phong liếc nhau một cái, không cần nói một lời cũng hiểu: cá lớn đã cắn câu!',
      ],
      briefParagraphs: [
        'Tại đêm dạ hội sinh nhật 18 tuổi, ngay khi chiếc đồng hồ nửa tỷ xuất hiện, bạn phát hiện hai điều đáng ngờ: Lâm Khả Vy ghi nhớ kỹ mặt đồng hồ, và ông Trương Tấn (Phó phòng Quản trị) đang cụng ly cực kỳ thân mật với bố cô ta.',
        'Khi Khả Vy giả vờ trượt chân đổ nước nho hòng đuổi bạn khỏi sảnh, bạn né gọn đầy bản lĩnh cùng sự che chở sắc lạnh của Nam Phong. Bẽ mặt rút lui, cô ta lập tức tiến về phía hành lang vườn hoa hồng phía Tây — trùng khớp với hướng rời đi của ông Trương Tấn!',
      ],
      choices: [
        {
          id: 'll8b_tail_them',
          text: 'Ra hiệu cho Nam Phong men theo lối hành lang kính tối đèn phía Tây, bám sát xem Lâm Khả Vy và ông Trương Tấn đang mưu tính chuyện gì',
          nextNodeId: 'ch9_canteen_conspiracy',
          highlight: true,
          effects: { wit: 6, affection: 4 },
        },
        {
          id: 'll8b_turn_on_rec',
          text: 'Bật sẵn chế độ ghi âm trên điện thoại bỏ vào túi váy rồi cùng Nam Phong tiến nhanh ra góc khuất vườn hoa hồng',
          nextNodeId: 'ch9_canteen_conspiracy',
          effects: { wit: 7, reputation: 3 },
        },
        {
          id: 'll8b_confront_truong',
          text: 'Nóng vội bước thẳng tới bàn VIP chất vấn ông Trương Tấn trước mặt bố Lâm Khả Vy, khiến cả hai lập tức đề phòng và xóa sạch dấu vết',
          nextNodeId: 'ch9_canteen_conspiracy',
          isPenaltyTrap: true,
          effects: { wit: -20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_canteen_conspiracy',
    },

    // =========================================================================
    // CHAPTER 9 — ACT II TWIST: ĐỒNG PHẠM PHÒNG QUẢN TRỊ
    // =========================================================================
    ch9_canteen_conspiracy: {
      id: 'ch9_canteen_conspiracy',
      chapter: 9,
      chapterTitle: 'Bóng vest xám sau vườn hoa hồng',
      location: 'Hành lang kính phía Tây · Biệt thự nhà họ Kiều (Đêm thứ Bảy)',
      paragraphs: [
        'Rời khỏi ánh đèn chói lòa và tiếng nhạc violon rộn rã của đại sảnh, khu vườn hoa hồng phía Tây biệt thự chìm trong màn sương đêm mát lạnh và mùi hoa hồng bạch thoang thoảng. Bạn và Kiều Nam Phong nép mình sau giàn dây leo thường xuân rậm rạp dọc hành lang kính, cố gắng giữ nhịp thở khẽ đến mức nghe rõ cả tiếng côn trùng rả rích dưới bụi cỏ. Cách hai bạn chỉ chừng năm bước chân, bên dưới ánh đèn vàng mờ của đài phun nước nhỏ, hai bóng người đang đứng đối diện nhau.',
        'Người mặc váy dạ hội đỏ thẫm chính là Lâm Khả Vy — còn người đàn ông mặc vest xám đang rút từ trong túi áo trong ra một chiếc chìa khóa kim loại nhỏ gắn thẻ nhựa màu xanh đặt vào lòng bàn tay cô ta không ai khác ngoài **ông Trương Tấn**, Phó trưởng phòng Quản trị Cơ sở vật chất Học viện Quốc tế Vân Sơn!',
        '“Cháu cầm lấy chìa khóa tổng dãy tủ cá nhân tầng hai này,” giọng ông Trương Tấn hạ thấp khàn khàn, đầy vẻ gian manh. “Trưa thứ Ba vụ súp gà thất bại vì con bé đó quá ranh ma, làm bố cháu sốt ruột lắm rồi. Công ty suất ăn nhà họ Lâm đã chuẩn bị sẵn hồ sơ dự thầu thay thế bếp ăn trường vào đầu tháng sau, chỉ cần cô Ngọc Lan tự viết đơn xin nghỉ hoặc bị chấm dứt hợp đồng vì ảnh hưởng uy tín nhà trường là xong xuôi hết. Hoa hồng của chú còn phụ thuộc cả vào sáng thứ Hai đấy!”',
        'Lâm Khả Vy mân mê chiếc chìa khóa tổng trong tay, khóe môi xinh đẹp cong lên một nụ cười lạnh lẽo đến rợn người dưới ánh đèn vườn: “Chú Trương cứ yên tâm. Cháu vừa nhìn kỹ chiếc đồng hồ Thụy Sĩ cậu ấm nhà họ Kiều mới đeo rồi. Sáng thứ Hai tiết Thể dục tầng hai vắng tanh, cháu sẽ mở tủ lấy nó nhét gọn vào cặp con bé Trịnh Bảo Ngân. Chỉ cần chú dẫn thầy chủ nhiệm lên làm ầm ĩ chuyện con gái bếp trưởng ăn trộm tài sản nửa tỷ, thầy Hiệu trưởng có quý mẹ con nó đến mấy cũng không dám giữ lại! Một công đôi việc: vừa đuổi cổ cái gai trong mắt cháu khỏi Vân Sơn, vừa dọn đường cho công ty bố cháu ôm trọn gói thầu bếp ăn hai tỷ một năm!”',
        'Bên cạnh bạn, bàn tay Kiều Nam Phong nắm chặt đến kêu răng rắc, cả người tỏa ra hàn khí lạnh lẽo đáng sợ. Bạn vội đặt tay lên cổ tay hắn ấn nhẹ xuống để ngăn hắn xông ra lúc này — hai người kia chưa ra tay, xông ra bây giờ ông Trương Tấn sẽ chối phăng còn Lâm Khả Vy sẽ vứt chìa khóa phi tang ngay lập tức! Nhưng trái tim bạn lúc này lại đập rộn ràng vì phấn khích: toàn bộ bức màn bí mật đã bị xé toạc! Hóa ra bi kịch nguyên tác không chỉ là ghen tuông trẻ con, mà là một cú bắt tay bẩn thỉu nhắm vào bát cơm của mẹ bạn và tiền ăn của hàng nghìn học sinh Vân Sơn!',
      ],
      briefParagraphs: [
        'Nép sau giàn dây leo vườn hoa hồng phía Tây, bạn và Kiều Nam Phong tận mắt chứng kiến ông Trương Tấn — Phó phòng Quản trị trường Vân Sơn — lén giao chìa khóa tổng dãy tủ cá nhân tầng 2 cho Lâm Khả Vy!',
        'Toàn bộ âm mưu chấn động lộ sáng: bố Lâm Khả Vy sở hữu công ty suất ăn công nghiệp muốn chiếm gói thầu hai tỷ/năm của nhà ăn trường, còn ông Trương Tấn ăn hoa hồng nên tiếp tay cho Khả Vy vu oan bạn ăn cắp đồng hồ nửa tỷ vào sáng thứ Hai để ép đuổi học bạn và hất cẳng mẹ bạn khỏi vị trí bếp trưởng!',
      ],
      choices: [
        {
          id: 'll9_photo_club',
          text: 'Sáng mai Chủ nhật liên hệ ngay đàn anh chủ nhiệm CLB Nhiếp ảnh mượn chiếc camera hành trình siêu nhỏ có phát trực tiếp để quay trọn mặt kẻ mở tủ!',
          nextNodeId: 'ch10_photo_club',
          highlight: true,
          effects: { wit: 6, reputation: 4 },
        },
        {
          id: 'll9_uv_trap',
          text: 'Chiều mai cùng Nam Phong đi sắm bột huỳnh quang UV vô hình, đèn soi mini và một chiếc đồng hồ mô hình giống hệt để cho Khả Vy tự chui vào rọ!',
          nextNodeId: 'ch10_uv_replica',
          effects: { wit: 5, affection: 5 },
        },
        {
          id: 'll9_mom_ledger',
          text: 'Về nhà kiểm tra ngay toàn bộ sổ sách nhập thực phẩm sạch của mẹ và nhờ Nam Phong tra hồ sơ công ty suất ăn nhà họ Lâm để đánh sập luôn ông Trương Tấn!',
          nextNodeId: 'ch10_mom_records',
          effects: { reputation: 6, wit: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['camera', 'nhiep anh', 'quay phim', 'bang chung'],
          response:
            'Bạn ghé tai Nam Phong thì thầm kế hoạch mượn camera mini ở CLB Nhiếp ảnh — hắn lập tức gật đầu, ánh mắt sáng rực vẻ tán thưởng.',
          targetNodeId: 'ch10_photo_club',
          effects: { wit: 6, reputation: 4 },
        },
        {
          keywords: ['huynh quang', 'uv', 'mo hinh', 'dong ho gia', 'bay'],
          response:
            'Kế hoạch tráo đồng hồ mô hình kết hợp phấn huỳnh quang UV của bạn khiến Kiều Nam Phong bật cười lạnh: “Đúng là không nên đụng tới cô, Bảo Ngân ạ!”',
          targetNodeId: 'ch10_uv_replica',
          effects: { wit: 5, affection: 5 },
        },
        {
          keywords: ['me', 'so sach', 'thau', 'cong ty', 'truong tan'],
          response:
            'Bạn quyết tâm nhổ tận gốc rễ đường dây ăn hoa hồng thầu nhà ăn — muốn đánh gục ông Trương Tấn thì hồ sơ minh bạch của mẹ là vũ khí sắc bén nhất.',
          targetNodeId: 'ch10_mom_records',
          effects: { reputation: 6, wit: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_photo_club',
    },

    // =========================================================================
    // CHAPTER 10 — CHUẨN BỊ PHẢN KÍCH NGÀY CHỦ NHẬT (3 BRANCHES)
    // =========================================================================
    ch10_photo_club: {
      id: 'ch10_photo_club',
      chapter: 10,
      chapterTitle: 'Mượn mắt thần từ CLB Nhiếp ảnh',
      location: 'Phòng sinh hoạt CLB Nhiếp ảnh Vân Sơn · Sáng Chủ nhật',
      paragraphs: [
        'Sáng Chủ nhật, khuôn viên Học viện Vân Sơn yên ắng khác hẳn ngày thường, chỉ còn vài câu lạc bộ nghệ thuật mở cửa sinh hoạt cuối tuần. Bạn và Kiều Nam Phong mang theo hai hộp bánh tart dâu mẹ nướng từ tối qua ghé thẳng phòng tối của Câu lạc bộ Nhiếp ảnh ở tầng ba tòa nhà nghệ thuật. Đàn anh Trịnh Minh — học sinh lớp 12A2 kiêm chủ nhiệm CLB — vừa mở cửa thấy bạn liền cười toe toét: “Ôi em gái cô Lan! Chiều nào trực phòng tối muộn anh cũng được cô cho thêm hai miếng sườn nóng hổi, nay lại còn mang bánh nữa à?”',
        'Khi bạn khéo léo trình bày rằng dãy tủ cá nhân lớp 11A1 gần đây có dấu hiệu bị kẻ lạ lén cạy khóa và muốn mượn thiết bị ghi hình siêu nhỏ để tự bảo vệ tài sản, đàn anh Trịnh Minh không ngần ngại mở tủ chống ẩm lấy ra một chiếc camera hành trình mini cỡ đúng bằng một chiếc cúc áo sơ mi. “Hàng xịn của CLB dùng quay góc hẹp phóng sự đấy!” anh Minh hào hứng hướng dẫn bạn kết nối ứng dụng xem trực tiếp qua sóng nội bộ trên điện thoại. “Pin quay nét căng Full HD được gần bốn tiếng, có cả thu âm lọc tạp âm luôn. Gắn lên khe thoáng gió tủ trên cao thì trời cũng không phát hiện ra!”',
        'Đang lúc thử góc quay, Kiều Nam Phong từ nãy đứng khoanh tay cạnh cửa sổ bỗng bước lại đặt lên bàn một hộp nhỏ màu đen: “Tôi cũng không ngồi không đâu. Sáng nay tôi nhờ anh quản gia tìm được một chiếc đồng hồ mô hình đạo cụ giống y hệt chiếc Thụy Sĩ bố tôi tặng tới chín mươi chín phần trăm, với một lọ phấn huỳnh quang trong suốt không màu và chiếc đèn UV mini bỏ túi.”',
        'Bạn cầm lọ phấn huỳnh quang lắc nhẹ, đôi mắt sáng long lanh như vừa nhặt được kho báu: “Tuyệt đỉnh! Sáng mai trước tiết Thể dục, cậu giả vờ cất chiếc đồng hồ mô hình vào tủ, còn chiếc đồng hồ thật thì vẫn đeo kín dưới tay áo khoác thể thao! Mình sẽ rắc một lớp phấn huỳnh quang siêu mỏng lên khóa kéo cặp vải của mình và tay nắm hộp đồng hồ mô hình. Chỉ cần Lâm Khả Vy dùng chìa khóa tổng của ông Trương Tấn mở tủ rồi chạm vào cặp mình…”',
        '“Cả tay cô ta sẽ phát sáng xanh lè dưới đèn UV, còn chiếc camera cúc áo sẽ quay trọn mặt cô ta lẫn chiếc chìa khóa tổng!” Kiều Nam Phong tiếp lời, ánh mắt nhìn bạn vừa tự hào vừa dịu dàng đến lạ. Anh Trịnh Minh đứng bên cạnh nghe loáng thoáng mà rùng mình bật cười: “Hai đứa lớp 11 bây giờ đi bắt trộm tủ đồ mà làm chuyên nghiệp như phim điệp viên thế này à?”',
      ],
      briefParagraphs: [
        'Sáng Chủ nhật, bạn và Nam Phong tới phòng CLB Nhiếp ảnh nhờ đàn anh Trịnh Minh — người rất quý mẹ bạn — cho mượn chiếc camera mini cỡ cúc áo có phát trực tiếp về điện thoại và thu âm sắc nét.',
        'Kiều Nam Phong cũng chuẩn bị sẵn đồng hồ mô hình giống hệt bản thật, phấn huỳnh quang vô hình và đèn soi UV bỏ túi. Cái bẫy liên hoàn ba tầng cho sáng thứ Hai định mệnh đã hoàn tất!',
      ],
      choices: [
        {
          id: 'll10a_bait_locker',
          text: 'Quyết định sáng mai đích thân thực hiện màn đặt mồi nhử công khai ở dãy tủ tầng 2 để dẫn dụ Lâm Khả Vy cắn câu chắc chắn 100%',
          nextNodeId: 'ch11_pe_bait',
          highlight: true,
          effects: { wit: 5, reputation: 4 },
        },
        {
          id: 'll10a_watch_live',
          text: 'Thử nghiệm kết nối camera mini truyền trực tiếp về điện thoại, hẹn sáng mai cùng Nam Phong ngồi sau khán đài sân bóng xem “phim chiếu rạp” trực tiếp!',
          nextNodeId: 'ch11_locker_watch',
          effects: { wit: 6, affection: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_pe_bait',
    },

    ch10_uv_replica: {
      id: 'ch10_uv_replica',
      chapter: 10,
      chapterTitle: 'Bột huỳnh quang và chiếc đồng hồ thế thân',
      location: 'Phố đồ đạo cụ & Quán cà phê sách · Chiều Chủ nhật',
      paragraphs: [
        'Chiều Chủ nhật nắng hanh vàng rót xuống con phố cổ bán đạo cụ sân khấu và thiết bị thí nghiệm khoa học. Thay vì ngồi xe hơi sang trọng có tài xế đưa đón, Kiều Nam Phong hôm nay mặc áo phông trắng khoác sơ mi kẻ caro bên ngoài, đội mũ lưỡi trai đi bộ sóng vai bên bạn qua từng cửa tiệm nhỏ — trông chẳng khác nào một đôi sinh viên bình thường đang đi hẹn hò cuối tuần.',
        'Ở tiệm thí nghiệm hóa học, bạn chọn đúng loại bột huỳnh quang hữu cơ không mùi, không màu dưới ánh sáng thường nhưng sẽ rực xanh lè ngay khi chiếu tia cực tím bước sóng 365nm, kèm theo một chiếc đèn pin UV mini chỉ bằng ngón tay cái. Tiếp đó, hai bạn ghé cửa hàng đạo cụ kịch mua một chiếc đồng hồ kim loại mặt đen có kiểu dáng gần như song sinh với chiếc đồng hồ Thụy Sĩ nửa tỷ của Nam Phong, thậm chí bạn còn tỉ mỉ dùng giấy nhám mịn làm mờ vết sơn mới ở khóa dây cho giống hệt hàng đã đeo qua tay.',
        'Hai người dừng chân tại một quán cà phê sách yên tĩnh cuối phố để chạy thử nghiệm. Bạn cẩn thận lấy tăm bông chấm một lớp phấn huỳnh quang mỏng tang lên đường khóa kéo chiếc cặp vải của mình, rồi ra hiệu cho Nam Phong cầm thử. Vừa tắt chiếc đèn bàn nhỏ và bấm nút đèn UV, năm đầu ngón tay thon dài của Kiều Nam Phong lập tức phát sáng màu xanh lơ kỳ ảo trong bóng tối!',
        '“Đỉnh thật đấy!” Nam Phong giơ bàn tay phát sáng lên ngắm nghía rồi bất giác bật cười, đôi mắt trong veo ánh lên vẻ vui vẻ rất hiếm thấy ở chàng thiếu gia luôn gánh trên vai kỳ vọng gia tộc. Hắn chợt với tay lấy khăn ướt lau tay mình, rồi cũng dịu dàng nắm lấy cổ tay bạn lau sạch một vệt phấn nhỏ vô tình dính trên mu bàn tay bạn. Cử chỉ quá đỗi tự nhiên và ấm áp khiến tim bạn đập thình thịch, không gian nhỏ quanh bàn cà phê dường như chậm lại vài nhịp.',
        '“À đúng rồi,” Nam Phong hạ giọng, rút điện thoại mở tin nhắn vừa nhận được từ đàn anh CLB Nhiếp ảnh và anh quản gia nhà mình. “Tôi đã mượn sẵn một chiếc camera mini đặt ở dãy tủ sáng mai, đồng thời nhờ phòng pháp chế tập đoàn nhà tôi trích lục hồ sơ công ty suất ăn của nhà họ Lâm: hóa ra công ty đó năm ngoái từng bị phạt vì nguồn thực phẩm không rõ xuất xứ ở một khu công nghiệp! Sáng mai, không chỉ Lâm Khả Vy mà cả ông Trương Tấn cũng đừng hòng chạy thoát.”',
      ],
      briefParagraphs: [
        'Chiều Chủ nhật, bạn và Kiều Nam Phong cùng dạo phố sắm bột huỳnh quang vô hình, đèn UV mini và chiếc đồng hồ mô hình giống hệt bản Thụy Sĩ, rồi thử nghiệm tại một quán cà phê sách đầy ăn ý và ngọt ngào.',
        'Nam Phong cũng đã mượn sẵn camera mini từ CLB Nhiếp ảnh và nhờ phòng pháp chế nhà họ Kiều tra ra vết nhơ thực phẩm bẩn của công ty suất ăn nhà họ Lâm — đòn kết liễu cho cả Khả Vy lẫn ông Trương Tấn đã vào vị trí!',
      ],
      choices: [
        {
          id: 'll10b_live_watch',
          text: 'Cười rạng rỡ cụng ly cà phê với hắn: “Sáng mai tiết Thể dục hai đứa mình ngồi sau khán đài xem trực tiếp camera bắt quả tang tại trận luôn nhé!”',
          nextNodeId: 'ch11_locker_watch',
          highlight: true,
          effects: { affection: 6, wit: 1 },
        },
        {
          id: 'll10b_act_bait',
          text: 'Dặn Nam Phong sáng mai cứ diễn thật tự nhiên màn cất hộp đồng hồ vào tủ trước mặt Khả Vy để cô ta không chút nghi ngờ nào',
          nextNodeId: 'ch11_pe_bait',
          effects: { wit: 5, reputation: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_locker_watch',
    },

    ch10_mom_records: {
      id: 'ch10_mom_records',
      chapter: 10,
      chapterTitle: 'Cuốn sổ nhập hàng của mẹ',
      location: 'Căn hộ nhỏ nhà Bảo Ngân · Tối Chủ nhật',
      paragraphs: [
        'Căn hộ tập thể nhỏ trên tầng ba ngập tràn ánh đèn vàng ấm áp và mùi gừng nướng thơm lừng từ nồi chè bà cốt mẹ đang ninh. Thay vì ngồi ôm điện thoại lướt mạng, tối Chủ nhật bạn trải hết ba cuốn sổ bìa da dày cộp của mẹ ra chiếc bàn ăn nhỏ: toàn bộ hóa đơn nhập rau sạch từ nông trại ngoại thành, giấy kiểm dịch thịt cá tươi hàng ngày và bảng kê chi phí nhà bếp suốt ba năm cô Ngọc Lan làm bếp trưởng tại Vân Sơn.',
        '“Sao tự nhiên con gái mẹ lại đòi xem sổ sách kỹ thế?” Cô Ngọc Lan bưng hai bát chè nóng đặt xuống bàn, khẽ vén lọn tóc mai rơi trên má bạn, ánh mắt vừa thương vừa lo. “Mấy tháng nay ông Trương Tấn bên phòng quản trị hay tìm cớ chậm duyệt hóa đơn nhập rau sạch lắm, cứ bóng gió bảo bếp trường tốn kém, muốn thuê đơn vị nấu ăn ngoài cho gọn. Mẹ chỉ sợ mẹ mất việc rồi con lại mất suất học phí ở Vân Sơn…”',
        'Lòng bạn thắt lại một cái vì thương người phụ nữ cả đời chắt chiu lo cho con. Bạn nắm chặt đôi bàn tay có vài vết chai nhỏ vì dao thớt của mẹ, mỉm cười thật vững vàng: “Mẹ đừng lo, con lớn rồi mà! Mẹ nhìn xem: sổ sách của mẹ minh bạch từng đồng, giá mỗi suất ăn dinh dưỡng mẹ nấu còn rẻ hơn hai mươi phần trăm so với bảng giá suất ăn công nghiệp bên ngoài, lại chưa từng có một ca ngộ độc nào trong ba năm. Ngày mai nếu có ai dám gây khó dễ cho nhà bếp, cuốn sổ này chính là thanh bảo kiếm của mẹ con mình đấy!”',
        'Đúng lúc đó, điện thoại bạn rung lên hai tiếng tin nhắn liên tiếp từ Kiều Nam Phong. Mở ra xem, bạn gần như bật cười thành tiếng vì độ chuẩn xác của chàng đồng minh: hắn gửi sang bản chụp giấy phép đăng ký kinh doanh của Công ty Suất ăn Hoàng Lâm — đứng tên cổ đông lớn chính là bố của Lâm Khả Vy — kèm đường link bài báo địa phương năm ngoái phản ánh công ty này bị xử phạt hành chính vì dùng nguyên liệu kém chất lượng! Dưới ảnh là dòng tin nhắn ngắn gọn nhưng cực kỳ đáng tin cậy của Nam Phong: “Camera mini ở CLB Nhiếp ảnh, đồng hồ mô hình và bột huỳnh quang UV tôi đều chuẩn bị xong hết rồi. Ngủ sớm đi, ngày mai tôi đứng cạnh cô.”',
        'Bạn cẩn thận chụp lại những trang hóa đơn quan trọng nhất trong sổ mẹ lưu vào điện thoại, rồi bọc kỹ cuốn sổ gốc vào túi hồ sơ mang theo. Đêm Chủ nhật trôi qua thật bình yên — nhưng bạn biết, sáng mai mặt trời mọc sẽ là lúc cơn bão lớn nhất của cuốn tiểu thuyết quét qua Học viện Vân Sơn.',
      ],
      briefParagraphs: [
        'Tối Chủ nhật, bạn cùng mẹ rà soát lại toàn bộ sổ sách nhập thực phẩm sạch minh bạch suốt ba năm qua — phát hiện ông Trương Tấn nhiều tháng nay cố tình ngâm hóa đơn để gây sức ép đòi thuê đơn vị ngoài.',
        'Cùng lúc đó, Kiều Nam Phong gửi sang hồ sơ vết nhơ thực phẩm kém chất lượng của Công ty Suất ăn nhà họ Lâm và xác nhận đã chuẩn bị xong camera mini, đồng hồ mô hình cùng phấn huỳnh quang UV. Toàn bộ đạn dược cho màn phản công sáng thứ Hai đã sẵn sàng!',
      ],
      choices: [
        {
          id: 'll10c_set_bait',
          text: 'Hẹn Nam Phong sáng mai tới lớp sớm mười lăm phút để lắp camera mini, rắc phấn UV và thả mồi nhử hoàn hảo trước tiết Thể dục',
          nextNodeId: 'ch11_pe_bait',
          highlight: true,
          effects: { reputation: 6, wit: 1 },
        },
        {
          id: 'll10c_monitor_live',
          text: 'Bàn với Nam Phong chia việc rõ ràng: lắp camera xong sẽ ngồi khuất sau khán đài sân bóng theo dõi trực tiếp hành tung của Lâm Khả Vy',
          nextNodeId: 'ch11_locker_watch',
          effects: { affection: 5, wit: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_pe_bait',
    },

    // =========================================================================
    // CHAPTER 11 — SÁNG THỨ HAI ĐỊNH MỆNH (2 BRANCHES)
    // =========================================================================
    ch11_pe_bait: {
      id: 'ch11_pe_bait',
      chapter: 11,
      chapterTitle: 'Mồi nhử dưới nắng sân thể chất',
      location: 'Dãy tủ cá nhân tầng 2 · Tiết 3 sáng thứ Hai (Tuần 2)',
      paragraphs: [
        'Sáng thứ Hai định mệnh — đúng ngày xảy ra bước ngoặt bi kịch lớn nhất trong nguyên tác “Lọ Lem Học Đường” — cuối cùng đã tới. Bầu trời thu trong xanh không một gợn mây, nắng chiếu qua hành lang tầng hai lấp lánh trên những cánh cửa tủ cá nhân bằng thép sơn xanh navy. Từ sớm, bạn và Kiều Nam Phong đã gắn gọn chiếc camera cúc áo vào khe thông gió ở dãy tủ đối diện, chỉnh góc quay bắt trọn toàn bộ khu vực tủ của hắn và móc treo chiếc cặp vải của bạn.',
        'Đúng giờ chuyển sang tiết 3 Thể dục, cả lớp 11A1 ùa ra dãy tủ thay áo khoác đồng phục thể thao. Kiều Nam Phong đứng giữa hành lang, cố tình vén tay áo sơ mi để lộ ánh thép sắc lạnh của chiếc đồng hồ Thụy Sĩ phiên bản giới hạn dưới nắng sáng. Mấy cậu bạn trong đội bóng rổ lập tức xúm lại trầm trồ. Ở góc tủ cách đó chỉ ba bước chân, bạn thấy rõ khóe mắt Lâm Khả Vy lóe lên một tia sáng lạnh lẽo khi cô ta dõi theo từng động tác của hắn.',
        '“Trời nóng quá, chạy bền đeo đồng hồ nặng tay thật,” Kiều Nam Phong nói lớn vừa đủ để cả dãy hành lang nghe thấy, rồi thản nhiên xoay lưng che khuất góc nhìn trong đúng hai giây — thao tác nhanh như ảo thuật gia: hắn giữ nguyên chiếc đồng hồ THẬT kéo tay áo khoác thể thao dài tay phủ kín lại, còn tay kia thì thả chiếc đồng hồ MÔ HÌNH đã rắc phấn huỳnh quang vào hộp nhung, đặt gọn vào tủ cá nhân rồi bấm khóa “cạch” một tiếng dứt khoát!',
        'Bạn đứng ngay tủ kế bên, ung dung treo chiếc cặp vải đã rắc sẵn một lớp phấn huỳnh quang vô hình dọc khóa kéo lên ngăn mở, thậm chí cố tình không khóa cánh tủ ngoài để mở rộng “cơ hội” cho kẻ gian. Trước khi đi xuống sân thể chất, bạn còn cố ý quay lại mỉm cười chào Lâm Khả Vy một cái thật ngọt: “Khả Vy không xuống sân luôn à? Sắp muộn điểm danh rồi đấy.”',
        '“À, mình hơi đau bụng chút xíu, xuống ngay đây!” Lâm Khả Vy vội vàng gượng cười đáp lại, bàn tay giấu trong túi áo khoác thể thao siết chặt một vật kim loại cứng. Khi bạn và Nam Phong bước xuống hết cầu thang, một cú rung nhẹ báo hiệu trong túi quần bạn: ứng dụng kết nối camera mini vừa phát hiện chuyển động trước dãy tủ tầng 2! Vở kịch lớn nhất năm học Vân Sơn đã chính thức bấm nút mở màn!',
      ],
      briefParagraphs: [
        'Sáng thứ Hai định mệnh! Trước tiết Thể dục, Kiều Nam Phong cố tình khoe chiếc đồng hồ Thụy Sĩ trước mặt cả lớp rồi khéo léo giữ hàng thật dưới tay áo khoác, chỉ đặt chiếc đồng hồ mô hình rắc phấn UV vào tủ cá nhân.',
        'Bạn cố ý để ngỏ tủ chứa chiếc cặp vải đã rắc phấn huỳnh quang dọc khóa kéo rồi cùng cả lớp xuống sân. Ngay sau khi Lâm Khả Vy viện cớ đau bụng ở lại sau, điện thoại trong túi bạn rung nhẹ báo camera mini vừa bắt được chuyển động trước dãy tủ!',
      ],
      choices: [
        {
          id: 'll11a_return_class',
          text: 'Thản nhiên chạy hết bài khởi động dưới sân rồi cùng cả lớp quay lên tầng 2 đón đúng lúc Lâm Khả Vy tung đòn vây bắt trước cửa lớp!',
          nextNodeId: 'ch12_crisis_surround',
          highlight: true,
          effects: { wit: 5, reputation: 4 },
        },
        {
          id: 'll11a_push_bigger',
          text: 'Nháy mắt với Nam Phong: nếu ông Trương Tấn muốn đẩy vụ này lên tận phòng giám thị và Ban giám hiệu, mình càng phải để họ tự đào hố chôn mình!',
          nextNodeId: 'ch12_crisis_office',
          effects: { wit: 6, reputation: 4 },
        },
        {
          id: 'll11a_rush_upstairs',
          text: 'Quá sốt ruột khi điện thoại rung báo có người trước dãy tủ, bạn bỏ ngang tiết Thể dục chạy thẳng lên tầng 2 một mình làm đánh động Lâm Khả Vy',
          nextNodeId: 'ch12_crisis_surround',
          isPenaltyTrap: true,
          effects: { wit: -20 },
        },
      ],
      customReactions: [
        {
          keywords: ['hieu truong', 'giam thi', 'lon chuyen', 'truong tan'],
          response:
            'Kiều Nam Phong khẽ nhếch môi tán thành: càng nhiều người lớn chứng kiến, cú ngã của Lâm Khả Vy và ông Trương Tấn sẽ càng không có đường lui!',
          targetNodeId: 'ch12_crisis_office',
          effects: { wit: 6, reputation: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_crisis_surround',
    },

    ch11_locker_watch: {
      id: 'ch11_locker_watch',
      chapter: 11,
      chapterTitle: 'Màn hình trực tiếp sau dãy khán đài',
      location: 'Khán đài sân bóng · Giữa tiết Thể dục sáng thứ Hai',
      paragraphs: [
        'Sân thể chất rộng mênh mông rộn tiếng còi của thầy giáo và tiếng giày thể thao nện đều trên đường chạy nhựa đỏ. Lấy danh nghĩa trực nhật nước uống cho lớp 11A1, bạn và Kiều Nam Phong ngồi khuất sau hàng ghế thứ ba của dãy khán đài có mái che. Trên đùi bạn là chiếc điện thoại đặt nằm ngang, hiển thị khung hình sắc nét truyền trực tiếp từ chiếc camera cúc áo giấu khéo ở khe thoáng gió dãy tủ cá nhân tầng 2.',
        'Mười lăm phút đầu tiết học trôi qua trong sự tĩnh lặng căng thẳng. Nắng hắt xiên qua hành lang vắng tanh trên màn hình. Bỗng nhiên, Kiều Nam Phong chạm nhẹ vào vai bạn, hạ giọng chỉ vào góc trái màn hình: “Tới rồi kìa!” Từ phía cầu thang bộ, Lâm Khả Vy trong bộ đồ thể thao màu xanh navy bước nhanh tới, hai mắt đảo liên tục về hai đầu hành lang kiểm tra xem có ai hay không.',
        'Không hề hay biết từng sợi tóc trên trán mình đang được quay cận cảnh ở độ phân giải Full HD, cô hoa khôi rút từ túi áo khoác ra chiếc chìa khóa tổng gắn thẻ nhựa xanh của ông Trương Tấn, tra gọn vào ổ khóa tủ cá nhân của Kiều Nam Phong. Cánh tủ bật mở không một tiếng động! Cô ta lấy ngay chiếc đồng hồ mô hình trong hộp nhung ra — vô tình miết thẳng cả năm đầu ngón tay vào lớp bột huỳnh quang vô hình phủ trên thân hộp — rồi quay phắt sang chiếc cặp vải của bạn.',
        'Tiếng kéo khóa cặp “rẹt” một cái vang rõ mồn một qua loa tai nghe bạn và Nam Phong đang đeo chung mỗi người một bên! Khả Vy nhét vội chiếc đồng hồ mô hình vào ngăn phụ cặp bạn, kéo khóa đóng lại như cũ, rồi còn cố tình dùng đầu chìa khóa cào nhẹ một vết xước giả lên ổ khóa tủ của Nam Phong để tạo hiện trường bị cạy phá! Mọi động tác diễn ra thuần thục trong chưa đầy bốn mươi giây.',
        'Bạn nhanh tay bấm nút lưu bản sao video lên đám mây dự phòng rồi rút tai nghe ra, nhìn sang Kiều Nam Phong đang mỉm cười lạnh như băng. Tim bạn đập thình thịch — không phải vì sợ hãi như nữ chính nguyên tác, mà vì cảm giác hả hê khi toàn bộ tội chứng rành rành đã nằm gọn trong lòng bàn tay! Đúng lúc ấy, tiếng còi kết thúc tiết Thể dục vang lên lanh lảnh dưới sân.',
      ],
      briefParagraphs: [
        'Ngồi khuất sau khán đài sân bóng đeo chung tai nghe với Kiều Nam Phong, bạn theo dõi trực tiếp qua camera mini toàn bộ cảnh Lâm Khả Vy xin ra ngoài giữa tiết, dùng chìa khóa tổng của ông Trương Tấn mở tủ lấy đồng hồ mô hình rồi nhét vào cặp bạn!',
        'Cô hoa khôi thậm chí còn tự cào xước ổ khóa tạo hiện trường giả mà không hề biết tay mình đã dính đầy bột huỳnh quang vô hình và toàn bộ hình ảnh Full HD đã được bạn lưu dự phòng lên đám mây.',
      ],
      choices: [
        {
          id: 'll11b_face_corridor',
          text: 'Đứng dậy vỗ bụi quần thể thao, cùng Nam Phong đi thẳng lên dãy tủ tầng 2 đón đầu màn kịch tố cáo của Lâm Khả Vy trước cả khối 11',
          nextNodeId: 'ch12_crisis_surround',
          highlight: true,
          effects: { affection: 5, wit: 2 },
        },
        {
          id: 'll11b_trap_official',
          text: 'Cố tình đợi ông Trương Tấn nhảy vào đẩy vụ việc xuống tận trước mặt Ban giám hiệu để một đòn hạ đo ván cả hai kẻ chủ mưu!',
          nextNodeId: 'ch12_crisis_office',
          effects: { wit: 6, reputation: 4 },
        },
        {
          id: 'll11b_post_early',
          text: 'Vội vàng gửi đoạn video chưa kèm đầy đủ hồ sơ lên nhóm chat khối 11 ngay lập tức, vô tình cho ông Trương Tấn cái cớ tố bạn quay lén và vu khống',
          nextNodeId: 'ch12_crisis_office',
          isPenaltyTrap: true,
          effects: { wit: -20, reputation: -8 },
        },
      ],
      customReactions: [
        {
          keywords: ['bang chung', 'luu', 'hieu truong', 'truong tan'],
          response:
            'Bạn kiểm tra lại tệp video đã lưu an toàn trong máy, gật đầu cùng Nam Phong tiến thẳng về phía cơn bão đang chờ sẵn.',
          targetNodeId: 'ch12_crisis_office',
          effects: { wit: 6, reputation: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_crisis_surround',
    },

    // =========================================================================
    // CHAPTER 12 — KHỦNG HOẢNG: VÒNG VÂY VU OAN (2 BRANCHES)
    // =========================================================================
    ch12_crisis_surround: {
      id: 'ch12_crisis_surround',
      chapter: 12,
      chapterTitle: 'Vòng vây trước cửa lớp 11A1',
      location: 'Hành lang dãy tủ tầng 2 · Cuối tiết Thể dục sáng thứ Hai',
      paragraphs: [
        'Cả lớp 11A1 vừa lục tục kéo nhau lên tới hành lang tầng hai thì một tiếng kêu thất thanh đã xé toạc bầu không khí ồn ã. Lâm Khả Vy đứng ngay trước tủ đồ đang mở hé của Kiều Nam Phong, hai tay ôm miệng, gương mặt xinh đẹp lộ vẻ hoảng hốt cực kỳ chân thực: “Trời ơi! Tủ của Nam Phong bị ai cạy xước hết ổ khóa rồi kìa! Hộp đồng hồ… chiếc đồng hồ Thụy Sĩ nửa tỷ bố cậu tặng tối thứ Bảy biến mất rồi!”',
        'Như đã được tập dượt từ trước, chỉ chưa đầy một phút sau, thầy chủ nhiệm lớp 11A1 và ông Trương Tấn từ đầu cầu thang sải bước tới, kéo theo hàng chục học sinh các lớp 11A2, 11A3 hiếu kỳ ùa ra vây kín cả dãy hành lang. Tiếng xì xào rộ lên như tổ ong vỡ: “Đồng hồ nửa tỷ á?! Trong trường quý tộc mà có trộm cắp táo tợn thế sao?” “Ai ở lại hành lang lúc lớp học Thể dục?”',
        'Lâm Khả Vy rơm rớm nước mắt, ánh mắt ngập ngừng đầy “khó xử” hướng thẳng về phía bạn rồi giọng run run như đang cố bảo vệ bạn học: “Lúc nãy em hơi đau bụng nên lên nhà vệ sinh tầng hai, thoáng thấy… thôi em không dám nói bừa đâu ạ, chắc chỉ là hiểu lầm thôi, Bảo Ngân nhà tuy khó khăn nhưng không bao giờ làm chuyện đó đâu…” Câu nói nửa kín nửa hở độc địa như lưỡi dao tẩm mật lập tức đẩy mọi ánh nhìn nghi hoặc dồn hết vào Trịnh Bảo Ngân!',
        'Ông Trương Tấn lập tức chớp lấy thời cơ, bước lên trước mặt bạn với vẻ mặt đạo mạo đầy uy quyền: “Vụ việc liên quan đến tài sản giá trị đặc biệt lớn của gia đình học sinh danh dự, tuyệt đối không thể bao che! Em Trịnh Bảo Ngân, nghe nói gia đình em gần đây đang gặp khó khăn về tài chính ở bếp ăn trường, đề nghị em lập tức mở chiếc cặp vải kia ra trước mặt mọi người để chứng minh sự trong sạch — và tôi cũng đã cho người mời cô Ngọc Lan lên đây chứng kiến!”',
        'Giữa vòng vây nghẹt thở của hàng trăm ánh mắt, bạn nhìn thấy mẹ mình hớt hải chạy từ cầu thang lên, chiếc tạp dề bếp còn chưa kịp tháo, gương mặt hiền hậu tái nhợt vì sợ hãi. Trái tim bạn nhói lên một cái, nhưng ngay giây sau, bờ vai vững chãi của Kiều Nam Phong đã đứng sát bên cạnh bạn, ánh mắt hắn điềm tĩnh đến lạ thường. Bạn ngẩng cao đầu, giọng vang rõ át cả tiếng xôn xao: “Thưa thầy chủ nhiệm và ông Trương Tấn, tôi sẵn sàng mở cặp — nhưng không phải ở góc hành lang chật hẹp này. Nếu đã liên quan đến danh dự mẹ tôi và tài sản nửa tỷ, xin mời tất cả cùng xuống thẳng Hội trường nhỏ nơi thầy Hiệu trưởng đang họp Ban giám hiệu, để mọi sự thật được sáng tỏ một lần cho xong!”',
      ],
      briefParagraphs: [
        'Cuối tiết Thể dục, Lâm Khả Vy hô hoán tủ của Nam Phong bị cạy mất đồng hồ nửa tỷ rồi dùng lời nửa kín nửa hở đổ mọi nghi ngờ lên đầu bạn. Ông Trương Tấn lập tức dẫn thầy chủ nhiệm vây kín hành lang, ép bạn mở cặp trước cả khối và gọi cả mẹ bạn lên chứng kiến.',
        'Thấy mẹ tái mặt vì lo lắng, bạn đứng thẳng lưng bên cạnh Kiều Nam Phong, dứt khoát yêu cầu chuyển thẳng màn kiểm tra xuống Hội trường nhỏ trước mặt Hiệu trưởng và toàn bộ Ban giám hiệu để phơi bày tất cả!',
      ],
      choices: [
        {
          id: 'll12a_march_hall',
          text: 'Ôm vai mẹ trấn an: “Mẹ đừng sợ, con không hề làm gì sai — hôm nay có người sắp phải trả giá đắt rồi!”, rồi tự tay xách chiếc cặp bước thẳng xuống Hội trường nhỏ',
          nextNodeId: 'ch13_climax_uv',
          highlight: true,
          effects: { reputation: 6, wit: 2 },
        },
        {
          id: 'll12a_taunt_vy',
          text: 'Nhìn thẳng vào đôi bàn tay đang giấu sau lưng của Lâm Khả Vy cười lạnh: “Cảm ơn Khả Vy đã quan tâm, xuống Hội trường nhớ đứng gần đèn một chút nhé!”',
          nextNodeId: 'ch13_climax_uv',
          effects: { wit: 6, affection: 4 },
        },
        {
          id: 'll12a_open_bag_corridor',
          text: 'Hoảng loạn trước ánh mắt xì xào của cả khối và giọt nước mắt của mẹ, bạn vội tự mở phắt chiếc cặp ngay giữa hành lang khi chưa kịp bật máy chiếu hay đèn UV',
          nextNodeId: 'ch13_climax_uv',
          isPenaltyTrap: true,
          effects: { wit: -22, reputation: -8 },
        },
      ],
      customReactions: [
        {
          keywords: ['me', 'dung so', 'hoi truong', 'hieu truong'],
          response:
            'Cô Ngọc Lan nhìn vào đôi mắt sáng quắc đầy tự tin của con gái, đôi vai run rẩy bỗng dần bình tĩnh lại, nắm chặt tay bạn cùng bước xuống Hội trường nhỏ.',
          targetNodeId: 'ch13_climax_uv',
          effects: { reputation: 6, wit: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_climax_uv',
    },

    ch12_crisis_office: {
      id: 'ch12_crisis_office',
      chapter: 12,
      chapterTitle: 'Phiên chất vấn chớp nhoáng trước Ban giám hiệu',
      location: 'Cửa Hội trường nhỏ · Tầng 1 tòa nhà Hành chính (Cuối tiết 4)',
      paragraphs: [
        'Mọi chuyện diễn ra thậm chí còn thuận theo ý muốn phản kích của bạn hơn cả dự kiến! Ngay khi Lâm Khả Vy la lối tủ đồ bị cạy mất đồng hồ nửa tỷ, ông Trương Tấn đã nhanh chóng nắm quyền chỉ đạo như một đạo diễn kỳ cựu. Ông ta viện cớ “sự việc nghiêm trọng ảnh hưởng danh tiếng trường quý tộc”, lập tức yêu cầu thầy chủ nhiệm hộ tống chiếc cặp vải của bạn, Kiều Nam Phong, Lâm Khả Vy và đích thân gọi cả mẹ bạn từ khu bếp sang ngay Hội trường nhỏ tầng 1 — nơi Hiệu trưởng vừa kết thúc cuộc họp giao ban đầu tuần với Hội đồng Quản trị.',
        'Hàng chục học sinh khối 11 tò mò bám theo chật kín dọc hành lang kính bên ngoài Hội trường nhỏ. Bên trong, mẹ bạn đứng nắm chặt vạt tạp dề, đôi mắt đỏ hoe lo lắng nhìn bạn không rời, nhưng vẫn kiên quyết lên tiếng với thầy Hiệu trưởng: “Thưa thầy, con bé nhà tôi từ nhỏ đến lớn chưa từng lấy của ai một đồng, chắc chắn có sự nhầm lẫn nào đó!”',
        '“Cô Lan cứ bình tĩnh để tổ kỷ luật làm đúng quy trình!” Ông Trương Tấn ngắt lời bằng giọng trịch thượng, tay mở sẵn tờ mẫu biên bản đình chỉ công tác đã in trước từ bao giờ. “Bản thân tôi đã nhiều lần nhắc nhở khâu quản lý bếp ăn còn nhiều bất cập. Nay nếu phát hiện con gái bếp trưởng ăn trộm chiếc đồng hồ nửa tỷ của học sinh Kiều Nam Phong, nhà trường buộc phải đình chỉ học tập và chấm dứt hợp đồng lao động với cô ngay trong ngày hôm nay để giữ kỷ cương!”',
        'Lâm Khả Vy đứng bên cạnh giả vờ lấy khăn tay chấm nhẹ khóe mắt, giọng mềm mỏng như khuyên nhủ: “Bảo Ngân ơi, nếu cậu lỡ dại vì áp lực gia đình thì cứ nhận lỗi đi, mình sẽ xin Nam Phong bỏ qua cho cậu, đừng làm liên lụy tới cô Lan nữa…” Từng câu từng chữ như nhát dao tàn nhẫn khứa thẳng vào lòng tự tôn của hai mẹ con bạn, khiến thầy Hiệu trưởng nhíu mày trầm tư còn mấy giáo viên bắt đầu lắc đầu ái ngại.',
        'Cả hội trường im phăng phắc chờ đợi khoảnh khắc Trịnh Bảo Ngân òa khóc sụp đổ y như nguyên tác. Nhưng bạn chỉ bình tĩnh bước lên đứng cạnh mẹ, đặt chiếc cặp vải ngay giữa chiếc bàn hội nghị dài phủ khăn trắng rồi nở một nụ cười sắc sảo khiến sống lưng ông Trương Tấn bất giác lạnh toát: “Ông Trương Tấn có vẻ sốt sắng in sẵn biên bản chấm dứt hợp đồng nhà bếp quá nhỉ? Không cần đợi thêm nữa đâu — tôi sẽ tự tay mở cặp ngay bây giờ, nhưng trước khi mở, xin thầy Hiệu trưởng cho phép tôi mượn máy chiếu hội trường và tắt bớt dãy đèn trần năm phút được không ạ?”',
      ],
      briefParagraphs: [
        'Ông Trương Tấn đẩy vụ mất đồng hồ nửa tỷ thẳng xuống Hội trường nhỏ trước mặt Hiệu trưởng và Ban giám hiệu, thậm chí mang sẵn tờ biên bản đình chỉ hợp đồng nhà bếp của mẹ bạn. Lâm Khả Vy giả vờ rơi lệ khuyên bạn nhận tội.',
        'Giữa bầu không khí nghẹt thở, bạn bình tĩnh đặt chiếc cặp lên bàn hội nghị, mỉm cười sắc sảo xin thầy Hiệu trưởng cho mượn máy chiếu và tắt bớt dãy đèn trần trong năm phút — màn lật kèo lịch sử chính thức bắt đầu!',
      ],
      choices: [
        {
          id: 'll12b_signal_phong',
          text: 'Nháy mắt ra hiệu cho Kiều Nam Phong đứng gần công tắc đèn và cáp máy chiếu, sẵn sàng tung đòn quyết định ngay lập tức!',
          nextNodeId: 'ch13_climax_uv',
          highlight: true,
          effects: { affection: 5, wit: 6 },
        },
        {
          id: 'll12b_address_principal',
          text: 'Nhìn thẳng thầy Hiệu trưởng dõng dạc: “Thưa thầy, hôm nay thầy sẽ không chỉ tìm ra kẻ trộm mà còn phát hiện một đường dây ăn hoa hồng thầu bếp ăn ngay trong trường!”',
          nextNodeId: 'ch13_climax_uv',
          effects: { reputation: 6, wit: 2 },
        },
        {
          id: 'll12b_lose_temper',
          text: 'Không kìm được cơn giận khi thấy tờ biên bản đình chỉ mẹ mình, bạn đập bàn cãi tay đôi với ông Trương Tấn trước mặt Ban giám hiệu mà quên mất trình bày bằng chứng',
          nextNodeId: 'ch13_climax_uv',
          isPenaltyTrap: true,
          effects: { reputation: -20, affection: -6 },
        },
      ],
      customReactions: [
        {
          keywords: ['may chieu', 'den uv', 'video', 'lat keo'],
          response:
            'Kiều Nam Phong khẽ gật đầu, bước tới cắm gọn sợi cáp chuyển từ điện thoại lên máy chiếu trung tâm — ánh mắt hắn sáng rực vẻ hả hê.',
          targetNodeId: 'ch13_climax_uv',
          effects: { wit: 6, affection: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_climax_uv',
    },

    // =========================================================================
    // CHAPTER 13 — CLIMAX: CÚ LẬT KÈO RÚNG ĐỘNG VÂN SƠN
    // =========================================================================
    ch13_climax_uv: {
      id: 'ch13_climax_uv',
      chapter: 13,
      chapterTitle: 'Ánh sáng xanh lè và cú lật kèo rúng động Vân Sơn',
      location: 'Hội trường nhỏ · Học viện Quốc tế Vân Sơn (Trưa thứ Hai)',
      paragraphs: [
        'Dưới sự đồng ý đầy tò mò của thầy Hiệu trưởng, rèm nhung hai bên Hội trường nhỏ được kéo lại và dãy đèn trần vụt tắt, để lại không gian tranh tối tranh sáng chỉ còn ánh hắt từ dãy cửa kính nơi hàng chục học sinh khối 11 đang áp sát mặt theo dõi. Trước mắt tất cả, bạn thong thả dùng chiếc khăn giấy sạch lót tay kéo khóa ngăn phụ chiếc cặp vải rồi lấy ra một chiếc đồng hồ kim loại mặt đen đặt cạch xuống mặt bàn hội nghị! Ông Trương Tấn lập tức vỗ bàn bật dậy như vớ được vàng: “Đấy! Tang vật rành rành rồi nhé! Đuổi học ngay lập tức!” Còn khóe môi Lâm Khả Vy thì thoáng hiện lên một tia đắc thắng không kịp giấu.',
        '“Khoan vội mừng thế, ông Trương,” giọng trầm lạnh của Kiều Nam Phong đột ngột vang lên, cắt ngang lời hò reo ác ý. Hắn thong thả bước lên cạnh bàn hội nghị, một tay kéo phăng ống tay áo khoác thể thao bên trái lên thật cao! Dưới ánh sáng từ màn chiếu vừa bật sáng, chiếc đồng hồ Thụy Sĩ phiên bản giới hạn THẬT với mặt kính sapphire sáng bóng và kim giây trôi mượt mà vẫn đang yên vị trên cổ tay trắng trẻo của đại thiếu gia! “Chiếc đồng hồ bố tôi tặng nửa tỷ vẫn ở trên tay tôi từ sáng tới giờ,” Nam Phong nhếch môi cười lạnh, cầm chiếc đồng hồ trên bàn lên gõ nhẹ. “Còn thứ nằm trong cặp Bảo Ngân chỉ là chiếc đồng hồ mô hình đạo cụ ba trăm nghìn tôi tự tay đặt vào tủ làm mồi nhử chuột sáng nay thôi!”',
        'Cả hội trường nổ tung trong tiếng ồ lên kinh hãi! Mặt Lâm Khả Vy lập tức cắt không còn một giọt máu, đôi chân khụy xuống suýt đứng không vững: “Cái… cái gì?! Không thể nào! Tôi… tôi không hề biết gì cả, chắc có ai gài bẫy!” Nhưng chưa kịp để cô ta nói hết câu, bạn đã bấm công tắc chiếc đèn pin UV mini trong tay, quét thẳng chùm tia cực tím về phía đôi bàn tay đang run rẩy của cô hoa khôi! Ngay lập tức, giữa ánh sáng tranh tối tranh sáng, **cả năm đầu ngón tay thon dài của Lâm Khả Vy lẫn một vệt dài trên tay áo khoác của cô ta phát sáng màu xanh huỳnh quang rực rỡ như ma trơi!**',
        '“Lớp phấn huỳnh quang vô hình tôi rắc sẵn trên hộp đồng hồ mô hình và khóa kéo cặp vải của tôi đấy, Lâm Khả Vy!” Giọng bạn sắc như dao cắt băng, vang rền cả hội trường đang chết lặng. “Và nếu cậu vẫn muốn chối rằng mình vô tình chạm vào, thì mời thầy Hiệu trưởng và toàn bộ học sinh Vân Sơn thưởng thức bộ phim ngắn độ phân giải cao vừa quay cách đây hai mươi phút!” Nam Phong nhấn nút phát: trên màn chiếu rộng lớn hiện lên rõ mồn một từng khung hình sắc nét cảnh Lâm Khả Vy nhìn trước ngó sau, rút chiếc **chìa khóa tổng gắn thẻ xanh** tra vào tủ của Nam Phong, lấy đồng hồ giả nhét vào cặp bạn rồi còn cố tình cào xước ổ khóa!',
        '“Không… không phải tôi tự làm! Là chú Trương đưa chìa khóa tổng cho cháu!” Lâm Khả Vy hoảng loạn bật khóc nức nở, chỉ thẳng tay sang ông Trương Tấn lúc này đang mặt cắt không còn hột máu, mồ hôi túa ra ướt đẫm cổ áo sơ mi. Bạn lập tức chuyển sang trang chiếu tiếp theo: bản chụp giấy phép đăng ký kinh doanh Công ty Suất ăn Hoàng Lâm của bố Lâm Khả Vy, bài báo xử phạt vi phạm vệ sinh thực phẩm năm ngoái, cùng bảng đối chiếu sổ sách minh bạch ba năm bếp ăn sạch của mẹ bạn! “Thưa thầy Hiệu trưởng, đây mới là lý do thật sự sau màn vu oan hôm nay — ông Trương Tấn lạm dụng chìa khóa tổng tiếp tay vu khống học sinh để hất cẳng mẹ tôi, đưa công ty từng bị phạt thực phẩm bẩn vào ôm gói thầu bếp ăn hai tỷ của trường!”',
      ],
      briefParagraphs: [
        'Giữa Hội trường nhỏ chật kín Ban giám hiệu và học sinh theo dõi, bạn lấy chiếc đồng hồ từ cặp ra đúng lúc Kiều Nam Phong xắn tay áo khoác để lộ chiếc đồng hồ Thụy Sĩ THẬT vẫn đang chạy trên cổ tay! Ngay sau đó, tia đèn UV mini của bạn soi sáng rực màu xanh huỳnh quang trên cả năm đầu ngón tay Lâm Khả Vy!',
        'Màn chiếu phát trọn video camera mini quay rõ cảnh Khả Vy dùng chìa khóa tổng của ông Trương Tấn mở tủ nhét đồ giả — khiến cô ta hoảng loạn khai tuột đồng phạm! Bạn tung tiếp hồ sơ vết nhơ công ty suất ăn nhà họ Lâm và sổ sách sạch của mẹ, kéo sập hoàn toàn âm mưu thay thầu bếp ăn trước sự chấn động của toàn trường Vân Sơn!',
      ],
      choices: [
        {
          id: 'll13_hug_mom',
          text: 'Tắt đèn UV, chạy tới ôm chầm lấy mẹ đang rưng rưng nước mắt tự hào, rồi cúi chào xin thầy Hiệu trưởng trả lại công bằng trọn vẹn cho khu bếp ăn trường',
          nextNodeId: 'ch14_sunset_choice',
          highlight: true,
          effects: { reputation: 8, affection: 4 },
        },
        {
          id: 'll13_look_phong',
          text: 'Quay sang bắt gặp ánh mắt sáng rực tự hào của Kiều Nam Phong cạnh máy chiếu — hai kẻ phá đảo kịch bản khẽ chạm nắm tay ăn mừng chiến thắng để đời!',
          nextNodeId: 'ch14_sunset_choice',
          effects: { affection: 8, wit: 2 },
        },
        {
          id: 'll13_final_burn',
          text: 'Nhìn thẳng vào Lâm Khả Vy và ông Trương Tấn, dõng dạc kết thúc phiên đối chất: “Từ hôm nay ở Vân Sơn, đừng bao giờ coi thường sức lao động lương thiện của người khác nữa!”',
          nextNodeId: 'ch14_sunset_choice',
          effects: { reputation: 7, wit: 6 },
        },
      ],
      customReactions: [
        {
          keywords: ['me', 'om', 'cong bang', 'bep an'],
          response:
            'Cô Ngọc Lan ôm chặt con gái trong tiếng vỗ tay vang dội như sấm của cả khối 11 ngoài cửa kính; thầy Hiệu trưởng bước tới cúi đầu gửi lời xin lỗi chân thành nhất tới hai mẹ con bạn.',
          targetNodeId: 'ch14_sunset_choice',
          effects: { reputation: 8, affection: 4 },
        },
        {
          keywords: ['nam phong', 'an mung', 'cham tay', 'thang'],
          response:
            'Cú chạm nắm tay nhẹ nhàng nhưng tràn ngập ăn ý giữa bạn và Kiều Nam Phong lọt vào ống kính điện thoại của đám học sinh ngoài cửa, trở thành khoảnh khắc huyền thoại của Vân Sơn.',
          targetNodeId: 'ch14_sunset_choice',
          effects: { affection: 8, wit: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_sunset_choice',
    },

    // =========================================================================
    // CHAPTER 14 — LỰA CHỌN CUỐI CÙNG DƯỚI NẮNG HOÀNG HÔN
    // =========================================================================
    ch14_sunset_choice: {
      id: 'ch14_sunset_choice',
      chapter: 14,
      chapterTitle: 'Hai ly trà sữa dưới nắng hoàng hôn',
      location: 'Hành lang tầng hai · Học viện Vân Sơn (Chiều thứ Ba · Tuần 2)',
      paragraphs: [
        'Sáng thứ Ba, Học viện Quốc tế Vân Sơn tổ chức một buổi sinh hoạt toàn trường chưa từng có tiền lệ. Đích thân thầy Hiệu trưởng bước lên bục phát biểu công khai xin lỗi cô Trịnh Ngọc Lan và nữ sinh Trịnh Bảo Ngân về những sơ sót quản lý vừa qua. Ông Trương Tấn bị đình chỉ công tác lập tức để chuyển hồ sơ sang cơ quan thanh tra; Lâm Khả Vy nhận quyết định kỷ luật đình chỉ học tập và gia đình cô ta đã vội vàng làm thủ tục chuyển trường ngay trong sáng nay; còn mẹ bạn được Hội đồng trường chính thức bổ nhiệm làm **Trưởng bộ phận Dinh dưỡng** với mức lương mới và hợp đồng bảo trợ độc lập lâu dài.',
        'Suốt cả buổi chiều, đâu đâu quanh hành lang lớp 11A1 cũng vang lên những lời chúc mừng và ánh mắt nể phục. Từ cô Lọ Lem lặng lẽ bị coi thường vì suất con nhân viên, Trịnh Bảo Ngân chỉ sau hai tuần đã trở thành cái tên huyền thoại của toàn trường — vừa đứng Top đầu học thuật khối 11, vừa sở hữu màn đấu trí lật kèo đẹp hơn cả phim trinh thám.',
        'Khi tiếng chuông tan học cuối ngày vang lên và đám học sinh ồn ã đã tản dần về phía cổng trường, hoàng hôn tháng Mười nhuộm một màu mật ong rực rỡ trải dài dọc hành lang tầng hai vắng lặng. Bóng hai hàng cột đá đổ dài trên sàn gỗ ấm áp. Bạn đeo chiếc cặp vải quen thuộc bước ra khỏi lớp thì thấy một bóng dáng cao lớn đang tựa lưng vào bậu cửa sổ chờ sẵn, trên tay là hai ly trà sữa ít đường ít đá từ quán Tiệm Mây còn đọng những giọt sương lạnh.',
        'Kiều Nam Phong đi sóng vai bên bạn dọc hành lang đầy nắng chiều. Một cơn gió thu khẽ thổi qua làm bay lọn tóc mai trên trán bạn; hắn tự nhiên đưa tay vén nhẹ nó lại phía sau tai bạn, đầu ngón tay ấm nóng lướt qua vành tai khiến trái tim bạn bỗng đập rộn ràng. Hắn dừng bước trước ô cửa sổ nhìn xuống hàng phượng vĩ sân trường, xoay người đối diện bạn với ánh mắt sâu thẳm mà sáng trong đến lạ.',
        '“Kịch bản gốc kết thúc sạch sẽ ở đây rồi đấy, Trịnh Bảo Ngân,” giọng Kiều Nam Phong trầm ấm, mang theo một chút hồi hộp rất khẽ của chàng trai mười bảy tuổi đứng trước người mình thương. “Không còn tờ giấy nợ điện thoại ngâm canh chua, không còn đồng hồ mất tích, cũng chẳng còn ai dám động tới một sợi tóc của cậu hay cô Lan nữa… Hợp đồng trợ lý mười bốn trang coi như thanh lý xong rồi. Vậy từ ngày mai — trong một tương lai hoàn toàn mới mà cả hai chúng ta chưa ai đọc trước được — tôi còn được phép đứng cạnh cậu mở cặp nữa không?”',
      ],
      briefParagraphs: [
        'Sáng thứ Ba, Hiệu trưởng công khai xin lỗi hai mẹ con bạn: ông Trương Tấn bị đình chỉ chờ thanh tra, Lâm Khả Vy bị kỷ luật chuyển trường, còn mẹ bạn được thăng chức Trưởng bộ phận Dinh dưỡng. Bạn trở thành huyền thoại trí tuệ được cả Học viện Vân Sơn kính nể.',
        'Hoàng hôn nhuộm vàng hành lang tầng hai vắng người. Kiều Nam Phong cầm hai ly trà sữa ít đường đứng chờ bạn, mỉm cười hỏi khẽ: “Kịch bản gốc cháy thành tro rồi, hợp đồng trợ lý cũng xong… Vậy trong tương lai mới từ ngày mai, tôi còn được phép đứng cạnh cậu mở cặp nữa không?”',
      ],
      choices: [
        {
          id: 'll4_true_couple',
          text: 'Cầm lấy ly trà sữa cười rạng rỡ: “Hợp đồng trợ lý hết hạn rồi, nhưng vị trí bạn trai chính thức thì còn đang tuyển đấy — cậu dám ứng tuyển không?”',
          nextNodeId: 'end_rewrite_destiny',
          highlight: true,
          requires: { stat: 'affection', min: 75 },
          lockedHint: 'Cần Tâm ý Nam Phong ≥ 75 để mở khóa kết cục Chân Tình',
        },
        {
          id: 'll4_secret_duo',
          text: 'Nâng ly trà sữa cụng nhẹ với hắn đầy khí thế: “Hai kẻ phá đảo nguyên tác mà không về chung một đội khuấy đảo Vân Sơn thì phí cả màn xuyên sách lẫn trọng sinh này!”',
          nextNodeId: 'end_plot_breakers',
          requires: { stat: 'wit', min: 85 },
          lockedHint: 'Cần Lanh trí ≥ 85 để mở khóa kết cục Ẩn Phá Đảo Nguyên Tác',
        },
        {
          id: 'll4_scholar',
          text: 'Mỉm cười đặt mục tiêu lớn hơn: “Đợi tôi giật học bổng toàn phần thủ khoa Vân Sơn và giúp mẹ mở rộng bếp ăn sạch trước đã — lúc đó đứng ngang hàng với cậu mới thật sự oai!”',
          nextNodeId: 'end_top_scholar',
          requires: { stat: 'reputation', min: 70 },
          lockedHint: 'Cần Uy tín ở trường ≥ 70 để mở khóa kết cục Nữ Vương Học Bá',
        },
        {
          id: 'll4_sweet_slow',
          text: 'Khẽ gật đầu đầy dịu dàng, đón lấy ly trà sữa mát lạnh: “Không cần vội — chúng ta cứ bắt đầu từ bạn cùng bàn mỗi ngày đi học cùng nhau trước đã nhé.”',
          nextNodeId: 'end_glass_slipper_free',
        },
      ],
      customReactions: [
        {
          keywords: ['ban trai', 'yeu', 'ung tuyen', 'hen ho'],
          response:
            'Lời tỏ tình ngược cực kỳ táo bạo của bạn khiến Kiều Nam Phong ngẩn người đúng hai giây trước khi bật cười rạng rỡ như nắng mùa hạ.',
          targetNodeId: 'end_glass_slipper_free',
        },
        {
          keywords: ['hoc bong', 'thu khoa', 'tu lap', 'su nghiep'],
          response:
            'Ánh mắt sáng ngời hoài bão của bạn khiến Kiều Nam Phong khẽ gật đầu đầy tôn trọng: hắn sẵn sàng chờ ngày bạn tỏa sáng ở vị trí cao nhất.',
          targetNodeId: 'end_glass_slipper_free',
        },
      ],
      defaultCustomTargetNodeId: 'end_glass_slipper_free',
    },

    // =========================================================================
    // CHAPTER 15 — 4 KẾT CỤC HẬU TRUYỆN GIÀU CẢM XÚC
    // =========================================================================
    end_rewrite_destiny: {
      id: 'end_rewrite_destiny',
      chapter: 15,
      chapterTitle: 'Kết cục · Phá sách viết lại duyên',
      location: 'Cổng Học viện Vân Sơn · Ngày lễ tốt nghiệp lớp 12',
      paragraphs: [
        'Vừa nghe câu “vị trí bạn trai chính thức đang tuyển”, cả hai vành tai của đại thiếu gia Kiều Nam Phong đỏ bừng lên dưới nắng hoàng hôn — dáng vẻ bối rối mà hạnh phúc đến lấp lánh ấy, bạn dám cá tác giả cuốn tiểu thuyết gốc cả đời cũng không tưởng tượng ra nổi! Hắn bật cười thành tiếng, bước tới một bước nhận lấy chiếc cặp vải trên vai bạn khoác gọn lên vai mình một cách cực kỳ tự nhiên, rồi chìa bàn tay ấm nóng ra trước mặt bạn: “Nộp hồ sơ ứng tuyển ngay tại chỗ, cam kết làm việc trọn đời không đòi tăng lương, chỉ xin mỗi ngày được ăn cơm sườn cô Lan nấu với đi bộ về chung một đường với Trịnh Bảo Ngân.”',
        'Một năm rưỡi sau đó trôi qua như một thước phim thanh xuân đẹp nhất cuộc đời bạn. Không còn những màn gài bẫy nhảm nhí hay nước mắt tủi thân của cô Lọ Lem năm nào — thay vào đó là những buổi chiều hai người ngồi cạnh nhau trong thư viện ôn thi đại học, là những lần Nam Phong chạy xe đạp vòng qua ba con phố chỉ để mua đúng loại trà nhài ít đường bạn thích, và là những bữa tối cuối tuần ấm cúng ở căn hộ nhỏ nơi cậu ấm nhà họ Kiều xắn tay áo rửa bát cực kỳ thành thạo dưới ánh mắt cười hiền của cô Ngọc Lan.',
        'Ngày lễ tốt nghiệp lớp 12, hoa phượng nở đỏ rực cả khoảng sân trường Vân Sơn. Trên bục danh dự, bạn và Kiều Nam Phong cùng lúc nhận bằng tốt nghiệp xuất sắc và giấy báo trúng tuyển thẳng vào hai ngành hàng đầu của Đại học Quốc gia. Khi hàng trăm chiếc mũ cử nhân tung bay giữa nền trời xanh thẳm, cả khối 12 đồng loạt reo hò khi thấy cậu ấm năm xưa lạnh lùng nhất trường giờ đang kiên nhẫn chỉnh lại vành mũ bị lệch cho bạn gái giữa cơn mưa hoa phượng.',
        'Chiều muộn, khi sân trường đã vãn người, bạn dừng lại trước cổng nhà ăn cũ — nơi trong cuốn sách nguyên tác từng là chứng nhân cho cơn mưa chia ly đầy nước mắt của kiếp trước. Giờ đây, biển hiệu mới “Trung tâm Dinh dưỡng Học đường Ngọc Lan” sáng bóng dưới nắng chiều ấm áp. Kiều Nam Phong siết nhẹ bàn tay bạn trong tay mình, cúi xuống chạm nhẹ trán vào trán bạn cười khẽ: “May quá, Bảo Ngân à… kiếp này trời nắng đẹp lắm, và cậu vẫn đứng ngay đây bên cạnh tôi.”',
        'Bạn khẽ nhắm mắt mỉm cười, lắng nghe tiếng gió mùa hạ xào xạc qua tán lá xanh. Trang cuối của cuốn tiểu thuyết cũ đã khép lại từ lâu — còn câu chuyện tình yêu rực rỡ của Trịnh Bảo Ngân và Kiều Nam Phong thì chỉ mới vừa bắt đầu chương đầu tiên tuyệt đẹp nhất.',
      ],
      briefParagraphs: [
        'Kiều Nam Phong đỏ bừng tai nhận lời “ứng tuyển bạn trai chính thức”, tự nhiên khoác cặp vải lên vai mình và nắm chặt tay bạn bước ra khỏi kịch bản bi kịch cũ.',
        'Ngày lễ tốt nghiệp lớp 12 dưới tán phượng vĩ đỏ rực, hai người cùng trúng tuyển thẳng Đại học Quốc gia, còn mẹ bạn đã đứng vững với Trung tâm Dinh dưỡng Học đường khang trang. Không còn cơn mưa hối hận năm nào — chỉ có thanh xuân rực rỡ của hai trái tim ngang tài ngang sức viết lại trọn vẹn chữ duyên.',
      ],
      choices: [],
      ending: {
        id: 'llhd_rewrite',
        code: 'TRUE ENDING · 1/4',
        title: 'Phá Sách Viết Lại Duyên',
        subtitle: 'Thoát khỏi bi kịch nguyên tác, bảo vệ mẹ và chạm tới tình yêu thanh xuân trọn vẹn.',
        tier: 'true',
        summary:
          'Bạn đã dùng sự lanh trí của mình lật ngược hoàn toàn màn vu oan lẫn âm mưu thầu bếp ăn, biến cậu ấm trọng sinh thành người đồng hành chân thành nhất suốt tuổi thanh xuân.',
      },
    },

    end_plot_breakers: {
      id: 'end_plot_breakers',
      chapter: 15,
      chapterTitle: 'Kết cục · Cặp đôi phá đảo Vân Sơn',
      location: 'Sân thượng tòa nhà A · Chiều gió mùa hạ',
      paragraphs: [
        'Một người xuyên sách mang tâm hồn sinh viên 20 tuổi nắm trong tay tư duy sắc bén, một người trọng sinh mang theo ký ức tương lai cùng bản lĩnh gia tộc — khi hai bạn cụng ly trà sữa chính thức “về chung một đội”, toàn bộ Học viện Quốc tế Vân Sơn bắt đầu bước vào kỷ nguyên chấn động nhất kể từ ngày thành lập!',
        'Không dừng lại ở việc dọn sạch đường dây ăn hoa hồng của ông Trương Tấn, liên minh “Xuyên sách x Trọng sinh” lập tức bắt tay vào kế hoạch cải tổ những quy định ngầm lỗi thời của trường quý tộc. Bạn tranh cử vào Hội học sinh với cương lĩnh minh bạch quỹ câu lạc bộ và xóa bỏ phân biệt giữa học sinh học bổng với con nhà tài phiệt; còn Kiều Nam Phong thì vừa làm quân sư chiến lược, vừa công khai đứng ra tài trợ giải thưởng cho các đội thi học thuật bình dân.',
        'Trong cuộc thi Tranh biện Học sinh Quốc gia cuối năm lớp 11, cặp bài trùng Trịnh Bảo Ngân – Kiều Nam Phong càn quét toàn bộ các vòng đấu bằng những màn tung hứng sắc như dao cạo, hạ gục cả đội đương kim vô địch để mang cúp vàng về cho Vân Sơn. Cư dân mạng học sinh khắp thành phố đặt biệt danh cho hai bạn là “Cặp đôi phá đảo nguyên tác” — dù chẳng ai hiểu vì sao mỗi lần nghe cụm từ đó, hai nhân vật chính lại nhìn nhau cười đến chảy cả nước mắt.',
        'Bầu trời chiều mùa hạ trên sân thượng tòa nhà A — đúng nơi lần đầu hai bạn đối chất căng thẳng về chiếc đồng hồ — nay rực rỡ những dải mây hồng ấm áp. Bạn dựa lưng vào lan can, nhấm nháp ly trà sữa ít đường, nhìn Kiều Nam Phong đang cầm tấm ảnh chụp tập thể CLB Tranh biện cười híp mắt. Hắn nghiêng người ghé sát tai bạn, giọng trầm thấp đầy vẻ tinh nghịch quen thuộc: “Bảo Ngân này, cậu nói thật đi — nếu tác giả viết cuốn truyện cuộc đời cũ của chúng ta mà thấy hai đứa mình bây giờ vừa đổi mới cả ngôi trường vừa chuẩn bị khởi nghiệp chung, chắc người ta tức đến ngất mất!”',
        'Bạn bật cười khanh khách, giơ tay đập một cái rõ kêu vào lòng bàn tay hắn giữa cơn gió lộng lẫy của tuổi mười tám. Kịch bản là do người khác viết ra, nhưng cuộc đời rực rỡ này thì hoàn toàn do hai kẻ phá đảo như bạn và Nam Phong tự tay cầm bút vẽ nên!',
      ],
      briefParagraphs: [
        'Liên minh “Xuyên sách x Trọng sinh” chính thức khuấy đảo toàn bộ Học viện Quốc tế Vân Sơn: xóa bỏ định kiến trường quý tộc, minh bạch quỹ Hội học sinh và cùng nhau giật cúp vàng Tranh biện Quốc gia.',
        'Dưới nắng gió mùa hạ trên sân thượng tòa nhà A, hai kẻ phá đảo kịch bản chạm tay ăn mừng một huyền thoại thanh xuân có một không hai — nơi không một quy tắc cũ kỹ nào có thể trói buộc được cả hai.',
      ],
      choices: [],
      ending: {
        id: 'llhd_breakers',
        code: 'SECRET ENDING · 2/4',
        title: 'Cặp Đôi Phá Đảo Nguyên Tác',
        subtitle: 'Liên minh “xuyên sách x trọng sinh” đỉnh cao nhất lịch sử trường Vân Sơn.',
        tier: 'secret',
        summary:
          'Trí tuệ sắc bén và sự ăn ý tuyệt đối giúp bạn không chỉ cứu lấy gia đình mà còn cải tổ cả ngôi trường quý tộc cùng Kiều Nam Phong.',
      },
    },

    end_top_scholar: {
      id: 'end_top_scholar',
      chapter: 15,
      chapterTitle: 'Kết cục · Học bá tự lập không cần hoàng tử',
      location: 'Lễ trao học bổng Thủ khoa · Đại học Quốc gia',
      paragraphs: [
        'Sẵn nền tảng tư duy của một sinh viên đại học kết hợp cùng ý chí sắt đá của cô gái từng đi qua sóng gió, bạn biến hai năm cuối cấp tại Vân Sơn thành một đường đua rực rỡ không đối thủ. Bạn không chọn nép bóng bất kỳ ai — bạn liên tiếp giữ vững vị trí Thủ khoa học kỳ suốt năm lớp 11 và 12, giành giải Nhất học sinh giỏi tiếng Anh cấp thành phố, và tốt nghiệp với suất học bổng toàn phần danh giá nhất của Đại học Quốc gia.',
        'Song song với bảng thành tích chói lọi ấy, bạn còn áp dụng kiến thức quản trị tài chính thời đại học để giúp cô Ngọc Lan phát triển từ vị trí Trưởng bộ phận Dinh dưỡng trường Vân Sơn thành người sáng lập chuỗi “Bếp Sạch Cô Lan” chuyên cung cấp suất ăn học đường đạt chuẩn cho năm trường quốc tế trong thành phố. Ngày khai trương cơ sở thứ ba, mẹ bạn đeo chiếc tạp dề thêu tên thương hiệu riêng, nụ cười rạng ngời hạnh phúc mà không còn chút nào nỗi âu lo cơm áo năm xưa.',
        'Câu chuyện về cô con gái bếp trưởng vươn lên làm nữ vương học bá và doanh nhân trẻ trở thành nguồn cảm hứng truyền miệng khắp các khóa học sinh mới của Vân Sơn. Trong lễ trao học bổng Thủ khoa rực rỡ ánh đèn tại hội trường lớn Đại học Quốc gia, khi bạn mặc tà áo dài trắng tinh khôi bước lên sân khấu đọc bài phát biểu bằng song ngữ lưu loát, cả khán phòng đồng loạt đứng dậy vỗ tay vang dội.',
        'Bước xuống bậc thềm sân khấu với tấm bằng khen mạ vàng trên tay, bạn bỗng khựng lại bật cười trước một cảnh tượng cực kỳ quen thuộc ở hàng ghế đầu: chàng trai cao lớn mặc vest đen bảnh bao đang ôm một bó hoa hướng dương to sụ che gần nửa khuôn mặt, đôi mắt sáng long lanh ánh cười không hề thay đổi suốt hai năm qua. Kiều Nam Phong bước tới trao bó hoa cho bạn, rút từ túi áo ra một tờ giấy kẻ ngang viết tay trông quen mắt đến buồn cười.',
        '“Thủ khoa Trịnh Bảo Ngân,” đại thiếu gia nhà họ Kiều khẽ cúi đầu đầy lịch lãm, trên môi nở nụ cười rạng rỡ như nắng sớm. “Tôi vừa soạn xong bản hợp đồng mới dài đúng mười bốn trang — lần này cho phép tôi xếp hàng ứng tuyển làm trợ lý riêng kiêm người xách cặp cho nữ vương học bá được chưa?” Bạn ôm bó hướng dương tỏa nắng, bật cười nhìn hắn: đứng ngang hàng bằng chính đôi chân của mình thế này, quả thật rất oai!',
      ],
      briefParagraphs: [
        'Bằng thực lực học thuật đáng gờm và ý chí tự chủ, bạn bứt tốc trở thành Thủ khoa toàn trường Vân Sơn, giành học bổng toàn phần Đại học Quốc gia và giúp mẹ xây dựng chuỗi “Bếp Sạch Cô Lan” vang danh khắp thành phố.',
        'Ngày bạn tỏa sáng trên sân khấu lễ trao học bổng, Kiều Nam Phong đứng sẵn hàng ghế đầu ôm bó hoa hướng dương rực rỡ cùng bản hợp đồng 14 trang xin làm… trợ lý riêng ngược lại cho Nữ Vương Học Bá!',
      ],
      choices: [],
      ending: {
        id: 'llhd_scholar',
        code: 'GOOD ENDING · 3/4',
        title: 'Nữ Vương Học Bá',
        subtitle: 'Tỏa sáng bằng chính thực lực của mình, để hoàng tử phải tự nguyện đuổi theo.',
        tier: 'good',
        summary:
          'Bạn ưu tiên tự chủ bản thân và sự nghiệp của gia đình, biến thân phận Lọ Lem năm nào thành huyền thoại truyền cảm hứng của cả ngôi trường.',
      },
    },

    end_glass_slipper_free: {
      id: 'end_glass_slipper_free',
      chapter: 15,
      chapterTitle: 'Kết cục · Thanh xuân dịu dàng bên nhau',
      location: 'Bàn cuối cạnh cửa sổ · Lớp 12A1 (Một chiều mùa hạ)',
      paragraphs: [
        'Không cần những lời hứa hẹn phô trương hay pháo hoa rợp trời, bạn và Kiều Nam Phong chọn cách đi chậm rãi và dịu dàng nhất qua những tháng năm cấp ba trong trẻo. Sang năm lớp 12, hai bạn chính thức trở thành bạn cùng bàn ở góc cuối dãy cửa sổ lớp 12A1 — nơi mỗi sáng sớm nắng nghiêng qua rèm kính rọi lên hai chiếc cốc giữ nhiệt đựng sữa đậu nành lá dứa nóng hổi do cô Ngọc Lan dậy sớm chuẩn bị.',
        'Có những buổi chiều ôn thi căng thẳng, bạn gục đầu ngủ quên trên cuốn đề cương tiếng Anh, lúc tỉnh dậy đã thấy áo khoác đồng phục xanh navy thơm mùi gỗ tuyết tùng đắp hờ trên vai, bên cạnh là mấy bài toán hình học khó nhất đã được Kiều Nam Phong viết sẵn lời giải từng bước cực kỳ ngay ngắn kèm một hình vẽ mặt cười ngố tàu ở góc giấy. Và mỗi khi cậu ấm cáu kỉnh vì áp lực từ kỳ vọng gia tộc, chỉ cần một hộp cơm sườn nóng với câu trêu chọc dí dỏm của bạn là nụ cười dịu dàng lại quay về trên gương mặt hắn.',
        'Mối quan hệ giữa hai người lớn lên chậm rãi mà vững chãi như một cái cây đón đủ nắng mưa. Cả lớp 12A1 ai cũng biết anh chàng nổi tiếng khó tính nhất khối chỉ kiên nhẫn nghe lời duy nhất một người bạn cùng bàn, nhưng cả hai lại chẳng bao giờ vội vã gắn mác phô trương — bởi sự bình yên khi biết người kia luôn ở ngay bên cạnh mình đã đủ ấm áp hơn mọi lời hoa mỹ.',
        'Chiều mùa hạ trước kỳ thi tốt nghiệp, hai chiếc xe đạp song song đổ bóng dài trên con đường ngập cánh hoa phượng rơi từ cổng trường về quán trà sữa Tiệm Mây quen thuộc. Kiều Nam Phong đạp chậm lại chờ bạn vượt qua đoạn dốc nhỏ, ánh mắt cong cong dưới nắng chiều: “Lên đại học rồi có còn chịu làm bạn cùng bàn giảng đường với tôi nữa không, Bảo Ngân?”',
        'Bạn đón lấy cơn gió mát rượi phả vào má, bật cười gật đầu thật khẽ. Giày thủy tinh trong truyện cổ tích mong manh và dễ vỡ biết bao — may mắn thay, Trịnh Bảo Ngân chưa bao giờ cần một đôi giày thủy tinh nào cả, bởi bạn đã có đôi chân tự do của chính mình và một người bạn đồng hành ấm áp đi qua trọn vẹn tuổi thanh xuân không chút tiếc nuối.',
      ],
      briefParagraphs: [
        'Không cần những lời hứa hẹn ồn ào, bạn và Kiều Nam Phong chọn làm bạn cùng bàn thân thiết suốt những năm cuối cấp — gom góp từng ly sữa đậu nành ấm buổi sáng, từng trang bài giải viết tay và những chiều đạp xe dưới hàng phượng vĩ.',
        'Giày thủy tinh có thể vỡ, nhưng sự tin tưởng lớn lên chậm rãi và tôn trọng lẫn nhau giữa hai bạn đã dệt nên một tuổi thanh xuân trong trẻo, dịu dàng và không một chút tiếc nuối.',
      ],
      choices: [],
      ending: {
        id: 'llhd_sweet',
        code: 'SWEET ENDING · 4/4',
        title: 'Lọ Lem Không Cần Giày Thủy Tinh',
        subtitle: 'Nhẹ nhàng, trong trẻo và ấm áp như một buổi chiều mùa hạ.',
        tier: 'good',
        summary:
          'Tình cảm bắt đầu từ sự đồng hành giản dị và tôn trọng nhau, khép lại bằng một tuổi thanh xuân dịu dàng, tự do và không chút tiếc nuối.',
      },
    },
  },
  statCollapseEndings: [
    {
      statKey: 'reputation',
      threshold: 15,
      chapterTitle: 'Kết cục Buồn · Bị đuổi khỏi Vân Sơn',
      location: 'Cổng sắt Học viện Quốc tế Vân Sơn · Chiều mưa tầm tã',
      paragraphs: [
        'Từng tin đồn ác ý, những lần nóng nảy mất kiểm soát trước đám đông và các màn gài bẫy được hội tiểu thư thổi phồng cuối cùng đã nhấn chìm hoàn toàn uy tín của Trịnh Bảo Ngân tại Học viện Quốc tế Vân Sơn. Trên diễn đàn nội bộ trường, chẳng còn ai tin lời giải thích của cô con gái bếp trưởng; thậm chí những học sinh từng yêu quý suất cơm sạch của cô Ngọc Lan cũng bắt đầu ngại ngùng tránh ánh mắt bạn mỗi khi đi ngang hành lang.',
        'Sáng thứ Hai định mệnh, ông Trương Tấn thậm chí chẳng cần đợi tới buổi họp công khai ở Hội trường nhỏ. Lấy lý do “nhiều lần gây mất trật tự kỷ luật học đường và ảnh hưởng danh tiếng nhà trường”, Phòng Quản trị lập tức đưa thẳng hồ sơ đề nghị hủy suất học phí con em nhân viên của bạn lên Ban giám hiệu, đồng thời đơn phương tạm đình chỉ hợp đồng khu bếp ăn của cô Trịnh Ngọc Lan để chuyển sang nhà thầu mới.',
        'Chiều hôm đó, cơn mưa rào tháng Mười đổ xuống trắng xóa khoảng sân Học viện Vân Sơn. Bạn ôm thùng giấy đựng sách vở và chiếc tạp dề xanh sẫm đã gấp gọn của mẹ, lặng lẽ bước qua cánh cổng sắt sơn đen uy nghiêm. Kiều Nam Phong chạy vội ra giữa màn mưa gọi với theo, trên tay vẫn cầm xấp hồ sơ chứng cứ chưa kịp hoàn tất, nhưng bạn chỉ khẽ lắc đầu mỉm cười chua xót rồi kéo mẹ lên chuyến xe buýt cuối giờ chiều.',
        'Ngồi tựa trán vào ô cửa kính nhòa nước mưa nhìn tấm biển vàng “Học viện Quốc tế Vân Sơn” xa dần sau màn sương trắng, trái tim bạn đau nhói khi nhớ lại những dòng chữ lạnh lẽo trong cuốn truyện teen đêm nào. Biết trước kịch bản mà đánh mất lòng tin của mọi người xung quanh, cuối cùng cô Lọ Lem vẫn không thể giữ nổi ngôi trường và gian bếp ấm áp của mẹ.',
      ],
      briefParagraphs: [
        'Uy tín tại Học viện Vân Sơn sụp đổ hoàn toàn sau hàng loạt hiểu lầm và phản ứng nóng nảy. Ông Trương Tấn nhân cơ hội ép Ban giám hiệu hủy suất học của bạn và đình chỉ hợp đồng khu bếp ăn của cô Ngọc Lan.',
        'Trong cơn mưa rào chiều thứ Hai, bạn cùng mẹ lặng lẽ rời khỏi cánh cổng sắt Vân Sơn — để lại ánh mắt hối hận bất lực của Kiều Nam Phong phía sau màn mưa trắng xóa.',
      ],
      ending: {
        id: 'llhd_sad_expelled',
        code: 'SAD ENDING · 5/6',
        title: 'Bị Đuổi Khỏi Vân Sơn',
        subtitle: 'Mất sạch uy tín trước dư luận học đường khiến hai mẹ con bạn buộc phải rời khỏi ngôi trường quý tộc.',
        tier: 'sad',
        summary:
          'Những pha hành xử bốc đồng đã tạo cớ cho phe Lâm Khả Vy và ông Trương Tấn dồn hai mẹ con vào đường cùng. Hãy giữ hình ảnh vững vàng và uy tín ở lượt chơi sau.',
      },
    },
    {
      statKey: 'wit',
      threshold: 15,
      chapterTitle: 'Kết cục U Ám · Mắc bẫy nguyên tác',
      location: 'Hành lang tầng 2 lớp 11A1 · Sáng thứ Hai định mệnh',
      paragraphs: [
        'Quá nhiều nước đi chủ quan, sơ hở và những lần hành động nóng vội không kèm chứng cứ đã khiến mọi lợi thế của người xuyên sách tan biến như bọt nước. Lâm Khả Vy và ông Trương Tấn sớm đánh hơi thấy sự đề phòng của bạn nên lập tức thay đổi toàn bộ kịch bản — họ không dùng chiếc đồng hồ giả, cũng chẳng chạm vào chiếc tủ bị gắn camera mà ra tay đánh tráo ngay trong phòng thay đồ thể chất không có góc quay.',
        'Khi tiếng hô thất thanh vang lên cuối tiết Thể dục, bạn chết lặng nhìn thầy giám thị rút ra từ đáy chiếc cặp vải quen thuộc đúng chiếc đồng hồ Thụy Sĩ nửa tỷ thật sự đang tích tắc chạy! Mọi câu phản biện của bạn bỗng trở nên yếu ớt đến tuyệt vọng khi chẳng có đoạn video nào làm chứng, chẳng có ánh đèn UV nào soi sáng sự thật, còn nụ cười thiên thần pha chút đắc thắng lạnh buốt của Lâm Khả Vy thì rạng rỡ hơn bao giờ hết trước hàng trăm ống kính điện thoại.',
        'Kiều Nam Phong đứng chắn trước mặt bạn, giọng khàn đi cố khẳng định mình tự đưa đồng hồ cho bạn giữ — nhưng chính biên bản kỷ luật đã ký sẵn dấu đỏ của ông Trương Tấn và lời khai đồng loạt từ nhóm Châu Anh đã khóa chặt mọi lối thoát. Bánh xe nghiệt ngã của cuốn tiểu thuyết “Lọ Lem Học Đường” xoay một vòng lạnh lùng, nghiền nát mọi nỗ lực nửa vời rồi ép câu chuyện trượt đúng về vết xe đổ đẫm nước mắt của chương 48 nguyên tác.',
        'Đứng giữa hành lang ồn ã tiếng xì xào khinh miệt, nhìn đôi vai gầy của mẹ run rẩy từ phía cuối cầu thang bước lên, bạn bàng hoàng nhận ra một sự thật lạnh sống lưng: cốt truyện gốc luôn có cách tự vá lại những khe hở. Chỉ cần trí tuệ lơ là thêm một bước, chính bạn sẽ trở thành con rối bất lực trong ván cờ mà mình cứ ngỡ đã thuộc lòng đáp án.',
      ],
      briefParagraphs: [
        'Liên tiếp chủ quan và lộ sơ hở khiến Lâm Khả Vy cùng ông Trương Tấn kịp đổi kế hoạch, gài chính chiếc đồng hồ Thụy Sĩ thật vào cặp bạn ở góc khuất không camera. Không bằng chứng, không đèn UV, bạn hoàn toàn cứng họng trước cả khối 11.',
        'Bánh xe định mệnh của cuốn tiểu thuyết gốc lạnh lùng khép lại: dù Kiều Nam Phong cố gắng che chở, bạn và mẹ vẫn bị kéo thẳng về bi kịch nguyên tác đầy cay đắng.',
      ],
      ending: {
        id: 'llhd_sad_framed',
        code: 'DARK ENDING · 6/6',
        title: 'Mắc Bẫy Nguyên Tác',
        subtitle: 'Cạn kiệt sự lanh trí khiến kịch bản gốc lạnh lùng tự sửa lỗi và kéo bạn trở lại bi kịch vu oan.',
        tier: 'dark',
        summary:
          'Sự chủ quan đã khiến mọi kế hoạch phản đòn sụp đổ đúng phút chót. Hãy vận dụng trọn vẹn bản lĩnh và trí tuệ sinh viên ở lần chơi lại để phá nát kịch bản cũ.',
      },
    },
  ],
}
