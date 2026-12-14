import type { StoryDefinition } from '../../types/story'

export const anMangDemMuaPhoCo: StoryDefinition = {
  id: 'an-mang-dem-mua-pho-co',
  slug: 'an-mang-dem-mua-pho-co',
  title: 'Án Mạng Đêm Mưa Phố Cổ',
  genre: 'Trinh Thám · Phá Án',
  genreSlug: 'trinh-tham',
  subgenres: ['Trinh Thám', 'Phòng Kín', 'Tâm Lý Tội Phạm'],
  accentColor: '#4060c8',
  glowColor: 'rgba(64, 96, 200, 0.36)',
  coverImage: './covers/an-mang-dem-mua-pho-co.svg',
  protagonist: 'Trần Minh Khuê',
  protagonistAge: '27 tuổi',
  protagonistSummary:
    'Chuyên gia pháp chứng sắc lạnh và ám ảnh với từng chi tiết vật lý, bị cuốn vào vụ án phòng kín tại căn biệt thự Pháp cổ giữa đêm bão lớn ở Hà Nội.',
  readCountDisplay: '4.920',
  estimatedMinutes: 13,
  totalEndings: 4,
  hook: 'Tiếng sấm xé ngang bầu trời phố cổ lúc 23 giờ 15. Cửa thư phòng khóa chốt đồng từ bên trong, chìa khóa nằm ngay trong túi áo nạn nhân — nhà sưu tầm cổ vật nổi tiếng Vũ Gia Khánh. Năm vị khách trong biệt thự đều có bằng chứng ngoại phạm, nhưng chiếc đồng hồ quả quýt vỡ dưới sàn lại dừng ở 22 giờ 40.',
  synopsis:
    'Trần Minh Khuê, 27 tuổi, điều tra viên pháp chứng đang trong kỳ nghỉ phép bất ngờ nhận lời mời đến dự buổi công bố di chúc tại căn biệt thự Pháp cổ ba tầng của nhà sưu tầm cổ vật Vũ Gia Khánh. Cơn bão mùa thu cắt đứt hoàn toàn điện lưới và sóng điện thoại. Đúng 23 giờ 15, một tiếng súng khô khốc vang lên từ thư phòng tầng hai. Khi mọi người phá cửa gỗ lim vào trong, ông Khánh đã tắt thở bên bàn làm việc, cửa sổ chớp sắt cài chặt, chốt khóa gài từ bên trong. Giữa năm con người mang năm bí mật đen tối, chỉ có một chi tiết không biết nói dối: mùi hạnh nhân đắng thoang thoảng và kim đồng hồ dừng sớm 35 phút.',
  openingTip:
    'Đừng tin lời khai đầu tiên của bất kỳ ai. Đối chiếu thời gian chết thực sự với tiếng súng lúc 23:15 — thủ thuật phòng kín luôn giấu ngay trong thứ hiển nhiên nhất.',
  characters: [
    {
      name: 'Trần Minh Khuê',
      role: 'Bạn nhập vai · Điều tra viên pháp chứng',
      tagline: 'Đọc hiện trường như đọc bản nhạc; không tin trực giác nếu thiếu chứng cứ.',
      avatarInitials: 'MK',
      accent: '#4060c8',
    },
    {
      name: 'Vũ Hoàng Nam',
      role: 'Con trai trưởng · Doanh nhân nợ nần',
      tagline: 'Điềm tĩnh đến mức đáng ngờ, người duy nhất biết mã két sắt của ông Khánh.',
      avatarInitials: 'HN',
      accent: '#f0c040',
    },
    {
      name: 'Bác sĩ Lê Lan Anh',
      role: 'Bác sĩ riêng & người giám định cổ vật',
      tagline: 'Tận tụy suốt mười năm, nhưng tối nay gấu áo choàng của cô lại ướt nước mưa.',
      avatarInitials: 'LA',
      accent: '#e86080',
    },
  ],
  stats: [
    {
      key: 'deduction',
      label: 'Suy luận',
      initial: 55,
      min: 0,
      max: 100,
      color: '#4060c8',
    },
    {
      key: 'evidence',
      label: 'Chứng cứ',
      initial: 25,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'credibility',
      label: 'Tín nhiệm',
      initial: 50,
      min: 0,
      max: 100,
      color: '#40d888',
    },
  ],
  startNodeId: 'ch1_locked_room',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết trinh thám phòng kín "Án Mạng Đêm Mưa Phố Cổ" lấy bối cảnh biệt thự Pháp cổ Hà Nội trong đêm bão. Nhân vật chính là điều tra viên pháp chứng Trần Minh Khuê (người chơi nhập vai). Giữ logic trinh thám chặt chẽ kiểu Agatha Christie / Higashino Keigo, đầy chi tiết hiện trường sắc sảo và bất ngờ.',
  nodes: {
    ch1_locked_room: {
      id: 'ch1_locked_room',
      chapter: 1,
      chapterTitle: 'Căn phòng khóa trái lúc 23 giờ 15',
      location: 'Thư phòng tầng 2 · Biệt thự cổ phố Trần Hưng Đạo',
      paragraphs: [
        'Mưa quất ràn rạt lên những ô cửa chớp gỗ sơn xanh kiểu Pháp. Ánh đèn pin đồng trong tay bạn lia chậm qua thư phòng nồng mùi giấy cũ và thuốc súng. Ông Vũ Gia Khánh gục trên chiếc ghế bành bọc da, bên thái dương có vết đạn nhưng lượng máu chảy quanh vết thương lại ít một cách kỳ lạ.',
        'Cửa chính bằng gỗ lim vừa bị hai người đàn ông húc bung chốt đồng — chứng tỏ chốt thực sự đã gài chặt từ bên trong. Cửa sổ đều khóa then sắt gỉ. Đứng phía ngoài ngưỡng cửa là năm người duy nhất có mặt trong biệt thự đêm nay: con trai trưởng Vũ Hoàng Nam, bác sĩ riêng Lê Lan Anh, luật sư Trịnh, quản gia già ông Bảy và cô cháu gái họa sĩ Minh Châu. Ai nấy đều khăng khăng lúc 23 giờ 15 họ đang ngồi cùng nhau dưới phòng khách nghe tiếng nổ.',
        'Bạn cúi xuống nhặt mảnh thủy tinh cạnh chiếc đồng hồ quả quýt bằng bạc bị rơi dưới gầm bàn: mặt kính nứt toác, hai cây kim dừng im lìm ở đúng 22 giờ 40. Đồng thời, một mùi hăng nhẹ như hạnh nhân đắng thoảng lên từ chiếc tách trà hoa cúc đặt cạnh khuỷu tay nạn nhân.',
      ],
      briefParagraphs: [
        '23:15 đêm bão, một tiếng súng vang lên từ thư phòng khóa chốt từ bên trong. Ông Vũ Gia Khánh tử vong trên ghế da, cả 5 vị khách đều có bằng chứng ngoại phạm ngồi cùng nhau dưới phòng khách.',
        'Nhưng chiếc đồng hồ quả quýt vỡ dưới sàn lại dừng ở 22:40, lượng máu quanh vết đạn ít bất thường, và tách trà hoa cúc trên bàn thoang thoảng mùi hạnh nhân đắng.',
      ],
      choices: [
        {
          id: 'd1_forensic',
          text: 'Kiểm tra kỹ thân nhiệt nạn nhân, lỗ đạn và chốt đồng vừa bị húc bung để xác định đây có phải hiện trường dàn dựng sau khi chết không',
          nextNodeId: 'ch2_trick_revealed',
          highlight: true,
          effects: { deduction: 20, evidence: 25 },
        },
        {
          id: 'd1_tea_and_doctor',
          text: 'Niêm phong ngay tách trà có mùi hạnh nhân đắng và chất vấn thẳng bác sĩ Lê Lan Anh vì sao gấu áo mưa của cô lại ướt sũng',
          nextNodeId: 'ch2_doctor_secret',
          effects: { evidence: 20, credibility: 10 },
        },
        {
          id: 'd1_son_safe',
          text: 'Quan sát bức tranh sơn dầu bị treo lệch phía sau bàn làm việc — nghi ngờ két sắt vừa bị mở trước lúc tiếng súng nổ',
          nextNodeId: 'ch2_safe_trail',
          effects: { evidence: 25, deduction: 10 },
        },
      ],
      customReactions: [
        {
          keywords: ['nhiet do', 'mau', 'chot', 'cua', 'dan dung', 'sung'],
          response:
            'Bản năng pháp chứng lập tức lên tiếng: lượng máu đông quanh vết đạn không khớp với một người vừa bị bắn vài phút trước!',
          targetNodeId: 'ch2_trick_revealed',
          effects: { deduction: 20, evidence: 25 },
        },
        {
          keywords: ['bac si', 'tra', 'doc', 'lan anh', 'ao mua'],
          response:
            'Ánh mắt sắc lạnh của bạn lập tức khóa chặt vào chiếc tách sứ và gấu áo ướt nước của bác sĩ Lê Lan Anh.',
          targetNodeId: 'ch2_doctor_secret',
          effects: { evidence: 20, credibility: 10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_trick_revealed',
    },

    ch2_trick_revealed: {
      id: 'ch2_trick_revealed',
      chapter: 2,
      chapterTitle: 'Tiếng súng không có người bóp cò',
      location: 'Thư phòng tầng 2 · Góc lò sưởi cũ',
      paragraphs: [
        'Bạn đeo găng tay cao su kiểm tra cổ tay nạn nhân và miệng vết thương: cơ thể đã bắt đầu hạ nhiệt rõ rệt, vết đạn gần như không có dấu hiệu phun máu động mạch — nghĩa là ông Vũ Gia Khánh đã chết vì trúng độc từ khoảng 22 giờ 40, đúng thời điểm chiếc đồng hồ quả quýt bị vỡ!',
        'Vậy tiếng súng lúc 23 giờ 15 từ đâu ra? Ánh đèn pin của bạn dừng lại ở ống thông gió cũ nối từ bếp sưởi lên trần thư phòng, và một sợi dây cước câu cá trong suốt bị đứt mảnh dính vài hạt sáp nến cháy dở gần bệ cửa lò. Một cơ cấu nổ chậm thô sơ nhưng tinh vi: một viên pháo công nghiệp hoặc đạn mồi được đặt gần nến cháy đúng 35 phút để tạo tiếng nổ giả đánh lừa thời điểm tử vong, còn chốt cửa đồng thì có vết xước siêu nhỏ cho thấy từng bị kéo sập từ khe cửa bằng dây cước!',
        'Đúng lúc bạn cất sợi dây cước vào túi mẫu vật, luật sư Trịnh đứng ngoài hành lang khẽ ho khan, giọng run run: “Cô Khuê, nếu ông ấy chết lúc 22 giờ 40… thì người cuối cùng mang trà lên thư phòng vào đúng 22 giờ 30 chính là bác sĩ Lan Anh, và người đi xuống cầu thang ngay sau đó là cậu Vũ Hoàng Nam.”',
      ],
      briefParagraphs: [
        'Khám nghiệm nhanh xác nhận ông Khánh đã chết vì độc từ 22:40 — đúng lúc đồng hồ vỡ. Bạn tìm thấy mảnh dây cước và sáp nến gần lò sưởi: tiếng súng lúc 23:15 là bẫy hẹn giờ để tạo ngoại phạm cho cả phòng khách!',
        'Luật sư Trịnh tiết lộ: người mang trà lên lúc 22:30 là bác sĩ Lan Anh, còn người đi xuống cầu thang ngay sau đó là Vũ Hoàng Nam.',
      ],
      choices: [
        {
          id: 'd2a_cross_doctor',
          text: 'Mời riêng bác sĩ Lê Lan Anh vào phòng tranh đối chất về loại độc hạnh nhân và lịch trình từ 22:30 đến 22:45',
          nextNodeId: 'ch3_hidden_will',
          effects: { evidence: 20, deduction: 15, credibility: 10 },
        },
        {
          id: 'd2a_cross_son',
          text: 'Kiểm tra két sắt sau bức tranh và đối chất Vũ Hoàng Nam về món nợ cờ bạc lẫn bản di chúc sắp công bố',
          nextNodeId: 'ch3_forged_antique',
          highlight: true,
          effects: { evidence: 25, deduction: 20 },
        },
        {
          id: 'd2a_check_butler',
          text: 'Chú ý tới một chi tiết bị mọi người bỏ qua: đôi tay quản gia Bảy có dính bụi than lò sưởi giống hệt vết tro quanh sợi dây cước',
          nextNodeId: 'ch3_butler_clue',
          effects: { deduction: 25, evidence: 20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_forged_antique',
    },

    ch2_doctor_secret: {
      id: 'ch2_doctor_secret',
      chapter: 2,
      chapterTitle: 'Vết nước mưa ngoài hiên sau',
      location: 'Phòng trà tầng 1 · Ánh đèn dầu',
      paragraphs: [
        'Bị bạn chỉ thẳng vào gấu áo khoác ướt sũng nước mưa và chiếc tách trà có mùi xyanua, sắc mặt bác sĩ Lê Lan Anh tái nhợt nhưng cô không hề hoảng loạn bỏ chạy. Cô hít sâu, đóng cửa phòng trà lại để tránh tai mắt bốn người kia.',
        '“Tôi không giết ông Khánh,” cô nói nhỏ nhưng rõ ràng, “lúc 22 giờ 30 tôi mang trà lên thì thấy ông ấy đang cãi nhau kịch liệt với ai đó qua điện thoại nội bộ về bức tượng Phật đồng giả trong bộ sưu tập. Tôi ra vườn sau vứt bó hoa cúc héo nên mới ướt áo. Khi quay ngang cửa sổ tầng một lúc 22 giờ 42, tôi thấy có bóng người đứng trên ban công nối liền phòng cô Minh Châu với thư phòng!”',
        'Bạn nhíu mày: cô cháu gái họa sĩ Minh Châu vốn ngồi lặng lẽ nhất từ đầu đêm đến giờ — và trong phòng vẽ của cô ta chắc chắn có dung môi pha sơn, dây cước treo khung tranh lẫn sáp nến!',
      ],
      briefParagraphs: [
        'Bác sĩ Lan Anh khẳng định không hạ độc; cô bị ướt áo vì ra vườn sau, và lúc 22:42 cô thấy bóng người trên ban công nối phòng cô cháu gái họa sĩ Minh Châu với thư phòng.',
        'Bạn lập tức chú ý đến cô cháu gái trầm lặng nhất đêm nay — người có sẵn dây treo tranh và hóa chất trong phòng vẽ.',
      ],
      choices: [
        {
          id: 'd2b_studio',
          text: 'Lên kiểm tra phòng vẽ của Minh Châu ngay lập tức trước khi cô ta kịp phi tang dấu vết trên ban công',
          nextNodeId: 'ch3_forged_antique',
          highlight: true,
          effects: { evidence: 25, deduction: 20 },
        },
        {
          id: 'd2b_will',
          text: 'Yêu cầu luật sư Trịnh mở ngay phong bì bản di chúc dự thảo để xem ai thực sự hưởng lợi lớn nhất khi ông Khánh chết',
          nextNodeId: 'ch3_hidden_will',
          effects: { evidence: 20, credibility: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_forged_antique',
    },

    ch2_safe_trail: {
      id: 'ch2_safe_trail',
      chapter: 2,
      chapterTitle: 'Chiếc két sắt trống rỗng',
      location: 'Thư phòng tầng 2 · Sau bức tranh sơn dầu',
      paragraphs: [
        'Bạn nhẹ nhàng gạt bức tranh sơn dầu treo lệch sang một bên. Cánh cửa chiếc két sắt âm tường đang khép hờ — hoàn toàn không có dấu cạy phá, chứng tỏ hung thủ biết chính xác mật mã hoặc đã ép ông Khánh tự mở trước khi hạ sát.',
        'Bên trong két sắt chỉ còn lại hai tập hồ sơ: một bản kết quả giám định cổ vật vừa ký hôm qua ghi dòng chữ đỏ chói “80% bộ sưu tập triều Nguyễn đã bị tráo thành đồ phục chế siêu tinh vi”, và một tờ giấy biên nhận chuyển tiền mờ nhòe mang chữ ký của Vũ Hoàng Nam lẫn dấu triện phòng vẽ của Minh Châu.',
        'Chớp sáng lóe lên ngoài cửa sổ. Giọng Vũ Hoàng Nam lạnh lùng vang lên ngay sau lưng bạn: “Cô điều tra viên nhanh tay đấy. Nhưng trước khi buộc tội tôi, cô nên hỏi luật sư Trịnh xem ai là người bán những món đồ thật kia ra nước ngoài suốt năm năm qua.”',
      ],
      briefParagraphs: [
        'Két sắt sau bức tranh mở sẵn không có vết cạy. Bên trong là báo cáo chấn động: 80% cổ vật quý của ông Khánh đã bị tráo thành đồ giả, kèm biên nhận liên quan đến cả Hoàng Nam lẫn xưởng vẽ của Minh Châu.',
        'Hoàng Nam bất ngờ xuất hiện sau lưng, cảnh báo bạn nên hỏi luật sư Trịnh xem ai mới là kẻ tuồn đồ thật ra nước ngoài suốt 5 năm qua.',
      ],
      choices: [
        {
          id: 'd2c_confront_lawyer',
          text: 'Đối chất luật sư Trịnh về đường dây tuồn cổ vật và bản di chúc mà ông Khánh định sửa đổi vào đúng tối nay',
          nextNodeId: 'ch3_hidden_will',
          highlight: true,
          effects: { deduction: 25, evidence: 20 },
        },
        {
          id: 'd2c_check_butler',
          text: 'Hỏi riêng quản gia già ông Bảy — người phục vụ nhà họ Vũ 40 năm và biết rõ từng ngóc ngách bí mật của căn biệt thự',
          nextNodeId: 'ch3_butler_clue',
          effects: { credibility: 20, evidence: 20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_hidden_will',
    },

    ch3_forged_antique: {
      id: 'ch3_forged_antique',
      chapter: 3,
      chapterTitle: 'Xưởng vẽ của những kiệt tác giả',
      location: 'Phòng vẽ tầng 2 · Mùi dầu thông',
      paragraphs: [
        'Bên trong phòng vẽ của Minh Châu, giá vẽ vẫn còn đặt dở một bức phục chế sắc nét đến rợn người. Dưới ánh đèn pin, bạn tìm thấy một cuộn dây cước trong suốt khớp tuyệt đối đường kính sợi dây ở thư phòng, cùng hộp bột màu pha có chứa gốc xyanua công nghiệp.',
        'Nhưng khi bạn lật mặt sau tấm toan vẽ, một lá thư viết tay run rẩy của chính ông Vũ Gia Khánh rơi ra: “Châu à, ông biết con bị Nam và luật sư Trịnh ép phục chế cổ vật để cứu viện phí cho mẹ con. Đêm nay ông sẽ công bố di chúc mới, tự gánh toàn bộ trách nhiệm pháp lý và đưa hai mẹ con sang nước ngoài.”',
        'Đôi mắt bạn chợt mở lớn! Nếu ông Khánh định bảo vệ Minh Châu, thì cô ta hoàn toàn KHÔNG có động cơ giết ông — trái lại, kẻ sợ bản di chúc mới lẫn vụ phanh phui cổ vật giả nhất chính là người đã mượn đồ trong phòng vẽ của Minh Châu để đổ tội!',
      ],
      briefParagraphs: [
        'Trong phòng vẽ của Minh Châu có đúng cuộn dây cước và hóa chất xyanua — nhưng sau tấm toan lại giấu bức thư ông Khánh viết định bảo vệ hai mẹ con cô khỏi sự uy hiếp của Hoàng Nam và luật sư Trịnh.',
        'Hóa ra Minh Châu bị gài bẫy! Hung thủ thực sự đã mượn đồ trong phòng vẽ để dựng hiện trường phòng kín và đổ tội cho cô.',
      ],
      choices: [
        {
          id: 'd3f_trap',
          text: 'Giữ bí mật bức thư, triệu tập cả 5 người xuống đại sảnh để tái dựng thủ thuật phòng kín và gài bẫy kẻ nắm rõ lịch trình nhất',
          nextNodeId: 'ch4_grand_reveal',
          highlight: true,
          effects: { deduction: 25, evidence: 20, credibility: 15 },
        },
        {
          id: 'd3f_butler',
          text: 'Kiểm tra cầu thang hầu nối thẳng từ bếp lên sau lò sưởi thư phòng cùng quản gia Bảy để tìm mắt xích cuối cùng',
          nextNodeId: 'ch3_butler_clue',
          effects: { evidence: 25, deduction: 15 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_grand_reveal',
    },

    ch3_hidden_will: {
      id: 'ch3_hidden_will',
      chapter: 3,
      chapterTitle: 'Bản di chúc bị đánh tráo',
      location: 'Thư viện tầng 1 · Đêm bão đỉnh điểm',
      paragraphs: [
        'Khi bị bạn ép mở cặp da trước mặt mọi người, luật sư Trịnh toát mồ hôi lạnh rút ra bản di chúc mới nhất. Đúng như nghi ngờ, ông Khánh quyết định hiến toàn bộ bộ sưu tập thật còn lại cho bảo tàng quốc gia, cắt hoàn toàn quyền thừa kế của Vũ Hoàng Nam và chuyển cổ phần biệt thự cho quỹ học bổng đứng tên cháu gái Minh Châu.',
        'Nhưng điều khiến bạn chú ý hơn cả là chiếc bút máy cài trên túi áo luật sư Trịnh: nắp bút có dính một vệt sáp nến đỏ mờ và đầu ngón trỏ ông ta có vết xước ngang mảnh hệt như bị dây cước xiết mạnh khi kéo chốt đồng qua khe cửa!',
        '“Khoan đã,” bác sĩ Lan Anh đột ngột lên tiếng, chỉ vào chiếc hộp đồng hồ quả quýt: “Lúc 22 giờ 35 tôi rời thư phòng, ông Khánh vẫn đang ngồi nói chuyện rất lâu với luật sư Trịnh để ký phụ lục di chúc — không phải một mình!”',
      ],
      briefParagraphs: [
        'Bản di chúc mới cắt hoàn toàn quyền thừa kế của Hoàng Nam và hiến cổ vật cho bảo tàng. Quan sát kỹ, bạn phát hiện trên nắp bút luật sư Trịnh dính sáp nến và ngón trỏ ông ta có vết cứa mảnh của dây cước!',
        'Bác sĩ Lan Anh xác nhận: lúc 22:35, người ở lại thư phòng cùng ông Khánh ký phụ lục chính là luật sư Trịnh.',
      ],
      choices: [
        {
          id: 'd3w_reveal',
          text: 'Triệu tập toàn bộ năm người giữa đại sảnh, trình bày chuỗi chứng cứ vật lý khóa chặt mọi lối thoát của hung thủ',
          nextNodeId: 'ch4_grand_reveal',
          highlight: true,
          effects: { deduction: 25, evidence: 25, credibility: 15 },
        },
        {
          id: 'd3w_deal',
          text: 'Gọi riêng luật sư Trịnh ra hành lang để khai thác xem liệu Vũ Hoàng Nam có phải kẻ đồng lõa đứng sau không',
          nextNodeId: 'ch4_grand_reveal',
          effects: { deduction: 15, evidence: 20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_grand_reveal',
    },

    ch3_butler_clue: {
      id: 'ch3_butler_clue',
      chapter: 3,
      chapterTitle: 'Bí mật sau ống khói lò sưởi',
      location: 'Hành lang gác xép · Căn phòng hầu cũ',
      paragraphs: [
        'Quản gia già ông Bảy dẫn bạn tới cánh cửa bí mật sau tủ chén tầng hai — lối bảo trì ống khói được kiến trúc sư Pháp thiết kế từ năm 1936. Ngay trên bậc gỗ phủ bụi, một dấu giày tây cỡ 41 còn dính đất vườn và vài mảnh vụn pháo nổ nằm lộ rõ dưới ánh đèn pin.',
        '“Lúc 22 giờ 45 tôi nghe tiếng bước chân vội vã từ lối này,” ông Bảy run giọng kể, “nhưng tôi cứ tưởng là cậu Nam lên kiểm tra mái dột. Trước khi đóng cửa, người đó làm rơi chiếc khuy măng-sét bạc này.” Bạn cầm chiếc khuy măng-sét lên soi kỹ: mặt sau khắc hai chữ cái lồng nhau — T.Q.T, tên viết tắt của Luật sư Trịnh Quang Toàn!',
        'Mọi mảnh ghép của vụ án phòng kín cuối cùng đã khớp lại không một kẽ hở.',
      ],
      briefParagraphs: [
        'Quản gia Bảy chỉ cho bạn lối bảo trì ống khói cổ sau tủ chén, nơi lưu lại dấu giày tây, mảnh vụn pháo nổ và chiếc khuy măng-sét bạc khắc tên viết tắt T.Q.T của Luật sư Trịnh Quang Toàn.',
        'Toàn bộ bức tranh thủ thuật phòng kín đã hoàn thiện.',
      ],
      choices: [
        {
          id: 'd3b_summon',
          text: 'Cầm chiếc khuy măng-sét bạc bước thẳng xuống đại sảnh — đã đến lúc vén màn sự thật trước khi trời sáng',
          nextNodeId: 'ch4_grand_reveal',
          highlight: true,
          effects: { evidence: 30, deduction: 20, credibility: 20 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_grand_reveal',
    },

    ch4_grand_reveal: {
      id: 'ch4_grand_reveal',
      chapter: 4,
      chapterTitle: 'Lời kết giữa đêm giông',
      location: 'Đại sảnh tầng 1 · 1 giờ 30 sáng',
      paragraphs: [
        'Năm ngọn nến lớn cháy bập bùng giữa đại sảnh biệt thự cổ khi bạn đặt toàn bộ vật chứng lên mặt bàn gỗ: sợi dây cước trong suốt, mảnh sáp nến, tách trà có mùi hạnh nhân và chiếc đồng hồ quả quýt dừng ở 22 giờ 40.',
        'Bạn nhìn thẳng từng gương mặt căng thẳng trước mắt: “Không hề có phòng kín hoàn hảo. Ông Vũ Gia Khánh đã bị hạ độc vào khoảng 22 giờ 35 đến 22 giờ 40. Hung thủ lấy dây cước và thuốc độc từ phòng vẽ của Minh Châu để đổ tội, cài nến hẹn giờ kích nổ đạn mồi trong lò sưởi tạo tiếng súng lúc 23 giờ 15, và dùng dây cước kéo chốt đồng qua khe cửa trước khi xuống phòng khách tạo ngoại phạm hoàn hảo.”',
        'Cả đại sảnh nín thở nghe tiếng mưa gầm gào ngoài cửa kính. Giờ đây, chỉ còn một quyết định cuối cùng của điều tra viên Trần Minh Khuê: bạn chỉ đích danh ai là hung thủ — và bạn sẽ xử lý bí mật đen tối của gia tộc họ Vũ ra sao?',
      ],
      briefParagraphs: [
        'Giữa đại sảnh ánh nến bập bùng, bạn phơi bày toàn bộ thủ thuật phòng kín: nạn nhân chết vì độc lúc 22:40, còn tiếng súng 23:15 chỉ là bẫy nến hẹn giờ tạo ngoại phạm.',
        'Năm cặp mắt đổ dồn vào bạn chờ lời chỉ mặt hung thủ cuối cùng.',
      ],
      choices: [
        {
          id: 'd4_true_culprit',
          text: 'Chỉ thẳng Luật sư Trịnh Quang Toàn với đầy đủ vật chứng (vết cước, sáp nến, đường dây tuồn cổ vật giả) và phanh phui cả đồng lõa Vũ Hoàng Nam',
          nextNodeId: 'end_true_detective',
          highlight: true,
          requires: { stat: 'evidence', min: 70 },
          lockedHint: 'Cần Chứng cứ ≥ 70 để khóa chặt hung thủ và đồng lõa',
        },
        {
          id: 'd4_expose_lawyer_only',
          text: 'Vạch trần Luật sư Trịnh nhưng đồng ý giữ kín vụ cổ vật giả để Minh Châu và gia tộc họ Vũ không bị sụp đổ danh dự',
          nextNodeId: 'end_gray_justice',
          requires: { stat: 'deduction', min: 70 },
          lockedHint: 'Cần Suy luận ≥ 70 để thương lượng sự thật',
        },
        {
          id: 'd4_accuse_son',
          text: 'Kết luận Vũ Hoàng Nam là hung thủ duy nhất vì động cơ thừa kế và nợ nần chồng chất',
          nextNodeId: 'end_wrong_accusal',
        },
        {
          id: 'd4_hidden_twist',
          text: 'Kiểm tra lại chi tiết cuối cùng về lọ thuốc tim của ông Khánh: nhận ra chính Bác sĩ Lan Anh mới là người đã lặng lẽ đổi thuốc từ trước để tiếp tay cho luật sư Trịnh',
          nextNodeId: 'end_hidden_mastermind',
          requires: { stat: 'deduction', min: 80 },
          lockedHint: 'Cần Suy luận ≥ 80 để phát hiện kẻ chủ mưu ẩn mình',
        },
      ],
      defaultCustomTargetNodeId: 'end_wrong_accusal',
    },

    end_true_detective: {
      id: 'end_true_detective',
      chapter: 5,
      chapterTitle: 'Kết cục · Sự thật phơi bày dưới nắng sớm',
      location: 'Cổng biệt thự phố cổ · 6 giờ sáng',
      paragraphs: [
        'Trước vết cứa dây cước trên tay, vệt sáp nến trên nắp bút và bằng chứng tuồn cổ vật giả ra nước ngoài, Luật sư Trịnh Quang Toàn khuỵu gối sụp đổ hoàn toàn — kéo theo lời khai nhận việc Vũ Hoàng Nam đã cung cấp mã két sắt để hai kẻ cùng chia chác gia sản trước khi bản di chúc mới có hiệu lực.',
        'Cơn bão tan khi bình minh lên. Tiếng còi xe cảnh sát vang dọc con phố cổ đầy lá rụng. Minh Châu được minh oan hoàn toàn và thực hiện đúng tâm nguyện của ông nội: trao trả những cổ vật thật còn lại cho bảo tàng. Bạn cài cúc áo măng-tô bước ra khỏi cổng sắt — một vụ án hoàn hảo nữa vừa khép lại trong sổ tay của Trần Minh Khuê.',
      ],
      briefParagraphs: [
        'Trước chuỗi chứng cứ không thể chối cãi, Luật sư Trịnh nhận tội và khai luôn đồng lõa Vũ Hoàng Nam. Minh Châu được minh oan, cổ vật quý được trao cho bảo tàng khi bình minh lên trên phố cổ.',
      ],
      choices: [],
      ending: {
        id: 'amdm_true',
        code: 'TRUE DETECTIVE · 1/4',
        title: 'Sự Thật Phơi Bày',
        subtitle: 'Phá giải trọn vẹn án mạng phòng kín, đưa cả hung thủ lẫn đồng lõa ra ánh sáng.',
        tier: 'true',
        summary:
          'Bằng óc quan sát pháp chứng sắc bén và đầy đủ vật chứng, bạn đã bóc trần thủ thuật hẹn giờ tinh vi và bảo vệ được người vô tội.',
      },
    },

    end_hidden_mastermind: {
      id: 'end_hidden_mastermind',
      chapter: 5,
      chapterTitle: 'Kết cục · Kẻ đứng sau màn mưa',
      location: 'Sân vườn sau biệt thự · Sương sớm',
      paragraphs: [
        'Mọi người đều sững sờ khi bạn chỉ ra mảnh ghép cuối cùng: một mình Luật sư Trịnh không thể ước tính chính xác thời điểm xyanua phát tác trùng khớp với đồng hồ quả quýt mà không có sự tính toán liều lượng từ Bác sĩ Lê Lan Anh — người có người thân từng phá sản vì vụ đấu giá cổ vật năm xưa của ông Khánh.',
        'Cô bác sĩ dịu dàng suốt mười năm khẽ mỉm cười lạnh lẽo thừa nhận tất cả. Khi hai kẻ thủ ác bị áp giải qua cổng sắt, cơn gió lạnh sau bão khiến bạn chợt nhận ra: những vụ án đáng sợ nhất không đến từ lòng tham nhất thời, mà từ mối hận được nuôi dưỡng lặng lẽ suốt một thập kỷ.',
      ],
      briefParagraphs: [
        'Suy luận xuất sắc giúp bạn lật tẩy kẻ chủ mưu ẩn mình sau cùng: Bác sĩ Lê Lan Anh đã tính toán liều độc và tiếp tay cho Luật sư Trịnh để trả mối thù thập kỷ.',
      ],
      choices: [],
      ending: {
        id: 'amdm_mastermind',
        code: 'SECRET ENDING · 2/4',
        title: 'Ván Cờ Hoàn Hảo Bị Phá',
        subtitle: 'Nhìn thấu lớp mặt nạ thứ hai mà ngay cả hung thủ trực tiếp cũng tưởng đã che kín.',
        tier: 'secret',
        summary:
          'Bạn đạt đến đỉnh cao suy luận khi phát hiện cả đồng phạm y khoa đứng sau màn kịch phòng kín đêm bão.',
      },
    },

    end_gray_justice: {
      id: 'end_gray_justice',
      chapter: 5,
      chapterTitle: 'Kết cục · Bí mật gia tộc ngủ yên',
      location: 'Quán cà phê góc phố cổ · Một tuần sau',
      paragraphs: [
        'Luật sư Trịnh phải trả giá trước pháp luật về tội danh giết người, nhưng hồ sơ về những cổ vật bị tráo giả được khép lại như một thỏa thuận âm thầm để bảo vệ danh tiếng cuối đời của ông Vũ Gia Khánh và tương lai của cô cháu gái trẻ.',
        'Ngồi bên ly cà phê trứng nóng nhìn dòng người qua lại dưới hàng xà cừ, bạn lật lại trang hồ sơ đã khép. Công lý đã được thực thi — dù vẫn còn một khoảng xám lặng lẽ nằm lại mãi trong căn biệt thự cổ.',
      ],
      briefParagraphs: [
        'Hung thủ đã đền tội trước pháp luật, còn bí mật cổ vật giả của gia tộc họ Vũ được giữ kín để bảo vệ những người vô tội còn ở lại.',
      ],
      choices: [],
      ending: {
        id: 'amdm_gray',
        code: 'GOOD ENDING · 3/4',
        title: 'Khoảng Xám Công Lý',
        subtitle: 'Trừng trị kẻ ác nhưng giữ lại sự bình yên cho người ở lại.',
        tier: 'good',
        summary:
          'Bạn cân bằng giữa lý trí pháp chứng và lòng trắc ẩn, khép lại vụ án một cách êm đẹp nhất cho gia đình nạn nhân.',
      },
    },

    end_wrong_accusal: {
      id: 'end_wrong_accusal',
      chapter: 5,
      chapterTitle: 'Kết cục · Hung thủ lọt lưới',
      location: 'Sảnh biệt thự · Cơn bão vừa tạnh',
      paragraphs: [
        'Vũ Hoàng Nam bị tạm giữ vì tội tiếp tay làm giả cổ vật và mở két sắt, nhưng chứng cứ giết người không đủ sức buộc tội hắn. Khi lực lượng chức năng đến tiếp quản hiện trường vào rạng sáng, sợi dây cước dự phòng và chiếc khuy măng-sét bị bỏ sót đã biến mất không dấu vết.',
        'Đứng ngoài hiên nhìn bóng Luật sư Trịnh bình thản thu dọn cặp da bước lên xe rời khỏi biệt thự, một nụ cười thoáng qua nơi khóe miệng lão khiến sống lưng bạn lạnh toát. Đêm mưa phố cổ đã khép lại — nhưng hung thủ thực sự vẫn đang tự do ngoài kia.',
      ],
      briefParagraphs: [
        'Chỉ buộc tội Hoàng Nam khiến hung thủ thực sự là Luật sư Trịnh kịp xóa dấu vết và thoát khỏi vòng pháp luật trong gang tấc.',
      ],
      choices: [],
      ending: {
        id: 'amdm_cold_case',
        code: 'BAD ENDING · 4/4',
        title: 'Hung Thủ Lọt Lưới',
        subtitle: 'Bỏ lỡ một chi tiết nhỏ đủ để kẻ thủ ác bước ra khỏi hiện trường với nụ cười lạnh.',
        tier: 'dark',
        summary:
          'Hãy thử quay lại kiểm tra kỹ hơn vật chứng quanh lò sưởi và bản di chúc để vạch mặt đúng thủ phạm!',
      },
    },
  },
}
