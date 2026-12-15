import type { StoryDefinition } from '../../types/story'

export const nuDongChuHoiAn: StoryDefinition = {
  id: 'nu-dong-chu-hoi-an',
  slug: 'nu-dong-chu-hoi-an',
  title: 'Nữ Đông Chủ Thương Cảng Hội An',
  genre: 'Xuyên Không Làm Giàu',
  genreSlug: 'xuyen-khong',
  subgenres: ['Xuyên Không', 'Lịch Sử Việt Nam', 'Thương Chiến'],
  accentColor: '#e89c40',
  glowColor: 'rgba(232, 156, 64, 0.36)',
  coverImage: './covers/nu-dong-chu-hoi-an.svg',
  protagonist: 'Trần Ngọc Diệu',
  protagonistAge: '24 tuổi',
  protagonistSummary:
    'Chuyên gia chuỗi cung ứng và xuất nhập khẩu thế kỷ 21 xuyên không về thương cảng Hội An (Faifo) thế kỷ 17, tiếp quản thương hội tơ lụa & gốm Chu Đậu bên bờ phá sản giữa vòng vây chủ nợ Nhật Bản, thương nhân Hà Lan và thế lực hắc ám.',
  readCountDisplay: '8',
  estimatedMinutes: 39,
  totalEndings: 6,
  hook: 'Tỉnh dậy giữa đêm đèn lồng đỏ rực bên bến sông Hoài năm 1636, bạn đang đứng trước mũi tàu Châu Ấn Nhật Bản đòi siết kho tơ lụa vì món nợ ba nghìn lạng bạc quá hạn, còn thương hội đối thủ đã chìa sẵn văn tự ép bán rẻ bến bãi. Chỉ có khối óc logistics hiện đại và lòng quả cảm mới giúp bạn đưa hàng Việt vượt sóng ra đại dương!',
  synopsis:
    'Đang điều phối một chuyến tàu container xuyên Thái Bình Dương, chuyên gia logistics Trần Ngọc Diệu bất ngờ xuyên không về thương cảng Hội An thế kỷ 17 trong thân xác nữ đông chủ 24 tuổi cùng tên. Phụ thân vừa lâm bệnh qua đời, để lại Trần Gia Thương Hội với kho lụa Mã Châu bị kẻ gian phá hoại, lò gốm men lam thất thoát, khoản nợ ba nghìn lạng bạc treo lơ lửng trước mũi tàu Châu Ấn Nhật Bản và Thương hội Hắc Long câu kết quan tham chờ ngày nuốt chửng bến tàu số Ba. Giữa những thương thuyền Đông Ấn Hà Lan sắc lạnh, mùa bão biển Đông cuồng nộ và vị thủy thủ trưởng bí ẩn Nguyễn Hải Đăng mang mật lệnh Phủ Chúa, từng quyết định kinh doanh của bạn sẽ quyết định vận mệnh cả thương hội — vươn lên thành huyền thoại đại dương hay trắng tay giữa đêm mưa phố Hội.',
  openingTip:
    'Trên thương trường cổ đại, lòng tham nóng vội và sự thỏa hiệp về chất lượng là lưỡi dao tự sát. Hãy giữ vững ba trụ cột Ngân lượng, Uy tín thương cảng và Lòng người — nếu bất kỳ thanh Ngân lượng hay Uy tín nào sụt xuống mức báo động (≤ 15), cơ nghiệp Trần gia sẽ lập tức sụp đổ!',
  characters: [
    {
      name: 'Trần Ngọc Diệu',
      role: 'Bạn nhập vai · Nữ đông chủ Trần Gia Thương Hội',
      tagline: 'Tư duy chuỗi cung ứng thế kỷ 21 ẩn sau nụ cười điềm tĩnh của nữ thương nhân sông Hoài.',
      avatarInitials: 'ND',
      accent: '#e89c40',
    },
    {
      name: 'Nguyễn Hải Đăng',
      role: 'Thủy thủ trưởng · Mật thám Phủ Chúa Đàng Trong',
      tagline: 'Sạm nắng gió biển Đông, thông thạo từng dải đá ngầm Cù Lao Chàm và nắm giữ bí mật thuế cảng.',
      avatarInitials: 'HĐ',
      accent: '#40c8f0',
    },
    {
      name: 'Takahashi Kenji',
      role: 'Chủ tàu Châu Ấn Thuyền Nhật Bản',
      tagline: 'Thương nhân Nagasaki trọng chữ tín hơn vàng ròng, vừa là chủ nợ khắt khe vừa là bậc tri âm thương đạo.',
      avatarInitials: 'TK',
      accent: '#e06050',
    },
    {
      name: 'Lý Bá Hổ',
      role: 'Hội trưởng Thương hội Hắc Long',
      tagline: 'Kẻ thao túng bến bãi phía Đông sông Hoài, bất chấp thủ đoạn câu kết quan tham và hải tặc.',
      avatarInitials: 'BH',
      accent: '#b070e8',
    },
    {
      name: 'Pieter van der Meer',
      role: 'Đại diện Công ty Đông Ấn Hà Lan (VOC)',
      tagline: 'Lạnh lùng thực dụng, chỉ cúi đầu trước phẩm cấp thượng hạng và kỷ luật giao hàng tuyệt đối.',
      avatarInitials: 'PM',
      accent: '#40d888',
    },
  ],
  stats: [
    {
      key: 'treasury',
      label: 'Ngân lượng',
      initial: 45,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'standing',
      label: 'Uy tín thương cảng',
      initial: 45,
      min: 0,
      max: 100,
      color: '#40c8f0',
    },
    {
      key: 'loyalty',
      label: 'Lòng người',
      initial: 45,
      min: 0,
      max: 100,
      color: '#40d888',
    },
  ],
  startNodeId: 'ch1_hoai_night',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết xuyên không làm giàu lịch sử Việt Nam "Nữ Đông Chủ Thương Cảng Hội An". Nhân vật chính là Trần Ngọc Diệu (chuyên gia logistics thế kỷ 21 xuyên về thương cảng Hội An / Faifo thế kỷ 17). Văn phong giàu màu sắc lịch sử Đàng Trong, sống động cảnh đèn lồng sông Hoài, thương thuyền Nhật Bản, Đông Ấn Hà Lan, làng lụa Mã Châu, gốm men lam và những màn thương chiến căng thẳng sắc bén.',
  nodes: {
    // =========================================================================
    // CHƯƠNG 1 — ĐÊM ĐÈN LỒNG ĐÒI NỢ TRÊN BẾN SÔNG HOÀI
    // =========================================================================
    ch1_hoai_night: {
      id: 'ch1_hoai_night',
      chapter: 1,
      chapterTitle: 'Đêm đèn lồng đòi nợ trên bến sông Hoài',
      location: 'Bến tàu số Ba · Thương quán Trần gia, Hội An · Đêm tháng Ba năm 1636',
      paragraphs: [
        'Mùi nước sông lợ quyện cùng hương quế, hồ tiêu và dầu rái nồng nàn xộc thẳng vào khoang mũi, kéo bạn thoát khỏi cơn choáng váng sau vụ tai nạn container ngoài cảng biển thế kỷ hai mươi mốt. Mở mắt ra, trước mặt bạn không còn màn hình radar vận tải mà là hàng trăm chiếc đèn lồng giấy dó nhuộm đỏ đong đưa theo gió nồm, soi bóng dài rực rỡ xuống mặt sông Hoài đang dập dềnh sóng vỗ. Bạn cúi nhìn tay áo lụa mộc rộng vành và đôi bàn tay mảnh khảnh còn dính vết mực tàu — ký ức xa lạ ùa về như thác đổ: bạn là Trần Ngọc Diệu, hai mươi bốn tuổi, vừa trở thành nữ đông chủ bất đắc dĩ của Trần Gia Thương Hội sau khi phụ thân lâm trọng bệnh qua đời nửa tháng trước.',
        'Chưa kịp hít trọn một hơi gió đêm phố Hội, tiếng cồng đồng trầm đục đã vang lên từ mũi chiếc Châu Ấn Thuyền đồ sộ vừa cập sát cầu cảng gỗ lim. Dọc thân thuyền sơn đen vẽ huy hiệu hoa cúc vàng, hơn mười võ sĩ mặc áo haori thẫm đứng ngay ngắn bên bó đuốc cháy rừng rực. Người bước xuống đầu tiên là một thương nhân Nhật Bản khoảng ngoài ba mươi, dáng người cao ráo, đuôi mắt dài lạnh lẽo và bên hông giắt thanh đoản kiếm bọc lụa chàm — Takahashi Kenji, chủ tàu lớn bậc nhất vùng Nagasaki. Phía sau lưng bạn, ông Bảy quản sự già run rẩy ôm quyển sổ giấy bản dày cộp, giọng lạc đi: “Cô chủ ơi, hạn trả ba nghìn lạng bạc tiền ứng tơ lụa đã quá ba ngày rồi! Lô hàng trong kho lại bị ẩm mốc hơn phân nửa, ông Takahashi đòi sáng mai kéo niêm phong siết kho!”',
        'Như đổ thêm dầu vào lửa, từ phía dãy nhà mái ngói âm dương bên trái, tiếng cười khàn đục vang lên cùng nhịp quạt giấy gõ lạch cạch. Một gã trung niên mặc trường bào gấm tím thêu rồng đen thong thả bước tới, theo sau là đám gia đinh mặt mày bặm trợn tay cầm gậy tầm vông. Hắn là Lý Bá Hổ, hội trưởng Thương hội Hắc Long — kẻ suốt hai năm qua luôn nhòm ngó vị trí đắc địa bậc nhất của bến tàu số Ba nhà họ Trần. Hắn nheo mắt nhìn bạn từ đầu đến chân, chìa ra một tờ khế ước mực còn ướt: “Trần cô nương còn trẻ tuổi, gánh sao nổi món nợ trời giáng này. Ký nhượng lại bến tàu số Ba và hai dãy kho cho Hắc Long với giá hai nghìn lạng đi, ta trả thay cô một phần nợ cho người Nhật, kẻo mai mất sạch cả danh tiếng lẫn mảnh đất cắm dùi!”',
        'Trong sân kho phía sau tấm cửa gỗ khép hờ, hơn năm mươi thợ dệt Mã Châu và phu khuân vác đang đứng tụm lại, ánh mắt đầy hoang mang lo sợ mất kế sinh nhai. Một vài kẻ bị người của Hắc Long đứng ngoài hàng rào rỉ tai xúi giục bỏ việc sang bến Đông. Tiếng sóng sông Hoài vỗ bì bõm vào hàng cọc gỗ lim nghe như nhịp đồng hồ đếm ngược, trong khi ánh mắt sắc như dao của Takahashi Kenji đang khóa chặt lấy từng biểu cảm nhỏ nhất trên gương mặt bạn.',
        'Hít một hơi thật sâu để nén lại cơn run nhẹ của thân xác cũ, bản năng thép của một giám đốc điều hành chuỗi cung ứng lập tức trỗi dậy trong lồng ngực bạn. Món nợ ba nghìn lạng, lô hàng nghi bị phá hoại, đối thủ đứng sẵn chờ thâu tóm và đám nhân công đang lung lay — mọi khủng hoảng đều có điểm vỡ nếu biết đánh đúng mắt xích đầu tiên. Đèn lồng trước hiên chao đảo mạnh trước cơn gió từ Cửa Đại thổi vào: bạn phải chọn nước cờ mở màn ngay lúc này.',
      ],
      briefParagraphs: [
        'Xuyên không về thương cảng Hội An năm 1636 trong thân xác nữ đông chủ Trần Ngọc Diệu, bạn lập tức đối mặt khủng hoảng sinh tử: chủ tàu Châu Ấn Nhật Bản Takahashi Kenji cập bến đòi siết kho vì món nợ ba nghìn lạng bạc quá hạn, còn lô tơ trong kho bị báo hỏng hơn phân nửa.',
        'Cùng lúc đó, hội trưởng Thương hội Hắc Long Lý Bá Hổ chìa sẵn văn tự ép bạn bán tháo bến tàu số Ba, trong khi hàng chục thợ dệt và phu bến phía sau đang hoang mang sắp bỏ việc. Bạn phải lập tức quyết định nước cờ đầu tiên để giữ lấy cơ nghiệp.',
      ],
      choices: [
        {
          id: 'c1_audit_ledger',
          text: 'Bình tĩnh gạt phắt khế ước của Lý Bá Hổ, yêu cầu mở ngay kho niêm phong ngay trong đêm để tự tay kiểm kê phân hạng hàng hóa và đối chất trực tiếp với Takahashi',
          nextNodeId: 'ch2_silk_ledger',
          highlight: true,
          effects: { standing: 6, treasury: 4 },
        },
        {
          id: 'c1_rally_workers',
          text: 'Xin chủ tàu Nhật chờ nửa nén nhang, bước thẳng vào sân kho thắp đuốc trấn an thợ dệt và phu bến, lấy lời hứa minh bạch công xá để ổn định lòng người trước khi thương lượng',
          nextNodeId: 'ch2_warehouse_oath',
          effects: { loyalty: 8, standing: 3 },
        },
        {
          id: 'c1_reckless_bribe',
          text: 'Vội vã sai ông Bảy vét sạch hòm bạc dự phòng trong nhà đem đi đút lót cho tên tuần ty bến cảng nhờ hắn lấy cớ kiểm thuế chặn thuyền Nhật thêm vài ngày',
          nextNodeId: 'ch2_shady_broker',
          isPenaltyTrap: true,
          effects: { treasury: -18, standing: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['kiem ke', 'so sach', 'mo kho', 'phan loai', 'takahashi'],
          response:
            'Phong thái điềm tĩnh đến lạnh lùng của bạn khi yêu cầu mở kho kiểm kê ngay giữa đêm khiến Lý Bá Hổ khựng lại, còn ánh mắt Takahashi Kenji thoáng lóe lên tia hứng thú bất ngờ.',
          targetNodeId: 'ch2_silk_ledger',
          effects: { standing: 6, treasury: 4 },
        },
        {
          keywords: ['tho det', 'cong nhan', 'phu ben', 'tran an', 'long nguoi'],
          response:
            'Giọng nói trong trẻo mà rắn rỏi của bạn vang lên giữa sân kho, lập tức chặn đứng làn sóng hoảng loạn của đám thợ dệt và phu bến.',
          targetNodeId: 'ch2_warehouse_oath',
          effects: { loyalty: 8, standing: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_silk_ledger',
      defaultCustomReaction:
        'Giữa ánh đèn lồng đỏ thẫm bên sông Hoài, khí chất khác hẳn thường ngày của nữ đông chủ họ Trần lập tức làm thay đổi cục diện căng thẳng trên cầu cảng.',
    },

    // =========================================================================
    // CHƯƠNG 2 — BA NHÁNH ĐỐI PHÓ KHỦNG HOẢNG ĐẦU TIÊN
    // =========================================================================
    ch2_silk_ledger: {
      id: 'ch2_silk_ledger',
      chapter: 2,
      chapterTitle: 'Phép phân loại tơ tằm trước mũi kiếm Nhật',
      location: 'Đại sảnh kho tơ Trần gia · Canh hai',
      paragraphs: [
        'Cánh cửa gỗ kiền kiền nặng trịch của nhà kho số Một mở toang, để lộ hàng trăm kiện tơ bọc cói xếp cao tận xà nhà. Mùi ẩm mốc thoang thoảng trong không khí khiến Lý Bá Hổ đứng ngoài thềm nhếch mép cười khẩy, còn các võ sĩ Nhật khẽ đặt tay lên chuôi kiếm. Bạn không hề nao núng, sai thắp thêm sáu ngọn đèn dầu lạc sáng trưng quanh chiếc bàn gỗ dài giữa kho rồi mời Takahashi Kenji ngồi xuống vị trí thượng khách.',
        '“Ông Takahashi là bậc thương nhân lão luyện xứ Phù Tang, hẳn hiểu một kiện hàng hỏng lớp bọc ngoài chưa chắc đã hỏng phần lõi,” bạn cất giọng mạch lạc, tay cầm chiếc dao con rạch dứt khoát ba lớp chiếu cói bọc kiện tơ ở góc ẩm nhất. Dưới ánh đèn vàng rực, lớp tơ ngoài cùng quả thật ố vàng vì thấm nước mưa tạt, nhưng khi bạn lật sâu vào năm tấc lõi bên trong, từng cuộn tơ vàng óng ánh như mật ong mùa thu hiện ra mềm mịn, kéo căng thử không hề đứt sợi. Cả Takahashi lẫn ông Bảy đều tròn mắt kinh ngạc.',
        'Không dừng lại ở đó, bạn nhanh tay chia số hàng trong kho thành ba nhóm rõ rệt ngay trên mặt bàn: nhóm Thượng hạng ánh kim nguyên vẹn dành riêng cho tầng lớp quý tộc Kyoto, nhóm Trung hạng có thể tẩy nhuộm lại bằng lá chàm và vỏ sú để bán cho tàu Minh Hương, và nhóm Thứ phẩm dệt vải thô tiêu thụ nội địa. Vừa tính nhẩm bằng bàn tính gỗ lách cách cực nhanh, bạn vừa chỉ vào một vết sáp niêm phong màu đỏ sẫm khác lạ dính dưới đáy kiện hàng bị ướt: “Hơn nữa, kho nhà tôi lợp ngói hai lớp, mái không hề dột. Nước thấm từ đáy kiện có mùi nước sông lợ — nghĩa là có kẻ cố tình tưới nước sông làm hỏng hàng trước ngày ông cập bến!”',
        'Ánh mắt Takahashi Kenji chợt trở nên cực kỳ sắc bén. Ông ta cầm mảnh sáp niêm phong lạ lên đưa sát mũi ngửi, khẽ nhíu mày: “Thú vị thật. Phụ thân cô ngày trước chỉ biết làm ăn theo lối cũ, còn cô lại dùng phép phân hạng tỉ mỉ như sổ sách ở cảng Nagasaki, lại nhìn ra ngay vết phá hoại. Nhưng Trần cô nương, thuyền ta chờ gió nam thổi mạnh đầu tháng Năm phải nhổ neo về nước. Kho hàng này dù lọc lại cũng chỉ đủ bốn phần số nợ — cô lấy gì đảm bảo sáu phần còn lại?”',
        'Ngoài sân, bóng người của Lý Bá Hổ vẫn lảng vảng nghe ngóng, chỉ chờ thương vụ đổ vỡ là lập tức tung tin Trần gia vỡ nợ khắp phố cảng. Chiếc bàn tính gỗ dưới tay bạn vẫn còn ấm — đây là khoảnh khắc quyết định xem Takahashi sẽ trở thành kẻ siết nợ hay đối tác chiến lược đầu tiên của bạn.',
      ],
      briefParagraphs: [
        'Mở kho kiểm kê ngay trước mặt Takahashi Kenji, bạn chứng minh lô tơ chỉ bị ướt lớp vỏ ngoài còn lõi bên trong vẫn đạt chuẩn thượng hạng, đồng thời phát hiện dấu nước sông lợ và mảnh sáp lạ chứng tỏ có kẻ cố tình phá hoại.',
        'Chủ tàu Nhật tỏ rõ sự kính nể trước tư duy phân loại hàng sắc bén của bạn, nhưng vẫn đặt điều kiện khắc nghiệt: lượng tơ lọc lại mới chỉ đủ bốn phần món nợ ba nghìn lạng, bạn phải chứng minh năng lực bù đắp sáu phần còn lại trước mùa gió nam.',
      ],
      choices: [
        {
          id: 'c2a_propose_grading',
          text: 'Đề nghị gia hạn đúng ba mươi ngày bằng hợp đồng phân hạng tơ ba cấp độ minh bạch, đồng thời đưa dòng gốm men lam Chu Đậu thượng hạng làm tài sản bảo chứng bổ sung',
          nextNodeId: 'ch3_chudau_kiln',
          highlight: true,
          effects: { standing: 7, treasury: 5 },
        },
        {
          id: 'c2a_investigate_tamper',
          text: 'Đặt mảnh sáp niêm phong lạ lên bàn, đề nghị mời Takahashi cùng giữ kín chuyện này để ngay rạng sáng truy ra kẻ tuồn hàng phá hoại dưới bến Chùa Cầu',
          nextNodeId: 'ch3_lantern_wharf',
          effects: { standing: 5, loyalty: 4 },
        },
        {
          id: 'c2a_cut_quality',
          text: 'Nảy ra ý định liều lĩnh: đề nghị đánh bóng lớp tơ ẩm bằng phèn chua rồi trộn lẫn vào hàng thượng hạng giao gấp ngay đêm nay để xóa nhanh nửa món nợ',
          nextNodeId: 'ch3_japanese_quarter',
          isPenaltyTrap: true,
          effects: { standing: -20, treasury: -10 },
        },
      ],
      customReactions: [
        {
          keywords: ['gom', 'chu dau', 'gia han', 'hop dong', 'ba muoi ngay'],
          response:
            'Đề nghị kết hợp tơ phân hạng chuẩn hóa cùng gốm men lam thượng hạng đánh trúng thị hiếu trà đạo Nhật Bản khiến Takahashi lập tức gật đầu đồng ý gia hạn.',
          targetNodeId: 'ch3_chudau_kiln',
          effects: { standing: 7, treasury: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_chudau_kiln',
      defaultCustomReaction:
        'Sự tự tin sắc sảo của bạn khiến Takahashi Kenji quyết định hạ lệnh hoãn việc niêm phong, trao cho Trần gia một cơ hội chứng minh bản lĩnh.',
    },

    ch2_warehouse_oath: {
      id: 'ch2_warehouse_oath',
      chapter: 2,
      chapterTitle: 'Lời thề dưới mái kho cũ',
      location: 'Sân kho tơ Trần gia · Canh hai',
      paragraphs: [
        'Bạn bước lên chiếc bục gỗ kê thùng hàng giữa sân kho, ánh đuốc bập bùng soi rõ hàng chục gương mặt sạm nắng và những bàn tay chai sần vì guồng tơ của thợ dệt Mã Châu cùng phu bến sông Hoài. Tiếng xì xào lập tức tắt lịm khi bạn cất tiếng không hề run rẩy: “Bà con nghe cho rõ! Nhà họ Trần chưa bao giờ bỏ mặc người làm công, và hôm nay tôi đứng đây càng không bán bến bãi cho Hắc Long để các anh chị phải đi làm thuê bị cắt xén từng hào!”',
        'Thay vì những lời hứa suông thường nghe của các chủ hiệu cổ đại, bạn lập tức công bố một quy chế chưa từng có ở thương cảng Faifo: từ ngày mai, tiền công sẽ được ghi công khai lên bảng gỗ treo trước sân, ai dệt được tấm lụa không lỗi sợi hoặc bốc xếp không rách một kiện hàng sẽ được chia thêm hai phần trăm lợi nhuận chuyến tàu; người phát hiện sâu mọt, ẩm ướt hay kẻ phá hoại được thưởng nóng ngay năm quan tiền đồng. Giữa đám đông, một cô thợ dệt trẻ khoảng mười tám tuổi có đôi mắt sáng tinh anh tên Út Hoa bất ngờ bước lên phía trước, khẽ kéo tay áo bạn.',
        '“Cô chủ ơi, đừng nói lớn,” Út Hoa thì thầm gấp gáp, hơi thở còn run vì hồi hộp, “tối qua lúc em quay lại kho lấy khung cửi bỏ quên, em thấy gã Tư Mập giữ chìa khóa kho phụ lén mở cửa sau cho hai người mặc áo đen của bến Đông khiêng bốn thùng nước sông đổ thẳng vào chân kiện tơ! Trên thắt lưng chúng còn đeo mảnh thẻ gỗ khắc đầu rồng!”',
        'Trong đầu bạn lập tức sáng bừng như tia chớp. Hóa ra lô tơ hỏng không phải thiên tai mà là đòn đánh úp có nội gián! Bạn ra hiệu cho ông Bảy và bốn anh phu khỏe nhất âm thầm vây kín cửa sau kho phụ, tóm gọn gã Tư Mập khi hắn đang định lén ôm túi bạc chuồn ra ngõ nhỏ. Đúng lúc ấy, cánh cổng lớn mở ra: Takahashi Kenji bước vào sân, không khỏi khựng lại trước cảnh hàng trăm ngọn đuốc sáng rực, công nhân xếp hàng ngay ngắn đầy khí thế và kẻ nội gián đang run lẩy bẩy quỳ rạp giữa sân cùng túi bạc có khắc dấu Thương hội Hắc Long.',
        'Takahashi nheo mắt nhìn cảnh tượng trước mặt rồi khẽ cúi đầu chào bạn theo lễ thương nhân tôn kính: “Trần cô nương quả nhiên không tầm thường — trong nửa nén nhang mà vừa thu phục lòng người, vừa bắt gọn kẻ phản bội. Tuy vậy, món nợ ba nghìn lạng vẫn là giấy trắng mực đen. Cô định dùng gì để thuyết phục ta gia hạn chuyến tàu mùa gió nam này?”',
      ],
      briefParagraphs: [
        'Bằng quy chế trả công minh bạch và chia thưởng sản lượng chưa từng có tại Hội An, bạn lập tức ổn định lòng người. Cô thợ trẻ Út Hoa bí mật báo tin gã giữ kho phụ đã thông đồng với người của Hắc Long tưới nước sông phá hoại lô tơ.',
        'Khi Takahashi bước vào sân, bạn đã tóm gọn tên nội gián cùng tang vật. Chủ tàu Nhật khâm phục khí phách của bạn nhưng vẫn đòi một bảo đảm cụ thể để gia hạn khoản nợ ba nghìn lạng bạc.',
      ],
      choices: [
        {
          id: 'c2b_expose_mole',
          text: 'Giao tang vật dấu Hắc Long cho Takahashi kiểm chứng, đề nghị hai bên bắt tay truy dấu kho hàng lậu đêm nay tại Chùa Cầu để đòi bồi thường và gia hạn nợ',
          nextNodeId: 'ch3_lantern_wharf',
          highlight: true,
          effects: { loyalty: 6, standing: 7 },
        },
        {
          id: 'c2b_show_craft',
          text: 'Dẫn Takahashi xem các nghệ nhân Mã Châu và thợ gốm Thanh Hà đang làm việc xuyên đêm, lấy chữ tín toàn bộ liên minh làng nghề bảo chứng cho đơn hàng giao sau ba mươi ngày',
          nextNodeId: 'ch3_chudau_kiln',
          effects: { loyalty: 7, treasury: 4 },
        },
        {
          id: 'c2b_harsh_lockdown',
          text: 'Để lấy lòng chủ nợ, lập tức ra lệnh phạt trừ nửa tháng công toàn bộ nhân công vì tội không trông coi kho cẩn thận, rồi cầm cố luôn xưởng dệt lấy bạc trả lãi gấp',
          nextNodeId: 'ch3_japanese_quarter',
          isPenaltyTrap: true,
          effects: { loyalty: -18, treasury: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['chua cau', 'truy dau', 'hac long', 'noi gian'],
          response:
            'Takahashi siết nhẹ chuôi kiếm, ánh mắt lạnh băng nhìn mảnh thẻ gỗ khắc đầu rồng: kẻ dám phá hoại hàng đặt của Châu Ấn Thuyền tất phải trả giá.',
          targetNodeId: 'ch3_lantern_wharf',
          effects: { loyalty: 6, standing: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_lantern_wharf',
      defaultCustomReaction:
        'Khí thế đồng lòng của hơn năm mươi thợ dệt và phu bến trở thành tấm khiên vững chắc đầu tiên giúp bạn đứng vững trước chủ tàu Nhật.',
    },

    ch2_shady_broker: {
      id: 'ch2_shady_broker',
      chapter: 2,
      chapterTitle: 'Cái giá của túi bạc hối lộ sai người',
      location: 'Quán trà tối gần bến tuần ty · Canh ba',
      paragraphs: [
        'Mưa bụi bất chợt lất phất bay qua mái ngói rêu phong. Chỉ sau một canh giờ từ lúc ông Bảy mang túi bạc ba trăm lạng dự phòng đến nhà tên tuần ty bến cảng họ Đỗ, tin dữ đã dội thẳng vào thương quán như gáo nước lạnh: tên tuần ty kia vốn là tay chân ăn lương hàng tháng của Lý Bá Hổ! Hắn chẳng những nuốt gọn túi bạc mà còn cố tình rêu rao với đám thông ngôn phố Nhật rằng nữ đông chủ họ Trần định dùng tiền bẩn cản trở tàu Châu Ấn kiểm hàng.',
        'Khi bạn vội vã chạy ra bến sông Hoài trong làn gió đêm buốt lạnh, sắc mặt Takahashi Kenji đã trầm xuống như mây đen trước bão. Mấy võ sĩ Nhật đã giăng dây thừng đỏ quanh cửa kho số Một chuẩn bị niêm phong. Đứng bên cạnh, Lý Bá Hổ phe phẩy chiếc quạt giấy cười hả hê: “Ấy chà, Trần cô nương tuổi trẻ mà đã học thói chạy chọt cửa sau rồi sao? Người Phù Tang ghét nhất là kẻ gian manh bất tín đấy!”',
        'Trong lòng bạn thắt lại một cơn đau nhói — một bài học đắt giá ngay ngày đầu xuyên không: thương trường thế kỷ mười bảy không hề đơn giản, hối lộ sai phe chẳng những làm cạn ngân khố mà còn tự tay hủy hoại thứ quý giá nhất của một thương nhân là chữ tín. Ông Bảy quỳ sụp xuống thềm đá tự trách, còn vài anh phu bến đứng nép sau cột gỗ nhìn bạn bằng ánh mắt đầy thất vọng.',
        'Bạn siết chặt nắm tay tới khi móng tay hằn sâu vào lòng bàn tay, ép bản thân phải tỉnh táo tuyệt đối. Không còn đường lùi nữa: bạn bước thẳng qua đám gia đinh Hắc Long, cúi đầu thật sâu trước Takahashi Kenji bằng đúng lễ nghi cúi chào của thương nhân Nhật Bản rồi thẳng thắn thừa nhận sự nóng vội sai lầm của mình, đồng thời giơ ra cuốn sổ kiểm định chất lượng tơ mới phác thảo vội bằng nét chữ sắc sảo.',
        'Takahashi im lặng hồi lâu, tiếng sóng vỗ bến gỗ vang lên nặng nề từng nhịp. Cuối cùng ông ta lạnh nhạt phất tay ra lệnh tạm dừng việc đóng dấu niêm phong: “Một thương nhân dám nhận sai trước mặt đối thủ vẫn còn chút khí cốt. Ta cho cô đúng một ngày để chứng minh Trần gia còn giá trị giao thương — nếu không, hoàng hôn mai ta sẽ tự tay chuyển hợp đồng sang cho Hắc Long.”',
      ],
      briefParagraphs: [
        'Tên tuần ty bến cảng hóa ra là tay chân của Lý Bá Hổ — hắn nuốt sạch túi bạc hối lộ và tung tin xấu khiến Takahashi Kenji nổi giận suýt niêm phong kho ngay trong đêm.',
        'Bạn buộc phải cúi mình nhận sai thẳng thắn để giữ lại cơ hội cuối cùng: chủ tàu Nhật chỉ cho bạn đúng một ngày để chứng minh Trần gia vẫn đủ năng lực và phẩm cách giao thương.',
      ],
      choices: [
        {
          id: 'c2c_visit_japanese_quarter',
          text: 'Sáng sớm tự mình mang mẫu tơ tinh tuyển đến tận phố Nhật dâng trà tạ lỗi và trình bày kế hoạch cung ứng mới thuyết phục Takahashi',
          nextNodeId: 'ch3_japanese_quarter',
          highlight: true,
          effects: { standing: 6, treasury: 3 },
        },
        {
          id: 'c2c_hunt_saboteur',
          text: 'Không ngồi chờ chết — cải trang lần theo tên tuần ty họ Đỗ ra khu vực Chùa Cầu ngay canh tư để tìm bằng chứng Hắc Long thông đồng phá hoại kho hàng',
          nextNodeId: 'ch3_lantern_wharf',
          effects: { standing: 5, loyalty: 5 },
        },
        {
          id: 'c2c_rush_kiln',
          text: 'Ngược thuyền ngay trong đêm lên lò gốm Thanh Hà tìm cách mua chịu lô gốm men lam thế chấp, dù trong tay gần như không còn bạc mặt',
          nextNodeId: 'ch3_chudau_kiln',
          effects: { treasury: 4, loyalty: 4 },
        },
      ],
      customReactions: [
        {
          keywords: ['ta loi', 'pho nhat', 'takahashi', 'tra'],
          response:
            'Sự thẳng thắn không vòng vo của bạn giúp giảm bớt cơn giận của vị chủ tàu Nhật, mở ra cơ hội diện kiến riêng tại trà thất phố Nhật.',
          targetNodeId: 'ch3_japanese_quarter',
          effects: { standing: 6, treasury: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_japanese_quarter',
      defaultCustomReaction:
        'Nuốt xuống bài học cay đắng đầu tiên, bạn gạt sạch mọi hoảng loạn để bắt đầu cuộc lật ngược thế cờ trong gang tấc.',
    },

    // =========================================================================
    // CHƯƠNG 3 — LÒ GỐM MEN LAM, CHÙA CẦU VÀ PHỐ NHẬT
    // =========================================================================
    ch3_chudau_kiln: {
      id: 'ch3_chudau_kiln',
      chapter: 3,
      chapterTitle: 'Men lam Chu Đậu và bí kíp đóng kiện vượt biển',
      location: 'Bến gốm Thanh Hà — Ngã ba sông Thu Bồn · Sáng sớm tinh mơ',
      paragraphs: [
        'Sương sớm còn giăng trắng xóa trên mặt sông Thu Bồn như tấm lụa mỏng, chiếc đò nhỏ của bạn đã cập bến làng gốm ven sông. Khói lò nung củi thông bốc lên nghi ngút, quyện với mùi đất sét ướt và hương cỏ mật ngọt dịu. Giữa sân phơi đầy chum vại đỏ gạch, lão nghệ nhân Tư Chén — người duy nhất tại Quảng Nam còn giữ được bí kíp pha màu men lam chàm gốc Chu Đậu vẽ họa tiết hoa cúc dây và chim phượng — đang thở dài trước ba thùng gốm vỡ nát chất góc tường.',
        '“Không phải lò tôi nung kém, cô Diệu ạ,” lão nghệ nhân lắc đầu ngậm ngùi, “bình men lam xương mỏng thanh thoát đúng gu khách Nhật, nhưng cứ chở xuống Cửa Đại gặp sóng lớn va đập là vỡ mất ba bốn phần! Bán lời chẳng đủ bù hao hụt nên chẳng thương hội nào dám ôm số lượng lớn nữa.” Nghe câu đó, mắt bạn lập tức sáng rực. Trong ngành logistics hiện đại, tỷ lệ vỡ hàng dễ vỡ (fragile cargo damage rate) không phải định mệnh mà chỉ là bài toán kỹ thuật đóng gói chống sốc!',
        'Bạn lập tức xin lão nghệ nhân một chiếc thùng gỗ tạp, hai bao trấu khô mới xay, vài cuộn bẹ chuối phơi dẻo và dây mây đan. Trước ánh mắt tò mò của hơn mười thợ gốm, bạn hướng dẫn họ kỹ thuật đóng kiện hai lớp: lót đáy bằng lớp trấu nén dày một tấc, dùng bẹ chuối quấn chữ thập ôm sát cổ bình, ngăn từng khoang riêng bằng thanh tre chẻ mỏng như tổ ong rồi chèn chặt trấu kín mọi khe hở. Để chứng minh hiệu quả, bạn đích thân ôm chiếc thùng đã niêm phong thả mạnh từ bậc thềm cao ngang ngực xuống nền đất cứng — tiếng bịch trầm vang lên khiến cả sân gốm giật thót, nhưng khi mở nắp ra, sáu chiếc bình men lam bên trong vẫn nguyên vẹn không một vết rạn!',
        'Đúng lúc tiếng vỗ tay trầm trồ của đám thợ gốm vang lên, một giọng nói trầm ấm pha chút trêu chọc cất lên từ phía cầu gỗ sát mép nước: “Cách chèn trấu tổ ong giảm chấn này thật khéo léo. Nhưng cô nương có tính đến chuyện xuống khoang tàu vượt biển bảy ngày gặp hơi nước mặn thì trấu hút ẩm nở ra, ép ngược làm nứt bình không?” Bạn quay phắt lại. Đứng tựa bên chiếc cọc buộc thuyền là một người đàn ông khoảng hai mươi bảy tuổi, mặc áo vải chàm sạm nắng gió, tay cầm một bầu nước đo độ mặn nước sông. Đôi mắt anh sâu thẳm, sáng rực và sắc bén lạ thường — hoàn toàn không giống một phu chèo đò bình thường.',
        '“Tôi là Nguyễn Hải Đăng, thủy thủ trưởng từng đi đủ tuyến từ Cửa Đại ra tới vịnh Nagasaki và eo biển Malacca,” anh khẽ nhếch môi cười, ném cho bạn một mảnh lá chuối khô tẩm nhựa dầu rái, “lót thêm một lớp giấy dầu phết nhựa thông bên ngoài kiện gỗ rồi đặt nghiêng theo trục lắc của boong tàu, tỷ lệ vỡ sẽ giảm xuống dưới hai phần trăm.” Trực giác mách bảo bạn: người đàn ông bí ẩn trước mặt không chỉ hiểu biển cả như lòng bàn tay, mà còn là mảnh ghép quý giá nhất để Trần gia vượt ra khỏi khúc sông chật hẹp này.',
      ],
      briefParagraphs: [
        'Ngược sông Thu Bồn tìm dòng gốm men lam kiểu Chu Đậu đang bị các thương hội chê vì dễ vỡ khi đi biển, bạn áp dụng kỹ thuật đóng kiện tổ ong chèn trấu chống sốc khiến cả làng gốm kinh ngạc.',
        'Đúng lúc đó, vị thủy thủ trưởng bí ẩn Nguyễn Hải Đăng xuất hiện, chỉ thêm bí quyết chống ẩm hơi mặn đại dương bằng giấy dầu nhựa thông. Bạn nhận ra đây là nhân tài hàng hải hiếm có giữa Hội An.',
      ],
      choices: [
        {
          id: 'c3a_hire_haidang',
          text: 'Nhận ra tầm nhìn hàng hải phi thường của Hải Đăng, lập tức mời anh về làm cố vấn vận tải biển cho Trần gia với mức thù lao sòng phẳng và hẹn gặp riêng chiều nay',
          nextNodeId: 'ch4_mystery_sailor',
          highlight: true,
          effects: { loyalty: 6, standing: 6 },
        },
        {
          id: 'c3a_packaging_demo',
          text: 'Cảm ơn lời góp ý sắc bén của Hải Đăng, lập tức ký hợp đồng bao tiêu độc quyền dòng gốm men lam với lão Tư Chén rồi mang mẫu kiện chống sốc đi dự tiệc thương nhân Minh Hương',
          nextNodeId: 'ch4_black_dragon_feast',
          effects: { treasury: 6, loyalty: 5 },
        },
        {
          id: 'c3a_cheap_crates',
          text: 'Chê giấy dầu nhựa thông quá tốn kém, quyết định vẫn đóng sọt tre mỏng giá rẻ cho kịp chuyến giao thử đầu tiên bất chấp cảnh báo của Hải Đăng về sóng Cửa Đại',
          nextNodeId: 'ch4_mystery_sailor',
          isPenaltyTrap: true,
          effects: { treasury: -16, standing: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['hai dang', 'moi', 'thuy thu', 'hop tac', 'co van'],
          response:
            'Nguyễn Hải Đăng thoáng ngạc nhiên trước sự quyết đoán của nữ đông chủ trẻ, rồi khẽ gật đầu hẹn gặp bạn lúc hoàng hôn trên chiếc ghe bầu ở bến Cẩm Nam.',
          targetNodeId: 'ch4_mystery_sailor',
          effects: { loyalty: 6, standing: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_mystery_sailor',
      defaultCustomReaction:
        'Những chiếc bình men lam vẽ hoa cúc dây lấp lánh dưới nắng sớm báo hiệu một mặt hàng chiến lược mới sắp làm chấn động cả thương cảng Hội An.',
    },

    ch3_lantern_wharf: {
      id: 'ch3_lantern_wharf',
      chapter: 3,
      chapterTitle: 'Bóng người dưới mái ngói Chùa Cầu',
      location: 'Chùa Cầu — Giáp ranh phố Nhật và phố Hoa · Canh tư',
      paragraphs: [
        'Sương đêm đặc quánh phủ kín mái ngói cong uốn lượn của Chùa Cầu, nơi những chiếc đèn lồng cuối cùng đã lụi dần chỉ còn ánh sáng leo lét mờ ảo. Lần theo dấu sáp đỏ sẫm tìm thấy trong kho hàng bị phá hoại, bạn khoác chiếc áo tơi nâu cải trang thành người buôn vặt, lặng lẽ nấp sau trụ đá rêu phong sát mép rạch nhỏ chảy dưới chân cầu. Chỉ chưa đầy một khắc sau, hai chiếc thuyền nan không chong đèn lướt êm ru như bóng ma vào sát mố cầu.',
        'Ba gã đàn ông mặc áo ngắn thẫm màu nhanh tay chuyền lên bờ những kiện vải bọc giấy dầu và hai hộp gỗ nhỏ có dấu sáp đỏ y hệt dấu vết tìm thấy trong kho nhà họ Trần. Giọng tên cầm đầu rít khẽ qua kẽ răng: “Lý hội trưởng dặn rồi, lô lụa giả in nhái dấu Trần gia này phải tuồn gấp lên tàu nhỏ sang bến kia trước sáng, còn số sáp thừa vứt sạch xuống rạch!” Tim bạn đập dồn dập — hóa ra Lý Bá Hổ không chỉ phá hoại kho tơ mà còn âm mưu đánh tráo hàng giả để triệt đường sống của Trần gia!',
        'Không may, một viên sỏi dưới đế giày bạn khẽ lăn xuống bậc đá phát ra tiếng động nhỏ. “Ai đó?!” Gã cầm đầu quát khẽ, hai lưỡi đoản đao lập tức rút phăng khỏi vỏ loang loáng ánh trăng mờ, chặn kín hai đầu lối xuống bến rạch. Bốn bóng đen áp sát nhanh như cắt, còn phía sau lưng bạn là dòng nước sâu thẫm.',
        'Vút! Một chiếc sào tre dài bất ngờ từ trên mái cong Chùa Cầu lao xuống cực chuẩn, gạt văng thanh đoản đao của tên đi đầu xuống nước đánh tõm. Một bóng người cao lớn mặc áo vải chàm tung mình đáp nhẹ xuống mũi thuyền nan, hai chiêu gọn ghẽ hất văng hai tên tay chân Hắc Long xuống bùn lầy khiến cả bọn hốt hoảng bỏ lại sổ ghi chép, chèo bán sống bán chết trốn mất vào màn sương mù.',
        'Người đàn ông xoay chiếc sào tre gác lên vai, cúi xuống nhặt lấy một mảnh ấn gỗ nhỏ bị rơi khỏi thắt lưng mình rồi nhanh tay cất vào vạt áo — nhưng dưới ánh trăng, bạn vẫn kịp thoáng thấy hình hoa văn sóng biển chạm khắc tinh xảo của quan thuyền Đàng Trong. Anh quay lại nhìn bạn, giọng trầm thấp pha chút nghiêm khắc: “Nữ đông chủ Trần gia quả thật gan to bằng trời, nửa đêm dám một mình chui vào ổ buôn lậu của Hắc Long. Tôi là Nguyễn Hải Đăng — nếu còn muốn giữ mạng sống đến sáng mai, rời khỏi đây trước khi tuần đêm tới!”',
      ],
      briefParagraphs: [
        'Lần theo dấu sáp niêm phong lạ ra gầm Chùa Cầu lúc canh tư, bạn bắt quả tang tay chân Hắc Long đang tuồn lụa giả nhái dấu Trần gia nhưng không may bị phát hiện và bao vây.',
        'Một thủy thủ trưởng bí ẩn tên Nguyễn Hải Đăng bất ngờ xuất hiện giải vây gọn ghẽ. Trong khoảnh khắc chớp nhoáng, bạn thoáng thấy anh làm rơi một mảnh ấn gỗ mang hoa văn lạ không phải của dân thường.',
      ],
      choices: [
        {
          id: 'c3b_question_haidang',
          text: 'Giữ vẻ điềm tĩnh sắc bén, cảm ơn ân cứu mạng rồi khéo léo nhắc đến hoa văn sóng biển trên chiếc ấn gỗ để hẹn gặp riêng Hải Đăng bàn chuyện lớn',
          nextNodeId: 'ch4_mystery_sailor',
          highlight: true,
          effects: { standing: 6, loyalty: 5 },
        },
        {
          id: 'c3b_seize_evidence',
          text: 'Nhanh tay thu giữ cuốn sổ ghi chép hàng giả và hộp sáp đỏ bọn Hắc Long bỏ lại trên mố cầu làm quân bài mặc cả sắc bén trong yến tiệc thương đoàn tối nay',
          nextNodeId: 'ch4_black_dragon_feast',
          effects: { treasury: 6, standing: 6 },
        },
        {
          id: 'c3b_pay_thugs',
          text: 'Hoảng sợ tin lời một gã tuần bến chạy tới hù dọa, rút hết túi bạc vụn mang theo nhét cho hắn để bịt miệng vụ ẩu đả và bỏ lại luôn cuốn sổ tang vật',
          nextNodeId: 'ch4_black_dragon_feast',
          isPenaltyTrap: true,
          effects: { treasury: -20, standing: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['an go', 'hai dang', 'than phan', 'hen gap'],
          response:
            'Đôi mắt Hải Đăng khẽ nheo lại trong nửa giây khi nghe bạn nhắc đến hoa văn sóng biển — anh hiểu mình vừa gặp một nữ nhân có cặp mắt tinh tường hiếm có.',
          targetNodeId: 'ch4_mystery_sailor',
          effects: { standing: 6, loyalty: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_mystery_sailor',
      defaultCustomReaction:
        'Sương sớm bắt đầu tan trên mái Chùa Cầu, để lại trong tay bạn manh mối đầu tiên dẫn thẳng tới tim đen của Thương hội Hắc Long.',
    },

    ch3_japanese_quarter: {
      id: 'ch3_japanese_quarter',
      chapter: 3,
      chapterTitle: 'Chén trà đạo giữa phố Nhật Faifo',
      location: 'Trà thất thương điếm Takahashi · Phố Nhật Hội An · Sáng sớm',
      paragraphs: [
        'Phố Nhật buổi sớm yên tĩnh lạ thường, hai bên dãy nhà gỗ sơn nâu thấp mái treo những tấm rèm vải xanh chàm in gia huy tròn trắng. Mùi gỗ tuyết tùng thoang thoảng hòa cùng hương trà xanh rang thơm ngát phát ra từ thương điếm của Takahashi Kenji. Khi bạn bước qua ngưỡng cửa gỗ trượt, ông chủ tàu Châu Ấn đang quỳ bên bếp than hồng tự tay đánh bát trà xanh nổi bọt mịn, bên cạnh đặt đúng mẫu vải tơ Trần gia bị lỗi và thanh kiếm ngắn chưa rút vỏ.',
        '“Trần cô nương,” Takahashi không ngẩng đầu, giọng đều đều mà nặng như đá tảng, “ở xứ Phù Tang chúng tôi, thương nhân cũng giữ đạo võ sĩ: một vết nứt nhỏ trên chén trà có thể gắn lại bằng vàng, nhưng một vết nứt trong chữ tín thì nghìn lạng bạc cũng không mua nổi. Cô có hiểu vì sao ta chưa xé bỏ giao kèo với Trần gia ngay đêm qua không?”',
        'Bạn ngồi xuống chiếu cói ngay ngắn, hai tay nâng chén trà nóng xoay nhẹ nửa vòng theo đúng lễ nghi trà đạo Nhật Bản khiến ánh mắt Takahashi thoáng hiện vẻ kinh ngạc sâu sắc — một nữ thương nhân Đàng Trong sao lại am hiểu tinh tế phép tắc xứ Phù Tang đến vậy? Bạn đặt chén trà xuống, mở bản kế hoạch chia ba cột rõ ràng vẽ bằng mực tàu: lịch cung ứng tơ mới từ làng dệt Mã Châu, bảng kiểm định mẫu gốm men lam chịu sốc, và đặc biệt là điều khoản cho phép đại diện phía Nhật trực tiếp giám sát tại xưởng từ khâu đóng kiện.',
        '“Ông Takahashi cần nguồn hàng sạch, đúng hạn và không bị Lý Bá Hổ thao túng độc quyền ép giá tại Hội An,” bạn nhìn thẳng vào mắt ông, giọng kiên định mà mềm mỏng, “nếu Trần gia sụp đổ, Hắc Long sẽ nắm trọn bến tàu số Ba, năm sau giá tơ vàng bán cho Châu Ấn Thuyền chắc chắn bị đẩy lên gấp rưỡi. Giúp Trần gia đứng vững ba mươi ngày chính là giữ lợi ích lâu dài cho thương thuyền Nagasaki!”',
        'Một khoảng lặng kéo dài chỉ nghe tiếng nước sôi reo nhè nhẹ trong ấm gang. Cuối cùng, Takahashi bật cười khe khẽ, đẩy sang phía bạn một tấm thiếp mời viền đỏ của Hội quán Minh Hương tối nay cùng lời dặn ẩn ý: “Lập luận sắc như dao cạo! Ta đồng ý cho cô thêm ba mươi ngày. Nhưng tối nay Lý Bá Hổ mở tiệc thương đoàn định cô lập cô trước mặt các bang trưởng — ngoài ra, có một thủy thủ trưởng họ Nguyễn ở bến Cẩm Nam đang tìm cách dò la tuyến hàng của Hắc Long. Tùy cô chọn hướng đi.”',
      ],
      briefParagraphs: [
        'Đến trà thất phố Nhật gặp riêng Takahashi Kenji, bạn chinh phục vị chủ tàu khó tính bằng lễ nghi tinh tế và phân tích lợi ích sắc bén: nếu Trần gia đổ, Hắc Long sẽ độc quyền ép giá tàu Nhật.',
        'Takahashi đồng ý gia hạn ba mươi ngày, đồng thời cảnh báo về bữa tiệc cô lập của Lý Bá Hổ tại Hội quán Minh Hương tối nay và tiết lộ tung tích một thủy thủ trưởng bí ẩn họ Nguyễn tại bến Cẩm Nam.',
      ],
      choices: [
        {
          id: 'c3c_go_feast_prepared',
          text: 'Nắm lấy tấm thiếp mời của Takahashi, chuẩn bị sẵn mẫu tơ phân hạng và bảng tính giá để đường hoàng bước vào yến tiệc Minh Hương đối đầu trực diện Lý Bá Hổ',
          nextNodeId: 'ch4_black_dragon_feast',
          highlight: true,
          effects: { standing: 7, treasury: 5 },
        },
        {
          id: 'c3c_seek_haidang',
          text: 'Bỏ qua màn đấu khẩu vô ích, xuống thẳng bến Cẩm Nam lúc hoàng hôn tìm gặp vị thủy thủ trưởng họ Nguyễn mà Takahashi vừa nhắc tới',
          nextNodeId: 'ch4_mystery_sailor',
          effects: { loyalty: 6, standing: 5 },
        },
        {
          id: 'c3c_borrow_usury',
          text: 'Sợ không kịp xoay vốn ba mươi ngày, lén tìm đến tiệm cầm đồ của tay chân Hắc Long ngoài đầu phố vay nóng một nghìn lạng bạc với lãi cắt cổ',
          nextNodeId: 'ch4_black_dragon_feast',
          isPenaltyTrap: true,
          effects: { treasury: -20, standing: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['minh huong', 'yen tiec', 'ly ba ho', 'doi dau'],
          response:
            'Takahashi khẽ gật đầu tán thưởng sự dũng cảm của bạn, hứa sẽ đích thân có mặt tại Hội quán Minh Hương tối nay để làm nhân chứng công tâm.',
          targetNodeId: 'ch4_black_dragon_feast',
          effects: { standing: 7, treasury: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_black_dragon_feast',
      defaultCustomReaction:
        'Rời khỏi trà thất phố Nhật với sự hậu thuẫn ngầm của Takahashi Kenji, bạn cảm nhận thế cờ tại Hội An đang bắt đầu xoay chuyển.',
    },

    // =========================================================================
    // CHƯƠNG 4 — THỦY THỦ BÍ ẨN VÀ YẾN TIỆC MINH HƯƠNG
    // =========================================================================
    ch4_mystery_sailor: {
      id: 'ch4_mystery_sailor',
      chapter: 4,
      chapterTitle: 'Hải đồ trên boong thuyền ghe bầu',
      location: 'Bến Cẩm Nam · Hoàng hôn nhuộm đỏ sông Hoài',
      paragraphs: [
        'Hoàng hôn nhuộm mặt sông Hoài thành một dải lụa cam rực rỡ. Cuối bãi cát Cẩm Nam, chiếc ghe bầu lớn sơn mắt thuyền sắc sảo của Nguyễn Hải Đăng đang neo mình lặng lẽ giữa rặng dừa nước. Khi bạn bước qua tấm ván gỗ lên boong, anh đã pha sẵn hai chén trà gừng nóng bốc khói và trải rộng trên nắp hầm hàng một tấm hải đồ vẽ tay bằng mực nâu cực kỳ chi tiết — ghi rõ từng dải đá ngầm quanh Cù Lao Chàm, hướng dòng hải lưu mùa gió chướng, cho tới tuyến hải trình nối Hội An với Nagasaki, Ma Cao và cảng Batavia của người Hà Lan.',
        '“Thương cảng này nhìn bên ngoài thì đèn lồng hoa lệ, tàu bè tấp nập, nhưng dưới mặt nước lại đầy đá ngầm,” Hải Đăng gõ nhẹ ngón tay lên vị trí Cửa Đại trên bản đồ, ánh mắt sâu thẳm nhìn bạn, “hai năm nay, thuế thu từ tàu ngoại quốc nộp về Phú Xuân sụt giảm gần một phần ba, trong khi kho bạc của Thương hội Hắc Long và một vài quan viên tuần ty lại phình to bất thường. Lý Bá Hổ không chỉ muốn cướp bến tàu số Ba của cô — hắn đang muốn biến toàn bộ Hội An thành trạm trung chuyển buôn lậu độc quyền!”',
        'Bạn chăm chú nhìn từng đường nét tinh vi trên tấm hải đồ rồi ngẩng lên nhìn thẳng vào mắt anh: “Một thủy thủ trưởng bình thường không quan tâm chuyện thuế nộp về Phủ Chúa Đàng Trong hụt bao nhiêu phần trăm, càng không mang bên mình chiếc ấn gỗ chạm sóng biển. Anh Hải Đăng, anh là người của Phủ Chúa phái xuống mật thám thương cảng này phải không?”',
        'Bàn tay đang cầm chén trà của Hải Đăng khựng lại đúng nửa nhịp, rồi khóe môi anh khẽ cong lên thành một nụ cười vừa cảnh giác vừa đầy tán thưởng: “Trần Ngọc Diệu, đôi mắt cô còn sắc hơn cả hoa tiêu giỏi nhất trên biển Đông. Ta không thừa nhận, cũng không phủ nhận — chỉ biết rằng nếu Trần gia giữ được bến tàu số Ba và dựng nên một tuyến cung ứng sạch sẽ, sòng phẳng, thì hai ta có chung một kẻ thù.”',
        'Gió biển từ Cửa Đại thổi lên làm tung bay mấy lọn tóc mai bên má bạn, mang theo mùi muối mặn nồng và một cảm giác tin cậy kỳ lạ len lỏi giữa hai con người đều đang đơn độc gánh vác trọng trách lớn. Tiếng chuông báo giờ phiên đấu giá tàu Châu Ấn và sự xuất hiện của thương thuyền phương Tây ngày mai đã gần kề — Hải Đăng chờ câu trả lời của bạn trước khi màn đêm buông xuống.',
      ],
      briefParagraphs: [
        'Trên chiếc ghe bầu neo cuối bãi Cẩm Nam, Nguyễn Hải Đăng trải tấm hải đồ quý giá và tiết lộ âm mưu thao túng thuế cảng, độc quyền buôn lậu của Lý Bá Hổ cùng bọn quan tham.',
        'Bạn nhạy bén đoán ra anh chính là mật thám từ Phủ Chúa Đàng Trong phái xuống. Trước thềm phiên đấu giá lớn ngày mai, hai người đứng trước ngã rẽ thiết lập liên minh sinh tử.',
      ],
      choices: [
        {
          id: 'c4a_alliance_pact',
          text: 'Đưa tay bắt chặt tay Hải Đăng, lập minh ước đôi bên cùng thắng: Trần gia lo chuỗi cung ứng hàng chuẩn sạch, Hải Đăng lo tuyến hải trình và đối phó quan tham',
          nextNodeId: 'ch5_port_auction',
          highlight: true,
          effects: { loyalty: 7, standing: 6 },
        },
        {
          id: 'c4a_trade_intel',
          text: 'Giữ nguyên tắc rành mạch của thương nhân: đổi cam kết giữ bí mật thân phận cho anh lấy bảng lịch thủy triều Cửa Đại và danh sách các đầu mối thu mua sạch của tàu ngoại quốc',
          nextNodeId: 'ch5_port_auction',
          effects: { treasury: 6, loyalty: 5 },
        },
        {
          id: 'c4a_force_voyage',
          text: 'Nóng lòng muốn kiếm bạc nhanh trước phiên đấu giá, phớt lờ lời cảnh báo gió chướng của Hải Đăng mà ép thuyền ghe chở lô tơ ra khơi ngay trong đêm giao chui cho tàu vãng lai',
          nextNodeId: 'ch5_port_auction',
          isPenaltyTrap: true,
          effects: { treasury: -18, loyalty: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['lien minh', 'bat tay', 'hop tac', 'phu chua'],
          response:
            'Bàn tay chai sần ấm nóng của Hải Đăng siết nhẹ lấy bàn tay bạn: “Từ hôm nay, hễ thuyền Trần gia còn giương buồm trên sông Hoài, ta sẽ không để sóng ngầm đánh chìm cô.”',
          targetNodeId: 'ch5_port_auction',
          effects: { loyalty: 7, standing: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_port_auction',
      defaultCustomReaction:
        'Rời bến Cẩm Nam khi trăng non vừa nhú trên rặng dừa nước, bạn mang theo cả tấm hải đồ lẫn một đồng minh sắc bén bước vào cuộc chiến quyết định.',
    },

    ch4_black_dragon_feast: {
      id: 'ch4_black_dragon_feast',
      chapter: 4,
      chapterTitle: 'Yến tiệc Minh Hương và màn lật cờ giữa trăm ánh mắt',
      location: 'Hội quán Minh Hương · Đêm rằm sáng trăng',
      paragraphs: [
        'Hội quán Minh Hương đêm nay rực rỡ đèn hoa, tiếng đàn tỳ bà réo rắt hòa cùng hương trầm dịu nhẹ. Hơn bốn mươi bang trưởng Hoa kiều, chủ hiệu phố Hội, đại diện thương nhân Nhật Bản và hai vị quan tuần ty bến cảng đều ngồi chật kín quanh các bàn tiệc gỗ gụ chạm rồng. Ở vị trí chủ tọa, Lý Bá Hổ nâng chén rượu đào cười ha hả, ánh mắt đầy giễu cợt khi thấy bạn chỉ mặc bộ áo dài lụa màu vàng nhạt thanh nhã, đi cùng ông Bảy bước vào đại sảnh.',
        '“Chư vị xem kìa, nữ đông chủ Trần gia vẫn còn thời gian đi dự yến tiệc cơ đấy!” Lý Bá Hổ cố tình cất giọng sang sảng cho cả hội quán nghe rõ, “Chẳng hay lô lụa mốc của nhà họ Trần đã phơi khô chưa? Ngày mai tàu Châu Ấn ăn hàng, nghe đâu cả thương thuyền Đông Ấn Hà Lan cũng sắp vào vũng Cù Lao Chàm. Hay cô nương ký sớm giấy nhượng bến tàu số Ba cho Hắc Long đi, kẻo lại làm mất mặt thương nhân phố Hội trước khách ngoại bang!”',
        'Vài kẻ ăn theo Lý Bá Hổ bật cười khe khẽ, nhưng Takahashi Kenji ngồi ở dãy bàn bên trái vẫn điềm nhiên nhấp trà, đôi mắt lặng lẽ quan sát phản ứng của bạn. Giữa trăm ánh mắt dò xét, bạn không hề đổi sắc mặt, thong thả bước lên bục giữa đại sảnh, mở chiếc hộp gỗ lim ông Bảy đang bưng theo. Bên trong không chỉ có ba cuộn tơ vàng óng đạt chuẩn thượng hạng, một chiếc bình gốm men lam vẽ hoa cúc dây tinh xảo, mà còn có một con dấu đồng khắc nổi chữ *Trần* kèm hoa văn sóng nước cực kỳ tinh vi.',
        '“Lý hội trưởng lo xa quá rồi,” giọng bạn trong trẻo vang dội khắp đại sảnh đang lặng ngắt như tờ, “từ hôm nay, Trần Gia Thương Hội chính thức công bố Quy Chuẩn Phẩm Cấp Ba Bậc cho tơ lụa và gốm xuất khẩu. Mọi kiện hàng thật của Trần gia đều có dấu thủy ấn niêm phong chìm kèm phiếu bảo hành đền gấp đôi nếu sai phẩm cấp — ai muốn đánh tráo hàng giả bôi nhọ uy tín cũng không thể qua mắt được thương nhân bốn biển!”',
        'Nụ cười trên môi Lý Bá Hổ lập tức cứng đờ, gân xanh khẽ giật nơi thái dương khi mấy bang trưởng Hoa kiều lập tức vây lại trầm trồ sờ thử độ mịn của cuộn tơ và nét men lam sáng bóng. Bị dồn vào thế bí, hắn lập tức vỗ bàn quát lớn đòi thách đấu giá công khai ngay tại bến cảng vào trưa mai trước mặt cả chủ tàu Nhật lẫn đại diện Hà Lan — tiếng ồn ào dội lên khắp hội quán, đẩy cuộc thương chiến lên đỉnh điểm đầu tiên.',
      ],
      briefParagraphs: [
        'Tại yến tiệc Hội quán Minh Hương, Lý Bá Hổ công khai bêu riếu Trần gia trước mặt các bang trưởng và quan tuần ty hòng ép bạn bán rẻ bến tàu số Ba.',
        'Bạn lạnh lùng phản công bằng màn công bố Quy Chuẩn Phẩm Cấp Ba Bậc kèm con dấu thủy ấn chống giả khiến cả hội quán chấn động. Bị bẽ mặt, Lý Bá Hổ thách đấu công khai ngay tại bến cảng trưa mai.',
      ],
      choices: [
        {
          id: 'c4b_counter_pitch',
          text: 'Mỉm cười chấp nhận lời thách đấu trưa mai trước mặt toàn bộ bang hội, đồng thời mời trực tiếp các bang trưởng Minh Hương làm giám khảo kiểm định chất lượng',
          nextNodeId: 'ch5_port_auction',
          highlight: true,
          effects: { standing: 8, treasury: 4 },
        },
        {
          id: 'c4b_expose_smuggling',
          text: 'Khéo léo đặt một mảnh sáp đỏ lạ nhặt được từ vụ phá hoại lên bàn trà trước mặt quan tuần ty và Takahashi, vừa cảnh cáo ngầm Lý Bá Hổ vừa kéo đồng minh',
          nextNodeId: 'ch5_port_auction',
          effects: { standing: 7, loyalty: 5 },
        },
        {
          id: 'c4b_arrogant_bet',
          text: 'Nóng mặt trước lời khích tướng của Lý Bá Hổ, ký liều giấy cược miệng đặt cược nửa kho bạc Trần gia vào phiên đấu giá trưa mai mà không cần nhân chứng',
          nextNodeId: 'ch5_port_auction',
          isPenaltyTrap: true,
          effects: { treasury: -22, standing: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['thach dau', 'giam khao', 'kiem dinh', 'bang truong'],
          response:
            'Bốn vị bang trưởng uy tín nhất phố Hoa lập tức gật đầu nhận lời làm giám khảo công tâm, khiến Lý Bá Hổ tức nghẹn họng không thể giở trò mập mờ.',
          targetNodeId: 'ch5_port_auction',
          effects: { standing: 8, treasury: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_port_auction',
      defaultCustomReaction:
        'Đêm rằm khép lại trong tiếng bàn tán sôi nổi khắp phố Hội — cái tên nữ đông chủ Trần Ngọc Diệu lần đầu tiên khiến cả thương cảng phải dè chừng.',
    },

    // =========================================================================
    // CHƯƠNG 5 — BƯỚC NGOẶT HỒI I: PHIÊN ĐẤU GIÁ CHUYẾN TÀU CHÂU ẤN
    // =========================================================================
    ch5_port_auction: {
      id: 'ch5_port_auction',
      chapter: 5,
      chapterTitle: 'Phiên đấu giá rực lửa giữa bến sông Hoài',
      location: 'Quảng trường bến cảng Hội An · Chính ngọ nắng gắt',
      paragraphs: [
        'Ba mươi ngày chuẩn bị căng như dây đàn đã qua trong chớp mắt. Trưa nay, toàn bộ bến sông Hoài đông nghịt người như trẩy hội: cờ phướn của hàng chục thương hội bay phần phật dưới nắng vàng chói chang, tiếng rao hàng bằng tiếng Việt, tiếng Nhật, tiếng Phúc Kiến và cả tiếng Hà Lan hòa vào nhau rộn rã. Ngoài vũng nước sâu phía Cửa Đại, bên cạnh chiếc Châu Ấn Thuyền oai vệ của Takahashi Kenji, một con tàu buồm lớn ba cột mang lá cờ ba sọc ngang của Công ty Đông Ấn Hà Lan (VOC) vừa hạ neo — đại diện của họ là thương nhân tóc vàng mũi cao Pieter van der Meer đang bước xuống bến trong bộ áo khoác dạ đen lịch lãm và ánh mắt thực dụng sắc lạnh.',
        'Giữa bãi đất trống ven sông, hai dãy bàn trưng bày hàng hóa của Trần Gia Thương Hội và Thương hội Hắc Long đứng đối diện nhau như hai chiến tuyến. Lý Bá Hổ hất hàm đầy đắc ý, cho người mở tung hai mươi hòm lụa sáng bóng và hô lớn mức giá rẻ hơn thị trường tới hai phần mười: “Ai ngu gì mua hàng đắt của đàn bà! Hắc Long bán giá mềm, giao ngay một nghìn tấm trong chiều nay — ông Takahashi hay quý ngài Hà Lan cứ việc chọn!”',
        'Đám thương nhân vây xem lập tức ồ lên xôn xao. Mức giá bán phá giá tàn độc này rõ ràng là đòn sát thủ của Lý Bá Hổ nhằm bóp nghẹt dòng tiền của Trần gia, bởi nếu bạn hạ giá theo hắn thì chỉ có nước lỗ nặng đến phá sản. Ông Bảy toát mồ hôi hột kéo tay áo bạn, còn từ xa bên mạn một chiếc ghe bầu, Nguyễn Hải Đăng đang khoanh tay tựa cột buồm lặng lẽ dõi theo bạn với ánh mắt đầy tin tưởng.',
        'Pieter van der Meer bước qua dãy bàn Hắc Long, tay sờ thử tấm lụa rồi nhíu mày bước sang dãy bàn của bạn. Bằng thứ tiếng Bồ Đào Nha pha tiếng Việt lơ lớ qua lời người thông ngôn, ông ta hỏi thẳng: “Thưa quý cô Trần, giá của cô cao hơn ông Lý hai mươi phần trăm. Lý do gì để Công ty Đông Ấn bỏ thêm bạc cho thương hội nhỏ đang gánh nợ của cô?”',
        'Ánh mặt trời đứng bóng phản chiếu rực rỡ trên mặt sông Hoài. Tất cả mọi ánh mắt — từ vị chủ tàu Nhật Bản đang chờ câu trả lời về món nợ, vị thương nhân Hà Lan lạnh lùng nắm đơn hàng khổng lồ, cho tới hàng trăm thợ dệt Mã Châu đứng phía sau bạn — đều dồn cả vào khoảnh khắc quyết định này. Nếu thắng hôm nay, Trần gia sẽ bước ra đại dương; nếu sai một bước, mọi công sức sẽ đổ xuống sông biển.',
      ],
      briefParagraphs: [
        'Ngày quyết chiến tại bến cảng Hội An đã đến: trước mặt cả chủ tàu Nhật Takahashi Kenji lẫn đại diện Công ty Đông Ấn Hà Lan Pieter van der Meer mới cập cảng, Lý Bá Hổ tung đòn bán phá giá rẻ hơn hai mươi phần trăm để bóp nghẹt Trần gia.',
        'Pieter van der Meer thẳng thắn chất vấn lý do ông ta phải trả giá cao hơn cho thương hội của bạn. Toàn bộ vận mệnh Trần gia phụ thuộc vào màn ứng biến ngay giữa chính ngọ này.',
      ],
      choices: [
        {
          id: 'c5_quality_showcase',
          text: 'Thực hiện màn kiểm định thực chiến ngay giữa bến cảng: nhúng thử lụa hai bên vào chậu nước muối pha giấm và thả rơi kiện gốm chống sốc để vạch trần hàng pha tạp của Hắc Long',
          nextNodeId: 'ch6_voc_negotiation',
          highlight: true,
          effects: { standing: 8, treasury: 6 },
        },
        {
          id: 'c5_clear_japanese_debt',
          text: 'Đích thân bàn giao trọn vẹn lô tơ thượng hạng và gốm men lam xóa sạch món nợ ba nghìn lạng cho Takahashi ngay trước trăm người, lấy chữ tín tuyệt đối chinh phục các làng nghề và khách ngoại bang',
          nextNodeId: 'ch6_silk_guild_alliance',
          effects: { standing: 7, loyalty: 6 },
        },
        {
          id: 'c5_dump_price',
          text: 'Hoảng sợ mất khách Hà Lan, vội vã hô hạ giá bán lỗ sâu hơn cả Lý Bá Hổ rồi cắt giảm tiền công thợ dệt để bù chi phí nhằm giành hợp đồng bằng mọi giá',
          nextNodeId: 'ch6_voc_negotiation',
          isPenaltyTrap: true,
          effects: { treasury: -22, loyalty: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['kiem dinh', 'nhung nuoc', 'thu nghiem', 'chat luong', 'gom'],
          response:
            'Chỉ sau ba nhịp nhúng nước muối, tấm lụa giá rẻ của Hắc Long lập tức phai màu đục ngầu lộ rõ sợi đay pha tạp, còn lụa Trần gia vẫn óng ánh sắc vàng rực rỡ khiến Pieter van der Meer vỗ tay tán thưởng!',
          targetNodeId: 'ch6_voc_negotiation',
          effects: { standing: 8, treasury: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_voc_negotiation',
      defaultCustomReaction:
        'Bản lĩnh vững vàng giữa bến cảng nắng gắt giúp Trần Gia Thương Hội vượt qua cửa ải đầu tiên, mở thẳng cánh cửa bước vào thương trường quốc tế.',
    },

    // =========================================================================
    // CHƯƠNG 6 — HỢP ĐỒNG ĐÔNG ẤN HÀ LAN & LIÊN MINH LÀNG NGHỀ
    // =========================================================================
    ch6_voc_negotiation: {
      id: 'ch6_voc_negotiation',
      chapter: 6,
      chapterTitle: 'Bàn đàm phán với Công ty Đông Ấn Hà Lan',
      location: 'Thương quán tạm của VOC bên bờ sông Hoài · Chiều muộn',
      paragraphs: [
        'Căn phòng làm việc tạm của Công ty Đông Ấn Hà Lan (VOC) mang một phong vị hoàn toàn khác với những nếp nhà gỗ cổ Hội An: trên tường treo tấm hải đồ châu Á rộng lớn vẽ bằng mực sắt, giữa bàn đặt cân tiểu ly bằng đồng thau sáng loáng, mấy thỏi bạc nén mang dấu vương miện Tây Ban Nha và một cuốn sổ giao kèo bìa da dày cộp. Sau màn trình diễn kiểm định chất lượng ngoạn mục trưa nay, Pieter van der Meer rõ ràng đã gạt Thương hội Hắc Long sang một bên, ánh mắt xanh xám lạnh lùng của ông ta giờ đây ánh lên sự tôn trọng hiếm hoi dành cho bạn.',
        '“Thưa quý cô Trần, Công ty Đông Ấn không cần hàng rẻ tiền vứt đi sau một mùa gió chướng,” Pieter đẩy bản dự thảo hợp đồng viết song ngữ Hà Lan và chữ Nôm sang phía bạn, “chúng tôi cần hai nghìn tấm lụa tơ vàng Mã Châu và năm trăm kiện gốm men lam đóng hộp chống sốc, giao đủ ra tận mạn tàu lớn neo ngoài khơi Cù Lao Chàm trong vòng bốn mươi ngày. Giá trị đơn hàng là tám nghìn lạng bạc nén — đủ để thương hội của cô đứng ngang hàng các đại thương gia phố Hội!”',
        'Ông Bảy đứng sau lưng bạn suýt đánh rơi chiếc quạt giấy vì mừng rỡ, nhưng đôi mắt chuyên gia xuất nhập khẩu của bạn lập tức dừng lại ở ba dòng chữ nhỏ xíu viết gần cuối trang giấy da. Đọc kỹ từng chữ qua bản dịch chữ Nôm, sống lưng bạn chợt lạnh toát: bản hợp đồng gốc của Pieter đặt toàn bộ rủi ro vận tải từ bờ ra tàu ngoài khơi lên vai bên bán, đồng thời quy định nếu giao trễ dù chỉ một ngày hoặc thiếu mười kiện vì bất kỳ lý do gì — kể cả bão biển hay hải tặc — Trần gia phải bồi thường gấp đôi tiền đặt cọc và vĩnh viễn bị liệt vào sổ đen của thương thuyền phương Tây!',
        '“Ngài Pieter quả là bậc lão luyện,” bạn mỉm cười điềm nhiên đặt bút lông xuống bàn, không hề bị con số tám nghìn lạng làm mờ mắt, “nhưng hợp đồng thương mại bền vững không thể đẩy hết giông bão đại dương sang một phía. Cuối tháng Tám đến tháng Chín là mùa gió xoáy ngoài Cửa Đại, lại thêm kẻ xấu trong thương cảng đang rình rập phá hoại.”',
        'Pieter nhướng đôi lông mày rậm, chống cằm nhìn bạn đầy thách thức: “Cô Trần muốn sửa điều khoản của Công ty Đông Ấn ư? Nên nhớ ngoài kia có ít nhất bốn thương đoàn Minh Hương và cả ông Lý Bá Hổ đang sẵn sàng ký ngay không chớp mắt. Cô định đề xuất thế nào để ta chấp nhận sửa giấy mực?”',
      ],
      briefParagraphs: [
        'Ấn tượng trước chất lượng hàng Trần gia, Pieter van der Meer đề nghị hợp đồng khổng lồ trị giá tám nghìn lạng bạc cho hai nghìn tấm lụa và năm trăm kiện gốm giao ra tàu lớn ngoài Cù Lao Chàm.',
        'Tuy nhiên, bạn phát hiện điều khoản phạt tàn khốc giấu ở cuối hợp đồng: trễ hạn một ngày vì bất kỳ lý do nào cũng mất trắng cọc và bị liệt vào sổ đen phương Tây. Bạn cần thương lượng lại hoặc chấp nhận đánh cược.',
      ],
      choices: [
        {
          id: 'c6a_milestone_contract',
          text: 'Vận dụng tư duy ngoại thương hiện đại: đề xuất chia làm ba đợt giao hàng theo tiến độ, thanh toán từng phần khi hàng qua lan can tàu và bổ sung điều khoản bất khả kháng do thiên tai bão biển',
          nextNodeId: 'ch7_arson_night',
          highlight: true,
          effects: { treasury: 8, standing: 7 },
        },
        {
          id: 'c6a_currency_hedge',
          text: 'Thương lượng cơ chế thanh toán thông minh: nhận trước ba phần mười bằng bạc nén Tây Ban Nha làm vốn xoay vòng, phần còn lại quy đổi kèm đồng thỏi Nhật để tránh biến động tỷ giá mùa tàu',
          nextNodeId: 'ch7_counterfeit_trap',
          effects: { treasury: 9, standing: 4 },
        },
        {
          id: 'c6a_sign_blindly',
          text: 'Vì quá ham con số tám nghìn lạng bạc trước mắt và sợ mất mối vào tay Hắc Long, gật đầu ký vội nguyên bản hợp đồng khắc nghiệt mà không đàm phán điều khoản bảo vệ',
          nextNodeId: 'ch7_arson_night',
          isPenaltyTrap: true,
          effects: { treasury: -18, standing: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['chia dot', 'bat kha khang', 'bao bien', 'dieu khoan', 'tien do'],
          response:
            'Pieter van der Meer ngả người ra ghế bật cười sảng khoái: “Điều khoản bất khả kháng và giao hàng theo đợt — ngay cả nhiều thương nhân ở Batavia cũng chưa nghĩ rành mạch bằng cô! Ta đồng ý sửa hợp đồng!”',
          targetNodeId: 'ch7_arson_night',
          effects: { treasury: 8, standing: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_arson_night',
      defaultCustomReaction:
        'Bản hợp đồng lịch sử với Công ty Đông Ấn Hà Lan chính thức đóng dấu sáp đỏ — nhưng tin vui vừa truyền ra khỏi thương quán cũng là lúc kẻ thù trong bóng tối bắt đầu ra tay tàn độc.',
    },

    ch6_silk_guild_alliance: {
      id: 'ch6_silk_guild_alliance',
      chapter: 6,
      chapterTitle: 'Liên minh làng nghề Mã Châu — Thanh Hà',
      location: 'Xưởng dệt lớn Mã Châu · Sáng tinh mơ nắng dịu',
      paragraphs: [
        'Việc Trần Gia Thương Hội đường hoàng tất toán sạch món nợ ba nghìn lạng cho Châu Ấn Thuyền ngay giữa bến cảng đã tạo nên cơn địa chấn khắp thương trường Faifo. Đích thân Takahashi Kenji gửi thư tiến cử bạn với đại diện Đông Ấn Hà Lan Pieter van der Meer, mở ra đơn đặt hàng xuất khẩu khổng lồ cho mùa thu này. Thế nhưng thay vì vội vã ngồi thương quán đếm bạc, ngay rạng sáng bạn đã cùng Út Hoa và ông Bảy đi thuyền ngược lên làng lụa Mã Châu — nơi tiếng thoi đưa lách cách vang rộn dưới những rặng dâu xanh ngắt.',
        'Trong ngôi đình làng cổ mái ngói rêu phong, hơn ba mươi chủ hộ dệt lụa Mã Châu và đại diện các lò gốm Thanh Hà đang ngồi chật kín với vẻ mặt đầy lo âu. Lão trưởng phường dệt vuốt râu thở dài: “Cô Diệu ơi, mấy hôm nay người của Thương hội Hắc Long lùng sục khắp làng, vừa tung tiền ép mua sạch tơ gốc giá cao hơn thường lệ, vừa dọa hộ nào bán tơ cho nhà họ Trần sẽ bị chặn không cho chở hàng xuống bến sông Hoài!”',
        'Bạn lập tức hiểu ra chiêu bài phong tỏa nguồn cung (supply-chain blockade) đầy thâm hiểm của Lý Bá Hổ. Nếu để hắn thâu tóm tơ sống và đất sét men lam, Trần gia có cầm trong tay chục bản hợp đồng phương Tây cũng trở thành giấy lộn. Không hề nao núng, bạn trải ra giữa chiếu bản sơ đồ mô hình liên minh sản xuất hoàn toàn mới: Trần gia sẽ đứng ra ứng trước vốn mua kén tằm, gỗ củi và men chàm không tính lãi; đổi lại các hộ nghề tham gia Liên Minh Trần Gia sẽ thống nhất chuẩn kích thước sợi tơ, giữ độc quyền hoa văn và được hưởng chia lợi nhuận cuối mùa tàu cao gấp rưỡi lối bán đứt xưa nay.',
        'Đặc biệt hơn, bạn đề nghị dùng hệ thống ghe bầu riêng do Nguyễn Hải Đăng vạch tuyến đường thủy phụ qua nhánh sông Cổ Cò để vận chuyển thẳng hàng về kho, hoàn toàn phá vỡ thế bao vây bến bãi của Hắc Long. Cả đình làng bỗng chốc vỡ òa trong tiếng bàn tán phấn khởi; ánh mắt những nghệ nhân già từng cả đời bị thương lái ép giá nay rực sáng niềm hy vọng mới.',
        'Nhưng Út Hoa chợt kéo tay áo bạn ra góc cột đình, hạ giọng lo lắng: “Cô chủ ơi, em vừa nghe mấy chị đi chợ sớm nói bên bến Đông thấy Lý Bá Hổ đang cho thợ khắc mấy con dấu gỗ giống hệt dấu chữ Trần của nhà mình, lại mua hàng chục thùng dầu rái trữ sẵn. Chúng định vừa tung hàng giả vừa phá kho nhà mình đấy!” Một cơn gió nóng thổi rát qua hiên đình — bạn cần lập tức chọn biện pháp phòng thủ chủ động ngay tại nguồn cung.',
      ],
      briefParagraphs: [
        'Sau khi trả sạch nợ cho tàu Nhật và nhận được đơn hàng lớn từ VOC, bạn về làng lụa Mã Châu lập liên minh ứng vốn không lãi và chia lợi nhuận để phá thế phong tỏa nguyên liệu của Lý Bá Hổ.',
        'Đúng lúc các nghệ nhân đồng lòng hưởng ứng, Út Hoa báo tin mật: Hắc Long đang âm thầm khắc giả con dấu Trần gia và gom dầu rái chuẩn bị ra đòn phá hoại. Bạn phải nhanh tay dựng hàng rào bảo vệ.',
      ],
      choices: [
        {
          id: 'c6b_craft_stamp',
          text: 'Thiết kế ngay dấu triện thủy ấn chìm độc bản dệt trực tiếp vào biên vải cùng nét ký mật dưới men đáy gốm, khiến mọi loại hàng giả của Hắc Long lập tức lộ nguyên hình',
          nextNodeId: 'ch7_counterfeit_trap',
          highlight: true,
          effects: { standing: 7, loyalty: 7 },
        },
        {
          id: 'c6b_train_foremen',
          text: 'Đề bạt Út Hoa và các thợ cả trung thành lập đội kiểm định ba bước, đồng thời chia nhỏ kho dự trữ ra hai bến kín để phân tán rủi ro nếu kẻ gian phóng hỏa',
          nextNodeId: 'ch7_arson_night',
          effects: { loyalty: 8, treasury: 5 },
        },
        {
          id: 'c6b_squeeze_artisans',
          text: 'Nghe lời một gã lái buôn tham lam xúi giục: nhân lúc các hộ dệt cần vốn, âm thầm hạ giá thu mua xuống mức rẻ mạt để giữ thật nhiều bạc mặt phòng thân',
          nextNodeId: 'ch7_counterfeit_trap',
          isPenaltyTrap: true,
          effects: { loyalty: -20, standing: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['thuy an', 'dau chim', 'chong gia', 'bien vai', 'day gom'],
          response:
            'Kỹ thuật dệt ẩn hoa văn sóng nước ngay trong biên lụa và khắc mật hiệu dưới lớp men nung khiến các lão nghệ nhân vỗ đùi thán phục: kẻ gian có mười tay cũng không làm giả nổi!',
          targetNodeId: 'ch7_counterfeit_trap',
          effects: { standing: 7, loyalty: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_counterfeit_trap',
      defaultCustomReaction:
        'Liên minh làng nghề Mã Châu — Thanh Hà chính thức kết khối vững chắc, nhưng bầu trời Hội An đêm nay đã bắt đầu sực mùi khói lửa và âm mưu.',
    },

    // =========================================================================
    // CHƯƠNG 7 — BIỂN LỬA ĐÊM GIÓ LÀO & CƠN BÃO HÀNG GIẢ
    // =========================================================================
    ch7_arson_night: {
      id: 'ch7_arson_night',
      chapter: 7,
      chapterTitle: 'Biển lửa trong kho vải đêm gió Lào',
      location: 'Bến kho số Ba Trần gia · Canh hai gió nóng cuồng quay',
      paragraphs: [
        'Gió Tây Nam khô rát thổi từng cơn ào ạt qua mái ngói phố Hội, cuốn cát bụi bay mù mịt trên bến sông Hoài. Canh hai vừa điểm trống tuần đêm, bỗng một tiếng nổ trầm vang lên từ góc kho số Hai kèm mùi dầu rái cháy khét lẹt xộc thẳng vào phòng làm việc của bạn. “Cháy! Cháy kho lụa rồi bà con ơi!” Tiếng kêu thất thanh của người gác đêm xé toạc màn đêm tĩnh mịch.',
        'Bạn khoác vội chiếc áo ngoài lao xuống sân. Trước mắt bạn là một cảnh tượng kinh hoàng: ngọn lửa đỏ cam cuồn cuộn bốc cao hàng trượng liếm dọc mái tranh nhà kho phụ, từng tàn lửa theo gió nóng bay rào rạt về phía kho chính chứa toàn bộ hàng giao đợt một cho tàu Hà Lan và dãy nhà dân sát vách! Hai bóng đen mặc áo ngắn đang ôm thùng dầu rái rỗng tháo chạy về phía con hẻm sát mép sông, vừa chạy vừa ném thêm bó đuốc vào đống chiếu cói.',
        'Giữa hỗn loạn khói đặc cay xè mắt, một bóng người cao lớn lao vọt từ chiếc ghe bầu neo dưới bến lên bờ nhanh như báo — Nguyễn Hải Đăng! Anh mặc mỗi lớp áo vải chàm ướt sũng nước sông, tay cầm gàu đồng và đoản kiếm, hét vang át cả tiếng gỗ nổ lách tách: “Ngọc Diệu! Đừng lại gần mái gỗ sắp sập! Ngọn lửa này có tẩm dầu rái pha nhựa thông, đổ nước thường chỉ làm lửa loang rộng hơn!”',
        'Trong kho số Hai lúc này có hơn một nửa lô tơ mới nhập về, chiếc rương chứa sổ sách gốc và ba người thợ trực đêm gồm cả Út Hoa đang bị kẹt gần cửa sau vì khói đen bít lối! Nếu để cháy lan sang kho chính và nhà dân bên cạnh, Trần gia sẽ không chỉ phá sản mà còn gánh tội lớn với cả phố cảng. Đôi mắt bạn ánh lên sắc lửa đỏ rực — ký ức xử lý sự cố cháy kho bãi hiện đại ùa về trong tích tắc.',
        'Hải Đăng bước sát bên vai bạn, mồ hôi lấm tấm trên vầng trán đầy bụi than, giọng trầm mà vững như bàn thạch: “Nhóm phóng hỏa đang chạy ra ngõ sau bến Đông, còn trong kho lửa đang bít lối ra của thợ trực! Nói ngay quyết định của cô — ta theo cô!”',
      ],
      briefParagraphs: [
        'Giữa đêm gió Lào khô nóng, tay chân Thương hội Hắc Long phóng hỏa bằng dầu rái đốt kho vải Trần gia! Lửa bốc cao đe dọa cháy lan sang kho chính, nhà dân bên cạnh và bịt kín lối thoát của Út Hoa cùng các thợ trực đêm.',
        'Nguyễn Hải Đăng lao từ bến sông lên ứng cứu. Giữa khói lửa mịt mù, bạn phải lập tức chỉ huy phương án cứu người, cứu hàng hay truy bắt kẻ phóng hỏa.',
      ],
      choices: [
        {
          id: 'c7a_save_people_first',
          text: 'Giữ đầu lạnh chỉ huy dập lửa đúng cách: ưu tiên phá cửa sau cứu Út Hoa và thợ trực cùng sổ sách gốc trước, hô bà con dùng cát ướt và chăn đẫm nước dập dầu rái chặn lửa cháy lan',
          nextNodeId: 'ch8_culao_cham_voyage',
          highlight: true,
          effects: { loyalty: 9, standing: 6 },
        },
        {
          id: 'c7a_trap_arsonists',
          text: 'Giao ông Bảy chỉ huy đội gàu cát ngăn lửa, còn mình lập tức phối hợp cùng Hải Đăng chạy tắt khóa chặt ngõ sau bến kho để bắt sống hai tên phóng hỏa cùng thùng dầu dấu Hắc Long',
          nextNodeId: 'ch8_black_market_raid',
          effects: { standing: 8, loyalty: 5 },
        },
        {
          id: 'c7a_risk_lives_for_silk',
          text: 'Quá tiếc số lụa sắp giao cho tàu Hà Lan, hét gọi phu bến lao thẳng vào mái nhà đang sụp để ôm từng cuộn vải ra mặc kệ khói độc và tàn lửa rơi xuống đầu người',
          nextNodeId: 'ch8_culao_cham_voyage',
          isPenaltyTrap: true,
          effects: { loyalty: -22, treasury: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['cuu nguoi', 'cat uot', 'ut hoa', 'chan uot', 'dap lua'],
          response:
            'Cách dùng cát ẩm trùm kín dập lửa dầu rái của bạn phát huy hiệu quả thần kỳ! Út Hoa và các thợ trực thoát ra an toàn, cả dãy nhà dân ven sông đồng loạt chạy tới tiếp sức giữ nguyên vẹn được kho gốm chính.',
          targetNodeId: 'ch8_culao_cham_voyage',
          effects: { loyalty: 9, standing: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_culao_cham_voyage',
      defaultCustomReaction:
        'Khi ánh bình minh xám bạc ló rạng trên sông Hoài, khói than vẫn còn âm ỉ nhưng ánh mắt Trần Ngọc Diệu đã lạnh cứng như thép rèn qua lửa.',
    },

    ch7_counterfeit_trap: {
      id: 'ch7_counterfeit_trap',
      chapter: 7,
      chapterTitle: 'Cơn bão hàng giả giữa chợ phiên phố Hội',
      location: 'Cổng thương quán Trần gia · Sáng sớm đông nghịt người',
      paragraphs: [
        'Mặt trời vừa lên cao hơn ngọn tre, một làn sóng ồn ào dữ dội đã ập tới trước cổng thương quán Trần gia. Hơn hai chục thương lái Minh Hương, mấy tiểu thương chợ Hội An và đặc biệt là Pieter van der Meer với gương mặt đỏ bừng vì phẫn nộ đang đứng vây kín bậc thềm gỗ. Ném mạnh hai cuộn lụa loang lổ màu vàng xỉn và một chiếc bình gốm nứt toác men bong từng mảng xuống nền gạch, Pieter gầm lên qua lời người thông ngôn: “Trần Ngọc Diệu! Đây là thứ hàng thượng hạng cô tự hào sao?! Đại lý của tôi vừa mua thử ngoài chợ cảng mang dấu chữ Trần — mới gặp nước mưa đã phai màu bết dính, bình gốm gõ nhẹ đã nứt đôi!”',
        'Cách đó không xa dưới gốc cây bàng góc phố, Lý Bá Hổ đứng khoanh tay mỉm cười đầy đắc ý, bên cạnh là mấy tên cò mồi cố tình hô to cho cả chợ nghe thấy: “Thấy chưa! Đàn bà làm thương lớn chỉ giỏi múa mép, giao mẫu thì tốt mà bán ra toàn đồ rởm lừa cả khách Tây!” Nhiều thương nhân ngoại quốc và người dân xung quanh bắt đầu xì xào nghi ngại, ánh mắt từng kính phục bạn nay thoáng hiện vẻ dè chừng.',
        'Bạn không hề nổi nóng hay vội vã cãi tay đôi. Từng bước khoan thai bước xuống thềm, bạn nhặt chiếc bình gốm nứt và cuộn lụa phai màu lên, đưa ra ánh nắng ban mai soi kỹ chỉ trong năm nhịp thở — khóe môi bạn lập tức nhếch lên một đường cong lạnh sắc. Trên cả hai món đồ đều đóng con dấu chữ *Trần* y như thật, nhưng người làm giả đã phạm hai sai lầm chết người mà chỉ kẻ am hiểu chuỗi kiểm định của Trần gia mới nhận ra!',
        '“Ngài Pieter và chư vị thương nhân đừng vội kết luận,” giọng bạn vang lên đanh thép khiến cả khu chợ lập tức im phăng phắc, “nếu đây thật sự là hàng do Trần Gia Thương Hội xuất xưởng, tôi xin chịu phạt đền gấp ba giá trị và đóng cửa thương quán ngay hôm nay! Nhưng nếu tôi chứng minh được trước trăm ánh mắt này rằng đây là hàng giả do kẻ gian cố ý tung ra bôi nhọ thương hiệu Việt — thì ngài Pieter hãy nói xem chúng ta nên làm gì với kẻ đứng sau?”',
        'Pieter van der Meer khựng lại, ánh mắt sắc lạnh lướt từ gương mặt bình tĩnh của bạn sang nụ cười chợt cứng đờ của Lý Bá Hổ ở góc phố. Từ đám đông phía sau, Nguyễn Hải Đăng khẽ gật đầu ra hiệu anh đã lần ra vị trí xưởng làm giả của Hắc Long — giờ là lúc bạn tung đòn phản công dứt điểm ngay giữa thanh thiên bạch nhật.',
      ],
      briefParagraphs: [
        'Sáng sớm, Pieter van der Meer giận dữ ném hai kiện lụa phai màu và gốm nứt mang mác chữ Trần xuống trước cổng thương quán, trong khi Lý Bá Hổ cho người phao tin Trần gia lừa đảo khắp chợ Hội An.',
        'Quan sát kỹ chỉ trong vài giây, bạn nhận ra ngay vết sơ hở chết người trên lô hàng giả. Giữa hàng trăm ánh mắt nghi ngại của thương nhân bốn biển, bạn phải lập tức lật ngược thế cờ.',
      ],
      choices: [
        {
          id: 'c7b_forensic_proof',
          text: 'Cắt mở biên vải và nhỏ nước chanh lên đáy gốm ngay trước đám đông: vạch trần nét dệt thô thiếu dấu thủy ấn chìm và vết sơn nguội giả men lam, khiến Lý Bá Hổ tái mặt tại chỗ',
          nextNodeId: 'ch8_black_market_raid',
          highlight: true,
          effects: { standing: 9, treasury: 5 },
        },
        {
          id: 'c7b_guarantee_refund',
          text: 'Công khai tuyên bố chính sách “Một đền hai” với mọi sản phẩm có dấu thật Trần gia, đồng thời mời trực tiếp Pieter và các thương nhân xuống tận xưởng đối chiếu rồi chuẩn bị giao lô hàng đầu tiên ra Cù Lao Chàm',
          nextNodeId: 'ch8_culao_cham_voyage',
          effects: { standing: 7, loyalty: 7 },
        },
        {
          id: 'c7b_bribe_inspector',
          text: 'Hoảng sợ hợp đồng VOC đổ bể, vội kéo viên thông ngôn của Pieter vào góc khuất nhét túi bạc nén nhờ hắn dịch sai sự thật hòng ỉm vụ việc đi cho êm',
          nextNodeId: 'ch8_black_market_raid',
          isPenaltyTrap: true,
          effects: { standing: -24, treasury: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['thuy an', 'soi nang', 'hang gia', 'vach tran', 'men lam'],
          response:
            'Khi bạn chiếu tấm lụa thật của Trần gia cạnh tấm lụa giả dưới nắng sớm, hoa văn sóng nước chìm hiện rõ mồn một như phép màu! Cả khu chợ ồ lên vỗ tay, còn Pieter van der Meer lạnh lùng quay sang trừng mắt nhìn Lý Bá Hổ.',
          targetNodeId: 'ch8_black_market_raid',
          effects: { standing: 9, treasury: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_black_market_raid',
      defaultCustomReaction:
        'Cơn sóng gió hàng giả chẳng những không quật ngã được Trần gia mà còn khiến thương hiệu lụa và gốm Trần Ngọc Diệu vang danh khắp bến cảng.',
    },

    // =========================================================================
    // CHƯƠNG 8 — VƯỢT SÓNG CÙ LAO CHÀM & ĐỘT KÍCH KHO NGẦM BẾN ĐÔNG
    // =========================================================================
    ch8_culao_cham_voyage: {
      id: 'ch8_culao_cham_voyage',
      chapter: 8,
      chapterTitle: 'Vượt sóng ra Cù Lao Chàm cứu lô gốm quý',
      location: 'Eo biển Cửa Đại hướng ra Cù Lao Chàm · Chạng vạng sóng lớn',
      paragraphs: [
        'Sau biến cố kho bãi, hạn giao đợt một cho thương thuyền VOC neo ngoài vũng nước sâu Cù Lao Chàm chỉ còn đúng một ngày. Ba trăm kiện gốm men lam đóng hộp tổ ong chống sốc và năm trăm tấm lụa tinh tuyển nhất đã chất đầy khoang chiếc thuyền mành tốc độ cao của Trần gia. Để chắc chắn không xảy ra bất kỳ sai sót hay đánh tráo nào giữa đường, bạn quyết định tự mình đội nón lá buộc dây cằm, cùng Nguyễn Hải Đăng và mười hai thủy thủ thiện chiến nhất vượt Cửa Đại ngay buổi chiều sóng gió.',
        'Thuyền vừa lướt qua bãi cát ngầm Cửa Đại, mặt biển Đông lập tức mở ra mênh mông xanh thẫm. Gió biển thổi căng phồng cánh buồm nâu hình cánh dơi, bọt sóng trắng xóa táp mạnh vào mạn gỗ mặn chát. Đứng bên bánh lái, Hải Đăng nheo mắt nhìn về phía hòn đảo nhấp nhô mờ sương trước mặt, bỗng giọng anh trầm hẳn xuống: “Cẩn thận! Hai chiếc thuyền buồm đen kia không phải ghe đánh cá — mũi thuyền bọc sắt, cánh buồm hạ thấp chắn đúng đường vào vũng neo tàu Hà Lan!”',
        'Bạn bám chặt dây thừng cột buồm nhìn theo hướng tay anh chỉ. Từ sau mũi đá Hòn Khô, hai chiếc thuyền lớn sơn đen kịt mang cờ hiệu trắng không rõ lai lịch đang rẽ sóng lao thẳng về phía thuyền bạn với tốc độ cực nhanh! Trên mũi thuyền đi đầu, hơn mười tên hải tặc cởi trần cầm móc câu sắt và giáo dài hò hét vang trời — rõ ràng là đám cướp biển ngoài khơi được Lý Bá Hổ tung bạc thuê ra cướp sạch lô hàng của Trần gia giữa biển để bạn vỡ hợp đồng với người Hà Lan!',
        'Khoảng cách giữa hai bên rút ngắn từng nhịp tim. Chiếc thuyền mành chở đầy gốm nặng hơn thuyền cướp, nếu cứ chạy thẳng theo luồng nước chính chắc chắn sẽ bị chúng kẹp chặt giữa hai gọng kìm trong chưa đầy một khắc! Bọt sóng tung trắng xóa táp ướt đẫm vai áo bạn, mấy anh thủy thủ trẻ thoáng tái mặt quay sang chờ lệnh nữ đông chủ.',
        'Hải Đăng ghì chặt cần lái, ánh mắt rực lửa chiến đấu nhìn thẳng vào bạn: “Phía mạn trái là dải đá ngầm Bãi Chồng nước xoáy cực hiểm — ghe lớn của chúng không dám vào, nhưng thuyền mình nếu lạng lệch nửa thước cũng tan xác! Còn phía mạn phải, tàu chiến VOC neo cách hai hải lý nhưng phải đánh lạc hướng mới kéo được thời gian. Ngọc Diệu, tin ta hay dùng mưu nghi binh — quyết ngay đi!”',
      ],
      briefParagraphs: [
        'Đích thân cùng Hải Đăng chở lô gốm men lam và lụa quý vượt Cửa Đại giao đợt một cho tàu Hà Lan ngoài Cù Lao Chàm, thuyền bạn bất ngờ bị hai chiếc thuyền hải tặc do Lý Bá Hổ thuê chặn đánh giữa sóng lớn.',
        'Thuyền chở hàng nặng không thể đua tốc độ thẳng trên luồng chính. Trước dải đá ngầm Bãi Chồng hiểm trở bên trái và tàu chiến VOC cách xa bên phải, bạn phải lập tức chọn cách thoát hiểm bảo toàn lô hàng.',
      ],
      choices: [
        {
          id: 'c8a_reef_maneuver',
          text: 'Đặt trọn niềm tin vào tài cầm lái của Hải Đăng: hạ bớt cánh buồm chính, đồng loạt chèo đẩy lách thẳng qua khe đá ngầm Bãi Chồng cắt đuôi hoàn toàn thuyền lớn hải tặc',
          nextNodeId: 'ch9_lantern_confession',
          highlight: true,
          effects: { standing: 7, loyalty: 7 },
        },
        {
          id: 'c8a_decoy_crates',
          text: 'Dùng kế nghi binh hàng hải: thả hàng loạt thùng gỗ rỗng bọc vải dầu có gắn đèn bão trôi xuôi dòng dụ cướp biển lao theo vớt, rồi vòng mũi thuyền áp sát tầm đại bác tàu chiến VOC',
          nextNodeId: 'ch9_lantern_confession',
          effects: { treasury: 8, standing: 6 },
        },
        {
          id: 'c8a_surrender_cargo',
          text: 'Hoảng loạn trước tiếng hò hét của hải tặc, ra lệnh ném nửa số kiện gốm men lam quý xuống biển cho nhẹ thuyền hòng chạy thoát thân, mặc kệ hợp đồng với Hà Lan',
          nextNodeId: 'ch9_lantern_confession',
          isPenaltyTrap: true,
          effects: { treasury: -24, standing: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['da ngam', 'bai chong', 'tin hai dang', 'lach'],
          response:
            '“Giữ chặt mạn thuyền!” Hải Đăng gầm vang, đôi tay gân guốc bẻ lái chuẩn xác đến từng tấc qua kẽ đá ngầm bọt tung trắng trời. Chiếc thuyền cướp bám theo hấp tấp bị mắc cạn ngay trên mỏm san hô vỡ toác mạn mũi!',
          targetNodeId: 'ch9_lantern_confession',
          effects: { standing: 7, loyalty: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_lantern_confession',
      defaultCustomReaction:
        'Vượt qua làn sóng dữ sinh tử, chiếc thuyền mành Trần gia cuối cùng cũng áp mạn an toàn bên hông chiến thuyền khổng lồ của Công ty Đông Ấn Hà Lan.',
    },

    ch8_black_market_raid: {
      id: 'ch8_black_market_raid',
      chapter: 8,
      chapterTitle: 'Đêm đột kích kho ngầm bến Đông',
      location: 'Bến củi bỏ hoang phía Đông sông Hoài · Nửa đêm tĩnh mịch',
      paragraphs: [
        'Từ lời khai run rẩy của kẻ phóng hỏa và dấu vết xưởng nhuộm giả mà Út Hoa lần ra được, màn đêm buông xuống cũng là lúc bạn cùng Nguyễn Hải Đăng và bốn thủy thủ tinh nhuệ nhất lặng lẽ chèo thuyền nan không tiếng động áp sát bến củi bỏ hoang nằm khuất sau rặng bần phía Đông sông Hoài. Bên ngoài nơi này chỉ là mấy dãy lều cũ kỹ chất đầy củi khô, nhưng khi Hải Đăng khẽ gạt chốt cửa ván ẩn sau đống rơm, một căn hầm xây gạch rộng lớn âm u lập tức hiện ra dưới ánh đèn dầu leo lét.',
        'Cảnh tượng bên trong khiến cả hai người cùng nín thở. Một bên nhà kho là hàng chục khung dệt thô cùng hơn trăm cuộn lụa giả in nhái con dấu chữ *Trần*, bên cạnh có ba người thợ khắc dấu bị trói chân tay ngồi co ro trong góc — hóa ra Lý Bá Hổ đã bắt cóc thợ giỏi ép làm hàng giả suốt nửa tháng qua! Nhưng thứ đáng sợ hơn gấp trăm lần lại nằm ở nửa kho bên kia: hàng chục thùng gỗ lớn niêm phong hắc ín bốc mùi hăng nồng của lưu huỳnh nguyên chất, đồng đen và nhựa thuốc phiện cấm — những mặt hàng quốc cấm của triều đình Đàng Trong nếu xuất lậu cho ngoại bang sẽ bị khép tội tru di!',
        'Hải Đăng bước tới bàn gỗ giữa kho, rút nhanh ra một cuốn sổ bìa xanh có đóng triện đỏ chói. Ánh mắt anh lập tức đanh lại như lưỡi gươm tuốt vỏ: “Trời đất ơi... chữ ký nhận bạc chia chác trong này là của Cai bạ họ Trịnh — viên quan phụ trách thuế cảng dưới quyền Dinh trấn Quảng Nam! Hắn và Lý Bá Hổ đã câu kết bán đứng vật tư quốc cấm và ăn chặn thuế thương thuyền suốt ba năm nay!”',
        'Đúng lúc đó, tiếng chó sủa và ánh đuốc bất ngờ lấp ló từ phía đầu đường đất ngoài rặng bần! Một tốp gia đinh Hắc Long khoảng mười lăm tên cầm giáo mác đang đi tuần quay trở lại bến củi. Nếu ở lại quá lâu, cả nhóm sẽ bị kẹt cứng trong căn hầm chỉ có một lối thoát ra sông.',
        'Mọi chứng cứ đủ sức lật đổ cả Lý Bá Hổ lẫn viên quan tham họ Trịnh đang nằm ngay trước mắt bạn — cùng với sinh mạng của ba người thợ bị giam cầm và cả đống hàng giả đang chờ tung ra thị trường. Thời gian chỉ còn tính bằng từng nhịp thở.',
      ],
      briefParagraphs: [
        'Lần theo manh mối tới bến củi bỏ hoang phía Đông, bạn và Hải Đăng phát hiện kho ngầm của Hắc Long: không chỉ giam giữ thợ làm lụa giả nhái mác Trần gia mà còn tàng trữ lưu huỳnh quốc cấm kèm sổ chia chác với viên Cai bạ tham nhũng họ Trịnh!',
        'Tiếng bước chân và ánh đuốc của đội tuần tra Hắc Long đang tiến sát cửa kho. Bạn chỉ có vài nhịp thở để quyết định nên thu thập chứng cứ ngầm hay ra tay giải cứu ngay lập tức.',
      ],
      choices: [
        {
          id: 'c8b_document_secretly',
          text: 'Giữ tuyệt đối bình tĩnh không đánh rắn động cỏ: nhanh tay sao chép trang sổ quan trọng nhất, lấy mẫu dấu sáp của Cai bạ Trịnh cùng một gói lưu huỳnh làm tang vật chí mạng rồi rút êm ra sông',
          nextNodeId: 'ch9_lantern_confession',
          highlight: true,
          effects: { standing: 8, treasury: 6 },
        },
        {
          id: 'c8b_burn_fakes_free_captives',
          text: 'Cắt dây cứu ngay ba người thợ bị bắt cóc mang theo làm nhân chứng sống, đồng thời châm lửa thiêu rụi toàn bộ lô lụa giả trước khi cùng Hải Đăng thoát ra thuyền nan',
          nextNodeId: 'ch9_lantern_confession',
          effects: { loyalty: 9, standing: 5 },
        },
        {
          id: 'c8b_reckless_confrontation',
          text: 'Nổi giận mất bình tĩnh, xông thẳng ra cửa hầm hô to bắt kẻ gian khi lực lượng quá mỏng, khiến đám tay chân Hắc Long đánh bị thương người mình và kịp tẩu tán mất sổ sách gốc',
          nextNodeId: 'ch9_lantern_confession',
          isPenaltyTrap: true,
          effects: { loyalty: -18, standing: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['sao chep', 'tang vat', 'so sach', 'khong danh ran'],
          response:
            'Chỉ trong vòng một phút, bạn đã ghi lại chuẩn xác từng con số, ngày tháng và lấy trọn mảnh sáp triện đỏ của Cai bạ Trịnh rồi lặng lẽ rút xuống thuyền nan đúng lúc ánh đuốc địch quét qua rặng bần.',
          targetNodeId: 'ch9_lantern_confession',
          effects: { standing: 8, treasury: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_lantern_confession',
      defaultCustomReaction:
        'Rời khỏi bến củi trong màn đêm đen kịt, bạn đã nắm trong tay bí mật đen tối nhất của thương cảng Hội An — nhưng cơn bão thực sự vẫn còn ở phía trước.',
    },

    // =========================================================================
    // CHƯƠNG 9 — ĐÊM TRĂNG CÙ LAO CHÀM VÀ BÍ MẬT PHỦ CHÚA
    // =========================================================================
    ch9_lantern_confession: {
      id: 'ch9_lantern_confession',
      chapter: 9,
      chapterTitle: 'Đêm trăng Cù Lao Chàm và bài ngà Phủ Chúa',
      location: 'Giếng cổ Bãi Làng · Đảo Cù Lao Chàm · Đêm trăng thanh sau sóng gió',
      paragraphs: [
        'Bầu trời trên đảo Cù Lao Chàm đêm nay trong vắt như rửa, vầng trăng sáng vằng vặc trải xuống mặt vịnh những vệt bạc lung linh. Chiều nay, buổi bàn giao đợt hàng đầu tiên cho chiến thuyền Đông Ấn Hà Lan đã khép lại trong thành công vang dội: khi mở ba trăm kiện gốm men lam đóng hộp tổ ong, chỉ duy nhất hai chiếc bị rạn nhẹ — tỷ lệ nguyên vẹn gần chín mươi chín phần trăm chưa từng có trong lịch sử giao thương hàng hải của VOC! Pieter van der Meer xúc động nâng cốc rượu vang chúc mừng bạn ngay trên boong tàu, thanh toán sòng phẳng đợt bạc nén đầu tiên và tuyên bố sẽ đặt thêm đơn hàng cho chuyến tàu mùa xuân sang năm.',
        'Đợi đám thủy thủ nghỉ ngơi trong lán trại, bạn một mình dạo bước ra bờ cát trắng gần giếng cổ người Chăm nghe tiếng sóng vỗ rì rào. Một bóng dáng quen thuộc đã đứng sẵn bên gốc cây bàng cổ thụ, khoác trên vai chiếc áo chàm phảng phất mùi gió biển. Nguyễn Hải Đăng quay lại nhìn bạn dưới ánh trăng, ánh mắt trầm lắng dịu dàng khác hẳn vẻ sắc lạnh ngày thường: “Cô làm được điều mà ngay cả những đại thương nhân lão luyện nhất ở Hội An suốt hai chục năm qua chưa ai làm nổi.”',
        'Không vòng vo thêm nữa, Hải Đăng từ từ rút từ trong áo ra một chiếc hộp gỗ trầm hương nhỏ. Khi nắp hộp bật mở, ánh trăng chiếu rọi lên một tấm bài ngà voi trắng muốt chạm khắc hình rồng mây cùng bốn chữ sắc nét: *Phủ Chúa Mật Sai*. Anh nhìn thẳng vào mắt bạn, giọng chân thành mà nặng trĩu trách nhiệm: “Ngọc Diệu, đã đến lúc ta không thể giấu cô nữa. Ta là Giám sát Thủy sư mật sai trực thuộc Phủ Chúa ở Phú Xuân, phụng mệnh bí mật xuống Hội An điều tra đường dây thông đồng giữa Cai bạ họ Trịnh và Thương hội Hắc Long suốt nửa năm nay.”',
        'Chưa kịp để bạn hết bất ngờ, sắc mặt Hải Đăng bỗng trở nên cực kỳ nghiêm trọng: “Chim bồ câu mật báo từ đất liền vừa bay ra cách đây nửa canh giờ. Bị cô đánh bại liên tiếp ở cả chợ Hội An lẫn hợp đồng VOC, Lý Bá Hổ và Cai bạ Trịnh đã điên cuồng tung nước cờ chó cùng dứt giậu! Lợi dụng trận bão lớn tháng Chín sắp đổ bộ vào Cửa Đại trong hai ngày tới, chúng âm mưu lén gài thùng lưu huỳnh quốc cấm lên khoang thuyền Trần gia ngay đêm mưa gió, rồi lấy cớ kiểm tra để quan phủ tịch biên sạch gia sản và tống giam cô!”',
        'Tiếng sóng ngoài khơi bỗng nghe như gầm gừ dữ dội hơn. Trái tim bạn đập mạnh vừa bởi sự chấn động trước thân phận thật của người đàn ông đứng cạnh, vừa bởi một luồng ấm áp kỳ lạ khi thấy anh sẵn sàng đặt cả bí mật sinh tử của mình vào tay bạn. Ánh trăng chiếu xuống tấm bài ngà sáng rực: trước trận bão kép của thiên nhiên và lòng người sắp ập xuống Hội An, bạn sẽ đáp lại Hải Đăng thế nào?',
      ],
      briefParagraphs: [
        'Đợt giao hàng đầu tiên cho thương thuyền VOC đạt tỷ lệ nguyên vẹn gần 99%, giúp Trần gia nhận bạc nén sòng phẳng và tạo tiếng vang lớn. Đêm đó bên giếng cổ Cù Lao Chàm, Hải Đăng rút bài ngà voi thú nhận thân phận mật sai Phủ Chúa Đàng Trong.',
        'Anh cảnh báo mật báo khẩn: Lý Bá Hổ và Cai bạ họ Trịnh sắp lợi dụng trận bão tháng Chín để gài lưu huỳnh quốc cấm lên thuyền Trần gia hòng tịch biên toàn bộ gia sản. Cơn bão lớn nhất đang ập tới!',
      ],
      choices: [
        {
          id: 'c9_trust_haidang',
          text: 'Nhẹ nhàng đặt bàn tay lên bàn tay chai sần của Hải Đăng, đồng ý sát cánh cùng anh vừa bảo vệ thương cảng vượt bão vừa nhổ tận gốc bè lũ quan tham',
          nextNodeId: 'ch10_typhoon_warning',
          highlight: true,
          effects: { loyalty: 8, standing: 6 },
        },
        {
          id: 'c9_strategic_bargain',
          text: 'Giữ trọn sự tỉnh táo sắc sảo của nữ đông chủ: thỏa thuận rõ ràng nếu Trần gia làm mồi nhử phá án giúp Phủ Chúa, thương hội phải được cấp sắc lệnh miễn thuế bến ba năm và tự do đón tàu lớn',
          nextNodeId: 'ch10_contraband_plot',
          effects: { treasury: 9, standing: 5 },
        },
        {
          id: 'c9_doubt_and_split',
          text: 'Bỗng nổi lòng đa nghi cho rằng Hải Đăng chỉ đang mượn tay Trần gia làm bia đỡ đạn cho quan phủ, lạnh lùng cắt đứt liên minh và tự mình quay về Hội An tính đường đút lót ngược Cai bạ Trịnh',
          nextNodeId: 'ch10_contraband_plot',
          isPenaltyTrap: true,
          effects: { loyalty: -18, treasury: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['tin tuong', 'sat canh', 'nam tay', 'dong minh'],
          response:
            'Ánh mắt Hải Đăng thoáng mềm đi dưới ánh trăng Cù Lao Chàm, anh khẽ siết lấy các ngón tay bạn: “Có cô cùng chung chiến tuyến, trận bão tháng Chín này ta nhất định đưa cả Hội An đi qua bình an.”',
          targetNodeId: 'ch10_typhoon_warning',
          effects: { loyalty: 8, standing: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_typhoon_warning',
      defaultCustomReaction:
        'Khi con thuyền mành nhổ neo rời Cù Lao Chàm trở về đất liền lúc rạng đông, phía chân trời Đông đã bắt đầu kéo lên những tầng mây chì nặng trĩu báo hiệu đại phong ba.',
    },

    // =========================================================================
    // CHƯƠNG 10 — CƠN BÃO THÁNG CHÍN VÀ MẺ LƯỚI HÀNG CẤM
    // =========================================================================
    ch10_typhoon_warning: {
      id: 'ch10_typhoon_warning',
      chapter: 10,
      chapterTitle: 'Cơn bão tháng Chín ập vào Cửa Đại',
      location: 'Bến sông Hoài · Trời chuyển mây đen vần vũ giữa trưa',
      paragraphs: [
        'Mới quá giờ Ngọ mà cả bầu trời thương cảng Hội An đã sầm tối như lúc chạng vạng. Không khí trở nên oi nồng ngột ngạt đến khó thở, từng đàn chim hải âu bay loạn xạ ngược từ biển Cửa Đại vào sâu trong đất liền, còn mặt sông Hoài bỗng phẳng lặng một cách ghê rợn trước khi nổi lên những đợt sóng bạc đầu nặng trịch mùi bùn mặn. Kinh nghiệm dự báo áp thấp nhiệt đới thế kỷ hai mươi mốt hòa cùng trực giác biển cả của Hải Đăng lập tức gióng lên hồi chuông báo động đỏ trong đầu bạn: một cơn đại cuồng phong đang lao thẳng vào bờ biển Quảng Nam!',
        'Thế nhưng trên dọc bến cảng, hàng chục thương thuyền vẫn đang hối hả bốc xếp hàng hóa. Nguy hiểm nhất là chiếc Châu Ấn Thuyền phụ của thương đoàn Nhật cùng ba chiếc ghe bầu lớn chở đợt tơ lụa thứ hai của Trần gia đang chuẩn bị kéo neo vượt Cửa Đại giao hàng sớm để kịp nhận khoản thưởng tiến độ! Từ bên kia bờ phố, người của Lý Bá Hổ cố tình đánh trống rao tin: “Trời chỉ chuyển mưa rào cuối thu thôi! Ai sợ gió mà neo lại bến sẽ lỡ mất con nước lớn, thuyền Hắc Long ta vẫn xuất bến như thường!”',
        'Bạn lập tức nhìn thấu âm mưu nham hiểm đằng sau câu rao ấy: bản thân tàu của Lý Bá Hổ đã sớm rút giấu vào sâu trong nhánh sông Cẩm Thanh, còn hắn cố tình kích động để đoàn thuyền chở hàng quý giá nhất của Trần gia và tàu đối tác lao thẳng ra Cửa Đại đón mắt bão! Chỉ cần một cơn sóng cao hai trượng ập xuống bãi cát ngầm, toàn bộ vốn liếng lẫn tính mạng hàng chục thủy thủ sẽ tan tành dưới đáy biển.',
        'Đúng lúc gió bắt đầu rít từng hồi rờn rợn qua các mái ngói âm dương, ông Bảy hớt hải chạy tới báo thêm một tin động trời: “Cô chủ ơi! Ngoài vũng Cẩm Thanh có hơn hai chục ghe chài dân nghèo và hai tàu hàng nhỏ của khách Minh Hương chưa tìm được chỗ tránh gió, còn trong kho số Ba có dấu hiệu mấy kẻ lạ mặt đang lảng vảng gần mạn thuyền ta!”',
        'Từng hạt mưa nặng hạt đầu tiên bắt đầu quất rát xuống mặt đường lát gạch. Đứng giữa ngã ba của cơn đại phong ba, quyết định của bạn lúc này sẽ cứu hàng trăm sinh mạng hay đẩy Trần gia vào thảm họa không thể cứu vãn.',
      ],
      briefParagraphs: [
        'Mây đen vần vũ và áp suất tụt mạnh báo hiệu một trận đại cuồng phong sắp quét thẳng vào Cửa Đại, nhưng Lý Bá Hổ lại cố tình phao tin “chỉ là mưa rào” để dụ đoàn thuyền chở hàng quý của Trần gia ra khơi chịu chết.',
        'Mưa gió bắt đầu trút xuống dữ dội, trong khi nhiều ghe dân chài và tàu nhỏ đang chới với tìm chỗ trú bão còn kẻ gian vẫn rình rập quanh kho bãi. Bạn phải lập tức ban lệnh ứng phó.',
      ],
      choices: [
        {
          id: 'c10a_shelter_all_ships',
          text: 'Kiên quyết kéo cờ hiệu đỏ hoãn toàn bộ chuyến ra khơi, mở rộng miễn phí vũng neo khuất gió Cẩm Thanh của Trần gia cho cả tàu Nhật, tàu Minh Hương và ghe dân chài vào tránh bão, đồng thời bố trí người canh chặt mạn thuyền',
          nextNodeId: 'ch11_night_inspection',
          highlight: true,
          effects: { loyalty: 9, standing: 8 },
        },
        {
          id: 'c10a_fortify_warehouses',
          text: 'Huy động toàn bộ nhân công chằng chống nhà kho bằng cọc tre, chuyển gấp toàn bộ kiện lụa lên giàn cao tầng hai chống nước lũ dâng và giữ thuyền ở lại sát bến sông Hoài để bảo vệ tài sản',
          nextNodeId: 'ch11_storm_rescue',
          effects: { treasury: 7, loyalty: 6 },
        },
        {
          id: 'c10a_sail_into_storm',
          text: 'Tiếc khoản tiền thưởng giao hàng sớm và không muốn thua mặt Lý Bá Hổ, bất chấp mây đen ép đoàn thuyền chở lụa Trần gia nhổ neo vượt Cửa Đại ngay trước khi mắt bão ập vào',
          nextNodeId: 'ch11_storm_rescue',
          isPenaltyTrap: true,
          effects: { treasury: -25, loyalty: -20 },
        },
      ],
      customReactions: [
        {
          keywords: ['hoan ra khoi', 'tranh bao', 'mo vung neo', 'cuu dan', 'co do'],
          response:
            'Quyết định bỏ qua lợi nhuận ngắn hạn để mở vũng neo cứu hàng chục tàu thuyền giữa cơn thịnh nộ của biển Đông khiến cả phố Hội lẫn chủ tàu Nhật đều rưng rưng khâm phục tầm lòng của nữ đông chủ họ Trần.',
          targetNodeId: 'ch11_night_inspection',
          effects: { loyalty: 9, standing: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_night_inspection',
      defaultCustomReaction:
        'Gió bão bắt đầu gầm rú dữ dội trên sông Hoài, kéo màn đêm u tối phủ kín toàn bộ thương cảng Hội An — cũng là lúc kẻ gian trong bóng tối ra tay.',
    },

    ch10_contraband_plot: {
      id: 'ch10_contraband_plot',
      chapter: 10,
      chapterTitle: 'Mẻ lưới hàng cấm giữa đêm mưa giông',
      location: 'Kho thuyền số Hai bên bến Trần gia · Đêm mưa bão mịt mù',
      paragraphs: [
        'Mưa giông đầu mùa bão trút xuống như thác đổ, từng tia chớp xanh lè xé toạc bầu trời đen kịt trên sông Hoài. Dưới mái hiên kho thuyền số Hai, tiếng gió rít qua kẽ ván gỗ gào thét át cả tiếng bước chân người. Bạn vừa kiểm tra xong dây thừng neo giữ ba chiếc thuyền mành chủ lực thì Út Hoa khoác áo tơi ướt sũng chạy hộc tốc từ cuối bến lên, mặt cắt không còn giọt máu.',
        '“Cô chủ ơi! Nguy rồi!” Út Hoa thở dốc kéo bạn nép sau cột gỗ, giọng run lập cập, “Lúc nãy em ra kiểm tra chốt cọc mạn thuyền số Hai, lợi dụng lúc trời chớp sáng em thấy bốn tên mặc áo tơi giả làm phu bến nhà mình đang khệ nệ khiêng bốn thùng gỗ sơn đen nặng trịch từ thuyền nhỏ giấu thẳng xuống hầm khoang hàng nhà mình! Mùi hắc ín pha mùi khét lẹt nồng nặc lắm — y hệt thứ bột vàng lưu huỳnh lần trước anh Hải Đăng nhắc tới!”',
        'Toàn thân bạn lạnh toát nhưng bộ não lập tức hoạt động sắc bén như dao mổ. Đúng như lời cảnh báo ngoài Cù Lao Chàm: Lý Bá Hổ và Cai bạ họ Trịnh không chờ bão tan mà ra tay ngay trong đêm nay! Chỉ cần sáng mai lúc trời vừa hửng sáng, Cai bạ Trịnh dẫn lính tuần ty ập tới khám xét thuyền Trần gia và lôi ra bốn thùng lưu huỳnh quốc cấm, thì dù bạn có trăm cái miệng cũng không thể cãi sạch tội buôn lậu vật tư chiến tranh cho ngoại bang — toàn bộ gia sản Trần gia sẽ bị niêm phong tịch biên ngay lập tức!',
        'Nhìn qua làn mưa trắng xóa ra cuối ngõ phố, bạn thoáng thấy mấy bóng lính mặc áo nẹp đỏ đang thấp thoáng ẩn nấp dưới mái hiên chùa Ông cách đó hai trăm bước — rõ ràng Cai bạ Trịnh đã cho người rình sẵn mọi ngả đường, chỉ chờ bạn hoảng loạn tẩu tán hàng để chụp mũ bắt quả tang hoặc chờ canh năm ập vào khám xét!',
        'Cơn gió bão giật mạnh làm cánh cửa kho đập ầm ầm. Bốn thùng hàng cấm như bốn quả bom nổ chậm nằm ngay trong hầm thuyền Trần gia — nhưng trong nguy luôn có cơ nếu bạn đủ bản lĩnh tương kế tựu kế lật ngược thế cờ ngay trong đêm mưa này.',
      ],
      briefParagraphs: [
        'Giữa đêm mưa giông bão táp, Út Hoa phát hiện tay chân Hắc Long vừa lén gài bốn thùng gỗ chứa lưu huỳnh quốc cấm xuống hầm chiếc thuyền số Hai của Trần gia.',
        'Bên ngoài ngõ phố, lính của Cai bạ Trịnh đã phục sẵn chờ trời sáng ập vào khám xét tịch biên hoặc bắt quả tang nếu bạn vội vã vứt hàng. Bạn phải chọn kế sách hóa giải chiếc bẫy tử thần này.',
      ],
      choices: [
        {
          id: 'c10b_switch_and_mark',
          text: 'Tương kế tựu kế đầy táo bạo: giữ kín cửa kho, bí mật rút ruột bốn thùng hàng cấm nhét đầy đá cuội cùng giấy tố cáo vào chỗ cũ, rồi nhờ đội bơi lặn của Hải Đăng cột dây dìm bốn thùng thật buộc sát đáy mạn thuyền của Lý Bá Hổ',
          nextNodeId: 'ch11_night_inspection',
          highlight: true,
          effects: { standing: 9, treasury: 6 },
        },
        {
          id: 'c10b_summon_witnesses',
          text: 'Tuyệt đối không động vào tang vật: ngay trong đêm sai người tin cẩn bí mật mời Takahashi Kenji, Pieter van der Meer và trưởng phố Minh Hương đến chứng kiến hiện trường và lập biên bản niêm phong độc lập trước khi quan phủ tới',
          nextNodeId: 'ch11_night_inspection',
          effects: { standing: 8, loyalty: 6 },
        },
        {
          id: 'c10b_dump_in_river',
          text: 'Hoảng sợ trước án tru di, lập tức sai đám phu bến vác bốn thùng hàng cấm ném thẳng xuống sông Hoài giữa đêm, không ngờ rơi đúng vào vòng phục kích ghi nhận tội phi tang của lính Cai bạ Trịnh',
          nextNodeId: 'ch11_storm_rescue',
          isPenaltyTrap: true,
          effects: { standing: -24, treasury: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['danh trao', 'da cuoi', 'tuong ke tuu ke', 'thuyen hac long'],
          response:
            'Kế hoạch “gậy ông đập lưng ông” lạnh lùng hoàn hảo đến từng chi tiết! Bốn thùng đá cuội được niêm phong nguyên vẹn trở lại khoang thuyền, còn quả bom lưu huỳnh đã âm thầm quay ngược về đúng chủ nhân thật sự của nó.',
          targetNodeId: 'ch11_night_inspection',
          effects: { standing: 9, treasury: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_night_inspection',
      defaultCustomReaction:
        'Mưa bão mỗi lúc một thêm dữ dội, nhưng ngọn đèn dầu trong phòng làm việc của Trần Ngọc Diệu vẫn cháy sáng điềm tĩnh chờ đợi cuộc chạm trán lúc rạng sáng.',
    },

    // =========================================================================
    // CHƯƠNG 11 — ĐÊM BÃO DỮ CỬA ĐẠI & CUỘC KHÁM XÉT NỬA ĐÊM
    // =========================================================================
    ch11_storm_rescue: {
      id: 'ch11_storm_rescue',
      chapter: 11,
      chapterTitle: 'Đêm bão dữ và con tàu mắc cạn ngoài Cửa Đại',
      location: 'Vũng Cửa Đại — Bến sông Hoài ngập trắng nước lũ · Canh ba',
      paragraphs: [
        'Cơn bão tháng Chín thực sự trút xuống toàn bộ cơn thịnh nộ khủng khiếp nhất của biển Đông. Gió gào rít như hàng nghìn con giao long xé gió, từng mái ngói âm dương dọc phố cổ bị cuốn bay loảng xoảng, nước sông Hoài dâng cao ngập quá đầu gối tràn vào tận thềm các thương quán. Trong ánh chớp rạch ngang bầu trời đen đặc, mặt nước sông cuồn cuộn xoáy xiết chảy ngược từ cửa biển vào.',
        'Đúng lúc bạn vừa kiểm tra lại chằng chống kho hàng, tiếng tù và cầu cứu thảm thiết bất ngờ vang lên đứt quãng từ hướng cửa sông! Một chiếc thuyền hàng nhỏ của thương đoàn Nhật chở thuốc men cứu trợ và một chiếc ghe bầu chở gạo của bà con phố Hội bị đứt dây neo trong gió giật, đang bị dòng nước xoáy cuốn trôi thẳng về phía dải cồn cát ngầm Cửa Đại — nơi sóng cao quá đầu người sẵn sàng đập nát thân gỗ bất cứ lúc nào!',
        'Dọc bến sông, mấy thương quán giàu có của Thương hội Hắc Long đã đóng kín cửa gỗ dày, tắt sạch đèn đuốc mặc kệ tiếng kêu cứu thảm thiết vọng lại từ màn mưa. Giữa lúc mọi người còn đang kinh hoàng không biết làm sao, Nguyễn Hải Đăng khoác chiếc áo tơi ướt sũng chạy tới nắm lấy cột đèn bão bên cạnh bạn, giọng hét vang át tiếng sấm: “Bến này chỉ còn ba chiếc ghe bầu lớn thân gỗ lim của Trần gia là đủ sức chịu sóng! Nhưng ra lúc này cực kỳ mạo hiểm — một sơ suất nhỏ là mất cả thuyền lẫn người!”',
        'Cùng lúc đó, phía đầu dãy phố ngập nước, mấy chục hộ dân nghèo có nhà bị tốc mái đang bồng bế trẻ nhỏ đứng run cầm cập dưới mái hiên đình chùa ướt lạnh. Một gã lái buôn nhỏ trú nhờ dưới hiên nhà bạn liền thì thầm đầy toan tính: “Cô chủ ơi, bão lớn thế này mai đường bộ cắt đứt, gạo và vải bạt khan hiếm lắm! Ta đóng kho giữ hàng lại, sáng mai bán gấp ba giá cũng đủ gỡ lại hết vốn liếng!”',
        'Tiếng kêu cứu ngoài cửa sông lại vọng lên yếu ớt giữa tiếng sóng gầm, ánh mắt Hải Đăng và hàng chục bà con phố Hội đều nhìn về phía bạn trong ánh chớp chói lòa. Giữa cuồng phong sinh tử, phẩm cách của một nữ đông chủ thực thụ sẽ được khắc ghi mãi mãi vào ký ức người dân thương cảng này.',
      ],
      briefParagraphs: [
        'Tâm bão tháng Chín quét qua Hội An làm nước sông Hoài dâng ngập phố cổ. Ngoài cửa sông, một thuyền thuốc của thương đoàn Nhật và ghe gạo dân nghèo bị đứt neo đang trôi về phía cồn cát ngầm chết chóc.',
        'Trong khi Hắc Long đóng cửa mặc kệ và kẻ tham lam xúi bạn nhân bão đầu cơ tăng giá gạo, Hải Đăng hỏi ý kiến bạn có dám tung ghe bầu gỗ lim của Trần gia ra ứng cứu giữa tâm bão hay không.',
      ],
      choices: [
        {
          id: 'c11a_coordinate_rescue',
          text: 'Áp dụng cách cứu hộ dây neo liên hoàn: nối dây thừng lớn buộc chặt ba chiếc ghe bầu gỗ lim vào cọc bến, cùng Hải Đăng chong đuốc dầu rái dẫn luồng kéo thẳng tàu Nhật và ghe dân vào vũng an toàn',
          nextNodeId: 'ch12_midnight_petition',
          highlight: true,
          effects: { loyalty: 10, standing: 8 },
        },
        {
          id: 'c11a_open_relief_store',
          text: 'Mở toang cửa kho dự trữ đón bà con mất nhà vào trú bão, phát miễn phí gạo nóng, vải khô và đèn dầu, đồng thời thuê đội dân chài thông thạo luồng nước cùng Hải Đăng ra lai dắt tàu gặp nạn',
          nextNodeId: 'ch12_seizure_dawn',
          effects: { loyalty: 9, treasury: 4 },
        },
        {
          id: 'c11a_hoard_and_gouge',
          text: 'Đóng kín cổng thương quán mặc kệ tiếng kêu cứu ngoài cửa sông để bảo toàn tài sản, thậm chí sáng sớm mở kho đẩy giá gạo và vải bạt lên gấp ba lần kiếm lời trên nỗi khổ dân nghèo',
          nextNodeId: 'ch12_seizure_dawn',
          isPenaltyTrap: true,
          effects: { loyalty: -24, standing: -20 },
        },
      ],
      customReactions: [
        {
          keywords: ['cuu ho', 'day thung', 'ghe bau', 'hai dang', 'keo tau'],
          response:
            'Sợi dây thừng mây xoắn ba căng cứng giữa mưa gió như dây đàn sinh tử! Nhờ cách nối neo liên hoàn của bạn và tài lèo lái thần sầu của Hải Đăng, cả hai con thuyền gặp nạn được kéo vào vũng bình yên trong tiếng reo hò vỡ òa của cả bến sông!',
          targetNodeId: 'ch12_midnight_petition',
          effects: { loyalty: 10, standing: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_seizure_dawn',
      defaultCustomReaction:
        'Bão lớn cuối cùng cũng dịu dần khi rạng đông xám bạc kéo tới — nhưng ngay khi gió biển ngừng gầm, tiếng trống lệnh quan phủ đã vang lên sát cổng Trần gia.',
    },

    ch11_night_inspection: {
      id: 'ch11_night_inspection',
      chapter: 11,
      chapterTitle: 'Cuộc khám xét lúc rạng đông sau bão',
      location: 'Bến tàu số Ba Trần gia · Canh năm mưa bão vừa ngớt',
      paragraphs: [
        'Gió bão vừa hạ dần chỉ còn lại những đợt mưa phùn lạnh buốt thì tiếng giày lính nện rầm rập và tiếng giáo mác va nhau lanh canh đã vang dội khắp mặt đường lát gạch ướt sũng. Hơn năm mươi lính lệ mặc áo nẹp đỏ cầm đuốc cháy rừng rực bất ngờ bao vây kín bến tàu số Ba của Trần gia. Dẫn đầu đoàn quân là một viên quan trung niên râu dê, mặt lạnh lùng gian xảo khoác áo quan xanh thẫm — Cai bạ họ Trịnh của Dinh trấn Quảng Nam — và đi kề sát bên cạnh hắn không ai khác chính là Lý Bá Hổ với nụ cười hiểm độc không thèm che giấu!',
        '“Trần Ngọc Diệu đâu, mau ra tiếp lệnh!” Cai bạ họ Trịnh vung cao tấm lệnh bài gỗ sơn son, giọng sang sảng cố tình đánh thức cả dãy phố cổ dậy xem, “Bản quan nhận được mật báo khẩn: Trần Gia Thương Hội lợi dụng đêm mưa bão tàng trữ lưu huỳnh quốc cấm trên chiếc thuyền số Hai hòng bán lậu cho tàu ngoại bang! Người đâu, lập tức khám xét khoang thuyền, bắt giữ nữ đông chủ và niêm phong toàn bộ bến bãi!”',
        'Đám lính lệ lập tức rầm rập tràn xuống cầu gỗ vây quanh chiếc thuyền số Hai. Cả dãy phố Hội đổ ra đứng xem chật kín trong làn mưa bụi, nhiều thương nhân bàng hoàng lo lắng không hiểu chuyện gì đang xảy ra. Ông Bảy và Út Hoa đứng sau lưng bạn siết chặt tay nhau lo âu, còn Lý Bá Hổ thì bước lên nửa bước, hạ giọng thì thầm đủ để chỉ mình bạn nghe thấy: “Thấy chưa Trần cô nương? Trứng mà đòi chọi đá! Đêm nay cô vào đại lao rồi, bến tàu số Ba này cuối cùng vẫn thuộc về Hắc Long thôi!”',
        'Thế nhưng giữa vòng vây năm mươi ngọn giáo sáng loáng, bạn chẳng những không hề tái mặt mà còn thong thả bước ra đứng thẳng trước thềm gỗ, tay cầm chiếc đèn lồng ánh vàng ấm rọi rõ gương mặt điềm tĩnh đến đáng sợ. Trong đám đông thương nhân vừa kịp kéo tới theo lời hẹn từ trước, Takahashi Kenji, Pieter van der Meer và hai vị bang trưởng Minh Hương cũng đã có mặt đầy đủ với gương mặt nghiêm nghị dõi theo từng động tác của viên quan phủ.',
        'Đám lính đã khiêng bốn chiếc thùng gỗ sơn đen từ khoang thuyền số Hai đặt rầm xuống giữa sân bến, chỉ chờ một cái phất tay của Cai bạ Trịnh là sẽ nạy nắp kết tội tử hình cho bạn. Khoảnh khắc tung đòn phản sát sắc lẹm nhất kể từ đầu cuộc chiến đã điểm!',
      ],
      briefParagraphs: [
        'Vừa ngớt gió bão lúc canh năm, Cai bạ họ Trịnh cùng Lý Bá Hổ dẫn năm mươi lính lệ ập vào bến tàu số Ba khám xét với tội danh “tàng trữ lưu huỳnh quốc cấm xuất lậu”, đòi bắt giữ bạn và niêm phong tịch biên gia sản ngay tại chỗ.',
        'Bốn thùng gỗ đen vừa được lôi lên giữa sân trước sự chứng kiến của hàng trăm người dân và thương nhân quốc tế. Giờ là lúc bạn lạnh lùng bẻ gãy cái bẫy tàn độc của chúng.',
      ],
      choices: [
        {
          id: 'c11b_open_crates_publicly',
          text: 'Mỉm cười yêu cầu Cai bạ Trịnh tự tay nạy nắp bốn thùng hàng ngay trước mặt thương nhân Nhật, Hà Lan và bách tính — phơi bày đống đá cuội cùng tờ tố cáo âm mưu gài bẫy trắng trợn',
          nextNodeId: 'ch12_midnight_petition',
          highlight: true,
          effects: { standing: 9, treasury: 5 },
        },
        {
          id: 'c11b_produce_seal',
          text: 'Lạnh lùng yêu cầu Cai bạ Trịnh ký xác nhận biên bản chịu trách nhiệm nếu vu khống trước sự chứng kiến của các bang trưởng, đồng thời giơ bản sao sổ chia chác kho Đông đòi đưa thẳng vụ việc lên Dinh trấn Quảng Nam',
          nextNodeId: 'ch12_seizure_dawn',
          effects: { standing: 8, loyalty: 7 },
        },
        {
          id: 'c11b_resist_violently',
          text: 'Không kìm được cơn phẫn uất khi thấy Lý Bá Hổ cười đểu, hô đám phu bến cầm đòn gánh xông ra giằng co xô xát với lính quan phủ khiến hai tên lính bị thương, tự đẩy mình vào thế tội chống đối triều đình',
          nextNodeId: 'ch12_seizure_dawn',
          isPenaltyTrap: true,
          effects: { standing: -25, loyalty: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['nay nap', 'mo thung', 'da cuoi', 'cong khai'],
          response:
            'Cạch! Nắp gỗ vừa bật tung, cả trăm người ồ lên chấn động: bên trong bốn thùng không hề có một hạt lưu huỳnh nào mà chỉ toàn đá cuội sông Hoài xếp thành hình chữ “GIAN” chói mắt! Gương mặt Cai bạ Trịnh và Lý Bá Hổ lập tức xám ngoét như tro tàn!',
          targetNodeId: 'ch12_midnight_petition',
          effects: { standing: 9, treasury: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_seizure_dawn',
      defaultCustomReaction:
        'Bị giáng một đòn bẽ mặt giữa ban ngày nhưng Cai bạ Trịnh và Lý Bá Hổ vẫn chưa chịu buông tay — cuộc quyết chiến tối hậu trước uy quyền Dinh trấn Quảng Nam sắp chính thức mở màn.',
    },

    // =========================================================================
    // CHƯƠNG 12 — LỆNH TRIỆU TẬP DINH TRẤN & ĐÊM VẬN ĐỘNG BANG HỘI
    // =========================================================================
    ch12_seizure_dawn: {
      id: 'ch12_seizure_dawn',
      chapter: 12,
      chapterTitle: 'Trát triệu tập tới Dinh trấn Thanh Chiêm',
      location: 'Đường lát đá ven sông dẫn về Dinh trấn Quảng Nam · Sáng nắng gắt sau bão',
      paragraphs: [
        'Bão tan, bầu trời Hội An rửa sạch mây mù trở nên xanh ngắt, nhưng không khí trong thương quán Trần gia lại căng thẳng như trước giờ hành quyết. Dù âm mưu đêm bão không thể hạ gục bạn ngay tại chỗ, Cai bạ họ Trịnh với quyền thế trong tay vẫn kịp tung đòn phản công tàn độc: hắn lập tức trình bản sớ khẩn lên quan Trấn thủ Dinh trấn Quảng Nam tại Thanh Chiêm, vu cáo Trần Gia Thương Hội câu kết thương thuyền Hà Lan trốn thuế cảng, gian lận sổ sách và kích động thương nhân ngoại bang gây rối trị an!',
        'Giữa buổi sáng, chiếc thuyền rồng sơn son của Dinh trấn cập thẳng cầu cảng mang theo trát triệu tập đóng ấn đỏ rực: đúng giờ Thìn ngày mai, nữ đông chủ Trần Ngọc Diệu phải có mặt tại công đường Dinh trấn Thanh Chiêm để đối chất công khai với Lý Bá Hổ và Cai bạ họ Trịnh! Nếu không chứng minh được sự trong sạch rành mạch, toàn bộ thương hội sẽ bị đóng cửa vĩnh viễn.',
        'Trong căn phòng ngập tràn mùi giấy mực, bạn đang kiểm tra lại từng trang sổ cái thì cánh cửa sau khẽ mở — Nguyễn Hải Đăng bước vào với vẻ mặt nghiêm nghị hiếm thấy, trên vai áo vẫn còn vương vết nước muối khô. Anh đóng cửa lại, đặt lên bàn một bức mật thư vừa nhận được bằng ngựa trạm từ Phú Xuân: “Trấn thủ Quảng Nam là bậc lão thần cứng rắn, cực kỳ công minh nhưng chỉ tin vào bằng chứng thép chứ không nghe lời biện bạch cảm tính. Sáng mai ta sẽ đích thân đem mật lệnh Phủ Chúa cùng đội thủy binh phong tỏa kho ngầm bến Đông của Hắc Long rồi áp giải tang vật tới công đường đúng giờ Thìn.”',
        'Anh dừng lại một nhịp, ánh mắt sâu thẳm nhìn thẳng vào mắt bạn đầy lo lắng lẫn tin tưởng: “Nhưng từ lúc công đường mở phiên cho tới khi ta kịp đưa tang vật lưu huỳnh tới, ít nhất nửa canh giờ nàng sẽ phải một mình đối mặt với miệng lưỡi sắc như dao của Cai bạ Trịnh và bản khế ước giả Lý Bá Hổ vừa dựng lên! Nàng đã chọn xong vũ khí để trụ vững trước mặt Trấn thủ chưa?”',
        'Nghe tiếng chuông chùa xa xa vọng lại giữa buổi trưa tĩnh lặng, bạn đặt tay lên chồng sổ sách dày cộp trước mặt. Không còn là cuộc đấu trí nhỏ lẻ bên bến sông nữa — ngày mai là phiên tòa định đoạt sinh tử của cả Trần gia và tương lai thương cảng Hội An.',
      ],
      briefParagraphs: [
        'Cay cú vì thất bại đêm bão, Cai bạ họ Trịnh đệ sớ khẩn vu cáo Trần gia trốn thuế và cấu kết ngoại bang, kéo trát triệu tập bạn phải lên công đường Dinh trấn Quảng Nam (Thanh Chiêm) đối chất vào giờ Thìn sáng mai.',
        'Hải Đăng báo anh sẽ dẫn thủy binh Phủ Chúa phong tỏa kho ngầm bến Đông lấy tang vật tới đúng giờ Thìn, nhưng nửa canh giờ đầu bạn phải tự mình trụ vững trước đòn tấn công dồn dập của kẻ địch.',
      ],
      choices: [
        {
          id: 'c12a_bring_audit_books',
          text: 'Chuẩn bị trọn bộ sổ kế toán kép minh bạch từng đồng thuế, bảng đối chiếu hàng xuất cảng khớp từng kiện và thư bảo lãnh đồng ký của cả Takahashi lẫn Pieter van der Meer để nghiền nát lời vu khống trên công đường',
          nextNodeId: 'ch13_tribunal_climax',
          highlight: true,
          effects: { standing: 8, treasury: 6 },
        },
        {
          id: 'c12a_rally_artisans_witness',
          text: 'Mời các lão nghệ nhân làng gốm Thanh Hà, làng lụa Mã Châu, ba người thợ từng bị Hắc Long giam giữ cùng các thủy thủ được cứu trong đêm bão cùng lên Dinh trấn làm nhân chứng sống, đồng thời đề nghị Trấn thủ về kiểm tra trực tiếp bến sông',
          nextNodeId: 'ch13_harbor_showdown',
          effects: { loyalty: 9, standing: 6 },
        },
        {
          id: 'c12a_buy_corrupt_clerk',
          text: 'Lo lắng công đường quan lại bênh nhau, lén vét năm trăm lạng bạc đưa cho viên thư lại hầu cận Trấn thủ nhờ sửa lời khai trước phiên xử — không ngờ gã đó chính là người cài của Cai bạ Trịnh',
          nextNodeId: 'ch13_tribunal_climax',
          isPenaltyTrap: true,
          effects: { treasury: -22, standing: -20 },
        },
      ],
      customReactions: [
        {
          keywords: ['so sach', 'ke toan', 'thue', 'bao lanh', 'cong duong'],
          response:
            'Nhìn bảng kế toán hai cột thu — chi — thuế sắc nét rành mạch chưa từng thấy ở Đàng Trong, Hải Đăng khẽ bật cười tự hào: “Với bộ sổ này, Cai bạ Trịnh có mọc thêm ba cái miệng cũng không cãi lại nổi nàng!”',
          targetNodeId: 'ch13_tribunal_climax',
          effects: { standing: 8, treasury: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_tribunal_climax',
      defaultCustomReaction:
        'Đèn trong phòng làm việc của Trần Ngọc Diệu cháy sáng suốt đêm cuối cùng trước trận quyết chiến định đoạt số phận cả thương cảng.',
    },

    ch12_midnight_petition: {
      id: 'ch12_midnight_petition',
      chapter: 12,
      chapterTitle: 'Đêm hội tụ của trăm thương nhân phố Hội',
      location: 'Đại sảnh Thương quán Trần gia · Đêm trước ngày phán quyết',
      paragraphs: [
        'Cú lật kèo ngoạn mục giữa rạng đông sau bão và nghĩa khí cứu người trong đêm cuồng phong đã khiến danh tiếng của Trần Ngọc Diệu bùng nổ khắp thương cảng Hội An. Thế nhưng không ai ngây thơ nghĩ rằng Cai bạ họ Trịnh và Lý Bá Hổ sẽ chịu khoanh tay chờ chết — ngay chiều hôm đó, tin mật từ Thanh Chiêm báo về: Trấn thủ Quảng Nam đã quyết định ngày mai sẽ đích thân tuần du xuống bến sông Hoài đồng thời mở phiên đối chất công khai giải quyết dứt điểm vụ kiện giữa Trần gia và Thương hội Hắc Long!',
        'Khi đèn lồng vừa thắp sáng dọc bờ sông, một cảnh tượng chưa từng có trong lịch sử thương cảng Faifo diễn ra ngay trước đại sảnh nhà họ Trần. Không cần một tấm thiếp mời nào, Takahashi Kenji trong bộ áo haori trang trọng, Pieter van der Meer mang theo lá cờ đại diện VOC, bốn vị bang trưởng phố Minh Hương, lão nghệ nhân gốm Tư Chén và hơn ba mươi chủ hộ dệt Mã Châu lần lượt tự nguyện kéo tới chật kín sân thương quán!',
        'Takahashi đặt thanh quạt xếp lên bàn, ánh mắt đầy kính trọng nhìn bạn: “Trần cô nương đã giữ chữ tín bằng cả sinh mạng và cứu thuyền của chúng tôi giữa bão lớn. Nếu quan tham Quảng Nam dám ép chết một thương nhân chân chính như cô, từ mùa gió năm sau Châu Ấn Thuyền Nagasaki sẽ rút khỏi Hội An!” Pieter van der Meer cũng gật đầu dứt khoát, giơ bản chứng thư thuế đóng dấu sáp đỏ của Công ty Đông Ấn khẳng định Trần gia là thương hội duy nhất ở Hội An chưa từng khai gian dù chỉ một xu thuế cảng.',
        'Đứng tựa bên khung cửa gỗ hướng ra sông Hoài, Nguyễn Hải Đăng lặng lẽ quan sát tất cả rồi mỉm cười tiến lại gần bạn. Dưới ánh đèn lồng vàng ấm, anh khẽ đưa cho bạn một chiếc phong bì sơn son: “Bức mật chỉ của Phủ Chúa vừa gửi hỏa tốc tới nơi. Ngài Trấn thủ vốn đã nghi ngờ Cai bạ Trịnh từ lâu nhưng chưa đủ cớ để động tới thế lực của hắn tại bến cảng. Ngày mai, chúng ta có thể chủ động dẫn Trấn thủ vây bắt thẳng tận ổ bến Đông, hoặc đường hoàng đối chất trước công đường Thanh Chiêm!”',
        'Nhìn hàng chục gương mặt đầy khí thế của những người bạn từ khắp bốn phương tụ hội dưới mái nhà họ Trần đêm nay, tim bạn dâng trào một niềm xúc động mãnh liệt. Bạn không còn đơn độc nữa — cả thương cảng Hội An đang đứng sau lưng bạn chờ hiệu lệnh đánh đòn quyết định!',
      ],
      briefParagraphs: [
        'Cảm phục uy tín và nghĩa khí của bạn, chủ tàu Nhật Takahashi, đại diện Hà Lan Pieter van der Meer, các bang trưởng Minh Hương và làng nghề Quảng Nam đồng loạt tự nguyện đến thương quán Trần gia hậu thuẫn trước ngày Trấn thủ mở phiên xét xử.',
        'Hải Đăng mang mật chỉ Phủ Chúa vừa tới hỏa tốc — bạn đứng trước cơ hội quyết định tung đòn quyết sát ngay tại bến cảng hay trên công đường Dinh trấn.',
      ],
      choices: [
        {
          id: 'c12b_spring_harbor_trap',
          text: 'Dùng liên minh thương nhân làm thế gọng kìm: ngay khi Trấn thủ xuống bến sáng mai, đích thân dẫn đoàn kiểm tra ập thẳng xuống bến Đông nơi bốn thùng lưu huỳnh thật đang ẩn dưới thuyền Hắc Long',
          nextNodeId: 'ch13_harbor_showdown',
          highlight: true,
          effects: { standing: 9, loyalty: 7 },
        },
        {
          id: 'c12b_formal_tribunal',
          text: 'Thu thập trọn bộ đơn đồng ký của thương đoàn quốc tế và sổ thuế đối chiếu minh bạch, đường đường chính chính bước lên công đường Dinh trấn Thanh Chiêm để nghiền nát Cai bạ Trịnh bằng pháp lý tuyệt đối',
          nextNodeId: 'ch13_tribunal_climax',
          effects: { standing: 8, treasury: 7 },
        },
        {
          id: 'c12b_secret_side_deal',
          text: 'Thấy mình đang ở thế thượng phong, bỗng nảy lòng tham muốn kiếm chác nhanh nên bí mật cử người sang thương lượng đòi Lý Bá Hổ nhượng nửa gia sản để mình rút đơn tố cáo — khiến đồng minh thất vọng và để lộ kế hoạch cho địch',
          nextNodeId: 'ch13_harbor_showdown',
          isPenaltyTrap: true,
          effects: { standing: -20, loyalty: -20 },
        },
      ],
      customReactions: [
        {
          keywords: ['ben dong', 'vay bat', 'luu huynh', 'tang vat', 'tran thu'],
          response:
            'Ánh mắt Hải Đăng rực sáng đầy tán thưởng: “Đánh thẳng vào sào huyệt ngay trước mắt Trấn thủ — quả không hổ danh nữ đông chủ khiến cả biển Đông phải kiêng nể!”',
          targetNodeId: 'ch13_harbor_showdown',
          effects: { standing: 9, loyalty: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_harbor_showdown',
      defaultCustomReaction:
        'Ngọn lửa đồng lòng bừng sáng suốt đêm trong thương quán Trần gia, sẵn sàng quét sạch mọi bóng tối đè nặng lên thương cảng Hội An suốt nhiều năm qua.',
    },

    // =========================================================================
    // CHƯƠNG 13 — ĐỈNH ĐIỂM CÔNG ĐƯỜNG THANH CHIÊM & CUỘC VÂY BẮT SÔNG HOÀI
    // =========================================================================
    ch13_tribunal_climax: {
      id: 'ch13_tribunal_climax',
      chapter: 13,
      chapterTitle: 'Phiên đối chất chấn động công đường Thanh Chiêm',
      location: 'Đại sảnh Công đường Dinh trấn Quảng Nam · Giờ Thìn nghiêm trang',
      paragraphs: [
        'Tùng! Tùng! Tùng! Ba hồi trống công đường Dinh trấn Quảng Nam vang rền uy nghiêm làm rung chuyển cả bầu không khí tĩnh lặng. Phía sau chiếc bàn gỗ trắc chạm lân đặt cao trên bục đá, quan Trấn thủ Quảng Nam tuổi ngoài năm mươi, râu hoa râm, ánh mắt sáng quắc như điện ngồi ngay ngắn trong bộ quan phục đỏ thẫm. Hai bên hành lang, hơn hai mươi lính hầu cầm trường thương đứng thẳng tắp như tượng đồng. Phía bên trái, Cai bạ họ Trịnh và Lý Bá Hổ đứng sóng đôi đầy tự tin; còn phía bên phải, bạn khoác bộ áo dài lụa màu hổ phách trang nhã đứng thẳng lưng không hề khuất phục.',
        'Phiên xử vừa mở, Cai bạ họ Trịnh lập tức chắp tay tâu trước, lời lẽ sắc bén như dao găm: “Bẩm Trấn thủ đại nhân! Trần Ngọc Diệu tuổi trẻ lòng tham, không chỉ trốn thuế ba chuyến tàu lớn, dùng hàng giả lừa thương nhân ngoại quốc mà còn tự ý giao dịch lén lút với thuyền phương Tây ngoài Cù Lao Chàm! Đây là bản khế ước có chữ ký của cố đông chủ họ Trần từng nợ thuế bến ba năm chưa đóng, cùng tờ trình của Thương hội Hắc Long làm chứng!” Nói rồi hắn vẫy tay cho Lý Bá Hổ dâng lên một tập giấy cũ ố vàng được làm giả tinh vi đến từng nét mực.',
        'Trấn thủ khẽ nhíu mày liếc nhìn tập giấy rồi hạ ánh mắt uy nghiêm xuống phía bạn: “Trần Ngọc Diệu, trước công đường có gì để biện bạch?” Cả phòng xử nín thở. Bạn bình tĩnh cúi đầu hành lễ chuẩn mực, rồi không chút hoảng loạn bước lên trình ra bộ sổ kế toán kép viết chữ rõ ràng như in kèm bảng kê thuế có dấu đóng đủ từng tháng của chính nha môn thuế cảng: “Bẩm đại nhân! Thứ nhất, tờ khế ước kia ghi nợ thuế tháng Chạp năm ngoái bằng mực xạ hương mới nhập từ tàu Quảng Đông mùa xuân năm nay — chỉ cần ngửi mùi mực là biết vừa làm giả không quá mười ngày! Thứ hai, trong ba năm qua Trần gia đóng đủ không thiếu một quan tiền thuế, nhưng biên lai nộp về Dinh trấn lại bị cắt xén mất bốn phần — xin đại nhân hỏi Cai bạ họ Trịnh xem bốn phần ngân lượng ấy đã chảy vào túi ai?!”',
        'Gương mặt Cai bạ họ Trịnh lập tức biến sắc, hắn đập tay vào hộp lệnh gầm lên định chụp mũ bạn vu khống quan triều đình — nhưng ngay khoảnh khắc ấy, cánh cửa gỗ lim lớn của công đường bỗng bật mở toang dưới ánh nắng chói lòa! Nguyễn Hải Đăng khoác võ phục Giám sát Thủy sư uy phong lẫm liệt sải bước tiến vào đại sảnh, hai tay nâng cao tấm bài ngà *Phủ Chúa Mật Sai* sáng lóa, theo sau là đội thủy binh khiêng vào bốn thùng lưu huỳnh quốc cấm nguyên dấu niêm phong của Hắc Long cùng cuốn sổ chia chác gốc có đúng chữ ký đóng triện đỏ của Cai bạ họ Trịnh!',
        '“Phủ Chúa mật chỉ đã tới!” giọng Hải Đăng vang dội khắp công đường khiến Lý Bá Hổ khuỵu gối ngã phịch xuống nền gạch, còn Cai bạ họ Trịnh tái mét đánh rơi cả chiếc hốt ngà trên tay. Quan Trấn thủ lập tức đứng bật dậy chắp tay tiếp chỉ, rồi gõ mạnh chiếc mộc bài xuống bàn tuyên lệnh tước mũ quan tống giam tên tham quan và kê biên toàn bộ chứng cứ tội ác của Thương hội Hắc Long! Giữa tiếng trầm trồ vỡ òa ngoài cổng công đường, Trấn thủ nhìn bạn bằng ánh mắt tràn đầy khâm phục: “Trần cô nương trí dũng song toàn, công phá án hôm nay phần lớn nhờ vào bản lĩnh của cô. Cô muốn bản trấn xử lý tàn dư thương hội Hắc Long và quy củ thương cảng Hội An ra sao?”',
      ],
      briefParagraphs: [
        'Trên công đường Dinh trấn Thanh Chiêm, Cai bạ Trịnh và Lý Bá Hổ tung bản khế ước giả vu cáo bạn trốn thuế. Bạn lập tức vạch trần vết mực mới làm giả và chìa bộ sổ kế toán kép vạch tội ăn chặn bốn phần thuế cảng.',
        'Đúng lúc tên tham quan nổi điên phản bác, Hải Đăng trong võ phục Giám sát Thủy sư nâng bài ngà Phủ Chúa dẫn binh ập vào mang theo thùng lưu huỳnh cấm và sổ chia chác gốc. Kẻ thù sụp đổ hoàn toàn — Trấn thủ hỏi ý kiến bạn về tương lai thương cảng!',
      ],
      choices: [
        {
          id: 'c13a_propose_charter',
          text: 'Dâng lên Trấn thủ bản “Thương Ước Minh Bạch Cảng Hội An”: đề xuất thành lập Hội đồng Kiểm định Hàng Việt độc lập, niêm yết thuế công khai tại bến và bảo hộ công bằng cho mọi thương nhân lương thiện',
          nextNodeId: 'ch14_lantern_festival',
          highlight: true,
          effects: { standing: 10, treasury: 8 },
        },
        {
          id: 'c13a_forgive_workers_punish_boss',
          text: 'Xin Trấn thủ chỉ trừng trị nghiêm Lý Bá Hổ và Cai bạ Trịnh, khoan hồng miễn tội cho hàng trăm phu bến và thợ nghèo bị Hắc Long ép buộc để họ được sang làm việc lương thiện tại các làng nghề và bến cảng mới',
          nextNodeId: 'ch14_lantern_festival',
          effects: { loyalty: 10, standing: 7 },
        },
        {
          id: 'c13a_claim_monopoly',
          text: 'Yêu cầu Dinh trấn tịch thu toàn bộ bến bãi, kho tàng và thuyền bè của Hắc Long giao độc quyền cho Trần gia tiếp quản làm tiền bồi thường, thiết lập thế độc tôn tuyệt đối trên sông Hoài',
          nextNodeId: 'ch14_lantern_festival',
          effects: { treasury: 12, loyalty: -10 },
        },
      ],
      customReactions: [
        {
          keywords: ['thuong uoc', 'minh bach', 'kiem dinh', 'cong bang'],
          response:
            'Quan Trấn thủ đọc liền một mạch bản Thương Ước Minh Bạch rồi vỗ bàn khen ngợi ba tiếng “Tuyệt diệu!” — lập tức cho đóng ấn ban hành khắp toàn thương cảng Hội An!',
          targetNodeId: 'ch14_lantern_festival',
          effects: { standing: 10, treasury: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_lantern_festival',
      defaultCustomReaction:
        'Công lý đã được thực thi rạng rỡ dưới ánh mặt trời Quảng Nam — tin đại thắng của nữ đông chủ Trần Ngọc Diệu bay về thương cảng Hội An nhanh hơn cả gió biển.',
    },

    ch13_harbor_showdown: {
      id: 'ch13_harbor_showdown',
      chapter: 13,
      chapterTitle: 'Cuộc vây bắt chấn động ngay trên bến sông Hoài',
      location: 'Bến Đông sông Hoài · Giờ Thìn nắng rực cờ bay',
      paragraphs: [
        'Sáng hôm sau, mặt sông Hoài chứng kiến một cảnh tượng ngoạn mục chưa từng có: chiếc thuyền rồng uy nghiêm của Trấn thủ Quảng Nam vừa thả neo giữa dòng thì hơn hai mươi ghe bầu của làng nghề Quảng Nam, thuyền buồm đại diện Châu Ấn Thuyền của Takahashi Kenji và thuyền nhỏ mang cờ Đông Ấn của Pieter van der Meer đồng loạt giương buồm tiến tới vây vòng ngoài bến Đông! Trên bờ, Cai bạ họ Trịnh và Lý Bá Hổ vốn định diễn trò đón rước Trấn thủ để vu khống Trần gia bỗng giật mình biến sắc khi thấy bạn đứng hiên ngang ngay mũi thuyền dẫn đường, bên cạnh là Nguyễn Hải Đăng khoác võ phục Giám sát Thủy sư tay cầm bài ngà *Phủ Chúa Mật Sai*!',
        '“Lý Bá Hổ! Cai bạ họ Trịnh! Hai người vu cho Trần gia giấu lưu huỳnh quốc cấm, vậy xin hỏi dưới đáy mạn chiếc thuyền rồng đen bến Đông kia là thứ gì?!” Giọng bạn vang dội khắp khúc sông, át cả tiếng sóng vỗ. Lý Bá Hổ hoảng hốt quát lớn sai đám gia đinh cắt dây neo định đẩy thuyền chạy trốn ra Cửa Đại phi tang, nhưng Hải Đăng đã phất mạnh lá cờ hiệu màu đỏ — lập tức bốn chiếc thuyền chiến nhanh của thủy sư Phủ Chúa từ rặng dừa nước Cẩm Thanh lao vọt ra khóa chặt cửa sông không còn một kẽ hở!',
        'Chỉ trong nửa khắc, đội thợ lặn và thủy binh đã kéo phăng từ dưới đáy mạn thuyền Hắc Long lên bốn thùng gỗ bọc hắc ín nguyên vẹn, đồng thời phá toang căn hầm kho ngầm phía sau bến củi lôi ra hàng trăm cuộn lụa giả in nhái dấu Trần gia, thùng thuốc phiện cấm và cuốn sổ chia chác đóng triện đỏ chói của Cai bạ họ Trịnh! Cả nghìn bách tính phố Hội đứng chật kín hai bên bờ sông Hoài đồng loạt hò reo vang dậy như sấm rền.',
        'Cai bạ họ Trịnh run rẩy quỳ sụp xuống cầu gỗ xin tha mạng, còn Lý Bá Hổ rút đoản đao định liều mạng lao về phía bạn nhưng lập tức bị Hải Đăng tung một cú đá gọn ghẽ gạt bay lưỡi đao, khóa chặt hai tay đè xuống ván thuyền! Giữa tiếng sóng và tiếng reo hò rộn rã, Trấn thủ Quảng Nam bước lên bến, tự tay xé bỏ tờ trát vu khống trước mặt trăm họ và ra lệnh áp giải toàn bộ bè lũ gian thương, quan tham về Thanh Chiêm trị tội.',
        'Nắng vàng buổi sớm rọi rực rỡ lên mặt sông Hoài trong xanh. Quan Trấn thủ nhìn nữ đông chủ trẻ tuổi tóc còn bay nhẹ trong gió biển rồi cất giọng trang trọng trước toàn thể thương nhân Nhật Bản, Hà Lan, Minh Hương và bách tính Quảng Nam: “Hôm nay thương cảng Hội An sạch bóng sâu mọt đều nhờ trí tuệ và lòng quả cảm của Trần Ngọc Diệu! Thay mặt Dinh trấn, bản quan cho phép cô đề xuất phép tắc mới để chấn hưng bến cảng này!”',
      ],
      briefParagraphs: [
        'Ngay khi Trấn thủ Quảng Nam xuống bến sông Hoài, bạn cùng Hải Đăng khoác võ phục Mật Sai Phủ Chúa và liên minh thương nhân quốc tế bất ngờ khóa chặt bến Đông, vớt tận tay bốn thùng lưu huỳnh quốc cấm và phá toang kho ngầm của Lý Bá Hổ.',
        'Cai bạ họ Trịnh và Lý Bá Hổ bị bắt sống ngay trước mặt hàng nghìn bách tính và thương đoàn bốn biển. Trấn thủ công khai tuyên dương bạn và trao quyền đề xuất phép tắc chấn hưng thương cảng Hội An!',
      ],
      choices: [
        {
          id: 'c13b_propose_charter',
          text: 'Công bố ngay giữa bến sông bản “Thương Ước Minh Bạch Cảng Hội An”: chuẩn hóa kiểm định hàng Việt, công khai biểu thuế và lập hội đồng thương nhân quốc tế bảo vệ giao thương sạch',
          nextNodeId: 'ch14_lantern_festival',
          highlight: true,
          effects: { standing: 10, treasury: 8 },
        },
        {
          id: 'c13b_forgive_workers_punish_boss',
          text: 'Xin Trấn thủ tha bổng cho đám phu bến và thợ nghèo bị Hắc Long cưỡng ép, lập quỹ cứu trợ sửa nhà sau bão cho bà con phố Hội từ phần tài sản tịch thu của kẻ gian',
          nextNodeId: 'ch14_lantern_festival',
          effects: { loyalty: 10, standing: 7 },
        },
        {
          id: 'c13b_claim_monopoly',
          text: 'Nhân đà đại thắng yêu cầu Trấn thủ chuyển giao toàn bộ bến Đông và thương thuyền của Hắc Long sang đứng tên Trần gia để thâu tóm độc quyền vận tải cả hai bờ sông Hoài',
          nextNodeId: 'ch14_lantern_festival',
          effects: { treasury: 12, loyalty: -10 },
        },
      ],
      customReactions: [
        {
          keywords: ['thuong uoc', 'minh bach', 'kiem dinh', 'thue'],
          response:
            'Bản Thương Ước Minh Bạch nhận được tràng pháo tay vang dội của cả thương nhân Nhật, Hà Lan lẫn bách tính phố Hội — mở ra một kỷ nguyên giao thương hoàng kim mới bên bờ sông Hoài!',
          targetNodeId: 'ch14_lantern_festival',
          effects: { standing: 10, treasury: 8 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_lantern_festival',
      defaultCustomReaction:
        'Ánh mặt trời rực rỡ chiếu xuống con sông Hoài vừa sạch bóng gian tà — thương cảng Hội An bắt đầu bước vào đêm lễ hội rực rỡ nhất trong nhiều thập kỷ.',
    },

    // =========================================================================
    // CHƯƠNG 14 — ĐÊM HỘI ĐÈN LỒNG RỰC RỠ TRÊN SÔNG HOÀI
    // =========================================================================
    ch14_lantern_festival: {
      id: 'ch14_lantern_festival',
      chapter: 14,
      chapterTitle: 'Đêm hội đèn lồng rực rỡ trên sông Hoài',
      location: 'Chùa Cầu — Bến sông Hoài · Đêm rằm tháng Mười hoa đăng rợp trời',
      paragraphs: [
        'Một tháng sau ngày đại thắng chấn động xứ Đàng Trong, thương cảng Hội An bước vào đêm rằm tháng Mười rực rỡ và phồn hoa nhất suốt nửa thế kỷ qua. Cai bạ họ Trịnh đã bị tước quan tra xét sung công gia sản, Lý Bá Hổ cùng tàn dư Thương hội Hắc Long chịu án sung quân biên ải. Trước cổng lớn thương quán Trần gia, tấm biển sơn son thếp vàng do đích thân Phủ Chúa ban tặng khắc bốn chữ uy nghi *“Nam Hải Đại Thương”* rực sáng dưới ánh hàng trăm ngọn đèn lồng lụa vàng mới căng.',
        'Dọc hai bên bờ sông Hoài, hàng vạn chiếc đèn lồng đủ sắc vàng hổ phách, đỏ thẫm, xanh lam đung đưa trong làn gió thu dịu mát, còn dưới mặt nước đen biếc là nghìn vạn hoa đăng giấy trôi lững lờ như một dải ngân hà rơi xuống trần gian. Ngoài vũng nước sâu phía Cửa Đại, Châu Ấn Thuyền của Takahashi Kenji, chiến thuyền ba cột buồm của Pieter van der Meer và ba chiếc thuyền mành đóng mới tinh mang cờ hiệu chữ *Trần* cùng đồng loạt thắp đèn báo hiệu chúc mừng — trong một mùa thu duy nhất, lụa tơ vàng Mã Châu và gốm men lam đóng kiện của bạn đã trở thành mặt hàng được săn đón bậc nhất trên cả tuyến hàng hải Á — Âu!',
        'Rời khỏi bữa tiệc náo nhiệt nơi ông Bảy đang rơm rớm nước mắt nâng chén còn Út Hoa vui vẻ điều phối các tổ thợ trẻ, bạn bước lên nhịp cầu gỗ cong cổ kính của Chùa Cầu để đón cơn gió biển mang vị mặn thân quen. Tựa bên lan can gỗ lim nhìn dòng hoa đăng trôi xuôi về phía biển, Nguyễn Hải Đăng đã đứng đợi bạn từ lúc nào. Đêm nay anh không mặc võ phục uy nghiêm cũng chẳng khoác áo vải chàm cũ kỹ, mà vận bộ trường bào thanh nhã màu xanh mực, ánh mắt sâu thẳm sáng lấp lánh ánh đèn sông Hoài.',
        '“Án tham nhũng cảng Hội An đã khép lại hoàn toàn,” Hải Đăng bước tới cạnh bạn, trên tay nâng hai cuộn giấy đóng dấu sáp đỏ đặt nhẹ lên lan can cầu, “Phủ Chúa vừa gửi xuống hai đạo sắc lệnh: một là sắc phong trao quyền đại diện thương đoàn quốc tế tại thương cảng Hội An cho Trần gia; hai là hải chiếu đặc biệt cho phép thương thuyền Việt đầu tiên do chính dân ta đóng được tự do vượt biển lớn giao thương thẳng tới Nagasaki, Malacca và Batavia. Còn với riêng ta... sau khi giao lại mật lệnh, ta cũng đứng trước ngã rẽ của chính mình: nhận lệnh quay về Phú Xuân nhậm chức thủy sư, hay xin cáo quan ở lại bên dòng sông này.”',
        'Một chiếc đèn hoa đăng hình bông sen đỏ thẫm chầm chậm trôi ngay qua gầm Chùa Cầu, phản chiếu ánh sáng ấm áp lên gương mặt hai người từng cùng nhau đi qua biển lửa, sóng dữ Cù Lao Chàm và bão tố công đường. Hải Đăng khẽ nghiêng đầu nhìn sâu vào mắt bạn, giọng trầm ấm đầy trân trọng: “Trần Ngọc Diệu — từ đêm đèn lồng đòi nợ năm nào cho tới đêm hội hoa đăng hôm nay, nàng đã biến điều không thể thành huyền thoại. Bến cảng, đại dương, hay một mái nhà bình yên bên ta — phần đời rực rỡ phía trước, nữ đông chủ của ta muốn chọn con đường nào?”',
      ],
      briefParagraphs: [
        'Sau đại thắng trước Cai bạ Trịnh và Lý Bá Hổ, Trần Gia Thương Hội được Phủ Chúa ban biển vàng “Nam Hải Đại Thương”. Đêm rằm tháng Mười, hàng vạn đèn lồng và hoa đăng thắp sáng rực rỡ cả dòng sông Hoài.',
        'Trên nhịp Chùa Cầu lung linh ánh đèn, Nguyễn Hải Đăng mang đến sắc lệnh thương cảng lẫn hải chiếu viễn dương — đồng thời mở lòng hỏi xem sau tất cả sóng gió, bạn muốn chọn đỉnh cao thương trường, đại dương bao la, tình yêu tri kỷ hay một mình canh giữ bến cũ.',
      ],
      choices: [
        {
          id: 'c14_queen',
          text: 'Tiếp nhận sắc lệnh đại diện giao thương quốc tế tại Hội An, ở lại dựng xây đế chế thương mại minh bạch bậc nhất Đàng Trong — để bốn biển đều kính cẩn gọi tên Nữ Vương Thương Cảng',
          nextNodeId: 'end_true_queen',
          highlight: true,
          requires: { stat: 'standing', min: 75 },
          lockedHint: 'Cần Uy tín thương cảng ≥ 75 để mở khóa kết cục Nữ Vương Thương Cảng Hội An',
        },
        {
          id: 'c14_voyage',
          text: 'Trao quyền quản lý bến bãi cho Út Hoa và ông Bảy, đón lấy tấm hải chiếu viễn dương để cùng hạm đội thuyền mành mới giương buồm vượt biển Đông chinh phục Nagasaki, Malacca và Batavia',
          nextNodeId: 'end_sea_voyage',
          requires: { stat: 'treasury', min: 75 },
          lockedHint: 'Cần Ngân lượng ≥ 75 để đóng hạm đội viễn dương mở khóa Cánh Buồm Vươn Biển Lớn',
        },
        {
          id: 'c14_lantern_love',
          text: 'Mỉm cười nắm chặt lấy bàn tay ấm áp của Hải Đăng giữa dòng hoa đăng rực rỡ, chuyển giao thương hội thành liên minh làng nghề tự quản rồi cùng anh sống trọn những mùa đèn lồng bình yên bên sông Hoài',
          nextNodeId: 'end_hoai_lantern',
          requires: { stat: 'loyalty', min: 75 },
          lockedHint: 'Cần Lòng người ≥ 75 để xây dựng liên minh tự quản và mở khóa Đèn Lồng Bên Sông Hoài',
        },
        {
          id: 'c14_stay_alone',
          text: 'Khẽ thu tay về đặt lên lan can gỗ lạnh, mỉm cười tiễn Hải Đăng quay về Phú Xuân nhậm chức — chọn một mình ở lại gánh vác gia sản Trần gia giữa ánh đèn lồng hoa lệ mà lòng trống trải khôn nguôi',
          nextNodeId: 'end_bittersweet_pier',
        },
      ],
      customReactions: [
        {
          keywords: ['o lai', 'nu vuong', 'thuong cang', 'de che', 'hoi an'],
          response:
            'Ánh mắt bạn sáng rực như ngọn hải đăng giữa đêm hội hoa đăng — thương cảng Hội An từ đêm nay chính thức bước vào kỷ nguyên huy hoàng mang dấu ấn Trần Ngọc Diệu.',
          targetNodeId: 'end_true_queen',
        },
        {
          keywords: ['ra khoi', 'bien lon', 'canh buom', 'vien duong', 'batavia', 'nagasaki'],
          response:
            'Hải Đăng bật cười sảng khoái trước khát vọng đại dương rực lửa trong mắt bạn, lập tức trải rộng tấm hải đồ mới dưới ánh đèn Chùa Cầu.',
          targetNodeId: 'end_sea_voyage',
        },
        {
          keywords: ['hai dang', 'tinh yeu', 'ben nhau', 'mai nha', 'hoa dang'],
          response:
            'Hải Đăng khẽ siết chặt bàn tay bạn trong lòng bàn tay ấm nóng, ánh mắt dịu dàng phản chiếu hàng nghìn ngọn đèn hoa đăng trôi trên mặt sông Hoài.',
          targetNodeId: 'end_hoai_lantern',
        },
      ],
      defaultCustomTargetNodeId: 'end_bittersweet_pier',
      defaultCustomReaction:
        'Ngọn gió thu thổi nhẹ qua mái ngói Chùa Cầu, mang theo lời hồi đáp cuối cùng của Trần Ngọc Diệu trôi cùng ánh đèn hoa đăng về phía biển lớn.',
    },

    // =========================================================================
    // CHƯƠNG 15 — 4 KẾT CỤC CHÍNH (3 HAPPY + 1 BITTERSWEET)
    // =========================================================================
    end_true_queen: {
      id: 'end_true_queen',
      chapter: 15,
      chapterTitle: 'Kết cục · Nữ Vương Thương Cảng Hội An',
      location: 'Đại thương quán Trần Gia · Phố cảng Hội An ba năm sau',
      paragraphs: [
        'Ba năm sau đêm rằm hoa đăng lịch sử, thương cảng Hội An đã khoác lên mình một diện mạo phồn thịnh chưa từng có trong biên niên sử Đàng Trong. Dọc theo bờ bắc sông Hoài, sáu bến tàu gỗ lim nối tiếp nhau san sát dưới lá cờ vàng viền đỏ thêu chữ *Trần*; những dãy kho hai tầng thoáng khí chống ẩm thiết kế theo chuẩn khoa học, hệ thống bảng niêm yết giá cả cùng biểu thuế minh bạch treo ngay đầu cầu cảng khiến thương nhân từ Nhật Bản, Trung Hoa, Hà Lan, Bồ Đào Nha cho đến Xiêm La đều phải ngả mũ thán phục.',
        'Dưới sự dẫn dắt của bạn, Hiệp hội Thủ công Mỹ nghệ Đàng Trong nối liền làng lụa Mã Châu, làng gốm Thanh Hà, phường mộc Kim Bồng và hàng chục trại trầm hương Quảng Nam thành một chuỗi cung ứng khép kín lừng danh khắp châu Á. Những tấm lụa có dấu thủy ấn sóng nước và kiện gốm men lam đóng hộp tổ ong của Trần Gia Thương Hội trở thành chuẩn mực xa xỉ tại kinh đô Kyoto lẫn các dinh thự giàu có tận Amsterdam — giá trị xuất khẩu tăng gấp năm lần, đem lại cuộc sống ấm no sung túc cho hàng nghìn gia đình nghệ nhân.',
        'Takahashi Kenji mỗi mùa gió nam cập bến đều mang tới những chén trà quý nhất Nagasaki chỉ để ngồi đàm đạo thương đạo cùng bạn; còn Pieter van der Meer từng viết hẳn một bản tường trình dài gửi về trụ sở Công ty Đông Ấn tại Batavia, gọi bạn bằng danh xưng đầy kính trọng: *“Nữ Vương không ngai của Faifo — người phụ nữ dùng trí tuệ mở khóa cả một đại dương.”*',
        'Đứng trên tầng gác gỗ cao nhất của thương quán vào một buổi chiều thu lộng gió, bạn lắng nghe tiếng chuông tàu cập bến rộn ràng hòa cùng tiếng cười nói của Út Hoa giờ đã là nữ tổng quản sắc sảo. Một cánh tay ấm áp khẽ đặt lên vai bạn — Nguyễn Hải Đăng, nay là Đô đốc Thủy sư kiêm Tổng giám sát tuyến hải thương Quảng Nam, mỉm cười trao cho bạn chén trà nóng: “Thưa Nữ Vương thương cảng, đội tàu mùa thu từ Nagasaki đã vào tới Cửa Đại rồi. Nàng đã sẵn sàng đón thêm một mùa vàng rực rỡ nữa chưa?”',
        'Bạn nâng chén trà mỉm cười nhìn xuống dòng sông Hoài đang dần lên đèn lồng rực đỏ. Từ một chuyên gia logistics thế kỷ hai mươi mốt rơi vào thân xác nữ đông chủ nợ ngập đầu, bạn không chỉ cứu sống một thương hội mà còn tự tay đưa thương hiệu Việt tỏa sáng rực rỡ giữa thương trường bốn biển thế kỷ mười bảy!',
      ],
      briefParagraphs: [
        'Ba năm sau, dưới bàn tay cải cách kiệt xuất của bạn, Trần Gia Thương Hội phát triển thành đế chế thương mại minh bạch bậc nhất Đàng Trong với chuỗi cung ứng lụa — gốm — trầm hương vang danh từ Kyoto tới Amsterdam.',
        'Bên cạnh Nguyễn Hải Đăng nay là Đô đốc Thủy sư bảo vệ hải trình, bạn đứng trên tầng gác thương quán nhìn hàng chục thương thuyền quốc tế cập bến — được sử sách và thương nhân bốn biển tôn xưng là Nữ Vương Thương Cảng Hội An.',
      ],
      choices: [],
      ending: {
        id: 'ndcha_true_queen',
        code: 'TRUE ENDING · 1/6',
        title: 'Nữ Vương Thương Cảng Hội An',
        subtitle: 'Đưa thương hiệu lụa & gốm Việt đứng trên đỉnh cao thương trường quốc tế thế kỷ 17.',
        tier: 'true',
        summary:
          'Bằng trí tuệ chuỗi cung ứng và uy tín sắt đá, bạn cải tổ toàn bộ thương cảng Faifo, xây dựng đế chế giao thương lừng lẫy bốn biển và sát cánh bên Nguyễn Hải Đăng mở ra thời đại hoàng kim.',
      },
    },

    end_sea_voyage: {
      id: 'end_sea_voyage',
      chapter: 15,
      chapterTitle: 'Kết cục · Cánh Buồm Vươn Biển Lớn',
      location: 'Mũi đại thương thuyền “Hoài Giang” · Giữa vùng biển xanh hướng về Nagasaki',
      paragraphs: [
        'Bốn bức tường phố cổ không bao giờ đủ rộng cho một tâm hồn từng điều hành những chuyến tàu xuyên đại dương! Nhờ nguồn ngân lượng dồi dào tích lũy suốt mùa thương chiến, bạn dồn toàn lực hợp tác cùng các bậc thầy đóng tàu phường mộc Kim Bồng đóng nên ba chiếc đại thương thuyền ba cột buồm kết hợp kỹ thuật bánh lái chịu sóng phương Đông và cánh buồm đa hướng phương Tây — đặt tên chiếc kỳ hạm dẫn đầu là *Hoài Giang*.',
        'Sáng mùa xuân gió nam lồng lộng, hàng nghìn bà con Hội An, các nghệ nhân Mã Châu và Thanh Hà đứng chật kín hai bên bờ Cửa Đại phất tay tiễn đưa hạm đội thương thuyền tư nhân đầu tiên của người Việt tự mình vượt đại dương! Bạn giao toàn quyền quản lý bến bãi và sổ sách tại quê nhà cho Út Hoa cùng ông Bảy nắm giữ, còn bản thân khoác chiếc áo choàng gió xanh thẫm đứng hiên ngang nơi mũi thuyền kỳ hạm đón ánh bình minh rực đỏ trên mặt biển Đông.',
        'Đứng ngay bên bánh lái lớn phía sau bạn là Nguyễn Hải Đăng — người đã vui vẻ xin Phủ Chúa chuyển sang làm Chánh hoa tiêu kiêm Hộ tống trưởng của hạm đội viễn dương. Không còn phụ thuộc vào việc chờ tàu ngoại quốc vào cảng ép giá, đoàn thuyền *Hoài Giang* trực tiếp chở tơ lụa vàng óng, gốm men lam Chu Đậu, đường phèn Quảng Ngãi và trầm hương Đàng Trong rẽ sóng cập thẳng cảng Nagasaki của Nhật Bản, vòng qua eo biển Malacca sầm uất rồi tiến thẳng tới thương cảng Batavia của người Hà Lan!',
        'Mỗi thương cảng hạm đội của bạn đi qua đều tạo nên cơn sốt thực sự: lần đầu tiên thương nhân xứ Phù Tang và phương Tây được trực tiếp đàm phán mua hàng Việt thượng hạng từ chính tay vị nữ thuyền trưởng sắc sảo mang nụ cười tự do như gió biển. Khi tàu quay về Hội An, khoang thuyền chất đầy bạc nén, đồng đỏ, dược liệu quý và vô số kỹ thuật đóng tàu, thiên văn mới mẻ.',
        'Đứng trên boong tàu giữa biển trời xanh biếc vô tận, gió mặn thổi tung vạt áo, bạn ngẩng đầu nhìn cánh hải âu sải cánh trước mũi thuyền còn Hải Đăng bước tới đặt bàn tay ấm áp lên bàn tay bạn đang vịn lan can. Đường chân trời phía trước rộng mở vô biên — hành trình đưa cánh buồm Việt Nam vươn ra năm châu mới chỉ vừa bắt đầu!',
      ],
      briefParagraphs: [
        'Dùng nguồn vốn hùng hậu đóng nên hạm đội đại thương thuyền “Hoài Giang” và trao quyền quản lý bến cảng cho Út Hoa cùng ông Bảy, bạn tự mình dẫn đầu đoàn thuyền Việt đầu tiên vượt biển Đông.',
        'Cùng Nguyễn Hải Đăng cầm lái vượt sóng, bạn đưa tơ lụa và gốm men lam trực tiếp chinh phục Nagasaki, Malacca và Batavia — viết nên huyền thoại những cánh buồm Việt kiêu hãnh giữa đại dương bao la.',
      ],
      choices: [],
      ending: {
        id: 'ndcha_sea_voyage',
        code: 'ADVENTURE ENDING · 2/6',
        title: 'Cánh Buồm Vươn Biển Lớn',
        subtitle: 'Phá vỡ giới hạn bờ sông cũ, tự tay đưa thương thuyền Việt chinh phục bốn biển.',
        tier: 'good',
        summary:
          'Với nguồn tài lực vững mạnh và khát vọng tự do, bạn đóng hạm đội viễn dương riêng, cùng Hải Đăng rẽ sóng mở tuyến hải thương trực tiếp tới Nhật Bản, Malacca và Batavia.',
      },
    },

    end_hoai_lantern: {
      id: 'end_hoai_lantern',
      chapter: 15,
      chapterTitle: 'Kết cục · Đèn Lồng Bên Sông Hoài',
      location: 'Ngôi nhà gỗ mái ngói rêu phong ven sông Cẩm Nam · Đêm hội hoa đăng',
      paragraphs: [
        'Sau bao tháng ngày căng mình giữa những bàn tính gỗ, âm mưu đốt kho, bão biển gào thét và phiên tòa sinh tử, khoảnh khắc nắm chặt bàn tay Nguyễn Hải Đăng trên nhịp Chùa Cầu đã khiến bạn nhận ra điều quý giá nhất không nằm trong những rương bạc nén chất đầy kho. Nhờ lòng người gắn bó sắt son suốt một năm qua, bạn không cần độc chiếm quyền lực để giữ cho Trần Gia Thương Hội trường tồn: bạn cải tổ thương hội thành Hợp tác xã Thương Nhân Sông Hoài do hội đồng các làng nghề Mã Châu, Thanh Hà cùng Út Hoa đồng quản trị, chia đều lợi ích công bằng cho mọi người lao động.',
        'Ngày bạn trao lại chiếc ấn đồng đông chủ cho thế hệ thợ trẻ trưởng thành dưới bàn tay mình dìu dắt, cả bến sông Hoài rơi nước mắt tiễn đưa không phải vì chia xa, mà vì biết ơn người phụ nữ đã dạy họ cách tự đứng vững kiêu hãnh trên đôi chân mình. Cùng mùa thu ấy, Nguyễn Hải Đăng cũng hoàn tất mọi trọng trách với Phủ Chúa, xin cáo quan trả lại chiếc bài ngà để trở về làm người thủy thủ tự do bên dòng sông Hoài hiền hòa.',
        'Hai người dựng một nếp nhà gỗ nhỏ mái ngói âm dương ẩn mình giữa rặng dừa nước bên cồn Cẩm Nam, trước hiên trồng hai giàn hoa giấy rực đỏ soi bóng xuống bến nước riêng. Ban ngày, Hải Đăng đóng những chiếc thuyền buồm mô hình và dạy bọn trẻ phố Hội cách đọc sao trời, xem thủy triều; còn bạn mở một quán trà nhỏ kiêm lớp dạy tính toán sổ sách, dệt mẫu hoa văn mới miễn phí cho các cô gái trẻ yêu nghề buôn bán.',
        'Mỗi tối rằm hàng tháng, khi cả phố cổ Hội An tắt đèn điện dầu để thắp lên hàng nghìn ngọn đèn lồng lụa rực rỡ, hai người lại chèo chiếc thuyền nan nhỏ thả trôi giữa dòng sông Hoài lấp lánh hoa đăng. Gió thu khẽ lay lọn tóc mai, Hải Đăng khẽ vòng tay ôm lấy vai bạn, đặt lên má bạn một nụ hôn ấm áp mang hương trà sen: “Người đời nhớ mãi danh nữ đông chủ Trần Ngọc Diệu cứu cả thương cảng, còn ta chỉ muốn làm kẻ chèo đò đưa nàng đi hết trăm mùa hoa đăng bình yên thế này thôi.”',
        'Giữa ánh đèn lồng lung linh phản chiếu dưới mặt nước êm đềm, trái tim cô gái từng lạc lõng từ bốn trăm năm sau cuối cùng đã tìm thấy bến đỗ ngọt ngào và trọn vẹn nhất của đời mình.',
      ],
      briefParagraphs: [
        'Biến Trần Gia Thương Hội thành hợp tác xã làng nghề tự quản vững mạnh nhờ lòng người đồng lòng, bạn buông bỏ áp lực tranh đấu thương trường để chọn cuộc sống bình yên bên Nguyễn Hải Đăng sau khi anh cáo quan về ở ẩn.',
        'Trong nếp nhà nhỏ phủ hoa giấy ven cồn Cẩm Nam, giữa tiếng sóng vỗ dịu êm và hàng nghìn ngọn đèn hoa đăng rằm tháng Mười, bạn tìm thấy bến đỗ ấm áp trọn đời bên người tri kỷ.',
      ],
      choices: [],
      ending: {
        id: 'ndcha_hoai_lantern',
        code: 'ROMANTIC ENDING · 3/6',
        title: 'Đèn Lồng Bên Sông Hoài',
        subtitle: 'Gác lại thương chiến bão giông, giữ trọn mái ấm bình yên bên người tri kỷ giữa phố Hội.',
        tier: 'secret',
        summary:
          'Bạn xây dựng một liên minh làng nghề tự chủ bền vững bằng trọn vẹn lòng người, rồi cùng Nguyễn Hải Đăng viết tiếp câu chuyện tình ngọt ngào dưới trăm mùa đèn lồng sông Hoài.',
      },
    },

    end_bittersweet_pier: {
      id: 'end_bittersweet_pier',
      chapter: 15,
      chapterTitle: 'Kết cục · Người Ở Lại Bến Cũ',
      location: 'Bến tàu số Ba thương quán Trần gia · Đêm sương lạnh một năm sau',
      paragraphs: [
        'Đêm rằm tháng Mười năm ấy, khi bạn khẽ rút bàn tay mình khỏi tay Nguyễn Hải Đăng trên nhịp cầu gỗ Chùa Cầu, anh đã lặng đi rất lâu. Trong ánh đèn hoa đăng lấp lánh, anh hiểu nỗi lo âu trách nhiệm đè nặng trên vai người con gái một mình gánh vác gia sản tổ tiên họ Trần — cũng hiểu rằng giữa thương trường còn lắm sóng ngầm và con đường quan lộ xa xôi ngoài Phú Xuân, hai người đã lỡ mất nhịp bước cuối cùng để đi chung một lối.',
        'Sáng hôm sau, chiếc thuyền chiến của Phủ Chúa nhổ neo đưa Nguyễn Hải Đăng rời khỏi Cửa Đại trong màn sương trắng đục. Bạn đứng trên tầng gác thương quán nhìn cánh buồm xanh khuất dần sau dãy núi Cù Lao Chàm, lòng thắt lại một khoảng trống không sao gọi thành tên, nhưng rồi vẫn buộc mình quay vào bàn làm việc tiếp tục ký duyệt hàng chục tờ vận đơn chất cao như núi.',
        'Một năm trôi qua nhanh như nước chảy dưới chân cầu. Trần Gia Thương Hội vẫn đứng vững bề thế bên bến tàu số Ba, kho lụa đầy ắp, ngân khố sung túc, sổ sách không một vết xước và chẳng còn kẻ gian nào dám bén mảng tới phá rối. Mỗi lần tàu Nhật Bản hay thương thuyền Hà Lan cập bến, ai nấy đều kính cẩn cúi chào vị nữ đông chủ nghiêm nghị sắc lạnh chỉ mặc áo dài màu trầm, luôn tính toán chuẩn xác từng hào bạc mà hiếm khi còn thấy nụ cười rạng rỡ ngày nào.',
        'Thỉnh thoảng, qua những thương thuyền từ kinh đô Phú Xuân ghé lại, bạn nghe phong thanh tin Đô đốc thủy sư Nguyễn Hải Đăng vẫn một mình đi về giữa những cơn sóng dữ biên hải, chưa từng cưới vợ, thỉnh thoảng lại gửi về phố Hội một chiếc đèn lồng giấy dó vẽ hình hoa cúc dây nhưng chẳng bao giờ đề tên người gửi.',
        'Đêm nay lại đến rằm đèn lồng. Phố cổ Hội An rực rỡ tiếng cười nói tưng bừng, mặt sông Hoài sáng rực hoa đăng trôi về phía biển lớn. Một mình tựa bên cột gỗ bến tàu số Ba đã giữ được trọn vẹn bằng mồ hôi và nước mắt, bạn nâng chiếc đèn lồng nhỏ trong tay mà bất giác thấy gió sông Hoài sao lạnh quá — hóa ra giữ trọn được cả một cơ nghiệp đồ sộ, đôi khi cái giá phải trả lại chính là tự do của trái tim và bóng dáng người thương năm cũ.',
      ],
      briefParagraphs: [
        'Chọn đặt nặng trọng trách giữ gìn cơ nghiệp tổ tiên lên trên tất cả, bạn lặng lẽ buông tay tiễn Nguyễn Hải Đăng trở về Phú Xuân nhận chức, để hai người mãi mãi rẽ sang hai ngả đường cách biệt.',
        'Một năm sau, Trần Gia Thương Hội giàu có bề thế bậc nhất bến sông Hoài, nhưng giữa đêm đèn lồng hoa lệ rực rỡ, vị nữ đông chủ cô độc đứng trên bến cũ mới thấm thía cái giá lặng thầm của sự đánh đổi.',
      ],
      choices: [],
      ending: {
        id: 'ndcha_bittersweet_pier',
        code: 'BITTERSWEET ENDING · 4/6',
        title: 'Người Ở Lại Bến Cũ',
        subtitle: 'Giữ trọn được cơ nghiệp giàu sang, nhưng đánh mất tự do và bóng dáng người thương.',
        tier: 'sad',
        summary:
          'Bạn bảo toàn hoàn hảo Trần Gia Thương Hội giữa phố cảng phồn hoa, song những lựa chọn dè dặt khiến bạn lỡ hẹn với biển lớn lẫn tình yêu đời mình bên dòng sông Hoài.',
      },
    },
  },

  // ===========================================================================
  // 2 KẾT CỤC SỤP ĐỔ CHỈ SỐ (KÍCH HOẠT NGAY NẾU NGÂN LƯỢNG HOẶC UY TÍN ≤ 15)
  // ===========================================================================
  statCollapseEndings: [
    {
      statKey: 'treasury',
      threshold: 15,
      chapterTitle: 'Kết cục bi thảm · Đắm Thuyền Trắng Tay',
      location: 'Bến tàu số Ba · Đêm mưa bão xối xả trên sông Hoài',
      paragraphs: [
        'Từng quyết định nóng vội đốt tiền, những lần đánh cược mạo hiểm không tính đường lui và chuyến hàng liều lĩnh lao vào vùng biển động đã vắt kiệt từng đồng bạc nén cuối cùng trong két sắt của Trần Gia Thương Hội. Đêm mưa xối xả quất rát mặt, tiếng trống báo tin dữ dội về từ Cửa Đại như nhát búa giáng thẳng vào lồng ngực bạn: con thuyền chở toàn bộ vốn liếng vay mượn cuối cùng của Trần gia đã va vào bãi cát ngầm vỡ tan tành giữa sóng dữ, hàng trăm kiện lụa và gốm chìm nghỉm dưới đáy biển sâu!',
        'Chưa kịp hoàn hồn sau thảm họa, sáng sớm hôm sau hàng chục chủ nợ, thương lái cho vay nóng và đám gia đinh của Thương hội Hắc Long đã kéo tới vây kín cổng thương quán. Những tờ văn tự nợ quá hạn chất dày trên bàn gỗ như bản án tử hình. Ông Bảy quỳ sụp xuống bậc thềm khóc nức nở không thành tiếng, còn những người thợ dệt Mã Châu từng đặt niềm tin vào bạn lặng lẽ thu dọn khung cửi ra về với gương mặt thất thần vì không còn tiền công.',
        'Lý Bá Hổ thong thả bước qua vũng nước mưa lầy lội, vung bút đóng triện đỏ chói lên tờ khế ước cưỡng chế sang tên bến tàu số Ba với giá rẻ như cho. Tấm biển gỗ sơn son của Trần Gia Thương Hội từng đứng vững hai thế hệ bị hạ xuống trong tiếng gió rít não nề, rơi cạch xuống nền gạch ướt nhẹp dính đầy bùn đất.',
        'Đêm ấy, mưa vẫn rơi không ngớt trên mái ngói phố cổ Hội An. Đèn lồng hai bên bờ sông Hoài đã tắt lịm hết, chỉ còn lại con đò nhỏ chòng chành chở bạn và chiếc tay nải nhẹ tênh rời khỏi bến cũ trong bóng tối mịt mùng. Ngước nhìn những thương thuyền ngoại quốc ngoài khơi xa dần trong màn mưa trắng xóa, bạn cay đắng nhận ra một chân lý khắc nghiệt của thương trường: thiếu kỷ luật dòng tiền và bất chấp rủi ro, dù mang trí tuệ vượt bốn trăm năm cũng phải trả giá bằng cả cơ nghiệp trắng tay.',
      ],
      briefParagraphs: [
        'Liên tiếp những quyết định đốt vốn mạo hiểm và bất chấp cảnh báo rủi ro đã làm cạn sạch ngân khố Trần gia, đỉnh điểm là chuyến thuyền chở toàn bộ tài sản còn lại bị sóng dữ đánh đắm ngoài Cửa Đại.',
        'Mất trắng vốn liếng không còn khả năng trả nợ, bạn buộc phải nhượng lại bến tàu số Ba cho Thương hội Hắc Long và lặng lẽ rời khỏi thương cảng Hội An trong đêm mưa gió lạnh buốt.',
      ],
      ending: {
        id: 'ndcha_shipwreck',
        code: 'BAD ENDING · 5/6',
        title: 'Đắm Thuyền Trắng Tay',
        subtitle: 'Ngân lượng cạn kiệt khiến Trần gia vỡ nợ, mất sạch bến bãi rời Hội An trong đêm mưa.',
        tier: 'sad',
        summary:
          'Những nước cờ nóng vội bất chấp cảnh báo rủi ro đã đẩy thanh Ngân lượng xuống mức sụp đổ. Thương hội phá sản hoàn toàn, bến tàu số Ba rơi vào tay đối thủ.',
      },
    },
    {
      statKey: 'standing',
      threshold: 15,
      chapterTitle: 'Kết cục u ám · Bị Tịch Biên Gia Sản',
      location: 'Thương quán Trần gia bị dán niêm phong đỏ · Hoàng hôn ảm đạm',
      paragraphs: [
        'Trên thương trường quốc tế khắc nghiệt của Hội An thế kỷ mười bảy, chữ tín quý hơn cả vạn lạng vàng ròng — một khi đã tự tay đánh vỡ hết lần này đến lần khác vì những thủ đoạn gian dối, hối lộ sai phe và hạ chuẩn hàng hóa, thì chẳng còn bức tường thành nào đủ sức che chắn cho bạn nữa. Chiều muộn hôm ấy, cả thương nhân Nhật Bản lẫn đại diện Công ty Đông Ấn Hà Lan đồng loạt gửi thư tuyệt giao, gạch thẳng tên Trần Gia Thương Hội khỏi danh sách giao thương toàn thương cảng.',
        'Mất sạch sự hậu thuẫn của thương đoàn quốc tế lẫn lòng tin của các bang hội Minh Hương, Trần gia lập tức trở thành con mồi cô độc nằm trọn trong miệng sói. Ngay lúc hoàng hôn vừa buông xuống đỏ quạch như máu, Cai bạ họ Trịnh cùng Lý Bá Hổ dẫn hơn sáu mươi lính lệ cầm giáo mác rầm rập kéo tới đập tan cổng gỗ thương quán, lớn tiếng đọc lệnh tịch biên toàn bộ gia sản vì tội danh gian thương lừa đảo và thông đồng hàng cấm!',
        'Bạn cố cất tiếng kêu oan giữa sân gạch, nhưng nhìn quanh hàng trăm bách tính và thương nhân phố Hội đứng xem ngoài hàng rào — không một ai bước ra làm chứng, chẳng một lời bênh vực nào cất lên. Ngay cả những lá thư tố cáo từng viết vội cũng bị đám quan tham cười nhạo xé nát ném tung lên trời giữa làn gió lạnh.',
        'Hai dải giấy niêm phong đỏ chói có đóng đại ấn Dinh trấn dán chéo kín mít lên cánh cửa kho lụa và đại sảnh nhà họ Trần. Giữa tiếng khóa xích sắt va vào nhau lanh canh lạnh người, bạn chỉ còn biết ngoái nhìn dòng sông Hoài đang chìm dần vào bóng tối — một bài học đẫm nước mắt rằng đánh mất uy tín thương cảng đồng nghĩa với việc tự tay ký vào bản án chấm dứt vận mệnh của chính mình.',
      ],
      briefParagraphs: [
        'Những lần thỏa hiệp chất lượng, hối lộ bẩn và ứng xử mất chữ tín đã khiến cả thương thuyền Nhật Bản, Đông Ấn Hà Lan lẫn các bang hội phố Hội đồng loạt quay lưng tuyệt giao với Trần gia.',
        'Cô lập hoàn toàn không còn người làm chứng, bạn bất lực nhìn Cai bạ họ Trịnh cùng Lý Bá Hổ dẫn lính ập vào dán niêm phong tịch biên sạch toàn bộ kho hàng và gia sản nhà họ Trần.',
      ],
      ending: {
        id: 'ndcha_confiscated',
        code: 'DARK ENDING · 6/6',
        title: 'Bị Tịch Biên Gia Sản',
        subtitle: 'Mất sạch uy tín trước thương thuyền quốc tế và bách tính, kho hàng bị quan phủ niêm phong tịch biên.',
        tier: 'dark',
        summary:
          'Thanh Uy tín thương cảng sụp đổ khiến Trần gia bị toàn bộ đối tác quay lưng. Lợi dụng lúc bạn hoàn toàn cô lập, quan tham và Hắc Long ra tay niêm phong tịch biên trọn bộ cơ nghiệp.',
      },
    },
  ],
}
