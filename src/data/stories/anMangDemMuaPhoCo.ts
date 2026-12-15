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
    'Chuyên gia pháp chứng sắc lạnh và ám ảnh với từng chi tiết vật lý, bị cuốn vào vụ án phòng kín kéo dài suốt một đêm bão lớn tại căn biệt thự Pháp cổ ở Hà Nội.',
  readCountDisplay: '4.920',
  estimatedMinutes: 38,
  totalEndings: 6,
  hook: 'Tiếng sấm xé ngang bầu trời phố cổ lúc 23 giờ 15. Cửa thư phòng khóa chốt đồng từ bên trong, cửa sổ cài then sắt gỉ. Năm vị khách trong căn biệt thự Pháp cổ đều có bằng chứng ngoại phạm hoàn hảo dưới phòng khách — nhưng chiếc đồng hồ quả quýt vỡ dưới sàn lại dừng ở 22 giờ 40, và tách trà hoa cúc trên bàn thoảng mùi hạnh nhân đắng.',
  synopsis:
    'Trần Minh Khuê, 27 tuổi, điều tra viên pháp chứng đang trong kỳ nghỉ phép nhận lời mời làm chứng nhân trung lập cho buổi công bố di chúc tại căn biệt thự Pháp cổ ba tầng xây từ năm 1936 của nhà sưu tầm cổ vật Vũ Gia Khánh. Cơn bão thu cắt đứt hoàn toàn điện lưới và sóng điện thoại. Đúng 23 giờ 15, một tiếng súng khô khốc xé toạc tiếng mưa từ thư phòng tầng hai. Khi cánh cửa gỗ lim bị húc tung, ông Khánh đã tắt thở trên ghế da, chốt đồng gài chặt từ trong, còn năm con người duy nhất trong nhà đều vừa ngồi cùng nhau suốt nửa tiếng qua. Giữa những mảnh cổ vật giả, mật mã két sắt, lối ống khói bị lãng quên từ thời Pháp thuộc và một mối thù chôn sâu suốt mười năm, bạn chỉ có đúng một đêm bão để bóc trần kẻ giật dây trước khi bình minh xóa sạch dấu vết.',
  openingTip:
    'Đừng tin lời khai đầu tiên của bất kỳ ai. Đối chiếu thân nhiệt, thời gian đồng hồ dừng (22:40) với tiếng súng lúc 23:15 — thủ thuật phòng kín luôn giấu ngay trong thứ tưởng chừng hiển nhiên nhất, và sự thật đôi khi còn có tới hai tầng mặt nạ.',
  characters: [
    {
      name: 'Trần Minh Khuê',
      role: 'Bạn nhập vai · Điều tra viên pháp chứng',
      tagline: 'Đọc hiện trường như đọc bản nhạc; không tin trực giác nếu thiếu chứng cứ vật lý.',
      avatarInitials: 'MK',
      accent: '#4060c8',
    },
    {
      name: 'Vũ Hoàng Nam',
      role: 'Con trai trưởng · Doanh nhân nợ nần',
      tagline: 'Ngạo mạn nhưng dễ rạn nứt, người duy nhất được cha cho biết mã két sắt.',
      avatarInitials: 'HN',
      accent: '#f0c040',
    },
    {
      name: 'Bác sĩ Lê Lan Anh',
      role: 'Bác sĩ riêng & cố vấn giám định',
      tagline: 'Tận tụy và điềm tĩnh suốt mười năm, nhưng tối nay gấu áo choàng của cô lại ướt sũng nước mưa.',
      avatarInitials: 'LA',
      accent: '#e86080',
    },
    {
      name: 'Luật sư Trịnh Quang Toàn',
      role: 'Luật sư gia tộc · 20 năm tín nhiệm',
      tagline: 'Giọng nói tròn trịa như điều luật, luôn mang theo chiếc cặp da đen khóa số và cây bút máy vỏ bạc.',
      avatarInitials: 'TT',
      accent: '#9b7be8',
    },
    {
      name: 'Vũ Minh Châu',
      role: 'Cháu gái · Họa sĩ phục chế tranh cổ',
      tagline: 'Lặng lẽ sau mùi dầu thông và bột màu, giấu đôi mắt thâm quầng vì bệnh án của mẹ.',
      avatarInitials: 'MC',
      accent: '#40d888',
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
    'Bạn là người dẫn truyện cho tiểu thuyết trinh thám phòng kín 15 chương "Án Mạng Đêm Mưa Phố Cổ" lấy bối cảnh biệt thự Pháp cổ năm 1936 tại Hà Nội trong đêm bão. Nhân vật chính là điều tra viên pháp chứng Trần Minh Khuê (người chơi nhập vai). Giữ logic trinh thám chặt chẽ kiểu Agatha Christie kết hợp Higashino Keigo, giàu không khí Hà Nội mưa đêm, chi tiết pháp chứng sắc bén và cú ngoặt tâm lý sâu sắc.',
  nodes: {
    // ==================== CHƯƠNG 1 ====================
    ch1_locked_room: {
      id: 'ch1_locked_room',
      chapter: 1,
      chapterTitle: 'Căn phòng khóa trái lúc 23 giờ 15',
      location: 'Thư phòng tầng 2 · Biệt thự cổ phố Trần Hưng Đạo',
      paragraphs: [
        'Mưa bão quất ràn rạt lên những ô cửa chớp gỗ sơn xanh rêu của căn biệt thự Pháp cổ xây từ năm 1936. Một tia chớp xanh lè xé ngang tán xà cừ ngoài phố Trần Hưng Đạo, rọi sáng khoảnh khắc cánh cửa gỗ lim của thư phòng tầng hai bị Vũ Hoàng Nam cùng quản gia Bảy húc bung. Mảnh gỗ vụn bắn tung xuống nền gạch bông hoa văn Đông Dương; chốt đồng dày nặng rơi đánh keng một tiếng lạnh ngắt, chứng minh cánh cửa thực sự đã bị gài chặt từ bên trong.',
        'Bạn lập tức bước lên chặn ngang ngưỡng cửa, giơ tay ra hiệu cho cả năm người đứng nguyên tại hành lang. Ánh đèn pin đồng trong tay bạn lia chậm qua căn phòng nồng mùi giấy dó cũ, gỗ trầm và một làn khói thuốc súng mỏng còn chưa kịp tan hết. Nhà sưu tầm cổ vật lừng danh Vũ Gia Khánh gục nghiêng trên chiếc ghế bành bọc da bò màu nâu sậm, đầu ngoẹo về phía cửa sổ cài then sắt gỉ. Bên thái dương phải của ông hằn một lỗ đạn tròn đen kịt — nhưng điều khiến sống lưng chuyên gia pháp chứng của bạn lập tức dựng đứng là vệt máu quanh vết thương lại ít ỏi và sẫm đặc một cách phi lý.',
        'Đứng dồn sau lưng bạn trong ánh đèn dự phòng vàng vọt là năm con người duy nhất có mặt trong biệt thự đêm nay: con trai trưởng Vũ Hoàng Nam với điếu xì gà tắt lửa kẹp giữa ngón tay; Bác sĩ Lê Lan Anh khoác chiếc áo choàng len vẫn còn ẩm nước mưa ở phần gấu; Luật sư Trịnh Quang Toàn đeo kính gọng vàng ôm chặt cặp da trước ngực; cô cháu gái họa sĩ Minh Châu tái mét bám vào lan can; và quản gia già ông Bảy thở dốc vì cú húc cửa. Điều đáng nói là từ 22 giờ 47 cho đến đúng lúc tiếng súng khô khốc nổ vang vào 23 giờ 15, cả năm người họ đều ngồi đông đủ trong tầm mắt nhau dưới phòng khách tầng một.',
        '“Không thể nào… Cửa sổ cài then sắt, cửa chính chốt đồng trong, chìa khóa còn nằm nguyên trong túi áo vest của bố tôi!” Vũ Hoàng Nam bật thốt, giọng khàn đục nửa bàng hoàng nửa gượng gạo. “Lẽ nào ông ấy tự sát trước giờ đọc di chúc?”',
        'Bạn không đáp, chỉ đeo đôi găng tay nitrile mang theo trong túi áo măng-tô rồi quỳ xuống mép bàn làm việc. Dưới gầm bàn, giữa vài mảnh thủy tinh sắc lẻm, chiếc đồng hồ quả quýt bằng bạc quen thuộc của ông Khánh nằm úp nghiêng: mặt kính nứt toác thành mạng nhện, hai cây kim mảnh dừng chết lặng ở đúng 22 giờ 40. Cùng lúc ấy, một luồng gió lạnh lùa qua khe cửa hất vào khứu giác bạn mùi hăng nhẹ nhưng sắc lẹm như hạnh nhân đắng — tỏa ra từ chiếc tách trà hoa cúc uống dở đặt sát khuỷu tay nạn nhân.',
      ],
      briefParagraphs: [
        '23:15 đêm bão, một tiếng súng vang lên từ thư phòng tầng hai khóa chốt đồng từ bên trong. Khi cửa gỗ lim bị húc bung, ông Vũ Gia Khánh đã tử vong trên ghế da trong khi cả năm vị khách đều có bằng chứng ngoại phạm ngồi cùng nhau dưới phòng khách.',
        'Nhưng bản năng pháp chứng của bạn lập tức bắt được ba điểm phi lý: lượng máu quanh vết đạn thái dương ít bất thường, chiếc đồng hồ quả quýt vỡ dưới sàn dừng sớm tận 35 phút ở 22:40, và tách trà hoa cúc cạnh tay nạn nhân thoang thoảng mùi hạnh nhân đắng.',
      ],
      choices: [
        {
          id: 'ch1_c1_forensic',
          text: 'Áp mu bàn tay kiểm tra thân nhiệt nạn nhân, soi kỹ vết đạn thái dương và xem xét rãnh xước trên chốt đồng vừa bị húc bung',
          nextNodeId: 'ch2_forensic_body',
          highlight: true,
          effects: { deduction: 4, evidence: 5 },
        },
        {
          id: 'ch1_c2_tea_doctor',
          text: 'Niêm phong tách trà hoa cúc có mùi hạnh nhân đắng và nhìn thẳng vào gấu áo mưa ướt sũng của Bác sĩ Lê Lan Anh để chất vấn ngay',
          nextNodeId: 'ch2_doctor_tea',
          effects: { evidence: 4, deduction: 1, credibility: 3 },
        },
        {
          id: 'ch1_c3_painting_safe',
          text: 'Ghi nhận khung tranh sơn dầu treo lệch phía sau bàn làm việc — kiểm tra khu vực bức tường ẩn két sắt trước khi ai đó kịp lại gần',
          nextNodeId: 'ch2_safe_painting',
          effects: { evidence: 5, deduction: 1, credibility: -2 },
        },
      ],
      customReactions: [
        {
          keywords: ['nhiet do', 'than nhiet', 'mau', 'vet dan', 'chot', 'sung'],
          response:
            'Phản xạ pháp chứng không cho phép bạn bỏ qua sự bất thường trên thi thể: vết đạn kia tuyệt đối không khớp với một người vừa bị bắn vài phút trước!',
          targetNodeId: 'ch2_forensic_body',
          effects: { deduction: 5, evidence: 6 },
        },
        {
          keywords: ['bac si', 'lan anh', 'tra', 'hanh nhan', 'xyanua', 'ao mua'],
          response:
            'Mùi hạnh nhân đắng hòa cùng giọt nước mưa lạnh nhỏ xuống từ gấu áo Bác sĩ Lan Anh ngay lập tức kéo sự chú ý của bạn về phía tách trà sứ.',
          targetNodeId: 'ch2_doctor_tea',
          effects: { evidence: 5, deduction: 3, credibility: 2 },
        },
        {
          keywords: ['tranh', 'ket sat', 'hoang nam', 'tuong'],
          response:
            'Góc bức tranh sơn dầu phố cổ bị xê lệch vài milimet đã lọt vào tầm mắt sắc lạnh của bạn — rõ ràng ai đó vừa đụng vào chiếc két sắt phía sau.',
          targetNodeId: 'ch2_safe_painting',
          effects: { evidence: 6, deduction: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_forensic_body',
    },

    // ==================== CHƯƠNG 2 (3 NHÁNH) ====================
    ch2_forensic_body: {
      id: 'ch2_forensic_body',
      chapter: 2,
      chapterTitle: 'Vết đạn không phun máu',
      location: 'Thư phòng tầng 2 · Bàn làm việc gỗ gụ',
      paragraphs: [
        'Bạn hạ đèn pin xuống sát cổ tay và vùng gáy nạn nhân, đồng thời đo nhanh nhiệt độ da bằng nhiệt kế hồng ngoại bỏ túi vẫn luôn nằm trong bộ dụng cụ hiện trường. Màn hình điện tử hiện con số 35,4 độ C — thấp hơn đáng kể so với một cơ thể vừa ngừng tim cách đây năm phút trong căn phòng đóng kín gió. Dưới móng tay và vành tai ông Khánh có sắc hồng nhạt bất thường, dấu hiệu kinh điển của tình trạng ngộ độc ức chế hô hấp tế bào hơn là mất máu do đạn bắn.',
        'Bạn nghiêng đầu soi kỹ miệng vết đạn bên thái dương phải: viền da không hề có hiện tượng sưng phù sinh học, và quanh cổ áo sơ mi trắng hầu như không có tia máu động mạch phun vọt. Khẩu súng lục cổ cỡ nhỏ nằm rơi cạnh chân ghế cách bàn tay phải của nạn nhân gần nửa thước, trên nòng súng bám vài sợi bông vải trắng mảnh như vừa bị ai đó quấn khăn giảm thanh rồi mới thả xuống sàn.',
        '“Ông Vũ Gia Khánh không hề tự sát lúc 23 giờ 15,” bạn cất giọng rành rọt giữa tiếng sấm rền ngoài hành lang. “Nhịp tim ông ấy đã ngừng đập từ khoảng 22 giờ 40 — trùng khớp tuyệt đối với thời điểm chiếc đồng hồ quả quýt bị rơi vỡ. Phát súng này được bắn vào một thi thể đã chết để ngụy tạo án tự sát hoặc đánh lạc hướng thời gian tử vong!”',
        'Cả năm người ngoài cửa đồng loạt sững sờ. Luật sư Trịnh Quang Toàn đẩy gọng kính vàng, giọng lắp bắp: “Nhưng… cô Khuê, chính tai cả năm người chúng tôi nghe thấy tiếng nổ chát chúa lúc 23 giờ 15! Và cánh cửa gỗ lim rõ ràng đã chốt đồng từ bên trong!”',
        'Bạn nhặt thanh chốt đồng vừa bị húc rơi khỏi khung cửa lên soi sát ánh đèn pin. Trên rãnh trượt kim loại sáng bóng có một vết xước chéo siêu mảnh, sắc như lưỡi dao cạo — hoàn toàn không phải vết xước do cú húc cửa tạo ra, mà giống hệt dấu ma sát của một sợi dây mảnh kéo ngang qua khe cửa. Và mùi khét nồng nhất trong phòng lúc này không tỏa ra từ khẩu súng dưới sàn, mà đang âm ỉ bốc lên từ phía lò sưởi kiểu Pháp cũ bên góc tường trái.',
      ],
      briefParagraphs: [
        'Đo thân nhiệt và khám nghiệm nhanh khẳng định ông Khánh đã tử vong từ khoảng 22:40 vì ngộ độc chứ không phải lúc 23:15; phát súng chỉ được bắn sau khi chết và có dấu hiệu dùng khăn giảm thanh.',
        'Trên chốt đồng bị húc bung có vết xước siêu mảnh như bị dây kéo qua khe cửa, trong khi mùi thuốc nổ tươi lại bốc ra rõ nhất từ phía chiếc lò sưởi Pháp cũ ở góc phòng.',
      ],
      choices: [
        {
          id: 'ch2a_fireplace',
          text: 'Tiến thẳng tới kiểm tra lòng lò sưởi kiểu Pháp để tìm nguồn gốc thực sự của tiếng nổ lúc 23 giờ 15',
          nextNodeId: 'ch3_fireplace_mechanism',
          highlight: true,
          effects: { deduction: 2, evidence: 6 },
        },
        {
          id: 'ch2a_draft_door',
          text: 'Kiểm tra đồng thời khe dưới cánh cửa gỗ lim và luồng gió ngược từ ống thông gió lò sưởi để giải mã cách khóa chốt từ bên ngoài',
          nextNodeId: 'ch3_chimney_draft',
          effects: { deduction: 5, evidence: 2, credibility: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['lo suoi', 'ong khoi', 'tieng no', 'khoi'],
          response:
            'Bạn rọi đèn pin thẳng vào vòm gạch ám khói của chiếc lò sưởi cũ — câu trả lời cho tiếng súng ma lúc 23:15 nằm ngay trong đó.',
          targetNodeId: 'ch3_fireplace_mechanism',
          effects: { deduction: 5, evidence: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_fireplace_mechanism',
    },

    ch2_doctor_tea: {
      id: 'ch2_doctor_tea',
      chapter: 2,
      chapterTitle: 'Giọt mưa trên gấu áo choàng',
      location: 'Phòng trà tầng 1 · Ánh đèn dầu bão',
      paragraphs: [
        'Bạn úp chiếc lồng kính nhỏ niêm phong tách trà hoa cúc có mùi hạnh nhân đắng ngay trên bàn làm việc, rồi mời riêng Bác sĩ Lê Lan Anh xuống phòng trà tầng một trước khi hơi nước mưa trên gấu áo choàng của cô kịp khô đi. Bên ngoài ô cửa kính, mưa xối xả đổ thành dòng trắng xóa. Dưới ánh đèn dầu vàng ấm, gương mặt thanh tú tuổi ba mươi sáu của nữ bác sĩ chỉ hơi tái đi đôi chút, nhưng đôi tay cô đặt trên mặt bàn gỗ vẫn vững vàng đến lạ thường — không một nhịp run nào.',
        '“Gấu áo choàng của bác sĩ ướt sũng nước mưa, dính cả bùn đỏ vườn sau lẫn vài cánh hoa cúc nát,” bạn mở lời, ánh mắt không rời đồng tử của cô. “Còn trong thư phòng, tách trà hoa cúc cạnh tay ông Khánh lại có mùi xyanua rất rõ. Xin hỏi bác sĩ đã làm gì giữa lúc 22 giờ 30 và 22 giờ 45?”',
        'Bác sĩ Lan Anh hít một hơi thật sâu, giọng êm dịu nhưng gãy gọn như đang đọc bệnh án: “Tôi không có lý do gì để giết người đã trả học bổng và tin tưởng tôi suốt mười năm qua, cô Khuê. Đúng 22 giờ 30, tôi pha trà hoa cúc và mang kèm hai viên thuốc trợ tim buổi tối lên thư phòng cho ông Khánh. Khi tôi gõ cửa, ông ấy đang nổi giận quát ai đó qua chiếc điện thoại nội bộ cũ gắn trên tường về một bức tượng Phật đồng giả trong bộ sưu tập. Tôi đặt khay trà xuống, thấy bình cúc cũ héo úa nên tiện tay mang xuống vườn sau vứt rồi mới vòng vào phòng khách — vì thế áo mới ướt.”',
        '“Vậy khi bác sĩ rời khỏi thư phòng, ông Khánh vẫn khỏe mạnh?” bạn truy tiếp. “Hoàn toàn tỉnh táo,” Lan Anh gật đầu, rồi bất ngờ hạ giọng thấp hẳn xuống như vừa nhớ ra một chi tiết tối quan trọng. “Nhưng lúc tôi bước qua dưới hiên vườn sau vào khoảng 22 giờ 42, một tia chớp lóe lên trên tầng hai. Tôi nhìn rõ có một bóng người mặc áo sẫm đứng nép trên ban công đá nối liền xưởng vẽ của cô Minh Châu sang cửa sổ thư phòng.”',
        'Lời tiết lộ ấy như một mũi kim lạnh ghim vào mạch suy luận của bạn. Cô cháu gái họa sĩ Minh Châu vốn ngồi lặng lẽ nhất từ đầu đêm đến giờ, và trong xưởng vẽ phục chế cổ vật của cô chắc chắn có đủ hóa chất lẫn dây mảnh. Tuy nhiên, nếu ông Khánh bị hạ độc từ khoảng 22 giờ 40, vậy tiếng súng vang dội lúc 23 giờ 15 cùng cánh cửa chốt đồng từ bên trong rốt cuộc được dựng lên bằng cách nào? Bạn lập tức trở ngược lên thư phòng tầng hai để kiểm tra khu vực lò sưởi và khe cửa.',
      ],
      briefParagraphs: [
        'Khi bị bạn chất vấn về tách trà có mùi hạnh nhân và gấu áo ướt bùn, Bác sĩ Lê Lan Anh bình tĩnh giải thích cô mang trà và thuốc tim lên lúc 22:30, nghe ông Khánh quát ai đó qua điện thoại nội bộ về tượng Phật giả, rồi ra vườn sau vứt hoa héo.',
        'Cô bất ngờ tiết lộ lúc 22:42 thấy bóng người trên ban công nối phòng vẽ của Minh Châu với thư phòng. Bạn quyết định quay lại thư phòng giải mã cơ chế tiếng nổ lúc 23:15 trước khi chất vấn thêm ai.',
      ],
      choices: [
        {
          id: 'ch2b_fireplace',
          text: 'Quay lại thư phòng khám xét lòng lò sưởi cũ — nơi mùi khét thuốc súng bốc ra mạnh hơn cả quanh thi thể nạn nhân',
          nextNodeId: 'ch3_fireplace_mechanism',
          highlight: true,
          effects: { evidence: 6, deduction: 1 },
        },
        {
          id: 'ch2b_chimney_door',
          text: 'Kiểm tra cửa sổ thông ra ban công, khe cửa gỗ lim và ống thông gió lò sưởi để kiểm chứng lời khai của Bác sĩ Lan Anh',
          nextNodeId: 'ch3_chimney_draft',
          effects: { deduction: 4, credibility: 4, evidence: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['ban cong', 'cua so', 'khe cua', 'kiem chung'],
          response:
            'Bạn không vội tin hoàn toàn vào lời dẫn hướng của nữ bác sĩ; bạn quay lên kiểm tra thực tế cửa sổ ban công và khe cửa thư phòng.',
          targetNodeId: 'ch3_chimney_draft',
          effects: { deduction: 5, credibility: 4, evidence: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_fireplace_mechanism',
    },

    ch2_safe_painting: {
      id: 'ch2_safe_painting',
      chapter: 2,
      chapterTitle: 'Vết hằn sau bức sơn dầu',
      location: 'Thư phòng tầng 2 · Bức tường sau bàn làm việc',
      paragraphs: [
        'Giữa lúc những người ngoài hành lang còn đang bàng hoàng nhìn thi thể ông Khánh, ánh mắt bạn lại bị hút về bức tranh sơn dầu khổ lớn vẽ phố cổ Hà Nội treo ngay sau lưng ghế nạn nhân. Viền khung gỗ mạ vàng bên trái thấp hơn bên phải gần một đốt ngón tay, để lộ vệt bụi tường trắng hằn hình chữ nhật vừa mới bị xê dịch chưa lâu.',
        'Bạn nhẹ nhàng nâng cạnh khung tranh gạt sang một bên. Sau lớp tranh là mặt thép sơn xanh sẫm của một chiếc két sắt âm tường cổ. Cánh cửa két khép kín nhưng tay xoay khóa số không ở vị trí trả về mặc định; khi chiếu đèn pin nghiêng góc ba mươi độ, bạn nhìn rõ trên núm vặn kim loại có một vệt dầu bóng mờ dính chút bụi phấn màu cực mịn, còn kẹt ở mép bản lề dưới là một mẩu giấy biên nhận bị giật đứt vội vã có đóng góc dấu son đỏ.',
        '“Cô điều tra viên nhanh mắt hơn tôi tưởng đấy,” giọng trầm khàn của Vũ Hoàng Nam bất ngờ vang lên sát ngưỡng cửa. Hắn tựa vai vào khung gỗ lim, điếu xì gà tắt lửa vẫn vê chậm giữa ngón cái và ngón trỏ, ánh mắt giấu sau làn khói ảo giác của sự ngạo mạn. “Đừng mất công nhìn tôi bằng ánh mắt đó. Đúng là trong nhà này chỉ tôi với bố biết mật mã chiếc két đó — nhưng tôi đã ngồi lù lù dưới phòng khách từ 22 giờ 45 đến lúc tiếng súng nổ.”',
        '“Anh chắc chắn mình không đụng vào két tối nay chứ?” bạn hỏi lạnh, không rời tay khỏi chiếc máy ảnh nhỏ vừa chụp cận cảnh dấu bụi phấn trên vòng số. “Bố anh chết trước 23 giờ 15. Cái đồng hồ quả quýt vỡ dưới sàn dừng ở 22 giờ 40, và két sắt này rõ ràng không hề bị cạy phá.”',
        'Cơ hàm Vũ Hoàng Nam siết lại trong nửa giây — đủ nhanh để người thường bỏ lỡ nhưng không thể thoát khỏi mắt bạn. Hắn khẽ nhếch mép cười khan: “Nếu cô muốn tìm kẻ sợ những gì nằm trong két sắt hơn cả tôi, cô nên thử hỏi Luật sư Trịnh xem năm năm qua những món đồ triều Nguyễn thật của nhà họ Vũ đã đi đâu. Còn giờ, tôi tò mò hơn: nếu bố tôi chết từ 22 giờ 40, vậy cái gì đã nổ đùng trong căn phòng khóa kín này vào đúng 23 giờ 15?”',
      ],
      briefParagraphs: [
        'Sau bức tranh treo lệch là chiếc két sắt âm tường không có vết cạy phá, trên núm số dính vệt dầu bóng lẫn bụi phấn màu và một mẩu giấy đóng dấu son bị giật đứt kẹt ở bản lề.',
        'Vũ Hoàng Nam thừa nhận mình biết mã két nhưng khẳng định ngoại phạm, đồng thời đầy ẩn ý chĩa mũi dùi sang Luật sư Trịnh và thách thức bạn giải mã tiếng súng lúc 23:15.',
      ],
      choices: [
        {
          id: 'ch2c_fireplace',
          text: 'Chấp nhận lời thách thức của Hoàng Nam: kiểm tra ngay lòng lò sưởi cũ nơi mùi khét thuốc súng đậm đặc nhất',
          nextNodeId: 'ch3_fireplace_mechanism',
          isPenaltyTrap: true,
          effects: { evidence: 4, deduction: -18 },
        },
        {
          id: 'ch2c_chimney_door',
          text: 'Soi kỹ khe cửa gỗ lim, chốt đồng bị húc bung và đường thông gió lò sưởi để bóc trần cơ cấu phòng kín trước đã',
          nextNodeId: 'ch3_chimney_draft',
          highlight: true,
          effects: { deduction: 5, evidence: 3, credibility: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['lo suoi', 'tieng sung', '23:15', 'khe cua'],
          response:
            'Bạn gạt lời khiêu khích của Hoàng Nam sang một bên và tiến thẳng về phía lò sưởi cổ để phá vỡ tấm bình phong phòng kín.',
          targetNodeId: 'ch3_fireplace_mechanism',
          effects: { evidence: 6, deduction: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_fireplace_mechanism',
    },

    // ==================== CHƯƠNG 3 (2 NHÁNH) ====================
    ch3_fireplace_mechanism: {
      id: 'ch3_fireplace_mechanism',
      chapter: 3,
      chapterTitle: 'Cơ cấu lửa trong lòng lò sưởi',
      location: 'Thư phòng tầng 2 · Góc lò sưởi Pháp cổ',
      paragraphs: [
        'Bạn quỳ một gối xuống tấm đá cẩm thạch đen trước chiếc lò sưởi kiểu Pháp đã lâu không đốt củi. Vừa đưa chùm đèn pin rọi sâu vào vòm gạch bám muội, bạn đã lập tức khựng lại: trên tầng tro nguội mịn có một khoảng tròn bị khí nổ thổi tạt sang hai bên, để lộ những vụn giấy bìa đỏ cháy đen của một quả pháo công nghiệp cỡ lớn — thứ phát ra âm thanh trầm đục chẳng khác gì tiếng súng ngắn khi vang vọng trong họng ống khói kín.',
        'Dùng nhíp inox gắp từng mảnh vụn lên, bạn thu được hai vật chứng vô giá: một đoạn dây cước câu cá trong suốt bị nhiệt làm xoăn đầu, và ba giọt sáp nến màu đỏ tía đông cứng bám chặt quanh kẽ gạch. Bạn nhẩm tính tức thì trong đầu theo tốc độ cháy tiêu chuẩn của nến sáp ong đường kính hai phân: một khúc nến dài chừng năm phân sẽ mất đúng 35 phút để cháy từ ngọn xuống tới sợi bấc dẫn lửa!',
        '“Từ 22 giờ 40 đến 23 giờ 15… vừa vặn 35 phút,” bạn thì thầm, cảm giác ớn lạnh xen lẫn hứng khởi chạy dọc sống lưng. “Hung thủ không hề có mặt trong phòng lúc 23 giờ 15! Hắn chỉ châm khúc nến hẹn giờ ngay sau khi ông Khánh tắt thở vì độc, bắn một phát đạn giảm thanh vào thái dương thi thể để ngụy tạo, rồi thản nhiên xuống phòng khách ngồi chung với mọi người chờ tiếng nổ vang lên tạo bằng chứng ngoại phạm hoàn hảo!”',
        'Bạn lập tức quay sang cánh cửa gỗ lim vừa bị phá, soi kỹ mép khung cửa đối diện vị trí chốt đồng: đúng như dự đoán, lớp sơn vec-ni gỗ ở đúng độ cao ngang chốt có hai rãnh khứa siêu mảnh. Chỉ cần buộc một vòng dây cước thòng lọng vào tay gạt chốt đồng, luồn hai đầu dây qua khe cửa khép sát, giật mạnh từ hành lang để gạt chốt sập vào ngàm, rồi buông một đầu kéo tuột cả sợi dây ra ngoài — căn phòng lập tức trở thành một phòng kín không một kẽ hở!',
        'Bạn cẩn thận bỏ đoạn dây cước cháy sém, mẫu sáp nến đỏ tía và mảnh vỏ pháo vào từng túi niêm phong đánh số. Thủ thuật phòng kín đã bị phá giải chỉ sau nửa tiếng — nghĩa là bằng chứng ngoại phạm lúc 23 giờ 15 của cả năm vị khách dưới phòng khách giờ đây hoàn toàn vô nghĩa. Khung giờ chết thực sự nằm gọn trong mười lăm phút từ 22 giờ 30 đến 22 giờ 45.',
      ],
      briefParagraphs: [
        'Trong lòng lò sưởi cũ, bạn tìm thấy vụn vỏ pháo công nghiệp, sáp nến đỏ tía và đoạn dây cước cháy sém: tiếng súng 23:15 thực chất là bẫy nến hẹn giờ cháy đúng 35 phút kể từ 22:40!',
        'Vết khứa siêu mảnh trên khung cửa gỗ lim cũng chứng minh hung thủ dùng dây cước luồn qua khe cửa để kéo sập chốt đồng từ bên ngoài. Ngoại phạm lúc 23:15 của cả năm người lập tức sụp đổ.',
      ],
      choices: [
        {
          id: 'ch3a_parlor_cross',
          text: 'Giấu kín vật chứng trong túi, bước xuống đại sảnh ánh nến mở vòng thẩm vấn chéo cả năm người về khung giờ 22:30 đến 22:45',
          nextNodeId: 'ch4_parlor_alibi',
          highlight: true,
          effects: { deduction: 4, credibility: 2, evidence: 2 },
        },
        {
          id: 'ch3a_separate_interview',
          text: 'Tách riêng cô cháu gái Minh Châu và quản gia Bảy ở hành lang trước khi mọi người kịp thống nhất lời khai với nhau',
          nextNodeId: 'ch4_timeline_trap',
          effects: { credibility: 5, evidence: 2, deduction: 1 },
        },
        {
          id: 'ch3a_intercom',
          text: 'Kiểm tra ngay chiếc điện thoại nội bộ cũ gắn cạnh bàn làm việc — xem ai là người đã cãi vã với ông Khánh trước lúc chết',
          nextNodeId: 'ch4_phone_intercom',
          isPenaltyTrap: true,
          effects: { evidence: 5, credibility: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['dien thoai', 'noi bo', 'goi dien'],
          response:
            'Bạn để ý thấy dây nối chiếc điện thoại nội bộ gắn tường đang rung nhẹ trong gió lùa — một manh mối điện tử thô sơ nhưng không biết nói dối.',
          targetNodeId: 'ch4_phone_intercom',
          effects: { evidence: 6, deduction: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_parlor_alibi',
    },

    ch3_chimney_draft: {
      id: 'ch3_chimney_draft',
      chapter: 3,
      chapterTitle: 'Làn khói ngược và khe cửa lim',
      location: 'Thư phòng tầng 2 · Cửa sổ ban công & khung cửa chính',
      paragraphs: [
        'Bạn kiểm tra chốt sắt gỉ ở cả hai cánh cửa sổ hướng ra ban công: lớp mạng nhện mảnh giăng ngang khe gỗ vẫn còn nguyên vẹn, chứng tỏ đêm nay tuyệt đối không có ai leo vào thư phòng từ phía ban công như lời bóng gió của Bác sĩ Lan Anh. Nếu có bóng người nào xuất hiện ngoài ban công lúc 22 giờ 42, kẻ đó chỉ đứng nhìn hoặc là một cái bóng đánh lạc hướng.',
        'Ngược lại, khi bạn cúi sát xuống khe hở rộng chừng ba milimet dưới khung cửa gỗ lim, luồng gió bão từ hành lang thổi lùa vào làm lộ ra hai mẩu sáp nến màu đỏ tía bị hất bay tới tận chân tủ sách. Lần theo hướng gió thổi ngược từ ống khói lò sưởi, bạn rọi đèn vào họng lò tối đen và phát hiện ngay một mảng tro bị áp suất nổ thổi tung, nằm lẫn với mảnh giấy pháo công nghiệp cháy dở và một sợi dây cước câu cá trong suốt bị lửa liếm xoăn một đầu.',
        'Cùng lúc đó, dưới gầm kệ gỗ sát cửa chính, bạn tìm thấy thêm một vỏ đạn cỡ .22 bị đá văng vào góc khuất — trong khi khẩu súng lục rơi cạnh ghế nạn nhân lại còn nguyên cả sáu viên trong ổ quay hay chỉ thiếu đúng một viên bị bọc vải giảm thanh! Tất cả các mảnh ghép vật lý chợt xếp khít vào nhau như bộ máy đồng hồ Thụy Sĩ.',
        '“Thật tinh vi…” bạn lẩm bẩm, ghi nhanh sơ đồ lên sổ tay. “Ông Khánh trúng độc và tắt thở lúc 22 giờ 40. Hung thủ bắn một phát đạn giảm thanh vào thái dương thi thể, đặt mồi pháo nối với khúc nến sáp đỏ cháy đúng 35 phút trong lòng lò sưởi để tạo tiếng nổ giả đánh lừa vào 23 giờ 15, rồi bước ra ngoài dùng dây cước luồn qua khe cửa kéo sập chốt đồng!”',
        'Một khi cái bẫy phòng kín bị lột trần, tấm khiên ngoại phạm lúc 23 giờ 15 của cả năm người trong căn biệt thự lập tức vỡ tan. Toàn bộ bí mật giờ đây nằm gọn trong khoảng trống 15 phút định mệnh từ 22 giờ 30 đến 22 giờ 45 — khoảng thời gian trước khi mọi người tụ họp đầy đủ dưới phòng khách tầng một.',
      ],
      briefParagraphs: [
        'Cửa sổ ban công còn nguyên mạng nhện, chứng minh không ai đột nhập từ ngoài vào. Ngược lại, trong lò sưởi có vụn pháo nổ, sáp nến đỏ tía và dây cước cháy sém — bẫy hẹn giờ 35 phút tạo tiếng súng giả lúc 23:15.',
        'Vết xước mảnh trên khe cửa gỗ lim xác nhận chốt đồng đã bị kéo từ bên ngoài bằng dây cước. Hung thủ chắc chắn đã ra tay trong khoảng 22:30 đến 22:45.',
      ],
      choices: [
        {
          id: 'ch3b_parlor_cross',
          text: 'Triệu tập cả năm vị khách ngồi thành vòng dưới ánh nến phòng khách để đối chiếu lời khai chéo từng phút một',
          nextNodeId: 'ch4_parlor_alibi',
          highlight: true,
          effects: { deduction: 4, credibility: 2, evidence: 2 },
        },
        {
          id: 'ch3b_separate_interview',
          text: 'Gặp riêng Minh Châu và quản gia Bảy ngoài chiếu nghỉ cầu thang để khai thác chi tiết âm thanh họ nghe được lúc 22:40',
          nextNodeId: 'ch4_timeline_trap',
          effects: { credibility: 5, evidence: 2, deduction: 1 },
        },
        {
          id: 'ch3b_intercom',
          text: 'Kiểm tra hệ thống điện thoại nội bộ cũ trong thư phòng trước khi xuống lầu để xác minh cuộc cãi vã trước giờ nạn nhân chết',
          nextNodeId: 'ch4_phone_intercom',
          isPenaltyTrap: true,
          effects: { evidence: 5, credibility: -18 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_parlor_alibi',
    },

    // ==================== CHƯƠNG 4 (3 NHÁNH) ====================
    ch4_parlor_alibi: {
      id: 'ch4_parlor_alibi',
      chapter: 4,
      chapterTitle: 'Vòng thẩm vấn dưới ánh nến',
      location: 'Phòng khách tầng 1 · Ánh nến bập bùng',
      paragraphs: [
        'Chiếc đèn chùm pha lê giữa phòng khách tầng một chỉ hắt thứ ánh sáng vàng đục yếu ớt từ máy phát điện dự phòng dưới hầm, khiến những ngọn nến lớn cắm trên chân đồng trở thành nguồn sáng chính. Bóng năm con người đổ dài méo mó lên bức tường treo đầy hoành phi câu đối cổ. Khi bạn tuyên bố gọn lỏn rằng ông Vũ Gia Khánh đã chết từ 22 giờ 40 và tiếng súng lúc 23 giờ 15 chỉ là trò bịp hẹn giờ, tiếng tách trà va vào đĩa sứ vang lên sắc lạnh giữa căn phòng lặng ngắt.',
        '“Vậy là từ 22 giờ 30 đến 22 giờ 45, bất kỳ ai vắng mặt khỏi phòng khách đều là nghi phạm số một,” bạn mở cuốn sổ da, ánh mắt quét chậm qua từng gương mặt. “Xin mời từng người trình bày chính xác vị trí của mình trong mười lăm phút đó.”',
        'Vũ Hoàng Nam nhún vai trước tiên, giọng đầy vẻ bất cần: “22 giờ 25 tôi có lên gõ cửa xin bố duyệt khoản vay, bị ông ấy mắng xối xả đuổi xuống nên tôi ra hiên trước hút xì gà đến 22 giờ 45 mới vào nhà. Mưa to lắm, ai thích kiểm tra gạt tàn ngoài hiên thì cứ ra.” Kế đến, Luật sư Trịnh Quang Toàn chỉnh lại cổ áo vest phẳng phiu: “Tôi ngồi trong thư viện tầng một rà soát bản di chúc dự thảo. Khoảng 22 giờ 35 tôi có nghe máy điện thoại bàn nội bộ reo nhưng đường dây nhiễu quá không nghe rõ nên tôi ra phòng khách ngồi chờ mọi người lúc 22 giờ 46.”',
        'Bác sĩ Lê Lan Anh giữ đúng lời khai ban đầu: mang trà hoa cúc và thuốc tim lên lúc 22 giờ 30, rời đi lúc 22 giờ 33, mang bình hoa héo ra vườn sau vứt rồi quay lại sảnh lúc 22 giờ 45. Cô cháu gái Minh Châu cúi gằm mặt, hai bàn tay còn vương vệt sơn xanh bấu chặt vào váy: “Cháu… cháu lên phòng vẽ tầng hai lấy khăn len choàng vai từ 22 giờ 32 đến 22 giờ 44. Cháu không sang thư phòng, nhưng khoảng 22 giờ 40 cháu có nghe một tiếng đồ cứng rơi lạch cạch rất rõ qua vách tường.”',
        'Quản gia già ông Bảy là người cuối cùng lên tiếng, đôi mắt đục ngầu vẻ lo âu: “Lúc 22 giờ 30 tôi xuống tầng hầm châm thêm dầu cho máy phát điện, tới 22 giờ 43 đi ngang hành lang tầng hai định dọn tách trà thì nghe tiếng nước xả rất gấp trong phòng rửa tay chung. Tưởng cậu Nam hay cô Châu dùng nên tôi xuống thẳng phòng khách.” Bạn chợt nheo mắt: cả năm người đều thừa nhận đã tách lẻ trong đúng 15 phút tử thần — nhưng lời khai của Luật sư Trịnh về cuộc điện thoại nội bộ lúc 22 giờ 35 lại mâu thuẫn hoàn toàn với tiếng bước chân và sự im ắng bất thường trên tầng hai. Đúng lúc ấy, bạn quyết định đánh thẳng vào mắt xích nóng nhất trong thư phòng: chiếc két sắt âm tường.',
      ],
      briefParagraphs: [
        'Khi bạn lật tẩy ngoại phạm lúc 23:15, cả năm người buộc phải khai vị trí trong khung giờ tử thần 22:30–22:45: Hoàng Nam ra hiên hút thuốc, Lan Anh bưng trà rồi ra vườn, Luật sư Trịnh ở thư viện nghe điện thoại nội bộ nhiễu sóng, Minh Châu lên xưởng vẽ lấy khăn, còn ông Bảy xuống hầm châm dầu máy phát.',
        'Đáng chú ý, Minh Châu nghe thấy tiếng vật cứng rơi lúc 22:40, còn ông Bảy nghe tiếng nước xả vội ở bồn rửa tầng hai lúc 22:43. Mâu thuẫn lớn bắt đầu lộ diện, và bạn quyết định buộc Hoàng Nam mở chiếc két sắt trong thư phòng ngay lập tức.',
      ],
      choices: [
        {
          id: 'ch4a_open_safe',
          text: 'Yêu cầu Vũ Hoàng Nam dẫn toàn bộ mọi người trở lên thư phòng mở chiếc két sắt âm tường trước mặt nhân chứng',
          nextNodeId: 'ch5_empty_safe_midpoint',
          highlight: true,
          effects: { evidence: 5, deduction: 3, credibility: 4 },
        },
        {
          id: 'ch4a_pressure_lawyer',
          text: 'Nhấn mạnh mâu thuẫn trong lời khai của Luật sư Trịnh trước khi yêu cầu mở két sắt để quan sát phản ứng đồng bộ giữa lão và Hoàng Nam',
          nextNodeId: 'ch5_empty_safe_midpoint',
          isPenaltyTrap: true,
          effects: { evidence: 2, credibility: -18, deduction: -6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_empty_safe_midpoint',
    },

    ch4_timeline_trap: {
      id: 'ch4_timeline_trap',
      chapter: 4,
      chapterTitle: 'Mười lăm phút biến mất',
      location: 'Chiếu nghỉ cầu thang gỗ lim · Tầng lửng',
      paragraphs: [
        'Bạn cố tình chưa triệu tập cả năm người ngay mà ra hiệu mời riêng cô cháu gái Minh Châu và quản gia già ông Bảy đứng lại nơi chiếu nghỉ cầu thang — nơi bóng tối dịu hơn và cách xa ánh mắt dò xét của Vũ Hoàng Nam lẫn Luật sư Trịnh. Minh Châu run rẩy khoác chặt chiếc khăn len xám, đôi mắt thâm quầng ngập nước nhưng không hề có vẻ né tránh ánh nhìn của bạn.',
        '“Cô Khuê, ông nội cháu thực sự đã bị sát hại sao?” cô gái trẻ nghẹn giọng. “Lúc 22 giờ 32 cháu lên xưởng vẽ lấy khăn vì dưới sảnh lạnh quá. Cháu đứng ngay gần vách gỗ ngăn với thư phòng… Khoảng 22 giờ 36 cháu nghe có tiếng đàn ông hạ giọng tranh cãi rất gắt với ông nội, không giống giọng chú Nam vì chú ấy hễ cãi là gào ầm lên. Rồi đúng khoảng 22 giờ 40, cháu nghe tiếng thứ gì đó bằng kim loại và thủy tinh rơi vỡ loảng xoảng trên sàn gỗ!”',
        '“Giọng đàn ông trầm, nói nhanh và gọn?” bạn ghi chép tức khắc. “Cháu có nhận ra là giọng Luật sư Trịnh không?” Minh Châu mím chặt môi, khẽ gật đầu đầy sợ hãi: “Cháu không dám chắc một trăm phần trăm vì mưa đập cửa chớp ồn lắm… nhưng ngay sau đó hai phút, cháu nghe tiếng *phụp* rất nhỏ như ai đập gối mạnh xuống bàn, rồi tất cả im bặt.”',
        'Quản gia Bảy đứng bên cạnh bỗng rùng mình siết chặt chùm chìa khóa đồng: “Cô Khuê nói tôi mới nhớ! Lúc 22 giờ 43 tôi từ hầm máy phát đi lên tầng hai định xem ông chủ đã nghỉ chưa, thì nghe tiếng nước xả ào ào trong buồng rửa tay cuối hành lang, kèm theo mùi khét rất lạ như mùi diêm cháy. Tôi gọi vọng vào nhưng không ai thưa; một lát sau cửa mở mà hành lang vắng tanh, cứ như người đó biến vào vách tường vậy!”',
        'Một tiếng *phụp* nhỏ như phát súng giảm thanh lúc 22 giờ 42, tiếng đồng hồ vỡ lúc 22 giờ 40, và một bóng người có thể biến mất khỏi hành lang tầng hai trong nháy mắt lúc 22 giờ 43! Cả hai lời khai độc lập này ghép khớp với nhau tới từng giây, đồng thời chứng minh Hoàng Nam, Luật sư Trịnh và Bác sĩ Lan Anh — ba người vừa khai rằng mình ở tầng một trong khung giờ ấy — chắc chắn có kẻ đang nói dối trắng trợn. Bạn hít sâu, cảm ơn hai người rồi dẫn thẳng tất cả quay lại thư phòng để mở chiếc két sắt bí mật sau bức tranh.',
      ],
      briefParagraphs: [
        'Hỏi riêng Minh Châu và ông Bảy mang lại bước ngoặt lớn: Minh Châu nghe tiếng cãi vã trầm gắt lúc 22:36, tiếng thủy tinh vỡ lúc 22:40 và một tiếng “phụp” như súng giảm thanh lúc 22:42.',
        'Ông Bảy xác nhận nghe tiếng nước xả gấp kèm mùi diêm cháy ở tầng hai lúc 22:43 rồi người đó biến mất kỳ lạ. Bạn quyết định mở chiếc két sắt trong thư phòng ngay để tìm động cơ cốt lõi.',
      ],
      choices: [
        {
          id: 'ch4b_open_safe',
          text: 'Cảm ơn sự trung thực của Minh Châu và ông Bảy, lập tức yêu cầu Vũ Hoàng Nam mở két sắt âm tường trước mặt cả năm người',
          nextNodeId: 'ch5_empty_safe_midpoint',
          highlight: true,
          effects: { credibility: 5, evidence: 4, deduction: 1 },
        },
        {
          id: 'ch4b_watch_reactions',
          text: 'Giữ bí mật hoàn toàn lời khai của hai người làm quân bài tẩy, rồi bất ngờ triệu tập mọi người lên thư phòng mở két sắt',
          nextNodeId: 'ch5_empty_safe_midpoint',
          effects: { deduction: 4, evidence: 3, credibility: 1 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_empty_safe_midpoint',
    },

    ch4_phone_intercom: {
      id: 'ch4_phone_intercom',
      chapter: 4,
      chapterTitle: 'Đường dây nội bộ bị cắt',
      location: 'Hộp kỹ thuật điện thoại nội bộ · Hành lang tầng 1',
      paragraphs: [
        'Chiếc điện thoại nội bộ quay tay kiểu cổ gắn trên vách gỗ thư phòng nối dây đồng trực tiếp tới bốn phòng chính trong biệt thự: phòng khách, thư viện tầng một, phòng khám của Bác sĩ Lan Anh và phòng ngủ của Vũ Hoàng Nam. Bạn lần theo dây bọc vải dù chạy dọc chân tường xuống tới hộp chuyển mạch đặt sau chân cầu thang tầng một — một thiết bị cơ học cũ kỹ nhưng vẫn còn bộ đếm cơ nhảy nấc mỗi khi hai phòng kết nối.',
        'Vừa mở nắp hộp gỗ, ánh đèn pin của bạn chiếu thẳng vào một dấu vết không thể chối cãi: cặp dây đồng dẫn về máy thư viện tầng một — nơi Luật sư Trịnh Quang Toàn đang dùng làm phòng nghỉ tạm — đã bị một lưỡi kìm sắc bấm đứt ngọt, đầu đồng mới cắt còn ánh lên màu vàng đỏ sáng bóng chưa hề bị oxy hóa! Bộ chốt cơ học phía trên vẫn kẹt ở vị trí kết nối giữa Thư phòng tầng hai và Thư viện tầng một.',
        '“Thú vị thật,” bạn lẩm bẩm, chụp lại hiện trường ngay lập tức. Nếu dây bị cắt sau cuộc gọi, điều đó có nghĩa là lúc khoảng 22 giờ 30, ông Vũ Gia Khánh đã gọi thẳng xuống thư viện cho Luật sư Trịnh để cãi nhau về bức tượng Phật đồng giả — hoàn toàn không phải đường dây nhiễu sóng như lão có thể viện cớ! Và ngay sau đó, ai đó đã cố tình bấm đứt dây để cắt đứt khả năng liên lạc cứu viện hoặc xóa dấu vết cuộc gọi cuối cùng.',
        'Đúng lúc bạn khép nắp hộp chuyển mạch, tiếng bước chân nặng nề của Vũ Hoàng Nam vang lên từ phòng khách. Hắn cau có nhìn bạn: “Cô Khuê, ngoài trời mưa như trút nước, cả nhà chúng tôi đều mệt lả rồi. Cô điều tra tới đâu thì nói thẳng đi, đừng lúi húi sau gầm cầu thang như mèo rình chuột nữa.”',
        'Bạn đứng thẳng dậy, giọng lạnh tanh nhưng điềm tĩnh: “Tôi vừa tìm thấy lý do khiến bố anh không kịp gọi người cứu viện trong 15 phút từ 22 giờ 30 đến 22 giờ 45. Và trước khi ai được phép về phòng, tôi cần anh tự tay mở chiếc két sắt âm tường trong thư phòng trước sự chứng kiến của cả năm người.” Sắc mặt Hoàng Nam khẽ sầm xuống, nhưng dưới ánh mắt dò xét của Luật sư Trịnh và Bác sĩ Lan Anh, hắn không còn cách nào thoái thác.',
      ],
      briefParagraphs: [
        'Kiểm tra hộp chuyển mạch điện thoại nội bộ dưới chân cầu thang, bạn phát hiện chốt cơ học kẹt ở kết nối cuối giữa Thư phòng ông Khánh và Thư viện của Luật sư Trịnh — và cặp dây đồng vừa bị ai đó dùng kìm bấm đứt ngọt!',
        'Khẳng định đã có cuộc cãi vã dữ dội trước khi án mạng xảy ra, bạn ép Vũ Hoàng Nam dẫn toàn bộ năm người lên mở chiếc két sắt âm tường trong thư phòng.',
      ],
      choices: [
        {
          id: 'ch4c_open_safe',
          text: 'Dẫn cả năm người lên thư phòng, trực tiếp giám sát từng cử chỉ của Hoàng Nam và Luật sư Trịnh khi cánh cửa két sắt bật mở',
          nextNodeId: 'ch5_empty_safe_midpoint',
          isPenaltyTrap: true,
          effects: { evidence: 4, credibility: -18 },
        },
        {
          id: 'ch4c_comfort_mingchau',
          text: 'Ghé tai dặn quản gia Bảy đứng chắn cửa phòng không cho ai rời đi, đồng thời ra hiệu trấn an Minh Châu trước khi mở két',
          nextNodeId: 'ch5_empty_safe_midpoint',
          highlight: true,
          effects: { credibility: 5, evidence: 3, deduction: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_empty_safe_midpoint',
    },

    // ==================== CHƯƠNG 5 (ACT I MIDPOINT) ====================
    ch5_empty_safe_midpoint: {
      id: 'ch5_empty_safe_midpoint',
      chapter: 5,
      chapterTitle: 'Két sắt trống và kho báu giả',
      location: 'Thư phòng tầng 2 · Trước két sắt âm tường',
      paragraphs: [
        'Cả năm vị khách đứng vây quanh bức tường phía sau bàn làm việc trong sự im lặng ngột ngạt đến mức nghe rõ từng giọt mưa rơi từ mái ngói cổ. Ngón tay Vũ Hoàng Nam hơi run khi xoay vòng mã số bằng thép lạnh: ba vòng phải, hai vòng trái, một vòng phải. Tiếng chốt thép bên trong nảy *cạch* nặng nề. Khi cánh cửa sắt dày cả tấc từ từ mở ra, một tiếng hít khí lạnh đồng loạt vang lên trong căn phòng.',
        'Chiếc két sắt lớn gần như trống rỗng! Toàn bộ sổ đỏ khu biệt thự, bộ ấn triện ngọc triều Nguyễn và tập hợp đồng ủy thác bảo tàng mà ông Khánh vẫn cất giữ cẩn thận nhất đã không cánh mà bay. Kẻ nào đó đã biết chính xác mật mã, mở két vơ vét vội vàng trong bóng tối — nhưng vì quá gấp gáp, hắn đã bỏ sót hai tập hồ sơ mỏng nằm kẹt dưới tấm lót nỉ xanh ở ngăn đáy cùng.',
        'Bạn đeo găng tay rút hai tập giấy ra đặt lên mặt bàn gỗ dưới ánh đèn pin sáng trắng. Tập thứ nhất là bản báo cáo giám định khoa học từ Viện Bảo tồn Di sản mới đóng dấu khẩn vào chiều hôm qua, trên trang bìa in đậm dòng kết luận đỏ chói như vết máu: “KẾT QUẢ QUANG PHỔ & ĐỒNG VỊ: 80% BỘ SƯU TẬP CỔ VẬT TRIỀU NGUYỄN TẠI BIỆT THỰ HỌ VŨ ĐÃ BỊ ĐÁNH TRÁO THÀNH ĐỒ PHỤC CHẾ SIÊU TINH VI TRONG VÒNG 5 NĂM QUA.” Tập thứ hai là ba tờ biên nhận chuyển khoản mờ nhòe mang chữ ký của Vũ Hoàng Nam — kèm con dấu mực son đặc trưng của xưởng phục chế tranh cổ thuộc về Vũ Minh Châu!',
        '“Trời đất ơi…” Minh Châu lùi lại một bước, lưng đập vào giá sách, gương mặt cắt không còn giọt máu. “Cháu… cháu không lấy trộm cổ vật! Cháu chỉ…” Vũ Hoàng Nam lập tức cắt ngang, gân cổ nổi xanh, chỉ thẳng tay sang phía Luật sư Trịnh Quang Toàn: “Đừng có diễn kịch nữa! Đúng là tôi từng túng tiền cờ bạc nên nghe lời lão Trịnh đưa mã phòng trưng bày, nhưng kẻ có đường dây tuồn đồ thật qua hải quan sang Hồng Kông và Singapore suốt năm năm qua chính là lão luật sư đạo mạo kia kìa!”',
        'Luật sư Trịnh giật nảy người, hai má đỏ bừng vì giận dữ lẫn hoảng hốt: “Cậu Nam ăn nói cẩn thận kẻo mang tội vu khống! Chính cậu là người duy nhất ngoài ông Khánh biết mật mã chiếc két này, và chính xưởng vẽ của cô Minh Châu lại đóng dấu trên hóa đơn phục chế kia!” Giữa màn đấu tố hỗn loạn như chảo dầu sôi, ánh mắt sắc lạnh của bạn lại dừng ở một chi tiết nhỏ: tại sao kẻ trộm đã mở được két, lấy sạch sổ đỏ và ấn triện, lại bỏ sót đúng tờ biên nhận buộc tội Minh Châu và Hoàng Nam? Bạn lập tức quyết định phải lên khám xét xưởng vẽ tầng hai của cô cháu gái ngay trước khi có ai kịp phi tang dấu vết.',
      ],
      briefParagraphs: [
        'Khi Vũ Hoàng Nam mở két sắt âm tường, toàn bộ sổ đỏ và ấn triện thật đã biến mất. Dưới đáy ngăn chỉ sót lại bản giám định chấn động: 80% cổ vật triều Nguyễn trong biệt thự đã bị tráo thành đồ phục chế tinh vi, kèm biên nhận mang chữ ký Hoàng Nam và con dấu xưởng vẽ Minh Châu.',
        'Hoàng Nam lập tức tố ngược Luật sư Trịnh là đầu mối tuồn cổ vật thật ra nước ngoài suốt 5 năm. Trước khi kết tội ai, bạn quyết định lên khám xét ngay xưởng vẽ tầng hai của Minh Châu.',
      ],
      choices: [
        {
          id: 'ch5_c1_studio',
          text: 'Đi thẳng vào xưởng vẽ tầng hai của Minh Châu kiểm tra toàn bộ hóa chất, dây treo khung tranh và những bức phục chế đang vẽ dở',
          nextNodeId: 'ch6_studio_search',
          isPenaltyTrap: true,
          effects: { evidence: 4, deduction: -18, credibility: -6 },
        },
        {
          id: 'ch5_c2_balcony',
          text: 'Ra kiểm tra ban công mưa nối liền giữa xưởng vẽ và thư phòng trước rồi mới bước vào xưởng vẽ qua cửa chớp để không bỏ sót dấu vết ngoài trời',
          nextNodeId: 'ch6_balcony_footprints',
          highlight: true,
          effects: { deduction: 5, evidence: 4, credibility: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['xuong ve', 'minh chau', 'phong ve', 'hoa chat'],
          response:
            'Bạn gạt màn cãi vã sang một bên, bước nhanh về phía cuối hành lang tầng hai nơi mùi dầu thông đặc trưng tỏa ra từ xưởng vẽ của Minh Châu.',
          targetNodeId: 'ch6_studio_search',
          effects: { evidence: 6, deduction: 4 },
        },
        {
          keywords: ['ban cong', 'dau chan', 'mua', 'cua chop'],
          response:
            'Bạn khoác áo măng-tô bước ra lan can đá ướt sũng để kiểm chứng lời khai của Bác sĩ Lan Anh trước khi tiếp cận xưởng vẽ.',
          targetNodeId: 'ch6_balcony_footprints',
          effects: { deduction: 5, evidence: 5, credibility: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_studio_search',
    },

    // ==================== CHƯƠNG 6 (2 NHÁNH) ====================
    ch6_studio_search: {
      id: 'ch6_studio_search',
      chapter: 6,
      chapterTitle: 'Xưởng vẽ mùi dầu thông',
      location: 'Xưởng vẽ tầng 2 · Cuối hành lang Tây',
      paragraphs: [
        'Cánh cửa xưởng vẽ vừa mở, mùi dầu thông, sơn ta và keo da trâu lập tức ập vào mũi bạn. Giữa căn phòng trần cao ngập đầy khung toan cũ, dưới ánh đèn pin quét ngang, một bức tranh lụa phục chế cổ vẫn đang vẽ dở trên giá gỗ — từng nét bút tinh tế và lớp màu giả thời gian sống động đến mức ngay cả chuyên gia bảo tàng cũng khó lòng phân biệt bằng mắt thường. Nhưng điều khiến tim bạn chùng xuống nằm gọn trên chiếc bàn kỹ thuật sát cửa sổ.',
        'Ngay cạnh bộ cọ lông chồn là một cuộn dây cước trong suốt dùng để căng khung tranh nặng: bạn lấy thước kẹp đo nhanh — đường kính 0,45 milimet, trùng khớp tuyệt đối từng phần trăm với đoạn dây cước cháy sém bạn vừa thu trong lò sưởi thư phòng! Kế bên, trong hộp gỗ đựng hóa chất xử lý màu giả cổ, có một lọ bột xanh Phổ và một lọ thủy tinh nhỏ dán nhãn cảnh báo: “Muối Kali Xyanua — Dùng tẩy rửa và mạ đồng cổ”. Nắp lọ vặn lệch nửa vòng ren, và lớp bụi mịn quanh miệng lọ có vết quẹt mới tinh của găng tay vải!',
        '“Chẳng lẽ… thực sự là Minh Châu?” bạn nheo mắt. Mọi bằng chứng vật lý hiện tại đều chỉ thẳng vào cô gái trẻ: dây cước, chất độc mùi hạnh nhân đắng, con dấu xưởng vẽ và động cơ bị bại lộ đường dây làm giả. Nhưng trực giác pháp chứng sắc bén bỗng réo lên một hồi chuông cảnh báo: tại sao một hung thủ đủ thông minh để dựng cơ cấu hẹn giờ 35 phút lại để lộ nguyên cuộn dây cước và lọ xyanua ngay giữa bàn như mời người đến bắt?',
        'Bạn vòng ra phía sau giá vẽ, ánh đèn pin lướt qua một góc giấy trắng thò ra sau lớp nẹp gỗ của tấm toan lớn. Bạn khẽ rút ra một phong bì đã mở, bên trong là bức thư viết bằng nét bút máy run rẩy nhưng dứt khoát của chính ông Vũ Gia Khánh, ghi ngày hôm qua: “Châu thương yêu, ông đã biết tất cả. Ông biết con bị chú Nam và ông Trịnh đem khoản viện phí hóa trị của mẹ con ra uy hiếp để ép phục chế đồ giả. Con đừng sợ. Đêm nay sau khi công bố bản di chúc mới, ông sẽ tự đứng ra chịu toàn bộ trách nhiệm pháp lý với Hội đồng Di sản và thu xếp đưa hai mẹ con con sang Pháp chữa bệnh.”',
        'Bạn hít một hơi sâu, hai đồng tử giãn ra vì bừng tỉnh. Minh Châu tuyệt đối KHÔNG có động cơ giết ông Khánh — ngược lại, ông nội là chiếc phao cứu sinh duy nhất của hai mẹ con cô! Kẻ đã lẻn vào xưởng vẽ này, lấy trộm dây cước lẫn muối xyanua, cố ý vặn lệch nắp lọ để dẫn mũi dùi điều tra về phía cô gái yếu thế nhất nhà, chính là hung thủ thực sự đang muốn mượn dao giết người. Bạn cẩn thận cất bức thư vào túi áo trong cùng túi vật chứng — đúng lúc hành lang ngoài kia bỗng vang lên một tiếng nổ trầm đục từ tầng hầm!',
      ],
      briefParagraphs: [
        'Trong xưởng vẽ Minh Châu, bạn tìm thấy cuộn dây cước đúng cỡ 0,45mm và lọ muối xyanua phục chế đồng cổ với nắp bị ai đó mở vội. Mọi thứ tưởng như buộc tội Minh Châu — cho tới khi bạn tìm thấy bức thư ông Khánh giấu sau tấm toan.',
        'Lá thư chứng minh Minh Châu bị Hoàng Nam và Luật sư Trịnh ép làm đồ giả vì viện phí của mẹ, và ông Khánh định bảo vệ hai mẹ con cô trong đêm nay. Minh Châu bị gài bẫy! Đúng lúc ấy, một tiếng nổ trầm vang lên từ hầm máy phát điện.',
      ],
      choices: [
        {
          id: 'ch6a_blackout_hall',
          text: 'Ôm chặt túi vật chứng và bức thư lao ra hành lang gác xép tầng hai xem chuyện gì vừa xảy ra với hệ thống điện',
          nextNodeId: 'ch7_blackout_ambush',
          isPenaltyTrap: true,
          effects: { evidence: 4, deduction: -18 },
        },
        {
          id: 'ch6a_attic_route',
          text: 'Tắt đèn pin trước khi mở cửa, nép sát vách gỗ hành lang áp mái để đề phòng kẻ nào đó vừa cố tình cắt điện nhằm phục kích bạn',
          nextNodeId: 'ch7_attic_stalker',
          highlight: true,
          effects: { deduction: 5, evidence: 4, credibility: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_blackout_ambush',
    },

    ch6_balcony_footprints: {
      id: 'ch6_balcony_footprints',
      chapter: 6,
      chapterTitle: 'Bóng người trên ban công ướt',
      location: 'Ban công đá tầng 2 & Xưởng vẽ Minh Châu',
      paragraphs: [
        'Mưa tạt ngang rát mặt ngay khi bạn đẩy hé cánh cửa chớp bước ra ban công đá hẹp nối giữa thư phòng và xưởng vẽ. Lan can sắt uốn hoa văn kiểu Pháp trơn bóng nước mưa. Bạn cúi thấp người lia đèn pin sát mặt gạch bông ướt: mưa lớn đã rửa trôi gần hết vết bùn, nhưng ngay dưới gờ mái hiên khuất gió cạnh cửa sổ xưởng vẽ vẫn còn in lờ mờ nửa dấu đế giày da cứng — chiều rộng phần mũi lớn hơn hẳn cỡ chân phụ nữ, ước chừng giày tây nam cỡ 41 trở lên!',
        'Vướng trên đầu mũi sắt nhọn của lan can là một mẩu chỉ lụa sẫm màu rất nhỏ không khớp với chiếc áo len xám của Minh Châu. Bạn thu giữ mẩu chỉ rồi đẩy cửa chớp khép hờ bước vào trong xưởng vẽ nồng mùi dầu thông. Dưới ánh đèn pin, chiếc bàn kỹ thuật hiện ra như một cái bẫy được bày sẵn: cuộn dây cước câu cá cỡ 0,45 milimet nằm chỏng chơ cạnh lọ hóa chất muối xyanua dùng tẩy đồng giả cổ, nắp lọ còn dính vết xoay vội bằng găng tay.',
        '“Một cái bẫy đổ tội quá lộ liễu,” bạn nhíu mày, lật kiểm tra phía sau tấm toan vẽ dở trên giá gỗ. Ngay lập tức, một phong bì kẹp sau khung gỗ trượt xuống tay bạn. Đó là bức thư viết tay của ông Vũ Gia Khánh ghi ngày hôm qua, nét mực hơi nhòe nước mắt người đọc: ông biết Minh Châu bị Vũ Hoàng Nam và Luật sư Trịnh đem tiền điều trị ung thư của mẹ cô ra uy hiếp để làm đồ phục chế, và ngay tối nay sau khi đọc di chúc, ông sẽ tự gánh trách nhiệm để bảo vệ cô và đưa hai mẹ con ra nước ngoài.',
        'Mảnh ghép đạo đức và tâm lý lập tức đảo ngược hoàn toàn! Bóng người Bác sĩ Lan Anh nhìn thấy trên ban công lúc 22 giờ 42 — nếu thực sự có thật — không phải Minh Châu, mà là một gã đàn ông đi giày tây đã lẻn từ lối ban công vào xưởng vẽ lấy đồ nghề hoặc đặt lại vật chứng đổ tội cho cô gái trẻ!',
        'Bạn vừa kịp nhét bức thư vô giá vào túi mẫu vật bên hông thì *BỤP!* — một tiếng chập điện trầm đục dội lên từ tầng hầm. Toàn bộ bóng đèn vàng vọt khắp căn biệt thự phụt tắt trong nháy mắt, nhấn chìm tầng hai vào bóng tối đen kịt chỉ còn tiếng sấm gầm rú ngoài khung cửa.',
      ],
      briefParagraphs: [
        'Trên ban công khuất mưa nối xưởng vẽ, bạn phát hiện nửa dấu giày tây nam (không phải chân Minh Châu) và mẩu chỉ tối màu. Bên trong xưởng vẽ có dây cước và lọ xyanua bị ai đó lục vội, nhưng sau tấm toan lại giấu bức thư ông Khánh hứa bảo vệ Minh Châu.',
        'Rõ ràng hung thủ đã mượn đồ xưởng vẽ để gài bẫy cô gái trẻ. Ngay lúc bạn cất bức thư, một tiếng nổ từ tầng hầm cắt phụt toàn bộ điện dự phòng của biệt thự.',
      ],
      choices: [
        {
          id: 'ch6b_blackout_hall',
          text: 'Bật đèn pin cầm tay tiến nhanh ra hành lang gác xép tầng hai để giữ hiện trường trước khi ai đó lợi dụng bóng tối',
          nextNodeId: 'ch7_blackout_ambush',
          isPenaltyTrap: true,
          effects: { evidence: 4, deduction: -18 },
        },
        {
          id: 'ch6b_attic_route',
          text: 'Giữ nguyên trạng thái tắt đèn, lắng nghe tiếng gỗ sàn kẽo kẹt ngoài hành lang áp mái — bản năng mách bảo bạn chính là mục tiêu lúc này',
          nextNodeId: 'ch7_attic_stalker',
          highlight: true,
          effects: { deduction: 5, evidence: 4, credibility: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_attic_stalker',
    },

    // ==================== CHƯƠNG 7 (2 NHÁNH) ====================
    ch7_blackout_ambush: {
      id: 'ch7_blackout_ambush',
      chapter: 7,
      chapterTitle: 'Bóng đen trong hành lang mất điện',
      location: 'Hành lang gác xép tầng 2 · Bóng tối đặc quánh',
      paragraphs: [
        'Bóng tối đặc quánh như mực tàu nuốt trọn lấy hành lang gỗ lim dài hun hút. Chiếc đèn pin đồng trong tay bạn trở thành nguồn sáng duy nhất, rọi một vệt tròn rung nhẹ lên dãy cửa gỗ sơn xanh đóng im ỉm. Không khí bỗng lạnh toát và tĩnh lặng đến rợn người — đến cả tiếng xì xào từ tầng một cũng bặt hẳn, chỉ còn tiếng mưa quất mái tôn và tiếng đồng hồ quả lắc cổ dưới đại sảnh gõ nhịp đều đặn như đếm ngược.',
        'Bạn mới đi ngang khúc ngoặt dẫn tới khoang tủ chén cổ thì một luồng gió lạnh vút mạnh từ góc khuất sau bức bình phong gỗ! Không kịp suy nghĩ, phản xạ võ thuật tự vệ học ở học viện cảnh sát khiến bạn cúi rạp người sang phải. Một thanh cời lửa bằng sắt nặng vung sượt qua vai áo măng-tô, đập chan chát vào lan can gỗ tóe ra tia lửa nhỏ!',
        '“Bỏ cái túi đó xuống!” — kẻ tấn công không hề lên tiếng, chỉ phát ra hơi thở dốc nghẹt sau chiếc khăn tối màu quấn kín mặt, một tay vồ thẳng vào chiếc túi vật chứng bạn đang ôm chặt trước ngực. Trong khoảnh khắc giằng co ác liệt, một tia chớp sáng lòa ngoài cửa sổ hành lang rọi rõ bóng dáng kẻ phục kích: chiều cao trung bình của đàn ông trung niên, áo mưa sẫm màu trùm kín vai, cổ tay đeo chiếc đồng hồ dây da dày. Bạn vặn mạnh cổ tay đối phương, móc ngón tay giật rách một mảng tay áo khoác và ngửi thấy thoang thoảng mùi nước hoa gỗ tuyết tùng pha mùi mực máy nồng nhẹ!',
        'Kẻ bịt mặt khẽ rên một tiếng nghẹn khi khuỷu tay va trúng khung cửa, lập tức buông túi vật chứng rồi lao vụt về phía chiếc tủ chén cổ cuối hành lang. Chỉ ba giây sau, tiếng bước chân hối hả của hắn đột ngột im bặt — dù cầu thang chính vẫn ở ngay trước mặt bạn! Đúng lúc ấy, ánh đèn dầu chập chờn cùng giọng hô hốt hoảng của quản gia Bảy vang lên từ chân cầu thang: “Cô Khuê! Có chuyện gì trên đó thế? Ai vừa rút cầu chì máy phát dưới hầm!”',
        'Bạn thở dốc, soi đèn pin xuống tay mình: giữa các ngón tay vẫn còn nắm chặt một mẩu vải lót áo vest màu xanh đen xé rách, còn trên nền gạch bông cạnh chân tủ chén gỗ cổ có một vệt bụi vôi mới rơi xuống. Hung thủ vừa bỏ chạy bằng một lối ẩn ngay sau chiếc tủ chén kia — và quản gia già ông Bảy chắc chắn biết bí mật của ngôi nhà này.',
      ],
      briefParagraphs: [
        'Giữa hành lang tầng hai tối đen sau khi máy phát điện bị cắt, một bóng đàn ông bịt mặt vung thanh cời lửa tấn công bạn nhằm cướp túi vật chứng.',
        'Bạn né đòn, giật rách được mẩu vải lót áo vest xanh đen và ngửi thấy mùi gỗ tuyết tùng lẫn mực máy trước khi kẻ đó biến mất kỳ lạ ngay gần chiếc tủ chén cổ cuối hành lang. Quản gia Bảy cầm đèn dầu chạy tới.',
      ],
      choices: [
        {
          id: 'ch7a_ask_butler_secret',
          text: 'Cho ông Bảy xem vệt bụi vôi cạnh tủ chén cổ và đề nghị ông mở lối đi bí mật mà kẻ tấn công vừa chui qua',
          nextNodeId: 'ch8_chimney_passage',
          highlight: true,
          effects: { evidence: 5, credibility: 4, deduction: 1 },
        },
        {
          id: 'ch7a_check_servant_stairs',
          text: 'Cùng ông Bảy vòng nhanh xuống cầu thang hầu kiểm tra dấu chân và xem kẻ tấn công đã trốn ra phòng nào ở tầng một',
          nextNodeId: 'ch8_servant_stairs',
          effects: { deduction: 4, evidence: 3, credibility: 1 },
        },
      ],
      customReactions: [
        {
          keywords: ['tu chen', 'ong bay', 'loi bi mat', 'ong khoi'],
          response:
            'Ánh mắt bạn khóa chặt vào khe hở mờ bụi sau chiếc tủ chén cổ — quản gia Bảy chợt tái mặt nhận ra bạn đã phát hiện bí mật kiến trúc năm 1936.',
          targetNodeId: 'ch8_chimney_passage',
          effects: { evidence: 6, credibility: 5, deduction: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_chimney_passage',
    },

    ch7_attic_stalker: {
      id: 'ch7_attic_stalker',
      chapter: 7,
      chapterTitle: 'Cú đánh hụt giữa đêm cúp điện',
      location: 'Hành lang áp mái tầng 2 · Gần tủ chén cổ',
      paragraphs: [
        'Quyết định không bật đèn pin lập tức đã cứu bạn một bàn thua trông thấy. Nép sát vào hốc cột gỗ tối đen của hành lang tầng hai, bạn điều hòa hơi thở thật nhẹ và lắng tai nghe trong tiếng mưa bão. Từ phía sau góc cua cầu thang phụ vang lên tiếng ván gỗ lim kẽo kẹt rất chậm — một người đang mò mẫm tiến thẳng về phía cửa xưởng vẽ Minh Châu, bàn tay kéo lê một vật kim loại nặng chạm nhẹ vào tường.',
        'Kẻ thủ ác biết bạn đã tìm ra lá thư của ông Khánh hoặc những vật chứng trong xưởng vẽ! Bạn khẽ tháo chiếc bật lửa kim loại trong túi ném nhẹ về phía góc hành lang đối diện. Tiếng *keng* vang lên giữa bóng tối; lập tức, một bóng người khoác áo choàng đen lao vọt tới hốc tối nơi phát ra tiếng động, vung mạnh chiếc ống đồng đập xuống khoảng không!',
        '“Đứng im!” bạn bật đèn pin chói lòa rọi thẳng vào mặt kẻ phục kích. Kẻ bịt mặt lấy tay che mắt, gầm nhẹ trong cổ họng rồi xoay người húc thẳng vào vai bạn hòng giật chiếc túi vật chứng. Trong hai giây va chạm sát sạt, bạn cảm nhận rõ tầm vóc rắn chắc của một người đàn ông tầm năm mươi tuổi, hơi thở có mùi bạc hà nồng lẫn hương mực viết máy cũ. Móng tay bạn sượt qua cổ tay áo đối phương, làm đứt phăng một chiếc cúc nhỏ rơi lăn xuống sàn gỗ trước khi hắn vùng thoát, lao biến vào khoảng tối sau chiếc tủ chén lớn cuối hành lang!',
        'Tiếng bước chân dồn dập chợt đứt quãng kỳ lạ dù không hề có tiếng cửa phòng nào đóng lại. Ngay sau đó, ánh đèn dầu của quản gia Bảy cùng giọng gọi lo lắng của Bác sĩ Lan Anh vang lên từ chiếu nghỉ tầng dưới: “Cô Khuê ơi! Ai vừa ngắt cầu dao máy phát điện dưới hầm thế này?”',
        'Bạn cúi xuống nhặt mẩu vải lót áo vest sẫm màu vướng cạnh chân tủ chén cổ và thấy rõ một dấu giày dính bùn vườn mới in ngang khe ván sàn dẫn thẳng vào mặt sau chiếc tủ gỗ. Bờ vai trái hơi nhói đau vì cú va chạm, nhưng đôi mắt bạn sáng rực: kẻ tấn công vừa tự để lộ lối đi bí mật mà hắn đã dùng để thoát khỏi tầng hai vào lúc 22 giờ 43!',
      ],
      briefParagraphs: [
        'Bằng mưu kế đánh lạc hướng trong bóng tối, bạn tránh được đòn phục kích của kẻ bịt mặt định cướp túi vật chứng và nhận ra vóc dáng đàn ông trung niên kèm mùi bạc hà lẫn mực bút máy.',
        'Kẻ đó vùng chạy rồi biến mất không dấu vết ngay phía sau chiếc tủ chén cổ cuối hành lang, để lại dấu giày bùn và mẩu vải vest sẫm màu trước khi ông Bảy mang đèn dầu lên.',
      ],
      choices: [
        {
          id: 'ch7b_ask_butler_secret',
          text: 'Giữ riêng quản gia Bảy lại hành lang, chỉ vào dấu giày biến mất sau tủ chén và yêu cầu ông mở lối mật kiến trúc Pháp',
          nextNodeId: 'ch8_chimney_passage',
          highlight: true,
          effects: { evidence: 5, deduction: 3, credibility: 1 },
        },
        {
          id: 'ch7b_servant_stairs',
          text: 'Nhờ ông Bảy dẫn thẳng theo lối cầu thang hầu kết nối khoang kỹ thuật để đón lõng và thu thập vật chứng còn sót lại',
          nextNodeId: 'ch8_servant_stairs',
          effects: { evidence: 3, credibility: 4, deduction: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_chimney_passage',
    },

    // ==================== CHƯƠNG 8 (2 NHÁNH) ====================
    ch8_chimney_passage: {
      id: 'ch8_chimney_passage',
      chapter: 8,
      chapterTitle: 'Lối bảo trì ống khói năm 1936',
      location: 'Khoang kỹ thuật sau tủ chén · Tầng 2',
      paragraphs: [
        'Nhìn vệt bụi vôi mới rơi cạnh chân tủ chén gỗ gụ và ánh mắt kiên quyết của bạn, quản gia già ông Bảy thở dài một hơi thật nặng, đôi vai gầy trĩu xuống như vừa gánh cả bốn mươi năm bí mật của gia tộc họ Vũ. Ông đặt cây đèn dầu xuống sàn, thò tay vào ngăn kéo thứ ba của chiếc tủ chén nhấn mạnh vào chiếc chốt đồng ẩn dưới tấm gỗ đáy. Một tiếng *khịch* trầm vang lên — toàn bộ tấm hậu tủ xoay ngang sang một bên, mở ra một lối đi hẹp tối om ngập mùi vôi cũ và bồ hóng.',
        '“Lối bảo trì ống khói và hệ thống sưởi do kiến trúc sư người Pháp thiết kế năm 1936 đó cô Khuê,” ông Bảy thì thầm, giọng khàn đục đầy tự trách. “Nó chạy men sau lò sưởi thư phòng rồi đổ thẳng xuống kho bếp tầng một. Trong nhà này chỉ có ông chủ, tôi và… những người từng xem bản vẽ cải tạo biệt thự hồi mười năm trước mới biết lối này.”',
        'Bạn rọi đèn pin tiến sâu vào khoang gạch hẹp chỉ vừa một người nghiêng vai đi qua. Lớp bụi dày đóng hàng thập kỷ trên các bậc gỗ nay hằn rõ một chuỗi dấu giày tây nam đế cứng in ngược xuôi — bạn rút thước dây đo nhanh: chiều dài đế đúng 26,5 phân, tương đương cỡ giày 41 (nhỏ hơn rõ rệt đôi giày cỡ 43 của Vũ Hoàng Nam!). Dọc mép bậc gỗ sát vách lò sưởi còn rơi vãi vài hạt thuốc pháo đen và hai mảnh giấy bọc pháo đỏ giống hệt tang vật bạn thu được trong thư phòng!',
        '“Khoan đã, cô Khuê…” ông Bảy chợt run tay rút từ túi áo bà ba ra một vật kim loại nhỏ lấp lánh dưới ánh đèn. “Lúc 22 giờ 45 đêm nay, khi đi ngang chân cầu thang bếp, tôi nghe tiếng bước chân rất vội đổ từ lối ống khói này xuống. Tôi cứ ngỡ cậu Nam lên kiểm tra mái dột nên không dám lên tiếng; sau đó mở cửa kho bếp thì nhặt được thứ này rơi ngay bậc cuối cùng. Tôi sợ dính líu tới cậu chủ nên giấu đi, nhưng thấy cô vừa suýt mất mạng trên hành lang…”',
        'Bạn đón lấy vật chứng trong tay ông Bảy bằng nhíp pháp chứng và giơ sát nguồn sáng. Đó là một chiếc khuy măng-sét bằng bạc đúc thủ công tinh xảo, mặt trước khảm đá mã não đen, còn mặt sau khắc chìm ba chữ cái lồng nhau theo lối cổ điển: **T.Q.T** — Trịnh Quang Toàn! Mọi mảnh ghép về kẻ trực tiếp dàn dựng căn phòng kín vừa khóa chặt như gọng kìm thép.',
      ],
      briefParagraphs: [
        'Quản gia Bảy mở cánh cửa bí mật sau tủ chén cổ: lối bảo trì ống khói xây năm 1936 chạy sát sau lò sưởi thư phòng thẳng xuống kho bếp tầng một.',
        'Trong khoang bụi hằn rõ dấu giày tây cỡ 41 (nhỏ hơn cỡ chân Hoàng Nam), mảnh vụn pháo nổ và chiếc khuy măng-sét bạc ông Bảy nhặt được lúc 22:45 khắc chữ T.Q.T — Trịnh Quang Toàn!',
      ],
      choices: [
        {
          id: 'ch8a_confront_lawyer',
          text: 'Cất chiếc khuy măng-sét bạc T.Q.T làm đòn đánh trực diện, lập tức xuống thư viện tầng một ép Luật sư Trịnh mở chiếc cặp da đen',
          nextNodeId: 'ch9_lawyer_briefcase_twist',
          isPenaltyTrap: true,
          effects: { evidence: 5, credibility: -20 },
        },
        {
          id: 'ch8a_thank_butler',
          text: 'Chụp ảnh hiện trường dấu giày cỡ 41, dặn ông Bảy giữ kín lối mật rồi xuống thư viện bất ngờ kiểm tra chiếc cặp da và đôi bàn tay của Luật sư Trịnh',
          nextNodeId: 'ch9_lawyer_briefcase_twist',
          highlight: true,
          effects: { evidence: 4, credibility: 5, deduction: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_lawyer_briefcase_twist',
    },

    ch8_servant_stairs: {
      id: 'ch8_servant_stairs',
      chapter: 8,
      chapterTitle: 'Dấu giày tây cỡ 41',
      location: 'Cầu thang hầu & Kho bếp tầng 1',
      paragraphs: [
        'Bạn theo quản gia Bảy rẽ xuống cầu thang gỗ hẹp dành cho người hầu nối liền gác xép với kho bếp tầng một. Dưới ánh đèn dầu vàng nhạt, tường vôi ẩm mốc hiện lên những vết xước mới tinh như vừa có người lách vội qua trong bóng tối. Khi mở cánh cửa gỗ âm tường nằm sau kệ gia vị ở kho bếp, một hành lang bảo trì ống khói xây từ năm 1936 hiện ra, chạy thẳng đứng sát phía sau lò sưởi thư phòng tầng hai!',
        '“Lúc 22 giờ 45, tôi nghe tiếng bước chân dồn dập trong vách tường này,” ông Bảy cúi đầu, giọng run rẩy vì hối hận. “Tôi tưởng cậu Hoàng Nam lên kiểm tra mái ngói dột giữa cơn bão nên không hỏi. Chỉ tới khi tôi thấy một vật sáng lấp lánh rơi trên nền gạch kho bếp…” Ông lão lấy từ túi áo ra một chiếc khuy măng-sét bạc khảm đá đen trao cho bạn.',
        'Bạn soi chiếc khuy măng-sét dưới kính lúp bỏ túi: mặt sau khắc rõ nét ba chữ cái lồng nhau **T.Q.T** — tên viết tắt của Luật sư Trịnh Quang Toàn! Bước lên mấy bậc gỗ đầu tiên của khoang bảo trì ống khói, bạn ghi nhận ngay ba chi tiết đắt giá: chuỗi dấu giày tây da cứng cỡ 41 còn dính đất vườn (Hoàng Nam mang giày cỡ 43, còn phụ nữ không thể để lại dấu đế to như vậy), vài mảnh giấy vỏ pháo công nghiệp cháy dở, và một vệt sáp nến đỏ tía quẹt vào thanh vịn gỗ.',
        '“Thế là rõ rồi,” bạn khẽ siết nắm tay. “Lúc 22 giờ 43, sau khi kéo sập chốt đồng thư phòng bằng dây cước và rửa vội vết thuốc súng ở bồn rửa hành lang, hung thủ đã chui qua cửa tủ chén vào lối ống khói năm 1936 này để xuống tầng một đúng lúc 22 giờ 46 — hoàn toàn không đụng mặt ai ở cầu thang chính! Và vừa nãy, khi bị tôi phản đòn trong đêm mất điện, hắn lại dùng chính lối này để tẩu thoát!”',
        'Đèn dự phòng chợt sáng bừng trở lại sau khi ông Bảy gạt lại cầu dao phụ dưới bếp. Không để kẻ thủ ác có thêm một giây nào tẩu tán tang vật, bạn cầm chặt chiếc khuy măng-sét bạc bước thẳng về phía thư viện tầng một — nơi Luật sư Trịnh Quang Toàn đang ngồi im lặng bên chiếc cặp da đen khóa số.',
      ],
      briefParagraphs: [
        'Theo cầu thang hầu xuống kho bếp, bạn cùng ông Bảy mở khoang bảo trì ống khói năm 1936 chạy sát sau lò sưởi thư phòng. Tại đây lưu lại dấu giày tây cỡ 41, vệt sáp đỏ, mảnh pháo nổ và chiếc khuy măng-sét bạc khắc T.Q.T.',
        'Chuỗi thời gian 22:43–22:46 hoàn toàn sáng tỏ. Điện dự phòng vừa có lại, bạn tiến thẳng vào thư viện tầng một để đối chất Luật sư Trịnh Quang Toàn.',
      ],
      choices: [
        {
          id: 'ch8b_confront_lawyer',
          text: 'Bước thẳng vào thư viện, đặt chiếc khuy măng-sét bạc lên bàn và yêu cầu Luật sư Trịnh mở ngay chiếc cặp da đen trước mặt mọi người',
          nextNodeId: 'ch9_lawyer_briefcase_twist',
          isPenaltyTrap: true,
          effects: { evidence: 5, credibility: -20 },
        },
        {
          id: 'ch8b_subtle_trap',
          text: 'Chưa vội tung chiếc khuy măng-sét, nhẹ nhàng yêu cầu Luật sư Trịnh trình bản di chúc trong cặp da để quan sát bàn tay và cây bút của lão',
          nextNodeId: 'ch9_lawyer_briefcase_twist',
          highlight: true,
          effects: { deduction: 4, credibility: 4, evidence: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_lawyer_briefcase_twist',
    },

    // ==================== CHƯƠNG 9 (ACT II TWIST) ====================
    ch9_lawyer_briefcase_twist: {
      id: 'ch9_lawyer_briefcase_twist',
      chapter: 9,
      chapterTitle: 'Chiếc cặp da và vết cứa dây cước',
      location: 'Thư viện tầng 1 · Đêm bão đỉnh điểm',
      paragraphs: [
        'Cả năm vị khách lại một lần nữa có mặt trong thư viện tầng một nồng mùi sách cổ khi điện dự phòng vừa khôi phục. Luật sư Trịnh Quang Toàn ngồi trên chiếc ghế bành da, áo vest vẫn cài cúc ngay ngắn nhưng cổ tay áo sơ mi trắng bên trái lại buông thõng kỳ lạ vì mất một bên khuy măng-sét. Khi bạn yêu cầu lão mở ngay chiếc cặp da đen trước mặt nhân chứng, gân xanh trên thái dương vị luật sư già giật nhẹ.',
        '“Cô Khuê, nguyên tắc bảo mật thân chủ không cho phép tôi tùy tiện…” Lão chưa kịp dứt câu, bạn đã đặt nhẹ chiếc khuy măng-sét bạc khắc chữ T.Q.T cùng mẩu vải lót vest xanh đen xuống mặt bàn gỗ lim đánh *cách* một tiếng sắc lạnh. Sắc mặt Luật sư Trịnh trắng bệch trong tích tắc. Dưới ánh nhìn trừng trừng của Vũ Hoàng Nam và Minh Châu, đôi tay lão run lẩy bẩy bấm mã số mở nắp cặp da.',
        'Bản di chúc cuối cùng của ông Vũ Gia Khánh được rút ra giữa tiếng thở dốc của cả căn phòng. Đúng như lời đồn, ông Khánh đã gạch hoàn toàn tên Vũ Hoàng Nam khỏi danh sách thừa kế, quyết định hiến toàn bộ bộ sưu tập cổ vật thật còn lại cho Bảo tàng Lịch sử Quốc gia, trao quyền quản lý biệt thự và quỹ bảo trợ cho cháu gái Minh Châu — và ở điều khoản cuối cùng đóng dấu đỏ chói: “Yêu cầu cơ quan điều tra tiến hành kiểm toán độc lập toàn bộ giao dịch ủy thác xuất ngoại của Văn phòng Luật sư Trịnh Quang Toàn từ năm 2021 đến nay!”',
        'Nhưng thứ khiến ánh mắt điều tra viên của bạn khóa chặt hơn cả không phải tờ di chúc, mà là hai chi tiết vật lý tàn nhẫn ngay trên người gã luật sư: trên nắp chiếc bút máy vỏ bạc cài túi áo ngực của lão dính một vệt sáp nến đỏ tía — trùng màu tuyệt đối với sáp nến hẹn giờ trong lò sưởi! Và khi lão run tay khép cặp, đốt giữa ngón trỏ bàn tay phải lộ rõ một vết cứa ngang mảnh đỏ ửng, rỉ chút huyết tương khô — dấu vết kinh điển không thể ngụy tạo của việc dùng dây cước mảnh kéo mạnh chốt cửa đồng qua khe gỗ!',
        '“Ông nói dối về cuộc điện thoại nhiễu sóng lúc 22 giờ 35,” bạn cất giọng sắc như dao. Đúng khoảnh khắc căng thẳng nhất, Bác sĩ Lê Lan Anh — người từ nãy vẫn đứng im lặng bên kệ sách — bất ngờ lên tiếng, giọng êm dịu nhưng từng chữ rơi xuống lạnh như băng: “Thật ra… lúc 22 giờ 33 khi tôi rời khỏi thư phòng, tôi có thấy Luật sư Trịnh đi ngược cầu thang lên gõ cửa phòng ông Khánh để bàn về phụ lục di chúc. Tôi tưởng hai người trao đổi chuyện riêng nên không dám nhắc tới lúc đầu.” Một gợn lạnh bất chợt chạy dọc sống lưng bạn: nếu Lan Anh thấy Trịnh lên thư phòng lúc 22 giờ 33, tại sao suốt từ đầu đêm cô ta lại đánh lạc hướng bạn sang ban công Minh Châu, và chỉ tung cú đâm chí mạng này đúng lúc chiếc cặp da của Trịnh vừa bị lật tẩy?',
      ],
      briefParagraphs: [
        'Bị ép mở cặp da trước chiếc khuy măng-sét T.Q.T, Luật sư Trịnh để lộ bản di chúc mới: ông Khánh tước quyền Hoàng Nam, hiến cổ vật cho bảo tàng, bảo vệ Minh Châu và yêu cầu kiểm toán văn phòng luật sư Trịnh. Trên nắp bút máy của Trịnh dính sáp nến đỏ và ngón trỏ lão có vết cứa dây cước!',
        'Bác sĩ Lê Lan Anh bất ngờ lên tiếng xác nhận đã thấy Trịnh vào thư phòng lúc 22:33. Nhưng sự bình tĩnh quá mức và thời điểm tung lời khai chí mạng của nữ bác sĩ lại khiến bản năng bạn dấy lên một mối nghi ngờ lạnh gáy.',
      ],
      choices: [
        {
          id: 'ch9_c1_auction_ledger',
          text: 'Tạm giữ Luật sư Trịnh dưới sự giám sát của ông Bảy, nhưng bạn ở lại thư viện tầng một lục tìm hồ sơ các vụ đấu giá cổ vật cũ từ mười năm trước',
          nextNodeId: 'ch10_auction_ledger',
          highlight: true,
          effects: { deduction: 5, evidence: 3 },
        },
        {
          id: 'ch9_c2_doctor_past',
          text: 'Dò hỏi khéo quản gia Bảy về lý lịch mười năm trước của Bác sĩ Lê Lan Anh và lý do cô chọn gắn bó với biệt thự họ Vũ',
          nextNodeId: 'ch10_doctor_shadow',
          effects: { deduction: 3, credibility: 5, evidence: 1 },
        },
        {
          id: 'ch9_c3_briefcase_notes',
          text: 'Kiểm tra kỹ ngăn phụ trong cặp da của Luật sư Trịnh — tìm xem liệu lão có thực sự hành động một mình hay nhận chỉ dẫn từ ai khác',
          nextNodeId: 'ch10_lawyer_secret_call',
          effects: { evidence: 6, deduction: 2 },
        },
      ],
      customReactions: [
        {
          keywords: ['lan anh', 'bac si', 'qua khu', '10 nam', 'dau gia'],
          response:
            'Cảm giác bất an trước thái độ quá bình thản của Bác sĩ Lan Anh thôi thúc bạn lật lại lớp bụi quá khứ mười năm trước ngay trong thư viện này.',
          targetNodeId: 'ch10_auction_ledger',
          effects: { deduction: 6, evidence: 5 },
        },
        {
          keywords: ['cap da', 'so tay', 'dong pham', 'ghi chu'],
          response:
            'Bạn kiểm tra lại từng ngăn kéo nhỏ trong chiếc cặp da của Luật sư Trịnh — một vụ đầu độc chuẩn xác đến từng phút hiếm khi chỉ có một bộ óc đứng sau.',
          targetNodeId: 'ch10_lawyer_secret_call',
          effects: { evidence: 6, deduction: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_auction_ledger',
    },

    // ==================== CHƯƠNG 10 (3 NHÁNH) ====================
    ch10_auction_ledger: {
      id: 'ch10_auction_ledger',
      chapter: 10,
      chapterTitle: 'Cuốn sổ đấu giá mười năm trước',
      location: 'Thư viện tầng 1 · Ngăn tủ khóa cũ',
      paragraphs: [
        'Khi mọi người tạm tản ra phòng khách dưới sự canh chừng chặt chẽ của quản gia Bảy, bạn đóng hờ cánh cửa thư viện và tiến về phía dãy tủ gỗ đựng niên giám cổ vật của ông Vũ Gia Khánh. Điều khiến bạn bứt rứt mãi không yên là phản ứng của Bác sĩ Lê Lan Anh: một người thực sự bị sốc trước cái chết của ân nhân mười năm sẽ không bao giờ chờ đúng lúc Luật sư Trịnh lộ đuôi mới nhẹ nhàng thả ra một lời khai chuẩn xác tới từng phút như đang đẩy con cờ cuối cùng vào ô chiếu bí.',
        'Phía sau hàng sách “Gốm sứ Lý – Trần” bám bụi dày, tay bạn chạm phải gáy da sờn cũ của một cuốn sổ ghi chép riêng có khắc năm “2016”. Bạn lật nhanh từng trang giấy ố vàng: đó là hồ sơ chi tiết về một phiên đấu giá cổ vật tư nhân đình đám tại Sài Gòn đúng mười năm trước. Kẹp giữa trang cuối là một mẩu báo cắt đã ngả màu nâu, hàng tít in đậm khiến không khí quanh bạn như đông cứng lại: “NHÀ SƯU TẦM LÊ VĂN TÙNG PHÁ SẢN VÀ TỰ SÁT SAU BÊ BỐI LÔ GỐM CỔ GIẢ TRỊ GIÁ 40 TỶ ĐỒNG.”',
        'Bạn đọc ngấu nghiến những dòng chữ nhỏ bên dưới: ông Lê Văn Tùng — cha ruột của một nữ sinh viên y khoa năm cuối tên Lê Lan Anh — đã dốc toàn bộ gia sản mua lô cổ vật sau khi tin vào giấy chứng thư thẩm định do hai người đồng ký tên: chuyên gia giám định Vũ Gia Khánh và cố vấn pháp lý Trịnh Quang Toàn! Sau khi sự việc vỡ lở là đồ giả tinh vi, ông Khánh dùng quan hệ phủi sạch trách nhiệm dưới danh nghĩa “sai sót chuyên môn khách quan”, còn Luật sư Trịnh soạn điều khoản miễn trừ khiến gia đình ông Tùng không đòi lại được một xu.',
        'Sáu tháng sau ngày cha tự sát trên sân thượng, cô bác sĩ trẻ Lê Lan Anh đổi hộ khẩu ra Hà Nội và ứng tuyển làm bác sĩ riêng chăm sóc bệnh tim cho chính Vũ Gia Khánh! Mười năm trời ròng rã, mỗi ngày cô đều mỉm cười đo huyết áp, kê đơn thuốc và pha trà hoa cúc cho kẻ đã gián tiếp giết chết cha mình — và cho cả gã luật sư đã viết điều khoản đẩy gia đình cô xuống vực thẳm.',
        'Bàn tay bạn hơi lạnh đi khi khép cuốn sổ năm 2016 lại. Nếu Vũ Gia Khánh chết vì ngộ độc, và Luật sư Trịnh vừa bị đẩy thẳng vào vòng lao lý bởi chính lời làm chứng của Lan Anh… thì liệu nữ bác sĩ dịu dàng kia chỉ là người chứng kiến may mắn, hay chính cô mới là kiến trúc sư thực sự đã tính toán thời gian phát tác chất độc để một mũi tên bắn rụng cả hai kẻ thù?',
      ],
      briefParagraphs: [
        'Lục tìm phía sau tủ sách thư viện, bạn phát hiện cuốn sổ đấu giá năm 2016 và mẩu báo cũ: cha của Bác sĩ Lê Lan Anh — ông Lê Văn Tùng — từng phá sản rồi tự sát vì lô gốm giả do ông Khánh thẩm định và Luật sư Trịnh ký miễn trừ trách nhiệm.',
        'Mười năm qua, Lan Anh nhẫn nhịn ở ngay bên cạnh hai kẻ thù của gia đình mình. Bạn lập tức nghi ngờ vai trò y khoa của cô trong thời điểm phát tác chất độc lúc 22:40.',
      ],
      choices: [
        {
          id: 'ch10a_poison_lab',
          text: 'Mang tách trà hoa cúc niêm phong sang phòng khám nhỏ tầng một để kiểm nghiệm cơ chế hòa tan và thời gian phát tác của muối xyanua',
          nextNodeId: 'ch11_poison_timing',
          highlight: true,
          effects: { deduction: 5, evidence: 3 },
        },
        {
          id: 'ch10a_heart_meds',
          text: 'Lên kiểm tra ngay lọ thuốc trợ tim buổi tối của ông Khánh và nhật ký kê đơn của Bác sĩ Lan Anh để tìm dấu vết tráo đổi dược phẩm',
          nextNodeId: 'ch11_heart_medicine',
          effects: { evidence: 6, deduction: 2, credibility: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_poison_timing',
    },

    ch10_doctor_shadow: {
      id: 'ch10_doctor_shadow',
      chapter: 10,
      chapterTitle: 'Bóng ma từ quá khứ họ Lê',
      location: 'Hành lang thư viện · Trò chuyện riêng với quản gia Bảy',
      paragraphs: [
        'Bạn khéo léo kéo quản gia già ông Bảy ra góc khuất cạnh tủ sách cổ khi những người kia đang bị thu hút bởi tiếng cãi vã giữa Hoàng Nam và Luật sư Trịnh. “Bác Bảy,” bạn hạ giọng thật nhỏ, “Bác sĩ Lê Lan Anh về làm việc ở biệt thự này từ năm nào, và trước đó bác có biết gì về gia đình cô ấy không?”',
        'Ông Bảy nheo cặp mắt già nua suy nghĩ một hồi lâu rồi khe khẽ thở dài: “Cô Lan Anh về đây đúng mùa thu năm 2016, cô Khuê ạ. Hồi đó ông chủ bị nhồi máu cơ tim nhẹ, cần người có chuyên môn giỏi lại biết chút ít về cổ vật để tiện tháp tùng những chuyến đấu giá. Cô ấy hiền lành, cẩn trọng, chưa từng lớn tiếng với ai nửa lời. Chỉ có một lần cách đây bốn năm, tôi dọn phòng khám giúp cô ấy thì vô tình thấy rơi ra chiếc mặt dây chuyền có bức ảnh đen trắng chụp cô ấy hồi nhỏ đứng cạnh một người đàn ông đeo kính rất giống… ông Lê Văn Tùng.”',
        '“Lê Văn Tùng?” cái tên ấy lập tức bật sáng trong trí nhớ pháp chứng của bạn như một tia sét. Bạn mở ngay ngăn kéo hồ sơ báo chí cũ ông Khánh lưu trong thư viện — và quả nhiên, một bài báo năm 2016 nằm gọn trong bìa kẹp màu xám: nhà sưu tầm Lê Văn Tùng ở Sài Gòn đã tự tử sau khi sập bẫy mua lô cổ vật giả trị giá bốn mươi tỷ đồng, vụ giao dịch mà cả Vũ Gia Khánh lẫn Luật sư Trịnh Quang Toàn đều ký tên bảo chứng rồi thoát tội nhờ kẽ hở hợp đồng!',
        '“Lạy trời…” ông Bảy tái mặt bụm miệng, đôi chân gần như đứng không vững. “Thế hóa ra… suốt mười năm qua, cô bác sĩ dịu dàng ngày nào cũng bắt mạch cho ông chủ lại là con gái của ông Tùng sao? Tôi cứ tưởng lòng tốt của cô ấy là thật!”',
        'Một mối thù được ủ lạnh suốt một thập kỷ, giấu sau nụ cười chuyên nghiệp và bộ áo blouse trắng không tì vết. Bạn chợt nhớ lại câu nói đầy ẩn ý của Lan Anh lúc nãy: cô ta đã đẩy toàn bộ tội lỗi trực tiếp lên đầu Luật sư Trịnh một cách quá hoàn hảo. Nhưng một gã luật sư thuần túy làm sao biết cách hạ độc bằng muối xyanua mà không khiến ông Khánh phát hiện mùi hạnh nhân ngay từ ngụm trà đầu tiên? Câu trả lời chắc chắn nằm ở tách trà và lọ thuốc tim!',
      ],
      briefParagraphs: [
        'Quản gia Bảy vô tình nhớ ra bức ảnh cha của Bác sĩ Lan Anh trong mặt dây chuyền cũ — chính là nhà sưu tầm Lê Văn Tùng, người tự sát năm 2016 vì lô cổ vật giả do ông Khánh và Luật sư Trịnh bảo chứng.',
        'Mười năm tận tụy hóa ra là một kế hoạch trả thù lạnh giá. Bạn lập tức quyết định kiểm tra kỹ tách trà hoa cúc và lọ thuốc trợ tim của ông Khánh.',
      ],
      choices: [
        {
          id: 'ch10b_poison_lab',
          text: 'Kiểm tra cặn đáy tách trà hoa cúc tại phòng khám tầng một để giải mã vì sao nạn nhân vẫn uống cạn hơn nửa tách dù có mùi xyanua',
          nextNodeId: 'ch11_poison_timing',
          highlight: true,
          effects: { deduction: 5, evidence: 3, credibility: 1 },
        },
        {
          id: 'ch10b_heart_meds',
          text: 'Đối chiếu ngay vỉ thuốc trợ tim ông Khánh uống lúc 22:30 với sổ theo dõi huyết áp trong phòng khám của Bác sĩ Lan Anh',
          nextNodeId: 'ch11_heart_medicine',
          effects: { evidence: 6, deduction: 2, credibility: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_heart_medicine',
    },

    ch10_lawyer_secret_call: {
      id: 'ch10_lawyer_secret_call',
      chapter: 10,
      chapterTitle: 'Mảnh giấy ghi chú y khoa',
      location: 'Thư viện tầng 1 · Mặt bàn kiểm tra tang vật',
      paragraphs: [
        'Bỏ qua những lời thanh minh yếu ớt của Luật sư Trịnh Quang Toàn, bạn đeo găng tay rà từng đường chỉ lót bên trong chiếc cặp da đen của lão. Kinh nghiệm pháp chứng dạy bạn rằng những người cẩn trọng như luật sư hiếm khi nhớ mọi mốc thời gian phức tạp chỉ bằng trí nhớ — nhất là khi phải thực hiện một kịch bản phòng kín chuẩn xác tới từng phút trong đêm bão.',
        'Đúng như dự đoán, kẹp sâu trong ngăn đựng danh thiếp đã sờn mép là một mảnh giấy ghi chú xé vội đã bị vo tròn rồi vuốt phẳng. Trên đó không có chữ ký, chỉ có ba dòng chữ viết tay thanh mảnh, đều tăm tắp kiểu chữ đơn thuốc bác sĩ: “22:30 uống cùng trà ấm 65 độ. Độ trễ hấp thụ 8–10 phút. Không có mùi trước khi vỏ tan. Cắt điện sau 00:00 nếu bị phát hiện.”',
        '“Nét chữ này không phải của Luật sư Trịnh!” bạn thì thầm, đặt mảnh giấy cạnh chữ ký phóng khoáng nghiêng sang phải của lão trên bản di chúc. Nét chữ trên tờ giấy nhỏ sắc gọn, thẳng đứng, các ký hiệu độ C và đơn vị thời gian viết theo đúng thói quen ghi bệnh án nội khoa! Ánh mắt bạn bất giác liếc sang cánh cửa thư viện nơi Bác sĩ Lê Lan Anh vừa mới bước ra với dáng vẻ thản nhiên đến rợn người.',
        'Lật nhanh chồng hồ sơ cũ trong cặp của Trịnh để tìm mối liên hệ giữa hai người, bạn rút ra một bản sao biên bản thanh lý tranh chấp năm 2016 mang tên nạn nhân “Lê Văn Tùng” — người đã phá sản và tự sát vì lô cổ vật giả của ông Khánh và Trịnh! Trên góc bản sao đó, nét bút đỏ của ông Khánh vừa khoanh tròn dòng ghi chú mới viết tuần trước: “Kiểm tra lại lý lịch Bs. Lê Lan Anh — có quan hệ huyết thống với Lê Văn Tùng?”',
        'Sống lưng bạn lạnh buốt như vừa bước ra ngoài mưa bão. Ông Khánh sắp phát hiện thân phận thật của Lan Anh, đồng thời sắp phanh phui đường dây cổ vật giả của Luật sư Trịnh! Hai kẻ mang hai mục đích khác nhau đã bắt tay nhau trong bóng tối — nhưng chính Lan Anh mới là người trao phương án đầu độc hẹn giờ, rồi lặng lẽ đứng ngoài để Trịnh gánh trọn tội danh! Bạn cần ngay bằng chứng dược lý trực tiếp từ tách trà hoặc lọ thuốc tim để khóa chặt lớp mặt nạ thứ hai này.',
      ],
      briefParagraphs: [
        'Trong ngăn phụ cặp da Luật sư Trịnh, bạn tìm thấy mẩu giấy viết bằng nét chữ đơn thuốc tính chuẩn độ trễ hấp thụ độc dược 8–10 phút, kèm hồ sơ vụ tự sát năm 2016 của ông Lê Văn Tùng — cha ruột Bác sĩ Lan Anh.',
        'Hóa ra ông Khánh vừa bắt đầu nghi ngờ thân phận Lan Anh! Cô bác sĩ đã bắt tay cung cấp phương án độc dược cho Trịnh rồi chờ đẩy lão ra làm tốt thí. Bạn cần chứng cứ dược lý xác thực ngay.',
      ],
      choices: [
        {
          id: 'ch10c_poison_lab',
          text: 'Phân tích ngay cặn tách trà hoa cúc để chứng minh phương pháp đầu độc giải phóng chậm vượt xa kiến thức của một luật sư',
          nextNodeId: 'ch11_poison_timing',
          highlight: true,
          effects: { deduction: 5, evidence: 3 },
        },
        {
          id: 'ch10c_heart_meds',
          text: 'Kiểm tra ngay vỉ thuốc trợ tim của ông Khánh trong phòng khám để tìm dấu vết vỏ nang bị rút ruột và nạp độc',
          nextNodeId: 'ch11_heart_medicine',
          effects: { evidence: 6, deduction: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_poison_timing',
    },

    // ==================== CHƯƠNG 11 (2 NHÁNH) ====================
    ch11_poison_timing: {
      id: 'ch11_poison_timing',
      chapter: 11,
      chapterTitle: 'Phương trình của độc dược',
      location: 'Phòng khám riêng tầng 1 · Bàn kính thí nghiệm',
      paragraphs: [
        'Bạn khóa trái cửa phòng khám nhỏ của Bác sĩ Lê Lan Anh ở cuối hành lang tầng một, đặt chiếc tách trà hoa cúc đã niêm phong dưới ánh đèn kính lúp phóng đại. Mùi hạnh nhân đắng giờ đã dịu đi nhiều, nhưng khi bạn dùng que thủy tinh gạt nhẹ lớp bã hoa cúc dưới đáy tách, một phát hiện lạnh người lập tức hiện ra trước mắt: bám mờ trên thành sứ bên trong là những sợi màng gelatin trong suốt chưa tan hết, xen lẫn vài hạt bột đen siêu mịn như than hoạt tính!',
        '“Ra là vậy…!” bạn hít một hơi thật sâu, toàn bộ phương trình tử vong bỗng hiện lên rành rọt như một bài toán pháp y kinh điển. Muối Kali Xyanua lấy từ xưởng vẽ của Minh Châu nếu pha thẳng vào trà nóng sẽ phản ứng thủy phân tạo khí HCN bốc mùi hạnh nhân nồng nặc tức thì — ông Vũ Gia Khánh vốn tinh tế trong thưởng trà chắc chắn sẽ phát hiện ngay ngụm đầu tiên, hoặc nếu uống phải sẽ gục ngã chỉ trong vòng ba mươi đến sáu mươi giây chứ không thể sống sót thêm tận mười phút!',
        'Cách duy nhất để ông Khánh uống thuốc cùng trà lúc 22 giờ 30 mà không hề hay biết, vẫn đủ tỉnh táo tranh cãi gay gắt với Luật sư Trịnh từ 22 giờ 35, rồi đột ngột co giật tắt thở đúng 22 giờ 40 làm vỡ chiếc đồng hồ quả quýt là: chất độc đã được nạp vào bên trong một viên nang thuốc trợ tim bọc lớp gelatin kép, trộn thêm vi lượng chất đệm kiềm và than hoạt tính để át mùi trong dạ dày suốt 8 đến 10 phút trước khi vỡ tung một lượt! Còn chút mùi hạnh nhân đắng thoang thoảng trong tách trà chính là do ông Khánh ho sặc ngược hơi thở khi lên cơn kịch độc — hoặc do Trịnh nhỏ thêm vài hạt cặn lên mép tách để đổ tội cho người pha trà.',
        'Bạn mở hộp dụng cụ trên bàn khám của Lan Anh: chiếc cân tiểu ly điện tử vẫn còn bám hai hạt tinh thể muối trắng chưa lau sạch ở rãnh đĩa cân, và một bộ kẹp đóng vỏ nang rỗng nằm gọn trong khay tiệt trùng. Một gã luật sư thuần túy như Trịnh Quang Toàn tuyệt đối không bao giờ có đủ kiến thức dược động học lẫn công cụ vi lượng để chế tạo viên nang giải phóng chậm chuẩn xác tới từng phút như vậy!',
        'Chính Bác sĩ Lê Lan Anh đã lợi dụng nỗi sợ bị bại lộ đường dây cổ vật giả của Luật sư Trịnh, tự tay chế viên thuốc tử thần cho ông Khánh uống lúc 22 giờ 30, để Trịnh hoàn tất màn kịch phòng kín lúc 22 giờ 40, rồi lạnh lùng dẫn đường cho bạn tống cả hai kẻ thù mười năm trước vào chỗ diệt vong! Đúng lúc bạn vừa chụp ảnh xong chiếc cân tiểu ly, một tiếng kính vỡ chói tai bỗng nổ vang từ gian phòng lưu trữ cuối hành lang tầng trệt!',
      ],
      briefParagraphs: [
        'Soi kính lúp đáy tách trà hoa cúc, bạn phát hiện màng gelatin kép và bột than hoạt tính: xyanua không bị pha trực tiếp vào trà mà được nạp trong viên nang giải phóng chậm tạo độ trễ 8–10 phút!',
        'Trên đĩa cân tiểu ly trong phòng khám của Lan Anh còn dính tinh thể trắng và kẹp đóng vỏ nang — bằng chứng đanh thép rằng chính cô bác sĩ đã tính toán dược lý đứng sau Luật sư Trịnh. Bỗng nhiên, tiếng kính vỡ chói tai vang lên ở tầng trệt!',
      ],
      choices: [
        {
          id: 'ch11a_run_fire',
          text: 'Cất ngay mẫu gelatin và ảnh chụp cân tiểu ly vào túi áo, lao thẳng ra hành lang tầng trệt về phía tiếng kính vỡ',
          nextNodeId: 'ch12_archive_arson',
          isPenaltyTrap: true,
          effects: { evidence: 4, deduction: -16, credibility: -8 },
        },
        {
          id: 'ch11a_alert_all',
          text: 'Hô lớn báo động cho quản gia Bảy và Minh Châu đề phòng hỏa hoạn trong lúc chạy nhanh xuống phòng lưu trữ hồ sơ',
          nextNodeId: 'ch12_archive_arson',
          highlight: true,
          effects: { credibility: 5, deduction: 3, evidence: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_archive_arson',
    },

    ch11_heart_medicine: {
      id: 'ch11_heart_medicine',
      chapter: 11,
      chapterTitle: 'Lọ thuốc tim bị đánh tráo',
      location: 'Phòng khám riêng tầng 1 · Tủ thuốc khóa kính',
      paragraphs: [
        'Bạn mở cánh tủ kính trong phòng khám tầng một, lấy ra lọ thuốc trợ tim đặc trị mà ông Vũ Gia Khánh vẫn dùng đều đặn mỗi tối lúc 22 giờ 30, đặt cạnh cuốn sổ theo dõi huyết áp ghi bằng nét chữ thanh mảnh của Bác sĩ Lê Lan Anh. Bằng mắt thường, những viên nang màu xanh trắng bên trong trông hoàn toàn đồng nhất — nhưng dưới ánh đèn kính lúp và chiếc cân tiểu ly đặt trên bàn khám, sự thật rợn người lập tức hiện hình.',
        'Bạn cân thử năm viên nang còn lại trong lọ: bốn viên nặng đúng 420 miligam, riêng viên nằm sát miệng lọ nhẹ hẫng chỉ 365 miligam, và đường khớp nối giữa hai nửa vỏ nang hơi lệch nửa milimet kèm một vết dầu mờ của nhíp thép! Khi bạn thận trọng tách nhẹ viên nang bất thường ấy ra trên tấm kính sạch, bên trong không phải hạt thuốc trợ tim mà là lớp vỏ gelatin phụ lồng bên trong, bao bọc hỗn hợp tinh thể trắng mùi hạnh nhân đắng pha chút than hoạt tính để khử mùi ban đầu!',
        '“Viên nang giải phóng chậm kép…” bạn rùng mình thì thầm. Chỉ người nắm rõ nhịp tim, độ pH dạ dày và tốc độ chuyển hóa của ông Khánh suốt mười năm qua mới có thể căn chỉnh độ dày lớp vỏ gelatin chính xác đến mức nạn nhân uống thuốc lúc 22 giờ 30 vẫn hoàn toàn bình thường trong tám phút, đủ để tranh cãi với Luật sư Trịnh lúc 22 giờ 35, rồi đột tử ngay khoảnh khắc 22 giờ 40 làm rơi vỡ đồng hồ quả quýt!',
        'Luật sư Trịnh Quang Toàn chỉ biết đến đường dây cổ vật giả và những thủ thuật cơ học thô sơ như dây cước hay pháo hẹn giờ. Lão thậm chí có thể đã nghĩ mình nắm đằng chuôi khi hợp tác với Lan Anh — mà không hề nhận ra cô bác sĩ mang mối thù năm 2016 đã cố tình chừa lại một viên nang dự phòng và sẵn sàng tung lời khai lúc 22 giờ 33 để đẩy chính Trịnh vào ghế bị cáo!',
        'Bạn niêm phong ngay viên nang bị tráo vào ống nghiệm nhỏ. Giờ đây bạn đã nắm trong tay cả hai tầng sự thật của vụ án phòng kín đêm nay — từ hung thủ thực hành, kẻ đồng lõa mở két cho tới bộ óc y khoa ẩn mình sau màn mưa. Nhưng kẻ thủ ác vẫn chưa chịu đầu hàng: *CHOANG!* Một tiếng kính cửa sổ vỡ tan tành kèm mùi dầu hỏa nồng nặc đột ngột xộc lên từ phòng lưu trữ hồ sơ cổ vật ở cuối tầng trệt!',
      ],
      briefParagraphs: [
        'Kiểm tra lọ thuốc trợ tim của ông Khánh, bạn phát hiện một viên nang nhẹ bất thường có vỏ gelatin kép giấu tinh thể xyanua và than hoạt tính — kỹ thuật dược lý tạo độ trễ đúng 10 phút mà chỉ Bác sĩ Lê Lan Anh mới đủ trình độ thực hiện.',
        'Bạn vừa niêm phong viên nang làm bằng chứng tối thượng thì tiếng kính vỡ kèm mùi dầu hỏa nồng nặc bỗng bùng lên từ phòng lưu trữ hồ sơ tầng trệt!',
      ],
      choices: [
        {
          id: 'ch11b_run_fire',
          text: 'Bỏ ống nghiệm vào túi áo ngực, lập tức lao xuống phòng lưu trữ hồ sơ để chặn kẻ phóng hỏa xóa sổ chứng từ cổ vật',
          nextNodeId: 'ch12_archive_arson',
          isPenaltyTrap: true,
          effects: { evidence: 4, deduction: -16, credibility: -8 },
        },
        {
          id: 'ch11b_warn_house',
          text: 'Vừa chạy xuống tầng trệt vừa hô lớn gọi ông Bảy mang bình chữa cháy và giữ chặt các cửa ra vào không cho hung thủ tẩu thoát',
          nextNodeId: 'ch12_archive_arson',
          highlight: true,
          effects: { credibility: 5, evidence: 4, deduction: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_archive_arson',
    },

    // ==================== CHƯƠNG 12 (CRISIS) ====================
    ch12_archive_arson: {
      id: 'ch12_archive_arson',
      chapter: 12,
      chapterTitle: 'Ngọn lửa trong phòng lưu trữ',
      location: 'Phòng lưu trữ hồ sơ cổ vật · Cuối tầng trệt',
      paragraphs: [
        'Khói đen cay xè cuộn trào qua khe cửa gỗ phòng lưu trữ ở cuối hành lang tầng trệt, hòa cùng mùi dầu hỏa nồng nặc làm không khí đặc quánh đến nghẹt thở. Bên trong căn phòng ấy là toàn bộ sổ sách xuất nhập cổ vật suốt năm năm, ảnh chụp vi mô gốc của bộ sưu tập triều Nguyễn và tập biên bản gốc vụ đấu giá năm 2016! Nếu ngọn lửa nuốt trọn căn phòng này trước khi trời sáng, phần lớn chứng cứ về đường dây tráo đồ giả và tội ác mười năm trước sẽ hóa thành tro bụi.',
        'Ánh lửa cam rực liếm dọc kệ gỗ dưới chân cửa sổ vừa bị đập vỡ bằng một chai dầu hỏa quấn giẻ cháy. Giữa màn khói mù mịt, bạn nhìn thấy Vũ Hoàng Nam đang ho sặc sụa loạng choạng gần bậc cửa, tay cầm chiếc bật lửa đồng cũ; trong khi đó, ở cuối hành lang dẫn ra cửa hông vườn sau, một bóng áo vest đen vừa lướt vụt qua làn mưa trắng xóa!',
        '“Không phải tôi! Lão Trịnh nhắn tôi xuống đây bảo có kẻ phá cửa sổ!” Vũ Hoàng Nam gào lên trong cơn hoảng loạn, đôi mắt đỏ ngầu cay khói. Cách đó vài bước, Bác sĩ Lê Lan Anh giữ chặt vai Minh Châu đang sợ hãi, gương mặt vẫn bình thản một cách đáng sợ dưới ánh lửa bập bùng. Quản gia Bảy ôm chiếc bình cứu hỏa lớn chạy hộc tốc tới nơi, thở không ra hơi.',
        'Lửa đang lan nhanh sang chiếc thùng thiếc đựng sổ giám định gốc và hồ sơ hải quan chỉ còn cách vệt dầu hỏa chưa đầy một thước! Mỗi giây do dự đều có thể khiến toàn bộ bằng chứng vật lý của đêm nay tan thành mây khói — hoặc để kẻ phóng hỏa kịp rửa sạch mùi dầu hỏa trên tay trước khi trời sáng.',
        'Bạn kéo vạt khăn che mũi, đôi mắt sắc lạnh quét nhanh từ thùng hồ sơ đang bén lửa sang cánh cửa hông nơi bóng áo vest vừa biến mất. Đây là khoảnh khắc thử lửa cuối cùng trước buổi phán quyết giữa đại sảnh.',
      ],
      briefParagraphs: [
        'Một chai dầu hỏa bị ném xuyên cửa sổ đốt cháy phòng lưu trữ hồ sơ cổ vật nhằm xóa sổ chứng từ đường dây tráo đồ giả trước khi cảnh sát tới. Vũ Hoàng Nam ho sặc sụa gần cửa kêu mình bị Luật sư Trịnh dụ xuống, trong khi bóng áo vest vừa lướt qua cửa hông vườn sau.',
        'Ngọn lửa sắp liếm tới thùng hồ sơ gốc — bạn phải quyết định hành động ngay lập tức trong tích tắc!',
      ],
      choices: [
        {
          id: 'ch12_c1_save_files',
          text: 'Lao thẳng vào biển khói cứu thùng hồ sơ gốc trước, phối hợp cùng ông Bảy xịt bình chữa cháy khống chế đám cháy rồi khóa chặt mọi lối ra biệt thự',
          nextNodeId: 'ch13_summoning_hall',
          highlight: true,
          effects: { evidence: 6, credibility: 4, deduction: 1 },
        },
        {
          id: 'ch12_c2_chase_arsonist',
          text: 'Giao bình chữa cháy cho ông Bảy và Hoàng Nam dập lửa, còn bạn lao thẳng ra cửa hông vườn sau đuổi chặn kẻ phóng hỏa bắt quả tang mùi dầu hỏa',
          nextNodeId: 'ch13_smoke_interrogation',
          isPenaltyTrap: true,
          effects: { evidence: 4, credibility: -20, deduction: -10 },
        },
        {
          id: 'ch12_c3_command_all',
          text: 'Huy động tất cả mọi người cùng dập lửa và nhân lúc hỗn loạn áp sát kiểm tra ống tay áo, mùi dầu hỏa trên tay từng người một',
          nextNodeId: 'ch13_summoning_hall',
          effects: { deduction: 3, evidence: 3, credibility: 3 },
        },
      ],
      customReactions: [
        {
          keywords: ['cuu ho so', 'dap lua', 'binh chua chay'],
          response:
            'Bạn kéo áo che miệng lao thẳng vào màn khói, giật phăng thùng hồ sơ gốc ra khỏi lưỡi lửa trước khi cùng ông Bảy dập tắt đám cháy.',
          targetNodeId: 'ch13_summoning_hall',
          effects: { evidence: 6, credibility: 5, deduction: 3 },
        },
        {
          keywords: ['duoi theo', 'cua hong', 'vuon sau', 'bat qua tang'],
          response:
            'Bạn để ông Bảy lo đám cháy rồi lao vụt qua cửa hông ra màn mưa đêm để chặn đứng kẻ phóng hỏa.',
          targetNodeId: 'ch13_smoke_interrogation',
          effects: { deduction: 6, evidence: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_summoning_hall',
    },

    // ==================== CHƯƠNG 13 (2 NHÁNH CLIMAX) ====================
    ch13_summoning_hall: {
      id: 'ch13_summoning_hall',
      chapter: 13,
      chapterTitle: 'Màn tái dựng dưới ánh nến',
      location: 'Đại sảnh tầng 1 · 2 giờ 45 sáng',
      paragraphs: [
        'Bọt chữa cháy trắng xóa phủ kín góc sàn phòng lưu trữ khi lưỡi lửa cuối cùng bị dập tắt. Mép ngoài vài tập giấy cháy đen xém, nhưng toàn bộ hồ sơ hải quan, chứng từ giám định 80% cổ vật giả và biên bản vụ đấu giá năm 2016 đều đã được bạn giữ nguyên vẹn. Đúng 2 giờ 45 sáng, cơn bão ngoài phố Trần Hưng Đạo bắt đầu giảm gió, chỉ còn những cơn mưa dầm dai dẳng gõ nhịp lên mái ngói cổ.',
        'Bạn triệu tập đủ cả năm vị khách vào đại sảnh tầng một. Năm ngọn nến lớn cháy bập bùng quanh chiếc bàn gỗ gụ dài, nơi bạn xếp ngay ngắn từng món vật chứng như một bản cáo trạng bằng vật lý không lời nào cãi nổi: chiếc đồng hồ quả quýt bạc dừng ở 22 giờ 40, sợi dây cước cháy sém cỡ 0,45 milimet, mẫu sáp nến đỏ tía, chiếc khuy măng-sét bạc khắc chữ T.Q.T, bức thư tay ông Khánh bảo vệ Minh Châu, bản báo cáo cổ vật giả — và nằm riêng trong ống nghiệm nhỏ ở góc bàn là mảnh chứng cứ dược lý từ viên nang thuốc tim.',
        '“Đêm nay không hề có căn phòng kín hoàn hảo nào cả,” giọng Trần Minh Khuê vang lên trầm lạnh, dội vào những bức tường cao của đại sảnh. “Tất cả chỉ là một vở kịch được tính toán từng giây. Đúng 22 giờ 30, ông Vũ Gia Khánh uống trà hoa cúc kèm thuốc trợ tim buổi tối mà không hề biết độc tố đã đi vào cơ thể mình. Từ 22 giờ 34, hung thủ bước vào thư phòng cãi vã dữ dội về bản di chúc mới tước quyền thừa kế và yêu cầu kiểm toán đường dây cổ vật giả.”',
        'Bạn dừng lại một nhịp, ánh mắt quét qua gương mặt xám ngoét của Luật sư Trịnh Quang Toàn: “Đúng 22 giờ 40, chất độc phát tác khiến ông Khánh ngã gục làm vỡ đồng hồ quả quýt. Thay vì gọi cấp cứu, hung thủ dùng khẩu súng cổ quấn khăn giảm thanh bắn một phát vào thái dương thi thể để ngụy tạo, mở két sắt bằng mật mã do Vũ Hoàng Nam cung cấp để cuỗm sổ đỏ và ấn triện thật, rồi châm khúc nến sáp đỏ dài năm phân nối với quả pháo công nghiệp trong họng lò sưởi — hẹn giờ đúng 35 phút để tạo tiếng súng giả vào lúc 23 giờ 15!”',
        '“Sau cùng,” bạn giơ sợi dây cước lên trước ánh nến, “hắn luồn dây cước đánh cắp từ xưởng vẽ Minh Châu qua khe cửa kéo sập chốt đồng từ bên ngoài — để lại vết cứa ngang đỏ ửng trên ngón trỏ phải — rồi chuồn qua lối bảo trì ống khói năm 1936 sau tủ chén để xuống phòng khách đúng lúc 22 giờ 46, làm rơi chiếc khuy măng-sét bạc T.Q.T và dấu giày cỡ 41!” Cả đại sảnh nín thở lặng phắc; Luật sư Trịnh loạng choạng bám lấy thành ghế, còn Vũ Hoàng Nam run lẩy bẩy không thốt nên lời. Chỉ duy nhất một người trong góc tối vẫn giữ nguyên nụ cười nhạt đến lạnh xương sống.',
      ],
      briefParagraphs: [
        'Sau khi dập lửa cứu nguyên vẹn thùng hồ sơ gốc, bạn triệu tập cả năm người xuống đại sảnh ánh nến lúc 2 giờ 45 sáng và trải toàn bộ chuỗi vật chứng lên bàn gỗ gụ.',
        'Bạn tái dựng hoàn hảo từng giây của vụ án phòng kín: đầu độc từ 22:30, tử vong lúc 22:40, bắn giả ngụy tạo, mở két bằng mật mã Hoàng Nam cung cấp, cài nến hẹn giờ nổ pháo lúc 23:15, kéo chốt bằng dây cước rồi tẩu thoát qua lối ống khói năm 1936.',
      ],
      choices: [
        {
          id: 'ch13a_to_verdict',
          text: 'Nhìn thẳng qua từng khuôn mặt đang rạn nứt — bước vào khoảnh khắc chỉ mặt hung thủ và quyết định số phận của toàn bộ bí mật nhà họ Vũ',
          nextNodeId: 'ch14_final_verdict',
          highlight: true,
          effects: { deduction: 1, credibility: 4, evidence: 3 },
        },
        {
          id: 'ch13a_watch_doctor',
          text: 'Dừng ánh mắt thật lâu nơi ống nghiệm chứa mẫu viên nang trên bàn và quan sát nét mặt khẽ đổi sắc của Bác sĩ Lê Lan Anh trước khi tuyên án',
          nextNodeId: 'ch14_final_verdict',
          effects: { deduction: 5, evidence: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_final_verdict',
    },

    ch13_smoke_interrogation: {
      id: 'ch13_smoke_interrogation',
      chapter: 13,
      chapterTitle: 'Vệt dầu hỏa và vòng vây sự thật',
      location: 'Hiên vườn sau & Đại sảnh tầng 1 · 2 giờ 45 sáng',
      paragraphs: [
        'Mưa đêm quất ướt sũng tóc bạn khi bạn lao qua cửa hông đuổi theo bóng áo vest đen ngoài hiên vườn. Bóng người kia trượt chân trên bậc đá rêu ngay cạnh giàn hoa giấy; ánh đèn pin của bạn rọi thẳng vào gương mặt hoảng loạn đẫm nước mưa của Luật sư Trịnh Quang Toàn! Trên cổ tay áo khoác bên phải của lão ướt đậm một vệt chất lỏng lấp lánh nồng nặc mùi dầu hỏa — còn trong túi áo mưa lão vội nhét lại chính là chiếc khăn tẩm dầu chưa kịp vứt!',
        '“Trò diễn kết thúc rồi, ông Trịnh,” bạn gằn giọng, khóa chặt cổ tay lão dẫn ngược vào đại sảnh, nơi quản gia Bảy và Vũ Hoàng Nam vừa dập tắt xong đám cháy và cứu được thùng hồ sơ gốc chỉ bị cháy xém phần bìa. Vũ Hoàng Nam gục xuống ghế thở hồng hộc, gào lên trong nỗi tuyệt vọng: “Tôi đã nói rồi! Lão Trịnh định đốt phòng lưu trữ rồi đổ tội phóng hỏa lên đầu tôi cho gọn!”',
        'Đúng 2 giờ 45 sáng, bạn buộc cả năm người ngồi thành hàng dưới ánh nến bập bùng của đại sảnh tầng một. Trên mặt bàn gỗ gụ, bạn lần lượt đặt xuống từng bằng chứng không thể chối cãi: chiếc đồng hồ quả quýt dừng ở 22 giờ 40, sợi dây cước 0,45 milimet, mẫu sáp nến đỏ tía khớp với vết dính trên nắp bút máy, chiếc khuy măng-sét bạc khắc T.Q.T nhặt trong lối ống khói năm 1936, bức thư tay của ông Khánh minh oan cho Minh Châu — và cuối cùng là mẫu chứng cứ dược lý từ viên nang thuốc tim đặt trong ống nghiệm nhỏ.',
        'Bạn chậm rãi tái dựng từng bước màn kịch phòng kín: chất độc ngấm từ 22 giờ 30, phát tác đúng 22 giờ 40, phát súng giảm thanh ngụy tạo sau khi chết, vụ mở két sắt có tiếp tay mật mã từ Hoàng Nam, bẫy nến 35 phút kích nổ pháo trong lò sưởi vào 23 giờ 15, thao tác dùng dây cước kéo chốt đồng khiến ngón trỏ Luật sư Trịnh rách một vệt mảnh, và cú thoát thân theo lối bảo trì ống khói sau tủ chén xuống tầng một lúc 22 giờ 46!',
        'Từng lớp vỏ bọc của Luật sư Trịnh Quang Toàn sụp đổ tan tành giữa tiếng khóc nấc nhẹ nhõm của Minh Châu khi nhận lại lá thư của ông nội. Thế nhưng, ngay khi tất cả mọi người tưởng rằng vụ án đã khép lại hoàn toàn, ánh mắt bạn lại trượt qua chiếc ống nghiệm nhỏ đặt bên cạnh hồ sơ đấu giá năm 2016 — và khóa chặt vào đôi đồng tử tĩnh lặng như mặt hồ đóng băng của Bác sĩ Lê Lan Anh.',
      ],
      briefParagraphs: [
        'Bạn chặn bắt quả tang Luật sư Trịnh ngoài hiên vườn với cổ tay áo nồng nặc mùi dầu hỏa, trong khi ông Bảy kịp dập lửa cứu thùng hồ sơ gốc.',
        'Trở lại đại sảnh lúc 2 giờ 45 sáng, bạn trải toàn bộ vật chứng lên bàn và tái dựng hoàn hảo từ đầu đến cuối cơ cấu phòng kín lẫn lối thoát ống khói năm 1936 — nhưng một mảnh ghép y khoa vẫn đang chờ lời phán quyết cuối cùng.',
      ],
      choices: [
        {
          id: 'ch13b_to_verdict',
          text: 'Cầm từng tập hồ sơ lên trước ánh nến — đã đến lúc đưa ra lời kết luận cuối cùng cho án mạng đêm mưa phố cổ',
          nextNodeId: 'ch14_final_verdict',
          highlight: true,
          effects: { evidence: 5, deduction: 1, credibility: 2 },
        },
        {
          id: 'ch13b_probe_doctor',
          text: 'Đặt riêng tập biên bản vụ đấu giá năm 2016 cạnh chiếc ống nghiệm thuốc tim để chuẩn bị tung cú chốt hạ cuối cùng',
          nextNodeId: 'ch14_final_verdict',
          effects: { deduction: 5, evidence: 2 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_final_verdict',
    },

    // ==================== CHƯƠNG 14 (FINAL CHOICE) ====================
    ch14_final_verdict: {
      id: 'ch14_final_verdict',
      chapter: 14,
      chapterTitle: 'Thời khắc chỉ mặt hung thủ',
      location: 'Đại sảnh tầng 1 · 3 giờ 15 sáng',
      paragraphs: [
        'Ngoài khung cửa kính cao vút của đại sảnh, cơn bão mùa thu cuối cùng đã thấm mệt. Gió gầm lắng xuống thành tiếng rì rào trên tán lá xà cừ, và từ phía xa đầu phố Trần Hưng Đạo, vệt ánh sáng mờ ảo của tuyến đường vừa thông thoáng báo hiệu lực lượng cảnh sát hình sự sẽ sớm tiếp cận được căn biệt thự khi bình minh ló dạng.',
        'Trong căn phòng nồng mùi sáp ong và khói ẩm, năm con người nhìn bạn với năm trạng thái hoàn toàn khác biệt. Luật sư Trịnh Quang Toàn cúi gầm mặt, giấu vội bàn tay phải có vết cứa dây cước sau vạt áo vest dính mùi dầu hỏa; Vũ Hoàng Nam mồ hôi đầm đìa, hai bàn tay bấu chặt lấy gối như thú dữ bị dồn tới chân tường; Vũ Minh Châu ôm lá thư của ông nội vào ngực, đôi mắt đỏ hoe tràn đầy lòng biết ơn xen lẫn lo âu cho danh tiếng cuối đời của gia tộc; quản gia Bảy đứng thẳng người đầy kính cẩn sau lưng bạn.',
        'Và ở góc sảnh tối nhất, Bác sĩ Lê Lan Anh vẫn đứng tựa nhẹ vào khung cửa gỗ, ngón tay thanh mảnh khẽ mân mê chiếc mặt dây chuyền bạc cũ trước ngực. Không một giọt mồ hôi, không một chút hoảng loạn — chỉ có một nét cười thoáng qua nơi khóe môi, như thể mọi diễn biến đêm nay đều đang đi đúng kịch bản mà cô đã kiên nhẫn chờ đợi suốt một thập kỷ.',
        'Toàn bộ sự thật về đêm mưa phố cổ — từ thủ thuật phòng kín, đường dây cổ vật giả, nỗi đau của cô cháu gái vô tội cho đến bóng ma báo thù năm 2016 — giờ đây nằm trọn trong quyết định cuối cùng của Điều tra viên Trần Minh Khuê. Bạn sẽ đưa toàn bộ tội ác ra ánh sáng lạnh của pháp luật, vén nốt tấm màn che giấu kẻ chủ mưu thực sự, chọn một khoảng xám nhân từ để bảo vệ người ở lại, hay vội vàng khép hồ sơ với một sai lầm chết người?',
      ],
      briefParagraphs: [
        '3 giờ 15 sáng, cơn bão dần tan và cảnh sát sắp tới. Luật sư Trịnh đã lộ vết cứa dây cước, sáp nến đỏ và khuy măng-sét T.Q.T; Hoàng Nam run rẩy vì tội mở két sắt; Minh Châu ôm lá thư ông nội; còn Bác sĩ Lê Lan Anh vẫn điềm tĩnh đến rợn người trong bóng tối.',
        'Thời khắc phán quyết tối hậu đã điểm — bạn sẽ kết luận vụ án này như thế nào?',
      ],
      choices: [
        {
          id: 'ch14_end_mastermind',
          text: 'Lật tẩy lớp mặt nạ thứ hai: chỉ thẳng Bác sĩ Lê Lan Anh mới là chủ mưu y khoa chế viên nang xyanua giải phóng chậm, mượn tay Luật sư Trịnh để trả mối thù năm 2016!',
          nextNodeId: 'end_hidden_mastermind',
          highlight: true,
          requires: { stat: 'deduction', min: 82 },
          lockedHint: 'Cần Suy luận ≥ 82 để nhìn thấu kẻ chủ mưu ẩn mình sau màn mưa',
        },
        {
          id: 'ch14_end_true',
          text: 'Khóa chặt cả Luật sư Trịnh Quang Toàn với trọn bộ vật chứng phòng kín lẫn đồng lõa Vũ Hoàng Nam vì tội tiếp tay mở két và tráo cổ vật giả!',
          nextNodeId: 'end_true_detective',
          highlight: true,
          requires: { stat: 'evidence', min: 72 },
          lockedHint: 'Cần Chứng cứ ≥ 72 để buộc tội không kẽ hở cả hung thủ lẫn đồng lõa',
        },
        {
          id: 'ch14_end_gray',
          text: 'Bắt giữ Luật sư Trịnh về tội sát nhân phòng kín, nhưng dùng uy tín cá nhân giữ kín hồ sơ cổ vật giả để bảo vệ danh dự cuối đời của ông Khánh và tương lai Minh Châu',
          nextNodeId: 'end_gray_justice',
          requires: { stat: 'credibility', min: 68 },
          lockedHint: 'Cần Tín nhiệm ≥ 68 để đạt được thỏa thuận công lý khoảng xám',
        },
        {
          id: 'ch14_end_cold_case',
          text: 'Kết luận nhanh Vũ Hoàng Nam là hung thủ duy nhất dựa trên động cơ thừa kế, mật mã két sắt và sự có mặt tại đám cháy tầng trệt',
          nextNodeId: 'end_wrong_accusal',
        },
      ],
      customReactions: [
        {
          keywords: ['lan anh', 'bac si', 'vien nang', '2016', 'chu muu', 'le van tung'],
          response:
            'Ánh mắt bạn rời khỏi Luật sư Trịnh, ghim thẳng vào đôi đồng tử lạnh băng của Bác sĩ Lê Lan Anh — kẻ đã đạo diễn toàn bộ vở kịch từ mười năm trước.',
          targetNodeId: 'end_hidden_mastermind',
        },
        {
          keywords: ['luat su trinh', 'trinh quang toan', 'hoang nam', 'dong loa'],
          response:
            'Bạn lần lượt đẩy từng vật chứng tới trước mặt Luật sư Trịnh và Vũ Hoàng Nam, khóa chặt mọi lối thoát của cặp bài trùng tội ác.',
          targetNodeId: 'end_true_detective',
        },
        {
          keywords: ['bao ve minh chau', 'giu kin', 'khoang xam', 'danh du'],
          response:
            'Bạn gập lại tập báo cáo cổ vật giả, quyết định để pháp luật trừng trị kẻ giết người nhưng giữ lại sự bình yên cho người vô tội còn sống.',
          targetNodeId: 'end_gray_justice',
        },
      ],
      defaultCustomTargetNodeId: 'end_wrong_accusal',
    },

    // ==================== CHƯƠNG 15 (4 KẾT CỤC EPILOGUE) ====================
    end_true_detective: {
      id: 'end_true_detective',
      chapter: 15,
      chapterTitle: 'Kết cục · Sự thật phơi bày dưới nắng sớm',
      location: 'Cổng sắt biệt thự phố Trần Hưng Đạo · 6 giờ sáng',
      paragraphs: [
        'Trước vết cứa dây cước đỏ ửng trên ngón trỏ, vệt sáp nến đỏ tía trên nắp bút máy, chiếc khuy măng-sét bạc T.Q.T nhặt trong lối ống khói năm 1936 và mùi dầu hỏa còn nồng trên cổ tay áo, lớp mặt nạ đạo mạo suốt hai mươi năm của Luật sư Trịnh Quang Toàn sụp đổ hoàn toàn. Lão khuỵu gối xuống nền gạch bông hoa văn Đông Dương, giọng vỡ vụn thừa nhận toàn bộ kế hoạch dựng phòng kín để ngăn bản di chúc kiểm toán đường dây tuồn cổ vật giả ra nước ngoài.',
        'Trong cơn tuyệt vọng bị dồn tới chân tường, Trịnh kéo theo luôn đồng lõa của mình: chính Vũ Hoàng Nam là kẻ đã bán đứng cha, cung cấp mật mã két sắt và khóa phòng trưng bày trong suốt năm năm để lấy tiền trả nợ cờ bạc, thậm chí đồng ý chia chác phần sổ đỏ biệt thự ngay trong đêm án mạng. Bị còng tay áp giải qua đại sảnh, Hoàng Nam gục đầu im lặng khi nhìn thấy ánh mắt thất vọng đến tận cùng của quản gia Bảy.',
        'Cơn bão tan hẳn khi tia nắng sớm đầu tiên xuyên qua tán xà cừ đẫm nước trên phố Trần Hưng Đạo. Tiếng còi xe cảnh sát vang trầm dọc con phố cổ đầy lá rụng. Nhờ bức thư tay của ông Vũ Gia Khánh được bạn niêm phong nguyên vẹn, Vũ Minh Châu được minh oan hoàn toàn khỏi đường dây phục chế giả. Đôi mắt cô gái trẻ vẫn đỏ hoe nhưng đã ánh lên sự thanh thản khi ký biên bản bàn giao toàn bộ số cổ vật thật còn lại cho Bảo tàng Lịch sử Quốc gia đúng như di nguyện cuối cùng của ông nội.',
        'Trước lúc rời khỏi cổng sắt rỉ sét, bạn thoáng dừng bước quay lại nhìn Bác sĩ Lê Lan Anh đang đứng lặng bên hiên vườn sau giúp cảnh sát hoàn tất biên bản y tế. Cô ta khẽ gật đầu chào bạn bằng nụ cười nhã nhặn thường ngày — một nụ cười khiến bản năng điều tra viên trong bạn chợt gợn lên một câu hỏi mơ hồ chưa kịp gọi tên, như làn sương mỏng còn vương trên mái ngói cổ.',
        'Bạn cài lại cúc áo măng-tô, hít sâu mùi đất ẩm và hoa sữa sớm đầu thu Hà Nội rồi sải bước ra phố lớn. Một án mạng phòng kín tưởng chừng bất khả xâm phạm đã được giải mã trọn vẹn bằng lý trí pháp chứng không khoan nhượng — thêm một trang hồ sơ rực sáng trong sổ tay của Trần Minh Khuê.',
      ],
      briefParagraphs: [
        'Trước chuỗi chứng cứ vật lý không thể chối cãi, Luật sư Trịnh Quang Toàn sụp đổ nhận tội dựng hiện trường phòng kín và khai luôn đồng lõa Vũ Hoàng Nam đã cung cấp mật mã két sắt để tuồn cổ vật giả.',
        'Bình minh lên trên phố cổ sau cơn bão. Minh Châu được minh oan hoàn toàn và trao trả cổ vật thật cho bảo tàng đúng di nguyện của ông nội. Bạn khép lại sổ tay pháp chứng, bước ra khỏi cổng sắt biệt thự cổ khi nắng sớm vừa lên.',
      ],
      choices: [],
      ending: {
        id: 'amdm_true',
        code: 'TRUE DETECTIVE · 1/6',
        title: 'Sự Thật Phơi Bày',
        subtitle: 'Phá giải trọn vẹn án mạng phòng kín, đưa cả hung thủ trực tiếp lẫn đồng lõa ra ánh sáng.',
        tier: 'true',
        summary:
          'Bằng óc quan sát pháp chứng sắc bén và chuỗi vật chứng chặt chẽ suốt 15 chương, bạn đã bóc trần thủ thuật hẹn giờ 35 phút, lối ống khói 1936 và bảo vệ trọn vẹn người vô tội.',
      },
    },

    end_hidden_mastermind: {
      id: 'end_hidden_mastermind',
      chapter: 15,
      chapterTitle: 'Kết cục · Kẻ đứng sau màn mưa',
      location: 'Sân vườn sau biệt thự · 5 giờ 45 sáng',
      paragraphs: [
        'Cả đại sảnh chết lặng như hóa đá khi bạn không dừng lại ở Luật sư Trịnh Quang Toàn, mà cầm chiếc ống nghiệm chứa viên nang vỏ kép cùng mẩu báo năm 2016 bước thẳng về phía góc tối nơi Bác sĩ Lê Lan Anh đang đứng. Từng lời phân tích dược lý lạnh buốt của bạn bóc trần sự thật kinh hoàng nhất của đêm bão: một luật sư thuần túy không bao giờ biết cách dùng màng gelatin kép và than hoạt tính để tạo độ trễ hấp thụ xyanua chuẩn xác đúng 10 phút từ 22 giờ 30 đến 22 giờ 40.',
        '“Ông Lê Văn Tùng — cha của bác sĩ — đã tự sát đúng mười năm trước vì lô gốm giả do ông Khánh thẩm định và Luật sư Trịnh ký điều khoản miễn trừ,” giọng bạn trầm xuống giữa tiếng mưa rơi tí tách ngoài hiên. “Bác sĩ nhẫn nhịn suốt một thập kỷ, chờ đúng lúc ông Khánh sắp phát hiện thân phận mình và sắp kiểm toán văn phòng của Trịnh, liền chủ động trao viên thuốc tử thần cho Trịnh mượn tay hạ độc — rồi lạnh lùng tung lời khai mốc 22 giờ 33 để đẩy chính lão luật sư vào tù cùng lúc với cái chết của ông Khánh. Một mũi tên trúng hai đích hoàn hảo!”',
        'Luật sư Trịnh Quang Toàn ngẩng phắt đầu lên, đôi mắt trừng lớn đầy kinh hoàng lẫn bàng hoàng nhận ra mình chỉ là con cờ thí bị dắt mũi từ đầu đến cuối. Trong khoảnh khắc ấy, chiếc mặt nạ dịu dàng suốt mười năm của Bác sĩ Lê Lan Anh chậm rãi rơi xuống. Cô không gào thét, không chối cãi — chỉ khẽ mở nắp chiếc mặt dây chuyền bạc có bức ảnh đen trắng của người cha quá cố, khóe môi vẽ lên một nụ cười vừa lạnh lẽo vừa nhẹ nhõm đến xé lòng: “Cô xuất sắc hơn tôi tính toán nhiều, cô Khuê ạ. Nếu đêm nay người có mặt không phải cô, ván cờ mười năm của tôi đã khép lại không một vết xước.”',
        'Khi ánh bình minh xám bạc rọi qua hàng rào sắt, cả ba kẻ mang tội — Luật sư Trịnh, Vũ Hoàng Nam và Bác sĩ Lê Lan Anh — lần lượt bị áp giải ra xe cảnh sát giữa tiếng còi vang vọng phố cổ. Minh Châu ôm chặt quản gia Bảy đứng trên bậc thềm đá nhìn theo, còn khu vườn sau biệt thự ngập đầy cánh hoa cúc nát sau cơn giông.',
        'Bạn đứng rất lâu dưới mái hiên rêu phong nhìn làn sương sớm bảng lảng trên phố Trần Hưng Đạo, cảm nhận rõ sức nặng của nghề điều tra viên trên đôi vai mình. Những vụ án đáng sợ nhất trên đời chưa bao giờ đến từ lòng tham bộc phát trong một đêm mưa — mà sinh ra từ những vết thương quá khứ bị chôn giấu, âm thầm mài sắc suốt mười năm ròng trong im lặng.',
      ],
      briefParagraphs: [
        'Suy luận đỉnh cao giúp bạn vén nốt lớp mặt nạ thứ hai: Bác sĩ Lê Lan Anh mới là chủ mưu dược lý đã chế viên nang xyanua giải phóng chậm, mượn tay Luật sư Trịnh để vừa giết ông Khánh vừa đẩy Trịnh vào tù nhằm trả mối thù năm 2016 cho cha ruột.',
        'Trước chứng cứ viên nang vỏ kép và hồ sơ quá khứ, Lan Anh mỉm cười lạnh lẽo thừa nhận tất cả. Khi cả ba kẻ thủ ác bị áp giải dưới sương sớm phố cổ, bạn chợt thấm thía rằng mối hận nuôi dưỡng suốt một thập kỷ mới là thứ độc dược đáng sợ nhất.',
      ],
      choices: [],
      ending: {
        id: 'amdm_mastermind',
        code: 'SECRET ENDING · 2/6',
        title: 'Ván Cờ Hoàn Hảo Bị Phá',
        subtitle: 'Nhìn thấu lớp mặt nạ thứ hai mà ngay cả hung thủ trực tiếp cũng không hề hay biết.',
        tier: 'secret',
        summary:
          'Bạn đạt đến đỉnh cao suy luận khi ghép nối dược lý học với bi kịch năm 2016, lật tẩy hoàn toàn kiến trúc sư y khoa đứng sau màn kịch phòng kín đêm bão.',
      },
    },

    end_gray_justice: {
      id: 'end_gray_justice',
      chapter: 15,
      chapterTitle: 'Kết cục · Bí mật gia tộc ngủ yên',
      location: 'Quán cà phê góc phố Trần Hưng Đạo · Một tuần sau',
      paragraphs: [
        'Luật sư Trịnh Quang Toàn bị bắt giữ ngay trong rạng sáng hôm ấy với trọn bộ vật chứng không thể chối cãi về tội danh sát hại ông Vũ Gia Khánh và dàn dựng án mạng phòng kín. Tuy nhiên, dựa trên bức thư tay cuối đời của nạn nhân cùng thỏa thuận âm thầm được bạn bảo đảm bằng uy tín nghề nghiệp, tập hồ sơ về 80% cổ vật bị đánh tráo giả đã được khép lại trong phạm vi nội bộ Hội đồng Di sản để tiến hành thu hồi lặng lẽ, tránh biến tên tuổi cả đời của nhà sưu tầm Vũ Gia Khánh thành tâm điểm búa rìu dư luận.',
        'Vũ Hoàng Nam buộc phải ký văn bản từ bỏ toàn bộ quyền thừa kế và tự ra trình diện về khoản gian lận tài chính riêng để đổi lấy việc không kéo tên xưởng vẽ của cô cháu gái vào vòng xoáy truyền thông. Nhờ đó, Minh Châu giữ được sự bình yên quý giá để đưa mẹ sang nước ngoài tiếp tục phác đồ điều trị ung thư, còn quản gia già ông Bảy vẫn ở lại trông nom căn biệt thự Pháp cổ đang chờ ngày chuyển thành không gian trưng bày văn hóa phi lợi nhuận.',
        'Một tuần sau cơn bão, Hà Nội trở lại những ngày thu nắng hanh vàng và gió heo may dịu nhẹ. Bạn ngồi bên chiếc bàn gỗ nhỏ tầng hai của một quán cà phê cũ nhìn xuống hàng xà cừ phố Trần Hưng Đạo, trước mặt là ly cà phê trứng nóng còn vương lớp bọt kem thơm lừng và tấm bưu thiếp vẽ tay bằng màu nước mà Minh Châu vừa gửi từ sân bay.',
        'Trên mặt sau tấm bưu thiếp chỉ có hai dòng chữ nắn nót: “Cảm ơn chị Khuê vì không chỉ tìm ra sự thật, mà còn giữ lại cho em một lý do để tiếp tục tin vào lòng người.” Bạn khẽ đặt tấm bưu thiếp vào giữa trang cuối cuốn sổ tay điều tra, nơi bản phác thảo căn phòng kín năm 1936 vẫn còn nằm im lìm.',
        'Ngoài khung cửa sổ, dòng người phố cổ trôi qua êm ả như chưa từng có một đêm giông bão kinh hoàng. Kẻ trực tiếp xuống tay đã phải trả giá trước pháp luật — dù trong lòng bạn hiểu rõ công lý lần này mang một khoảng xám lặng lẽ, nơi lý trí thép của pháp chứng chấp nhận cúi mình một phân trước lòng trắc ẩn dành cho những người ở lại.',
      ],
      briefParagraphs: [
        'Luật sư Trịnh phải trả giá trước pháp luật về tội giết người phòng kín, nhưng bí mật 80% cổ vật giả được xử lý thu hồi kín đáo để giữ trọn danh dự cuối đời của ông Khánh và tương lai chữa bệnh cho mẹ con Minh Châu.',
        'Một tuần sau, ngồi bên ly cà phê trứng dưới nắng thu phố cổ đọc tấm bưu thiếp cảm ơn của Minh Châu, bạn khép lại tập hồ sơ. Công lý đã được thực thi — theo một khoảng xám trầm lắng và nhân hậu.',
      ],
      choices: [],
      ending: {
        id: 'amdm_gray',
        code: 'GOOD ENDING · 3/6',
        title: 'Khoảng Xám Công Lý',
        subtitle: 'Trừng trị kẻ sát nhân nhưng giữ lại sự bình yên cho người vô tội còn ở lại.',
        tier: 'good',
        summary:
          'Bằng sự tín nhiệm và bản lĩnh điềm tĩnh, bạn cân bằng giữa lý trí pháp chứng với lòng trắc ẩn, khép lại bi kịch gia tộc họ Vũ một cách êm đẹp nhất.',
      },
    },

    end_wrong_accusal: {
      id: 'end_wrong_accusal',
      chapter: 15,
      chapterTitle: 'Kết cục · Hung thủ lọt lưới',
      location: 'Hiên biệt thự phố cổ · Sáng sớm sau cơn bão',
      paragraphs: [
        'Lời buộc tội vội vàng của bạn nhắm thẳng vào Vũ Hoàng Nam như một cái phao cứu sinh bất ngờ ném về phía kẻ thủ ác thực sự. Hoàng Nam bị tạm giữ khi lực lượng chức năng tiếp cận biệt thự lúc rạng sáng với cáo buộc mở két sắt trái phép, tiếp tay làm giả cổ vật và nghi vấn phóng hỏa phòng lưu trữ — nhưng trước sự thiếu vắng chứng cứ trực tiếp liên kết hắn với chiếc đồng hồ dừng lúc 22 giờ 40 lẫn vết cứa dây cước, hồ sơ giết người lập tức rơi vào bế tắc.',
        'Trong lúc hỗn loạn bàn giao hiện trường dưới ánh đèn xe cảnh sát nhấp nháy xanh đỏ, không ai để ý Luật sư Trịnh Quang Toàn đã bình thản quay vào phòng rửa tay thay chiếc áo vest dính dầu hỏa, âm thầm thu hồi nốt sợi dây cước dự phòng và đóng kín cánh cửa bí mật sau chiếc tủ chén cổ. Còn Bác sĩ Lê Lan Anh chỉ lặng lẽ cất lọ thuốc trợ tim vào túi đồ y tế rồi bước ra sân vườn hít thở khí trời sau mưa.',
        'Hai tuần sau, luật sư bào chữa do chính văn phòng Luật sư Trịnh cử tới dễ dàng bác bỏ cáo buộc giết người đối với Hoàng Nam vì ngoại phạm lúc 23 giờ 15 và sự thiếu chặt chẽ của chuỗi tang vật; vụ án mạng trong thư phòng khóa chốt đồng chính thức bị xếp vào diện án tồn đọng thiếu chứng cứ. Căn biệt thự Pháp cổ bị bán đấu giá chóng vánh để thanh toán nợ nần, đẩy Minh Châu cùng người mẹ bệnh nặng vào cảnh trắng tay.',
        'Bạn đứng ngoài hiên đá ướt lạnh trong buổi sáng cuối cùng rời khỏi hiện trường, nhìn bóng Luật sư Trịnh Quang Toàn điềm đạm xách chiếc cặp da đen bước lên chiếc sedan bóng loáng đậu dưới tán xà cừ. Trước khi cửa xe khép lại, lão khẽ ngoái đầu nhìn bạn qua cặp kính gọng vàng — một nụ cười mỉa mai lạnh toát lướt qua khóe miệng, còn phía xa trên bậc thềm, Bác sĩ Lan Anh cũng khẽ buông chiếc mặt dây chuyền bạc xuống ngực áo.',
        'Đêm mưa phố cổ đã kết thúc, nắng sớm đã hong khô những vệt bùn trên bậc gạch Đông Dương — nhưng cảm giác thất bại đắng ngắt như mùi hạnh nhân vẫn bám riết lấy tâm trí Trần Minh Khuê. Chỉ cần bỏ sót một mắt xích chứng cứ hoặc nóng vội ở giây cuối cùng, hung thủ thực sự sẽ ung dung bước qua ngay trước mắt bạn.',
      ],
      briefParagraphs: [
        'Việc vội vàng kết luận Vũ Hoàng Nam là hung thủ duy nhất khiến vụ án giết người rơi vào bế tắc vì thiếu chứng cứ vật lý khớp với thủ thuật phòng kín. Luật sư Trịnh kịp xóa sạch dấu vết và bình thản rời khỏi biệt thự trong rạng sáng.',
        'Nhìn nụ cười lạnh lướt qua khóe miệng lão luật sư trước khi cửa xe khép lại, bạn chợt rùng mình nhận ra hung thủ thực sự đã lọt lưới ngay trước mắt mình. Hãy thử quay lại thu thập kỹ hơn vật chứng lò sưởi, lối ống khói và bí mật thuốc tim!',
      ],
      choices: [],
      ending: {
        id: 'amdm_cold_case',
        code: 'BAD ENDING · 4/6',
        title: 'Hung Thủ Lọt Lưới',
        subtitle: 'Kết luận vội vàng khiến kẻ thủ ác kịp xóa dấu vết và bước ra khỏi hiện trường với nụ cười lạnh.',
        tier: 'dark',
        summary:
          'Bỏ lỡ chuỗi vật chứng then chốt quanh lò sưởi, chiếc cặp da và viên nang thuốc tim khiến án mạng phòng kín trở thành án tồn đọng. Hãy chơi lại để lật tẩy đúng hung thủ!',
      },
    },
  },
  statCollapseEndings: [
    {
      statKey: 'credibility',
      threshold: 15,
      chapterTitle: 'Mất sạch tín nhiệm · Bị đuổi khỏi hiện trường',
      location: 'Cổng sắt biệt thự phố Trần Hưng Đạo · 2 giờ sáng dưới mưa bão',
      paragraphs: [
        '“Đủ rồi, cô Trần Minh Khuê! Cô đang trong kỳ nghỉ phép, được mời tới đây với tư cách chứng nhân trung lập chứ không có bất kỳ lệnh khám xét nào trong tay!” Giọng nói tròn trịa nhưng sắc lạnh như lưỡi dao của Luật sư Trịnh Quang Toàn vang lên giữa đại sảnh, cắt ngang lời chất vấn nóng nảy của bạn. Ngay bên cạnh lão, Vũ Hoàng Nam khoanh tay đầy giận dữ, còn cả Bác sĩ Lan Anh lẫn Minh Châu đều lùi lại nửa bước với ánh nhìn e dè mệt mỏi sau hàng loạt bước đi thiếu quy trình và những cáo buộc vội vàng của bạn suốt đêm qua.',
        'Ngay cả quản gia già ông Bảy — người vốn kính trọng chuyên môn pháp chứng của bạn nhất — cũng chỉ biết cúi đầu thở dài trước yêu cầu niêm phong thư phòng theo đúng luật dân sự của vị luật sư gia tộc. “Với tư cách đại diện pháp lý của gia đình họ Vũ, tôi chính thức yêu cầu cô bàn giao lại toàn bộ tài sản riêng trong nhà và rời khỏi biệt thự ngay lập tức. Chúng tôi sẽ chờ cơ quan chức năng chính quy tới tiếp nhận vào rạng sáng!”',
        'Cánh cửa sắt rèn đen kịt khép sầm sau lưng bạn giữa màn mưa xối xả đổ xuống tán xà cừ phố Trần Hưng Đạo. Nước mưa lạnh buốt táp thẳng vào mặt, cuốn trôi cả cảm giác sắc lạnh tự tin mà bạn vẫn tự hào suốt năm năm làm nghề. Sau ô cửa sổ tầng hai mập mờ ánh đèn dầu, bạn thoáng thấy bóng dáng ai đó lặng lẽ kéo rèm che lại — và hiểu rõ trong ba tiếng đồng hồ trước bình minh, tro pháo trong lò sưởi, dấu giày lối ống khói và chiếc khuy măng-sét bạc sẽ biến mất không còn dấu vết.',
        'Sáng hôm sau, khi tổ khám nghiệm chính thức tới nơi, hiện trường căn phòng kín năm 1936 đã được dọn dẹp sạch sẽ tới mức hoàn hảo để khép lại bằng kết luận tự sát đáng tiếc. Đứng ngoài dải băng vàng dưới cơn mưa phùn sớm mai, bạn hiểu bài học đắt giá nhất của nghề điều tra: không có niềm tin của nhân chứng, mọi trực giác dù sắc bén tới đâu cũng chỉ là con số không.',
      ],
      briefParagraphs: [
        'Những bước đi nóng vội, thiếu giữ hiện trường và các màn đối đầu thiếu chuẩn bị khiến bạn đánh mất hoàn toàn sự tín nhiệm của cả năm người trong biệt thự.',
        'Luật sư Trịnh lạnh lùng dùng quyền đại diện pháp lý trục xuất bạn ra khỏi cổng sắt dưới màn mưa lúc 2 giờ sáng — đủ thời gian để hung thủ xóa sạch toàn bộ tang vật phòng kín trước khi cảnh sát chính quy kịp tới.',
      ],
      ending: {
        id: 'amdm_sad_removed',
        code: 'SAD ENDING · 5/6',
        title: 'Bị Đuổi Khỏi Hiện Trường',
        subtitle: 'Mất đi lòng tin của mọi người trong nhà, bạn buộc phải đứng ngoài cánh cổng sắt nhìn hung thủ xóa sạch dấu vết.',
        tier: 'sad',
        summary:
          'Chỉ số Tín nhiệm tụt xuống mức báo động khiến gia đình họ Vũ tước quyền tiếp cận hiện trường trước khi bạn kịp hoàn thiện chuỗi chứng cứ.',
      },
    },
    {
      statKey: 'deduction',
      threshold: 15,
      chapterTitle: 'Suy luận rối loạn · Lạc lối trong màn sương giả',
      location: 'Hành lang tối biệt thự Pháp cổ · 3 giờ 15 sáng',
      paragraphs: [
        'Trang sổ tay trên bàn dày đặc những mũi tên gạch chéo mâu thuẫn nhau đến chóng mặt. Mốc 22 giờ 40, tiếng súng lúc 23 giờ 15, gấu áo ướt bùn, lọ xyanua xưởng vẽ và cánh cửa khóa chốt đồng đan xen thành một mê cung không lối thoát trong đầu bạn. Bởi quá nhiều lần chạy theo những manh mối giả do kẻ thủ ác cố tình rải ra và bỏ qua quy trình kiểm chứng logic cơ bản, toàn bộ chuỗi suy luận của chuyên gia pháp chứng Trần Minh Khuê đã hoàn toàn rạn vỡ.',
        'Giữa lúc bạn đang giật mình nhận ra giả thuyết mình theo đuổi suốt hai tiếng qua hoàn toàn sụp đổ, bóng đèn dự phòng trên trần thư viện chợt lóe lên rồi tắt phụt. Trong mùi dầu thông trộn lẫn mùi hạnh nhân thoang thoảng phả ra từ bóng tối, tiếng bước chân cực nhẹ dừng lại ngay sau lưng chiếc ghế gỗ. Bạn chưa kịp xoay người bật đèn pin thì một lực đánh chuẩn xác từ góc khuất đã khiến ánh sáng trước mắt tối sầm lại.',
        'Khi bạn tỉnh dậy giữa tiếng còi xe cảnh sát vang vọng ngoài phố lúc rạng đông, chiếc túi đựng mẫu vật chứng cùng cuốn sổ ghi chép đã không cánh mà bay, còn cánh cửa khoang bảo trì ống khói sau tủ chén cổ đóng im lìm như chưa từng tồn tại. Những lời trình bày chắp vá, thiếu mạch lạc của bạn trước tổ điều tra chỉ nhận lại những cái lắc đầu ái ngại của đồng nghiệp cũ.',
        'Qua khung cửa sổ đọng hơi sương, bạn nhìn thấy Bác sĩ Lê Lan Anh bình thản bung chiếc ô đen bước qua cổng sắt biệt thự dưới ánh nắng nhạt đầu ngày. Cô dừng lại một nhịp rất khẽ, xoay mặt về phía tầng hai với nụ cười tĩnh lặng không thể đọc vị — ván cờ mười năm trong căn biệt thự Pháp cổ đã khép lại trọn vẹn trong màn sương giả mà bạn không bao giờ tìm được đường ra.',
      ],
      briefParagraphs: [
        'Liên tiếp sa vào bẫy đánh lạc hướng và bỏ qua các mắt xích logic then chốt khiến chuỗi suy luận của bạn rối tung không thể ghép nổi bức tranh sự thật.',
        'Lợi dụng lúc bạn mất phương hướng giữa đêm cúp điện, hung thủ nhẹ nhàng đánh gục bạn cướp sạch túi tang vật rồi xóa dấu vết. Sáng hôm sau, vụ án phòng kín chìm vào bế tắc vĩnh viễn trong màn sương giả.',
      ],
      ending: {
        id: 'amdm_sad_trapped',
        code: 'DARK ENDING · 6/6',
        title: 'Lạc Lối Trong Màn Sương Giả',
        subtitle: 'Mắc kẹt trong chính mê cung giả thuyết sai lầm do kẻ thủ ác giăng sẵn từ đầu đêm bão.',
        tier: 'dark',
        summary:
          'Chỉ số Suy luận sụp đổ khiến bạn sập bẫy đánh lạc hướng của hung thủ, để mất tang vật và vĩnh viễn không thể vén màn bí mật căn phòng kín.',
      },
    },
  ],
}
