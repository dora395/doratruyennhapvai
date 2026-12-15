import type { StoryDefinition } from '../../types/story'

export const quanTraSuaKinhThanh: StoryDefinition = {
  id: 'quan-tra-sua-kinh-thanh',
  slug: 'quan-tra-sua-kinh-thanh',
  title: 'Quán Trà Sữa Đầu Tiên Của Kinh Thành',
  genre: 'Xuyên Không Làm Giàu',
  genreSlug: 'xuyen-khong',
  subgenres: ['Xuyên Không', 'Làm Giàu · Ẩm Thực', 'Cổ Trang Hài Hước'],
  accentColor: '#b088f0',
  glowColor: 'rgba(176, 136, 240, 0.36)',
  coverImage: './covers/quan-tra-sua-kinh-thanh.svg',
  protagonist: 'Hạ Nguyên',
  protagonistAge: '22 tuổi',
  protagonistSummary:
    'Chủ tiệm trà sữa hiện đại xuyên không về kinh thành Đại Cảnh thành cô gái mồ côi giữ căn sạp mì dột nát, chỉ còn năm lượng bạc lẻ, một nồi đường nâu và quyết tâm khuynh đảo giới ẩm thực cổ đại.',
  readCountDisplay: '88',
  estimatedMinutes: 38,
  totalEndings: 6,
  hook: 'Vừa tăng ca nấu mẻ trân châu đường đen thứ năm mươi ở thế kỷ hai mốt, mở mắt ra bạn đã xuyên không thành cô gái mồ côi Hạ Nguyên giữa kinh thành cổ đại — trên tay chỉ còn căn sạp mì dột nát sắp bị siết nợ, năm lượng bạc lẻ và một nồi đường mật đang sôi lục bục. Khi lão chủ nhà đập bàn đòi tiền và Hội Quán Trà Lầu cười nhạo thứ “nước trà pha sữa lạc loài”, bạn mỉm cười khuấy nhẹ lớp kem muối biển béo ngậy: “Chưa uống trà sữa trân châu đường đen, sao biết thế nào là nghiện cả kinh thành?”',
  synopsis:
    'Hạ Nguyên, 22 tuổi, từng là cô chủ mát tay của một tiệm trà sữa thủ công nổi tiếng thời hiện đại. Một đêm mưa bão, cô bất ngờ xuyên không về kinh thành Đại Cảnh, nhập vào thân xác cô gái mồ côi cùng tên chỉ còn lại căn sạp mì cũ kỹ cuối phố Đông, năm lượng bạc còm và món nợ thuê nhà sắp đáo hạn trong ba ngày. Không cam chịu trắng tay, Hạ Nguyên vận dụng toàn bộ kỹ nghệ sên trân châu đường đen, đánh kem cheese muối biển, chế ống hút tre và chiến lược marketing cổ trang để khai sinh quán trà sữa đầu tiên của kinh thành. Giữa vòng vây của Hội Quán Trà Lầu bảo thủ do Thẩm Vạn Phú cầm đầu, màn đấu trí cùng vị công tử ăn chơi nhưng sắc sảo Cố Minh Hiên và những cái bẫy cạnh tranh bẩn rình rập phá sản — mỗi quyết định kinh doanh sai lầm đều có thể khiến bạn sập tiệm hoặc dính tai tiếng đóng cửa vĩnh viễn!',
  openingTip:
    'Thương trường cổ đại chẳng kém gì chiến trường: hãy cân bằng khéo léo giữa Bạc vốn, Danh tiếng và Tâm ý khách quý. Cẩn thận trước những lựa chọn tưởng chừng hời nhanh hoặc nóng nảy — nếu Bạc vốn hay Danh tiếng tụt xuống mức báo động (≤ 15), tiệm của bạn sẽ lập tức sập tiệm hoặc bị quan phủ niêm phong!',
  characters: [
    {
      name: 'Hạ Nguyên',
      role: 'Bạn nhập vai · Cô chủ tiệm trà sữa xuyên không',
      tagline: 'Đầu óc hiện đại, tay nghề pha chế thượng thừa, miệng lưỡi lanh lợi không chịu thiệt nửa đồng.',
      avatarInitials: 'HN',
      accent: '#b088f0',
    },
    {
      name: 'Cố Minh Hiên',
      role: 'Thế tử phủ Trấn Quốc Công · Công tử ăn chơi tinh tường',
      tagline: 'Cầm quạt xếp lượn lờ phố phường như kẻ rảnh rỗi, nhưng một ánh mắt đã nhìn thấu giá trị bạc vạn của ly trà sữa.',
      avatarInitials: 'MH',
      accent: '#e86080',
    },
    {
      name: 'Thẩm Vạn Phú',
      role: 'Hội trưởng Hội Quán Trà Lầu kinh thành',
      tagline: 'Kẻ bảo thủ nắm trọn mạch trà đường kinh thành, sẵn sàng dùng mọi thủ đoạn bẩn để nghiền nát đối thủ mới nổi.',
      avatarInitials: 'VP',
      accent: '#f0c040',
    },
    {
      name: 'A Mạch',
      role: 'Tiểu nhị lanh lợi · Cánh tay phải của Hạ Nguyên',
      tagline: 'Cậu bé mồ côi từng chạy vặt chợ Đông, trung thành tuyệt đối và thuộc lòng từng con hẻm kinh thành.',
      avatarInitials: 'AM',
      accent: '#60b8f0',
    },
    {
      name: 'Hoàng Thái Hậu Tạ thị',
      role: 'Bậc chí tôn điện Từ Ninh · Tín đồ hảo ngọt ẩn danh',
      tagline: 'Uy nghiêm bậc nhất hậu cung nhưng luôn nhớ mãi hương ngọt thanh tao thuở thiếu thời.',
      avatarInitials: 'TH',
      accent: '#e06840',
    },
  ],
  stats: [
    {
      key: 'capital',
      label: 'Bạc vốn',
      initial: 45,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'fame',
      label: 'Danh tiếng',
      initial: 40,
      min: 0,
      max: 100,
      color: '#b088f0',
    },
    {
      key: 'bonds',
      label: 'Tâm ý khách quý',
      initial: 45,
      min: 0,
      max: 100,
      color: '#e86080',
    },
  ],
  startNodeId: 'ch1_brown_sugar',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết xuyên không làm giàu cổ trang hài hước "Quán Trà Sữa Đầu Tiên Của Kinh Thành". Nhân vật chính là Hạ Nguyên (người chơi nhập vai), chủ tiệm trà sữa hiện đại xuyên không về kinh thành Đại Cảnh, khởi nghiệp từ 5 lượng bạc lẻ và nồi đường nâu để xây dựng đế chế trà sữa đối đầu Hội Quán Trà Lầu của Thẩm Vạn Phú, đồng hành cùng công tử Cố Minh Hiên và tiểu nhị A Mạch. Văn phong dí dỏm, sống động, đậm mùi thơm ẩm thực và kịch tính thương trường.',
  statCollapseEndings: [
    {
      statKey: 'capital',
      threshold: 15,
      chapterTitle: 'Sập tiệm trắng tay giữa đêm mưa phố Đông',
      location: 'Sạp Hạ Ký · Đêm thu gió lạnh',
      paragraphs: [
        'Tiếng chốt cửa gỗ bị giật phăng vang lên khô khốc giữa con phố Đông vắng tanh. Dưới ánh đuốc lập lòe của đám gia nhân nhà họ Tôn và hai tên đòi nợ mặt mày bặm trợn, cuốn sổ cái dày cộp trên quầy gỗ bị hất tung xuống đất, từng tờ giấy chi chít mực đỏ bay lả tả như lá rụng cuối mùa. Trong hòm tiền bằng sắt đặt dưới gầm bàn, thứ duy nhất còn sót lại sau những quyết định vung tay quá trán và chuỗi ngày lỗ vốn chỉ là vài chục đồng tiền kẽm lạnh ngắt.',
        'Lão Tôn Béo chống nạnh đứng chắn ngay cửa, giọng oang oang không còn chút nể nang: “Hạ cô nương, nợ gốc lẫn lãi đã quá hạn bảy ngày rồi. Đừng trách lão phu vô tình — hôm nay ta thu lại căn sạp này cùng toàn bộ nồi niêu xoong chảo để trừ nợ!” Đám gia nhân lập tức ùa vào bê sạch hũ đường mật, thúng lá trà và chiếc biển gỗ “Hạ Ký” bạn đã thức suốt hai đêm tự tay khắc chữ.',
        'A Mạch đứng nép bên cột hiên, đôi mắt cậu bé đỏ hoe cố níu lấy chiếc muôi đồng cuối cùng nhưng bất lực. Ngoài đường cái, xe ngựa của Thẩm Vạn Phú thong thả lăn bánh ngang qua; rèm gấm khẽ hé mở, để lộ nụ cười đắc ý lạnh lẽo của gã hội trưởng Hội Quán Trà Lầu. Ở kinh thành phồn hoa này, thiếu tiền đồng nghĩa với mất tất cả — dù công thức trong đầu bạn có tinh diệu đến đâu, không có bạc vốn xoay vòng thì mọi giấc mộng làm giàu cũng tan thành mây khói.',
        'Mưa thu bắt đầu rơi lất phất xuống mái hiên rách nát. Bạn ôm tay nải nhỏ vỏn vẹn hai bộ áo vải bước ra khỏi căn sạp gắn bó bấy lâu, mùi đường đen cháy khét dường như vẫn còn vương đâu đó trong gió lạnh. Khởi nghiệp nơi cổ đại không có chỗ cho những bước đi liều lĩnh cạn quỹ — hành trình làm giàu của Hạ Nguyên đành khép lại trong cay đắng và hai bàn tay trắng.',
      ],
      briefParagraphs: [
        'Quỹ bạc cạn kiệt vì những quyết định kinh doanh sai lầm và gánh nặng nợ nần khiến Hạ Ký không còn sức xoay xở. Lão chủ nhà cùng đám đòi nợ ập tới thu sạch nồi niêu, biển hiệu và căn sạp cũ ngay trong đêm mưa.',
        'Đứng ngoài con phố Đông lạnh lẽo với hai bàn tay trắng, bạn nhìn xe ngựa của Thẩm Vạn Phú lăn qua trong tiếng cười khẩy — giấc mộng mở đế chế trà sữa kinh thành chính thức tan vỡ.',
      ],
      ending: {
        id: 'qts_bankrupt',
        code: 'KẾT CỤC XẤU I',
        title: 'Sập Tiệm Trắng Tay',
        subtitle: 'Quản lý bạc vốn sai lầm · Mất sạch cơ nghiệp',
        tier: 'sad',
        summary:
          'Bạc vốn tụt xuống mức báo động khiến Hạ Ký phá sản giữa chừng, bị chủ nợ siết sạch tài sản lẫn căn sạp khởi nghiệp trên phố Đông.',
      },
    },
    {
      statKey: 'fame',
      threshold: 15,
      chapterTitle: 'Bùa niêm phong đỏ thẫm trước cửa Hạ Ký',
      location: 'Cổng chính Hạ Ký · Giờ Thìn ồn ã',
      paragraphs: [
        'Hai dải giấy niêm phong dài màu đỏ thẫm in dấu ấn phủ Kinh Triệu bị dán chéo phập lên cánh cửa gỗ của Hạ Ký, phát ra tiếng sột soạt nghe chói tai đến lạnh sống lưng. Trước cửa quán, đám đông dân kinh thành từng một thời xếp hàng dài chờ uống trà sữa nay đứng chen chúc bàn tán xôn xao, ánh mắt đầy vẻ e dè và khinh miệt. Một bà thím bán rau còn nhổ toẹt xuống đất: “Nghe nói thứ hạt đen kia trộn thảo dược gây nghiện với sữa thiu! May mà quan phủ tới kịp!”',
        'Viên bộ đầu dẫn đội tuần tra lạnh lùng thu giữ toàn bộ hũ nguyên liệu và sổ sách pha chế, giọng nghiêm nghị tuyên đọc công văn: “Hạ Ký nhiều lần vướng tai tiếng bán thức uống kém sạch, gây rối trật tự phố phường và bị dân chúng tố giác. Phủ Kinh Triệu ra lệnh đình chỉ kinh doanh vô thời hạn, cấm mở lại bất kỳ sạp trà nào trong phạm vi kinh thành!”',
        'Từ tầng hai quán trà đối diện, Thẩm Vạn Phú khoan thai nâng chén trà nóng, khẽ cụng chén với viên nha dịch vừa nhận phong bì bạc lót tay đêm qua. Bạn muốn cất tiếng biện bạch, muốn chứng minh từng viên trân châu đường đen đều sạch sẽ tinh khiết, nhưng khi danh tiếng đã bị chính những bước đi nóng nảy và bẫy rập của đối thủ hủy hoại đến tận gốc rễ, chẳng còn ai trong kinh thành chịu dừng lại nghe một lời giải thích nào nữa.',
        'A Mạch cúi đầu lặng lẽ gom mấy chiếc ống tre còn sót lại bên bậc thềm, còn Cố Minh Hiên đứng ở góc phố xa thở dài bất lực — ngay cả thế lực phủ Trấn Quốc Công cũng khó lòng đảo ngược làn sóng phẫn nộ của cả kinh thành khi dư luận đã quay lưng hoàn toàn. Cánh cửa Hạ Ký khép lại mãi mãi sau dấu triện đỏ lạnh băng.',
      ],
      briefParagraphs: [
        'Dính trọn cái bẫy tin đồn thực phẩm bẩn của Hội Trà Lầu sau chuỗi quyết định nóng vội khiến dư luận kinh thành quay lưng hoàn toàn. Phủ Kinh Triệu kéo tới dán hai dải giấy niêm phong đỏ chéo lên cửa quán, cấm kinh doanh vĩnh viễn.',
        'Trong tiếng xì xào khinh miệt của đám đông và ánh mắt đắc thắng của Thẩm Vạn Phú từ trà lâu đối diện, Hạ Ký chính thức đóng cửa giữa tai tiếng không thể gột rửa.',
      ],
      ending: {
        id: 'qts_scandal',
        code: 'KẾT CỤC XẤU II',
        title: 'Tai Tiếng Đóng Cửa',
        subtitle: 'Sập bẫy tà dược · Quan phủ niêm phong vĩnh viễn',
        tier: 'dark',
        summary:
          'Danh tiếng chạm đáy trước cơn bão tin đồn của Hội Quán Trà Lầu khiến Hạ Ký bị phủ Kinh Triệu niêm phong vĩnh viễn và tẩy chay khắp kinh thành.',
      },
    },
  ],
  nodes: {
    // =========================================================================
    // CHƯƠNG 1 — MỞ MÀN XUYÊN KHÔNG
    // =========================================================================
    ch1_brown_sugar: {
      id: 'ch1_brown_sugar',
      chapter: 1,
      chapterTitle: 'Nồi đường nâu và hạn nợ ba ngày',
      location: 'Sạp mì cũ nhà họ Hạ · Cuối phố Đông kinh thành Đại Cảnh',
      paragraphs: [
        'Mùi khói củi nồng hăng lẫn hương đường mật cháy xém xộc thẳng vào mũi khiến bạn sặc lên một tiếng rồi choàng mở mắt. Trước mặt bạn không còn quầy bar inox sáng bóng hay tiếng máy dập nắp cốc *cạch cạch* quen thuộc của thế kỷ hai mươi mốt, mà là một gian bếp đất thấp tè với bức tường vôi loang lổ mạng nhện. Trên bếp lò đất nung đang đỏ lửa, một nồi đất sứt miệng chứa thứ nước đường nâu sền sệt sôi lục bục, tỏa ra mùi thơm ngọt đậm đầy quyến rũ.',
        'Ký ức của nguyên chủ ùa về như thác đổ chỉ trong vài nhịp thở: bạn đã xuyên không về kinh thành Đại Cảnh, trở thành cô gái mồ côi hai mươi hai tuổi cùng tên Hạ Nguyên. Cha mẹ nguyên chủ mất sớm, để lại đúng căn sạp mì gỗ dột nát cuối phố Đông này. Mì bán ế ẩm suốt nửa năm trời, đến sáng nay trong túi vải thắt lưng chỉ còn vỏn vẹn năm lượng bạc lẻ, nửa bao bột củ mài khô, một gói hồng trà vụn và đúng nồi đường mía nâu đang đun dở trên bếp.',
        '*Rầm!* Cánh cửa gỗ mục ngoài gian trước bị đẩy bật ra kêu cót két. Một gã đàn ông bụng phệ mặc áo dài vải thô màu nâu sẫm chống nạnh bước vào, theo sau là hai tên gia nhân lêu nghêu. Đấy là lão Tôn Béo — chủ đất khét tiếng keo kiệt nhất dãy phố Đông. Lão gõ phập chiếc tẩu thuốc bằng đồng lên mặt bàn gỗ khập khiễng, hắng giọng: “Hạ cô nương, nợ tiền thuê sạp hai tháng nay là bốn lượng bạc tròn. Ta nể tình cha cô ngày trước mới cho khất tới hôm nay. Nội trong ba ngày nữa mà không chồng đủ tiền, ta dẹp sạp cho người khác thuê làm kho chứa củi!”',
        'Lão Tôn vừa quay lưng bước ra khỏi ngưỡng cửa, ánh mắt bạn lập tức sáng rực lên khi lia ngang qua nồi đường nâu sóng sánh, bịch hồng trà khô và tiếng leng keng của chiếc xe chở sữa bò tươi từ trang trại ngoại ô vừa đi qua đầu ngõ. Ở kinh thành Đại Cảnh phồn hoa này, các trà lâu thượng hạng chỉ bán trà thanh đạm cho văn nhân mặc khách; người dân còn chưa từng nghe tới khái niệm **trà sữa trân châu đường đen** chứ đừng nói tới lớp kem muối biển béo ngậy từng khiến giới trẻ thời hiện đại xếp hàng rồng rắn!',
        'Năm lượng bạc lẻ không đủ để vừa trả đứt bốn lượng nợ vừa mua nguyên liệu khởi nghiệp nếu đi theo lối cũ. Trong đầu cô chủ tiệm trà sữa hiện đại lập tức nhảy số tanh tách: ba ngày là quá đủ để tạo ra một cú nổ ẩm thực ở phố Đông — nhưng bước đi đầu tiên phải thật chuẩn xác, bởi chỉ cần hụt vốn hay mất lòng tin ngay vạch xuất phát, căn sạp nhỏ này sẽ lập tức rơi vào tay kẻ khác.',
      ],
      briefParagraphs: [
        'Xuyên không về kinh thành Đại Cảnh thành cô gái mồ côi Hạ Nguyên, bạn chỉ còn căn sạp mì dột nát cuối phố Đông, năm lượng bạc lẻ và một nồi đường nâu đang sôi lục bục — đúng lúc lão chủ nhà Tôn Béo ập tới ra tối hậu thư đòi bốn lượng tiền thuê trong ba ngày.',
        'Nhìn nồi đường mật, gói hồng trà khô và xe sữa bò tươi vừa ngang qua đầu ngõ, bản năng cô chủ tiệm trà sữa hiện đại trong bạn bừng tỉnh: đây chính là cơ hội mở quán trà sữa trân châu đầu tiên khuynh đảo cả kinh thành!',
      ],
      choices: [
        {
          id: 'q1_test_pearl',
          text: 'Dùng một lượng bạc mua ngay bột sắn dây thượng hạng, hồng trà thơm và sữa bò tươi ngoại ô, đóng cửa bếp dồn toàn lực thử nghiệm mẻ trân châu đường đen đầu tiên',
          nextNodeId: 'ch2_pearl_test',
          highlight: true,
          effects: { fame: 10, bonds: 8, capital: -4 },
        },
        {
          id: 'q1_negotiate_ton',
          text: 'Chạy theo giữ lão Tôn Béo lại đầu ngõ, bình tĩnh dùng lưỡi dao thương lượng xin khất thêm năm ngày bằng lời hứa chia hai thành lãi tuần đầu nếu món mới ăn khách',
          nextNodeId: 'ch2_landlord_deal',
          effects: { capital: 10, bonds: 6 },
        },
        {
          id: 'q1_loan_shark',
          text: 'Muốn ăn lớn phải chơi sang — chạy ngay sang hiệu cầm đồ Hắc Hổ vay nóng hai mươi lượng bạc lãi cắt cổ để sơn sửa lại mặt tiền sạp cho thật oách ngay chiều nay',
          nextNodeId: 'ch2_black_debt',
          isPenaltyTrap: true,
          effects: { capital: -18, fame: -10 },
        },
      ],
      customReactions: [
        {
          keywords: ['tran chau', 'sua', 'nau', 'thu nghiem', 'bot', 'tra'],
          response:
            'Bạn gạt phắt nỗi lo trước mắt, giữ đúng bốn lượng bạc phòng thân rồi trích một lượng chạy thẳng ra chợ Đông chọn nguyên liệu tươi ngon nhất về nhào mẻ trân châu đầu đời.',
          targetNodeId: 'ch2_pearl_test',
          effects: { fame: 10, bonds: 8, capital: -4 },
        },
        {
          keywords: ['ton beo', 'thuong luong', 'khat no', 'dam phan', 'chu nha'],
          response:
            'Bạn sải bước chắn trước mặt lão Tôn Béo với ánh mắt sắc sảo hoàn toàn khác hẳn cô gái rụt rè ngày xưa, mở ra cuộc mặc cả đầu tiên trên đất kinh thành.',
          targetNodeId: 'ch2_landlord_deal',
          effects: { capital: 10, bonds: 6 },
        },
        {
          keywords: ['vay', 'hac ho', 'cam do', 'sua quan', 'muon tien'],
          response:
            'Bạn liều lĩnh ký vào tờ khế ước in dấu tay đỏ chót của hiệu cầm đồ Hắc Hổ mà không ngờ lãi mẹ đẻ lãi con sẽ sớm siết chặt cổ họng mình.',
          targetNodeId: 'ch2_black_debt',
          effects: { capital: -18, fame: -10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_pearl_test',
      defaultCustomReaction:
        'Hít một hơi thật sâu, bạn buộc gọn ống tay áo vải thô, quyết tâm lấy chính nồi đường nâu thơm lừng này làm viên gạch đầu tiên dựng lại cơ nghiệp.',
    },

    // =========================================================================
    // CHƯƠNG 2 — BA NGÃ RẼ KHỞI NGHIỆP
    // =========================================================================
    ch2_pearl_test: {
      id: 'ch2_pearl_test',
      chapter: 2,
      chapterTitle: 'Mẻ trân châu đầu tiên và hương ngọt lay động ngõ nhỏ',
      location: 'Gian bếp sạp họ Hạ · Chiều muộn phố Đông',
      paragraphs: [
        'Khói trắng quyện cùng hương caramel nồng nàn bốc lên từ chiếc chảo gang nhỏ, len qua khe cửa gỗ mục bay thẳng ra con ngõ đá cuội phố Đông. Bạn tỉ mỉ trộn bột sắn dây mịn với nước đường nâu nóng già tám mươi độ — bí quyết sống còn để khối bột có độ dẻo dai mà không bị bở nát khi luộc. Đôi bàn tay thoăn thoắt vê từng viên trân châu nhỏ tròn đều tăm tắp, thả vào nồi nước sôi lục bục rồi ủ kín nắp đúng nửa khắc đồng hồ.',
        'Ở bếp bên cạnh, hồng trà Mân Nam loại lá vừa được bạn rang sơ trên chảo nóng cùng chút đường phèn trước khi chế nước sôi, tạo ra nền trà nướng đậm đà hổ phách. Đợi trà nguội bớt, bạn rót dòng sữa bò tươi vừa thanh trùng vào khuấy nhẹ: sắc trà chuyển sang màu nâu sữa mịn màng như lụa tơ tằm, mùi thơm béo quyện hương trà thanh thoát khiến chính bạn cũng phải nuốt nước bọt.',
        'Đúng lúc bạn múc thìa trân châu đen bóng lấp lánh phủ mật đường vào chiếc chén sứ trắng, một cái đầu bù xù lấp ló ngay khe cửa sổ. Đó là A Mạch — cậu bé mồ côi mười bốn tuổi chuyên chạy vặt khu chợ Đông, bình thường gầy nhom nhưng đôi mắt sáng quắc như sóc nhỏ. Cậu bé hít hà liên tục, bụng kêu *ột ột* rõ to: “Hạ tỷ tỷ ơi, tỷ đang nấu món tiên đan gì mà thơm bay tới tận đầu hẻm thế? Con ngửi mà quên luôn mùi thịt kho của tiệm Lưu ký rồi!”',
        'Phía ngoài ngõ, hai ba bà thím bán đậu phụ và mấy cô gái thêu thùa đi làm về cũng tò mò dừng bước ngó vào. Bạn kiểm tra nhanh mẻ bột dự phòng: mẻ đầu thành công mỹ mãn, nhưng mẻ thứ hai vì lửa củi cổ đại khó canh nên phần lõi hơi sượng một chút, vẫn ăn được nếu trộn thật nhiều đường ngọt. Mặt khác, một vấn đề thực tế cũng bày ra trước mắt — muốn bán mang đi cho khách dạo phố, bạn không thể chỉ dùng chén sứ nặng trịch được.',
        'Ánh hoàng hôn nhuộm vàng khoảng sân nhỏ. Chỉ còn hai ngày nữa là tới hạn lão Tôn Béo quay lại đòi tiền; cách bạn xử lý mẻ thử nghiệm đầu tiên và chuẩn bị dụng cụ phục vụ sẽ quyết định cú ra mắt ngày mai có thật sự gây chấn động phố Đông hay không.',
      ],
      briefParagraphs: [
        'Bạn thành công nhào nặn mẻ trân châu đường đen dẻo mềm bóng mẩy và nấu nồi hồng trà sữa nướng thơm lừng khắp ngõ nhỏ, khiến tiểu nhị chạy vặt A Mạch và mấy bà hàng xóm tò mò kéo tới ngó nghiêng.',
        'Mẻ đầu rất chuẩn vị nhưng mẻ thứ hai hơi sượng lõi vì lửa củi thất thường, đồng thời bạn cần nghĩ ngay cách đóng gói mang đi nếu muốn bán nhanh kiếm bạc trả nợ lão Tôn Béo.',
      ],
      choices: [
        {
          id: 'q2p_share_sample',
          text: 'Dứt khoát đổ bỏ mẻ bột bị sượng, tự tay múc mẻ trân châu chuẩn vị mời A Mạch và các bà hàng xóm nếm thử miễn phí, đồng thời chiêu mộ A Mạch làm phụ việc đầu tiên',
          nextNodeId: 'ch3_first_customers',
          highlight: true,
          effects: { fame: 12, bonds: 10 },
        },
        {
          id: 'q2p_bamboo_cup',
          text: 'Bỏ ngay mẻ sượng, thuê thợ mộc đầu ngõ cắt ống tre tươi thành cốc có nắp lá sen và ống hút trúc rỗng vát đầu — tạo ra chiếc ly trà sữa mang đi độc nhất vô nhị',
          nextNodeId: 'ch3_street_hype',
          effects: { capital: 12, fame: 8 },
        },
        {
          id: 'q2p_sell_raw',
          text: 'Tiếc công tiếc bột nên giữ luôn mẻ trân châu bị sượng lõi, pha thêm thật nhiều đường phèn rẻ tiền cho ngọt gắt hòng che khuyết điểm rồi mang ra bán sớm kiếm tiền ngay tối nay',
          nextNodeId: 'ch3_first_customers',
          isPenaltyTrap: true,
          effects: { fame: -18, bonds: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['moi', 'a mach', 'hang xom', 'nem thu', 'mien phi'],
          response:
            'Bạn mỉm cười đổ bỏ mẻ bột lỗi không chút tiếc rẻ rồi múc những chén trà sữa đường đen ngon nhất mời A Mạch cùng các bà hàng xóm — chỉ một ngụm đầu tiên đã khiến cả con ngõ vỡ òa khen nức nở.',
          targetNodeId: 'ch3_first_customers',
          effects: { fame: 12, bonds: 10 },
        },
        {
          keywords: ['ong tre', 'ong hut', 'coc', 'mang di', 'bao bi'],
          response:
            'Ý tưởng cốc tre tươi nắp lá sen kèm ống hút trúc rỗng vát đầu của bạn khiến lão thợ mộc đầu ngõ tròn mắt thán phục, lập tức nhận làm năm mươi bộ trong đêm với giá cực hời.',
          targetNodeId: 'ch3_street_hype',
          effects: { capital: 12, fame: 8 },
        },
        {
          keywords: ['ban luon', 'tiet kiem', 'duong phen', 'me suong'],
          response:
            'Những viên trân châu sượng cứng và vị ngọt khé cổ khiến vài vị khách đầu tiên nhăn mặt bỏ dở ngay trước cửa, gieo mầm ác cảm đầu tiên trên con phố Đông.',
          targetNodeId: 'ch3_first_customers',
          effects: { fame: -18, bonds: -14 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_first_customers',
      defaultCustomReaction:
        'Bạn kiên định giữ đúng tiêu chuẩn chất lượng của một chủ tiệm chuyên nghiệp, chuẩn bị tinh tươm cho ngày khai trương đầu tiên trên phố Đông.',
    },

    ch2_landlord_deal: {
      id: 'ch2_landlord_deal',
      chapter: 2,
      chapterTitle: 'Giao kèo với lão Tôn Béo',
      location: 'Sân trước phố Đông · Chạng vạng',
      paragraphs: [
        '“Lão Tôn, dừng bước đã!” Tiếng gọi trong trẻo mà đầy khí thế của bạn khiến gã chủ đất bụng phệ khựng lại giữa ngõ. Lão quay phắt người, đôi mắt híp nheo lại đầy cảnh giác: “Sao nào Hạ cô nương? Có định khóc lóc xin khất thêm nữa thì miễn bàn nhé. Bốn lượng bạc của ta chẳng phải lá đa ngoài đường!”',
        'Bạn chẳng hề rơi một giọt nước mắt nào như nguyên chủ ngày trước. Trái lại, bạn khoanh tay mỉm cười cực kỳ thong dong, chỉ tay vào làn khói ngọt ngào đang tỏa ra từ gian bếp: “Tôn gia làm ăn bao năm ở phố Đông, lẽ nào không phân biệt được đâu là món lỗ vốn đâu là mỏ vàng? Nếu ngài đuổi ta đi hôm nay, cùng lắm chỉ cho người ta thuê làm kho củi được một lượng mỗi tháng. Còn nếu ngài cho ta khất năm ngày, ta dùng chính món thức uống mới chế ra này để trả đứt nợ cũ, thậm chí chia thêm hai thành lãi tuần đầu!”',
        'Lão Tôn Béo phì cười thành tiếng, hai bên má rung lên bần bật: “Khẩu khí lớn gớm! Một nha đầu bán mì ế ẩm lại dám nói chuyện mỏ vàng với lão phu? Thứ nước gì mà ghê gớm thế — bưng ra đây ta xem thử!” Nói rồi lão kéo ghế ngồi phịch xuống trước hiên, hai tên gia nhân cũng tò mò ngó cổ vào theo.',
        'Bạn tranh thủ vào bếp khuấy nhanh một chén hồng trà sữa nướng ấm nóng pha chút mật đường nâu sánh đặc — dù chưa kịp làm trân châu, hương trà rang quyện vị sữa béo ngậy vẫn bốc lên nức mũi. Nhìn sắc nước nâu hổ phách lạ mắt, lão Tôn Béo ban đầu còn hơi e ngại sợ bị hạ độc, nhưng vừa nhấp thử một ngụm nhỏ, đôi mắt híp của lão lập tức mở to hết cỡ!',
        '“Ái chà! Vị gì mà vừa đắng nhẹ thanh tao của trà, lại béo ngậy thơm ngọt tan ngay đầu lưỡi thế này?” Lão Tôn chép miệng uống liền ba ngụm lớn, nhưng bản tính cáo già vẫn nhanh chóng trở lại: “Ngon thì có ngon đấy, nhưng miệng nói không bằng giấy trắng mực đen. Nếu năm ngày nữa không trả đủ, cô lấy gì đền cho lão phu?”',
      ],
      briefParagraphs: [
        'Chặn lão Tôn Béo ngay đầu ngõ, bạn dùng sự tự tin và một chén hồng trà sữa nướng ấm nóng khiến lão chủ đất keo kiệt tròn mắt kinh ngạc ngay từ ngụm đầu tiên.',
        'Dù đã xiêu lòng trước hương vị lạ miệng, lão Tôn vẫn giở thói cáo già đòi đảm bảo chắc chắn nếu sau năm ngày sạp không sinh lời.',
      ],
      choices: [
        {
          id: 'q2l_win_ton',
          text: 'Mỉm cười rót thêm nửa chén nữa, khéo léo tâng lão Tôn là “người đầu tiên ở kinh thành được thưởng thức danh trà mới” và nhờ lão giới thiệu bạn buôn quanh phố đổi lấy quyền uống miễn phí một tháng',
          nextNodeId: 'ch3_first_customers',
          highlight: true,
          effects: { fame: 10, bonds: 10 },
        },
        {
          id: 'q2l_written_contract',
          text: 'Mời ngay lý trưởng phố Đông làm chứng lập khế ước hai bản rõ ràng: khất năm ngày, giữ nguyên giá thuê cố định suốt hai năm, chặn đường lão Tôn lật lọng tăng giá khi quán đông khách',
          nextNodeId: 'ch3_street_hype',
          effects: { capital: 12, fame: 6 },
        },
        {
          id: 'q2l_insult_ton',
          text: 'Thấy lão được đằng chân lân đằng đầu liền nổi nóng đập bàn mắng thẳng mặt lão là quân hút máu, dọa sẽ bỏ sạp không thèm trả đồng nào khiến hàng xóm chạy ra xem chật ngõ',
          nextNodeId: 'ch3_street_hype',
          isPenaltyTrap: true,
          effects: { capital: -16, fame: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['moi them', 'khen', 'gioi thieu', 'khach dau tien', 'mien phi'],
          response:
            'Đánh trúng tâm lý thích khoe khoang của lão Tôn Béo, bạn nhẹ nhàng biến gã chủ nợ khó tính thành “cò quảng cáo” nhiệt tình nhất con phố Đông.',
          targetNodeId: 'ch3_first_customers',
          effects: { fame: 10, bonds: 10 },
        },
        {
          keywords: ['khe uoc', 'hop dong', 'ly truong', 'giay trang muc den'],
          response:
            'Bản khế ước chặt chẽ có dấu điểm chỉ của lý trưởng khiến lão Tôn Béo không thể bắt chẹt được nửa phân, giúp bạn khóa chặt chi phí mặt bằng cho chặng đường dài.',
          targetNodeId: 'ch3_street_hype',
          effects: { capital: 12, fame: 6 },
        },
        {
          keywords: ['chui', 'mang', 'dap ban', 'khong tra', 'cai nhau'],
          response:
            'Trận cãi vã ầm ĩ khiến lão Tôn tím mặt rút sạch hai bộ bàn ghế cũ đem đi trừ lãi, còn cả khu phố xì xào chê bạn ngang ngược không biết điều.',
          targetNodeId: 'ch3_street_hype',
          effects: { capital: -16, fame: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_first_customers',
      defaultCustomReaction:
        'Giữ vững phong thái điềm tĩnh của người làm ăn, bạn chốt xong thỏa thuận năm ngày với lão Tôn Béo và lập tức bắt tay vào chuẩn bị ngày khai trương.',
    },

    ch2_black_debt: {
      id: 'ch2_black_debt',
      chapter: 2,
      chapterTitle: 'Cái giá của hai mươi lượng bạc nóng',
      location: 'Sạp Hạ Ký · Đêm đầu tiên sau khi vay nợ',
      paragraphs: [
        'Mùi sơn đỏ còn chưa kịp khô trên tấm biển gỗ mới treo trước cửa sạp, bạn đã thấm thía thế nào là “vay nóng cổ đại”. Hai mươi lượng bạc cầm từ hiệu cầm đồ Hắc Hổ vừa mới trả bốn lượng cho lão Tôn Béo và thuê thợ quét vôi sơn cửa hết chín lượng, thì ngay tối hôm đó, hai tên đầu trọc xăm hình hổ đen đã vác ghế ngồi chễm chệ ngay bậc thềm sạp của bạn gặm hạt dưa.',
        'Tên cầm đầu mặt có vết sẹo dài vắt ngang lông mày cười khẩy, rút tờ khế ước in dấu tay đỏ chót ra phẩy phẩy: “Hạ cô nương đúng là sảng khoái! Quy củ nhà Hắc Hổ là ‘cắt lãi đầu kỳ’ — cứ ba ngày thu một lần lãi ba lượng bạc. Hôm nay là ngày đầu, ta tới nhắc nhẹ cô nương chuẩn bị sẵn bạc vụn, kẻo ngày kia anh em lại phải mượn tạm mấy cái bàn mới sơn này về chẻ củi!”',
        'Sống lưng bạn lạnh toát. Mức lãi suất cắt cổ này còn khủng khiếp hơn mọi loại tín dụng đen thời hiện đại! Tiền sửa mặt tiền đã trôi theo lớp sơn đỏ, trong tay bạn lúc này chỉ còn vỏn vẹn bảy lượng bạc để mua nguyên liệu và xoay vòng — nếu hai ngày nữa không tạo ra dòng tiền mặt cực nhanh để trả dứt nợ gốc lẫn lãi, hiệu cầm đồ Hắc Hổ sẽ nghiền nát cả căn sạp trước khi bạn kịp nổi tiếng.',
        'Đúng lúc bọn đòi nợ vừa khệnh khạng rời đi, một cậu bé gầy gò mặc áo vá ôm bọc lá tre rụt rè thò đầu vào cửa. Đó là A Mạch, tiểu nhị chạy vặt khu chợ Đông. Cậu bé hạ thấp giọng: “Tỷ ơi, tỷ lỡ dính vào bọn Hắc Hổ rồi à? Đám đó chuyên ăn thông với mấy tên cai chợ! Tỷ muốn thoát nợ sớm chỉ có cách bán món gì thật rẻ mà bán chạy như tôm tươi ngay từ sáng mai thôi!”',
        'Nhìn căn sạp sơn mới sạch sẽ nhưng hòm tiền mỏng tanh, bạn hít sâu một hơi. Sai lầm đầu tiên đã trả giá đắt bằng cả núi bạc vốn — từ giờ phút này trở đi, bạn không được phép lãng phí thêm dù chỉ một đồng văn.',
      ],
      briefParagraphs: [
        'Vừa sơn sửa xong mặt tiền bằng tiền vay nóng, đám đòi nợ hiệu cầm đồ Hắc Hổ đã kéo tới bậc thềm nhắc khéo luật “ba ngày cắt ba lượng lãi”. Ngân quỹ trong tay bạn lập tức teo tóp thảm hại.',
        'Cậu bé chạy vặt A Mạch ghé qua cảnh báo rằng chỉ có tạo ra dòng tiền mặt thật nhanh ngay từ ngày mai mới cứu được căn sạp khỏi nanh vuốt bọn giang hồ.',
      ],
      choices: [
        {
          id: 'q2b_lean_pivot',
          text: 'Cắt sạch mọi chi phí trang trí thừa thãi, nhờ A Mạch dẫn đi mua nguyên liệu tận gốc từ chợ đầu mối lúc canh năm để dồn lực nấu mẻ trà sữa trân châu giá bình dân xoay vòng vốn ngay sáng mai',
          nextNodeId: 'ch3_debt_rescue',
          highlight: true,
          effects: { capital: 12, bonds: 10 },
        },
        {
          id: 'q2b_presale_coupons',
          text: 'Thức trắng đêm nấu mẻ dùng thử thơm nức rồi phát phiếu “Đặt trước năm ly tặng một ly” cho các tiểu thư và thương hộ quanh phố Đông để gom tiền mặt trả nợ gốc sớm',
          nextNodeId: 'ch3_debt_rescue',
          effects: { capital: 10, fame: 10 },
        },
        {
          id: 'q2b_double_down',
          text: 'Đâm lao phải theo lao — cầm cố nốt chiếc vòng bạc kỷ vật duy nhất của nguyên chủ để thuê đoàn múa lân đánh trống khua chiêng khai trương thật rầm rộ lấy tiếng',
          nextNodeId: 'ch3_debt_rescue',
          isPenaltyTrap: true,
          effects: { capital: -20, bonds: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['a mach', 'cho dau moi', 'tiet kiem', 'gia goc', 'xoay von'],
          response:
            'Bạn lập tức thức tỉnh khỏi cơn háo thắng, theo chân A Mạch ra chợ đầu mối từ tờ mờ sáng mua được mẻ trà sữa nguyên liệu tươi ngon với giá rẻ gần một nửa.',
          targetNodeId: 'ch3_debt_rescue',
          effects: { capital: 12, bonds: 10 },
        },
        {
          keywords: ['phieu', 'dat truoc', 'tien mat', 'thu truoc'],
          response:
            'Chiêu bán phiếu trả trước kiểu hiện đại khiến mấy vị thương hộ phố Đông vừa lạ vừa thích thú, nhanh chóng giúp bạn gom lại được khoản tiền mặt cứu nguy.',
          targetNodeId: 'ch3_debt_rescue',
          effects: { capital: 10, fame: 10 },
        },
        {
          keywords: ['mua lan', 'cam co', 'vong bac', 'ram ro'],
          response:
            'Tiếng trống múa lân ồn ã kéo người tới xem nhưng túi bạc của bạn chạm đáy thê thảm — bọn Hắc Hổ đứng ngoài ngõ chỉ việc cười thầm chờ ngày siết sạp.',
          targetNodeId: 'ch3_debt_rescue',
          effects: { capital: -20, bonds: -12 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_debt_rescue',
      defaultCustomReaction:
        'Bạn nghiến răng thu gọn mọi kế hoạch phô trương, quyết tâm dồn hết sức vào chất lượng ly trà sữa đầu tiên để giành lại quyền sống cho Hạ Ký.',
    },

    // =========================================================================
    // CHƯƠNG 3 — CÚ NỔ KHAI TRƯƠNG PHỐ ĐÔNG
    // =========================================================================
    ch3_first_customers: {
      id: 'ch3_first_customers',
      chapter: 3,
      chapterTitle: 'Tiếng thơm lan qua ba con hẻm',
      location: 'Sạp Trà Sữa Hạ Ký · Đầu phố Đông sáng sớm',
      paragraphs: [
        'Sương sớm kinh thành còn chưa tan hết, tấm biển gỗ mộc viết bốn chữ mềm mại **“Hạ Ký Trà Sữa”** đã được treo ngay ngắn dưới mái hiên. Trước quầy tre sạch bóng, hai nồi đất lớn đang giữ ấm: một nồi hồng trà sữa nướng màu nâu cánh gián tỏa khói mỏng, nồi kia đầy ắp những viên trân châu đường đen óng ánh như ngọc huyền. A Mạch mặc chiếc tạp dề vải xanh bạn mới khâu vội, đứng cầm quạt nan phe phẩy cho mùi đường mật bay thẳng ra giữa đường cái.',
        'Lúc đầu, người đi chợ qua lại chỉ liếc mắt tò mò: “Trà gì mà đục ngầu như nước gạo thế kia? Lại còn thả mấy viên tròn đen sì giống hoàn thuốc bắc thế?” Một bà thím bán lụa kéo tay cô con gái định bước nhanh qua, nhưng mùi thơm béo ngậy quyện hương lá trà rang lại níu chân hai mẹ con lại không sao rời nổi.',
        'Mấy bà hàng xóm hôm qua được nếm thử liền xúm lại làm nhân chứng sống, cười nói rôm rả: “Cô nương đừng sợ! Thứ hạt đen kia nhai dẻo sần sật, ngọt lịm mùi mật mía, uống cùng trà sữa ấm béo mà chẳng hề ngấy đâu! Hôm qua tôi uống một chén mà tối ngủ còn nằm mơ thấy hương đường!” Nghe vậy, cô tiểu thư con nhà buôn lụa mạnh dạn đặt hai mươi lăm đồng văn mua ly đầu tiên.',
        'Khoảnh khắc nàng hút thử một ngụm qua ống trúc rỗng, đôi mắt hạnh lập tức cong thành vầng trăng khuyết: “Ôi trời ơi! Ngon quá đi mất! Mẹ ơi, cái hạt đen này vừa dai vừa ấm, quyện với trà thơm chịu không nổi!” Tiếng reo trong trẻo ấy như mồi lửa châm vào thùng thuốc nổ — chỉ trong nửa canh giờ, hơn ba mươi người đi chợ, tiểu thư đi chùa sớm lẫn mấy gã thư sinh vác tráp sách đã vây kín trước cửa sạp.',
        'Khách kéo tới đông nghịt khiến A Mạch khuấy trà không kịp thở, đồng tiền đồng rơi *lẻng xẻng* vào hòm gỗ nghe vui tai lạ thường. Giữa cơn hưng phấn ấy, trước mắt bạn hiện ra ba cách điều hành dòng khách đang sôi sục — chọn khéo sẽ biến cơn tò mò nhất thời thành lượng khách ruột trung thành, còn tham lam quá đà sẽ tự tay dội gáo nước lạnh vào danh tiếng mới chớm.',
      ],
      briefParagraphs: [
        'Ngày đầu khai trương, hương đường đen thơm lừng cùng lời truyền miệng của hàng xóm giúp sạp “Hạ Ký Trà Sữa” nhanh chóng kéo hơn ba mươi thực khách vây kín trước cửa.',
        'Tiếng khen ngợi vang rộn cả góc phố Đông — đây là thời điểm vàng để bạn quyết định chiến lược giá bán và trải nghiệm khách hàng cho cú hích đầu tiên.',
      ],
      choices: [
        {
          id: 'q3f_loyalty_card',
          text: 'Ra mắt chiêu “Thẻ Tre Tích Điểm” độc đáo: mỗi ly trà được đóng một dấu mộc hình lá trà, đủ năm dấu đổi miễn phí một ly, kèm nửa chén dùng thử cho khách mới ghé',
          nextNodeId: 'ch4_co_minh_hien',
          highlight: true,
          effects: { fame: 14, bonds: 10 },
        },
        {
          id: 'q3f_custom_sugar',
          text: 'Tiên phong hỏi từng khách mức độ ngọt “Ít đường – Vừa miệng – Đậm mật” và định lượng chuẩn từng thìa trân châu để tốc độ ra ly nhanh gấp đôi mà không hao vốn',
          nextNodeId: 'ch4_nobles_queue',
          effects: { capital: 12, fame: 8 },
        },
        {
          id: 'q3f_price_gouge',
          text: 'Thấy khách đang lên cơn thèm liền chớp thời cơ tăng vọt giá bán gấp ba lần lên bảy mươi lăm văn một ly để tranh thủ vét sạch bạc trong một buổi sáng',
          nextNodeId: 'ch4_nobles_queue',
          isPenaltyTrap: true,
          effects: { fame: -20, bonds: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['the tre', 'tich diem', 'dung thu', 'mien phi', 'tang'],
          response:
            'Những chiếc thẻ tre đóng dấu lá trà đỏ tươi khiến các cô nương phố Đông mê mẩn cất kỹ trong túi thơm như báu vật, hứa hẹn ngày mai sẽ kéo cả hội tỷ muội quay lại.',
          targetNodeId: 'ch4_co_minh_hien',
          effects: { fame: 14, bonds: 10 },
        },
        {
          keywords: ['it duong', 'muc duong', 'dinh luong', 'chuan hoa'],
          response:
            'Cách phục vụ tinh tế cho phép khách tự chọn độ ngọt làm ngay cả những vị thư sinh khó tính nhất cũng phải gật gù thán phục sự chu đáo chưa từng có của Hạ chưởng quỹ.',
          targetNodeId: 'ch4_nobles_queue',
          effects: { capital: 12, fame: 8 },
        },
        {
          keywords: ['tang gia', 'vet bac', 'dat gap ba'],
          response:
            'Vừa thấy bạn đổi bảng giá gấp ba ngay trước mũi, hơn nửa hàng khách lập tức phẫn nộ bỏ đi, vừa đi vừa rêu rao Hạ Ký là tiệm chém đẹp giữa ban ngày.',
          targetNodeId: 'ch4_nobles_queue',
          effects: { fame: -20, bonds: -14 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_co_minh_hien',
      defaultCustomReaction:
        'Bạn giữ nụ cười tươi rói, nhịp nhàng điều phối từng ly trà sữa nóng hổi trao tận tay khách, khiến góc phố Đông chưa bao giờ náo nhiệt đến thế.',
    },

    ch3_street_hype: {
      id: 'ch3_street_hype',
      chapter: 3,
      chapterTitle: 'Chiêu bài “Ngọc Trai Đen trong ống trúc xanh”',
      location: 'Ngã tư chợ Đông · Giờ Ngọ nắng rực',
      paragraphs: [
        'Chiếc cốc làm từ ống tre tươi cạo sạch vỏ ngoài, đậy nắp lá sen buộc lạt đỏ và cắm xiên một chiếc ống hút trúc vát nhọn quả nhiên trở thành hiện tượng ngay khi xuất hiện trên phố Đông! Người kinh thành từ xưa đến nay uống trà đều phải ngồi chễm chệ trong trà lâu, nâng chén sứ khẽ khàng; nào ai ngờ nay lại có thể vừa thong dong dạo chợ, vừa cầm ống tre xanh ngát thơm mùi nứa non hút từng ngụm trà sữa kèm những viên “ngọc trai đen” dẻo mịn!',
        '“Khoan đã, cô nương cầm thứ ống xanh gì mà thơm thế kia?” Một nhóm nha hoàn mặc áo lụa hồng của phủ Thượng thư đi ngang qua liền túm lấy cô tiểu thư vừa mua ly trà ở Hạ Ký hỏi dồn dập. Chẳng cần bạn tốn hơi quảng cáo, chính hình ảnh chiếc cốc tre lạ mắt đi tới đâu cũng tạo thành một tấm biển quảng cáo di động chạy khắp chợ Đông.',
        'Đến gần giờ Ngọ, tiếng rao hàng và tiếng cười nói đã tràn sang tận dãy tiệm tơ lụa đối diện. Hai gã tiểu nhị của **Thẩm Ký Trà Lầu** — chi nhánh nhỏ thuộc Hội Quán Trà Lầu nằm cách đó hai con phố — đứng khoanh tay dưới gốc hòe nhìn sang với ánh mắt đầy vẻ khinh khỉnh lẫn dò xét. Một gã nhếch mép: “Trò mèo cho đám đàn bà con nít uống cho vui thôi, được ba bữa là chán ngấy!”',
        'Trong bếp, sữa bò tươi buổi sáng đã vơi gần hết thùng gỗ. A Mạch hớt hải chạy vào báo: ngoài cửa vẫn còn hơn hai mươi người đang xếp hàng, nhưng người giao sữa quen từ ngoại ô phải chiều muộn mới vào thành đợt hai. Đúng lúc ấy, một gã lái buôn vãng lai đẩy chiếc xe cút kít đi qua ngõ sau, hạ giọng rỉ tai bạn: “Cô chủ cần sữa gấp hả? Ta có hai vò sữa bò vắt từ chiều qua đây, để hơi lâu tí nhưng giá rẻ bằng một phần ba, nấu kỹ với trà là chẳng ai nhận ra đâu!”',
        'Ánh nắng giữa trưa chiếu xuống khoảng sân nhỏ đầy hơi nóng. Bạn đứng giữa ba lựa chọn: khuếch đại cơn sốt truyền thông bằng marketing cổ trang, tối ưu công thức với nguồn nguyên liệu sạch còn lại, hay liều lĩnh ôm lô sữa rẻ tiền kia để khỏi bỏ lỡ đám đông ngoài cửa.',
      ],
      briefParagraphs: [
        'Chiếc cốc ống tre tươi nắp lá sen kèm ống hút trúc trở thành biểu tượng gây sốt khắp ngã tư chợ Đông, thu hút cả nha hoàn các phủ lớn lẫn ánh mắt dò xét từ người của Hội Quán Trà Lầu.',
        'Đúng lúc khách xếp hàng dài nhất thì thùng sữa tươi buổi sáng sắp cạn, và một gã lái buôn vãng lai lẻn tới mời chào hai vò sữa để qua đêm với giá rẻ mạt.',
      ],
      choices: [
        {
          id: 'q3s_kids_rhyme',
          text: 'Đuổi thẳng gã lái buôn sữa cũ, treo bảng “Hết mẻ sáng – Hẹn giờ Thân mở mẻ chiều” để tạo độ khan hiếm, đồng thời nhờ nhóm trẻ con chợ Đông gõ phách hát đồng dao về “Trà Sữa Ống Tre”',
          nextNodeId: 'ch4_co_minh_hien',
          highlight: true,
          effects: { fame: 14, bonds: 10 },
        },
        {
          id: 'q3s_tea_blend',
          text: 'Từ chối sữa cũ, lập tức tận dụng nồi đường đen và hồng trà thơm pha món “Hồng Trà Mật Nâu Trân Châu” không cần sữa bán giá mười lăm văn cho khách đỡ mất công chờ',
          nextNodeId: 'ch4_nobles_queue',
          effects: { capital: 14, fame: 8 },
        },
        {
          id: 'q3s_sour_milk',
          text: 'Tiếc đứt ruột đám khách ngoài cửa, bấm bụng mua rẻ hai vò sữa để qua đêm của gã lái buôn rồi đun thật sôi, đổ thêm nhiều đường để bán tiếp buổi trưa',
          nextNodeId: 'ch4_nobles_queue',
          isPenaltyTrap: true,
          effects: { fame: -20, bonds: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['dong dao', 'tre con', 'khan hiem', 'hen chieu', 'duoi'],
          response:
            'Câu đồng dao vui tai vang khắp chợ Đông cùng tấm bảng “Hết hàng mẻ sáng” càng kích thích trí tò mò — mới đầu giờ Thân, hàng người chờ trước Hạ Ký đã dài gấp đôi buổi sáng!',
          targetNodeId: 'ch4_co_minh_hien',
          effects: { fame: 14, bonds: 10 },
        },
        {
          keywords: ['hong tra', 'khong sua', 'tra duong den', 'doi mon'],
          response:
            'Món Hồng Trà Mật Nâu Trân Châu thanh mát không sữa bất ngờ bán chạy như gió giữa trưa nắng, giúp bạn vừa giữ chữ Tín vừa thu thêm cả túi bạc vụn.',
          targetNodeId: 'ch4_nobles_queue',
          effects: { capital: 14, fame: 8 },
        },
        {
          keywords: ['mua sua re', 'qua dem', 'nau ky', 'ban tiep'],
          response:
            'Vị chua lợ ẩn sau lớp đường ngọt lập tức bị hai vị khách tinh miệng phát hiện, chưa tới chiều đã có ba người chạy tới mắng vốn khiến cả dãy phố xôn xao.',
          targetNodeId: 'ch4_nobles_queue',
          effects: { fame: -20, bonds: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_co_minh_hien',
      defaultCustomReaction:
        'Bạn kiên quyết giữ nguyên tắc vệ sinh thực phẩm lên hàng đầu, thà bán ít hơn một chút còn hơn đánh đổi danh tiếng vừa gây dựng.',
    },

    ch3_debt_rescue: {
      id: 'ch3_debt_rescue',
      chapter: 3,
      chapterTitle: 'Cuộc đua xoay bạc trước giờ thu lãi',
      location: 'Sạp Hạ Ký · Trưa ngày thứ ba',
      paragraphs: [
        'Bầu không khí trước căn sạp sơn đỏ vừa náo nhiệt vừa căng như dây đàn. Nhờ hương trà sữa đường đen ngọt ấm hiếm có, từ sáng sớm đến quá trưa bạn đã bán sạch gần một trăm năm mươi ly, thu về những xâu tiền đồng nặng trĩu tay. Mồ hôi lấm tấm trên trán, A Mạch vừa lau bàn vừa đếm tiền giúp bạn mà mắt sáng long lanh: “Tỷ ơi! Chỗ này cộng lại gần sáu lượng bạc rồi! Đủ trả tiền lãi kỳ đầu mà còn dư hẳn một nửa vốn quay vòng!”',
        'Thế nhưng đúng lúc bạn vừa buộc xong xâu tiền cuối cùng, hai tên đầu trọc của hiệu cầm đồ Hắc Hổ lại dẫn thêm ba gã vai u thịt bắp nghênh ngang bước vào, cố tình chặn kín lối đi khiến mấy vị tiểu thư đang định mua trà sợ hãi lùi dạt ra hai bên. Tên mặt sẹo nhếch mép gõ con dao găm còn nguyên vỏ xuống quầy gỗ: “Bán đắt hàng ghê nhỉ Hạ cô nương! Thấy cô làm ăn phát đạt, chưởng quỹ Hắc Hổ bảo đổi ý rồi — kỳ này thu lãi năm lượng, không thì tụi ta ngồi đây uống trà miễn phí từ sáng tới tối!”',
        'Rõ ràng bọn chúng thấy căn sạp có triển vọng nên cố tình giở trò côn đồ để ép bạn không bao giờ trả nổi nợ gốc, từ đó nuốt trọn cả cửa hàng lẫn công thức! Mấy người dân phố Đông đứng ngoài nhìn vào đều bất bình nhưng chẳng ai dám lên tiếng đụng vào đám giang hồ có chống lưng.',
        'Trong hòm gỗ lúc này có đủ bạc để trả đúng số lãi ba lượng theo khế ước, còn nếu nhượng bộ nộp năm lượng thì tuần sau chúng sẽ đòi lên mười lượng. Ngay phía cuối con phố, bạn thoáng thấy bóng dáng một đoàn hộ vệ mặc thường phục đi theo một vị công tử trẻ cầm quạt xếp ngọc bội sáng loáng đang thong thả dạo bước ngang qua — khí chất kẻ kia tuyệt đối chẳng phải thương nhân tầm thường.',
        'Bạn nắm chặt chiếc muôi đồng trong tay, đầu óc xoay chuyển như chong chóng. Đối đầu với đám giang hồ giữa ban ngày đòi hỏi vừa có bản lĩnh vừa phải khéo léo mượn thế, tuyệt đối không thể hành xử liều lĩnh.',
      ],
      briefParagraphs: [
        'Bán đắt hàng ngay ngày đầu giúp bạn kiếm gần sáu lượng bạc, nhưng bọn đòi nợ hiệu cầm đồ Hắc Hổ lập tức kéo tới chặn cửa đòi tăng lãi vô cớ lên năm lượng để ép bạn sập tiệm.',
        'Giữa lúc khách hàng hoảng sợ tản ra, bạn thoáng thấy một vị công tử khí chất bất phàm cùng đoàn hộ vệ thường phục đang đi ngang cuối phố Đông.',
      ],
      choices: [
        {
          id: 'q3d_public_contract',
          text: 'Cầm ngay bản sao khế ước bước ra trước bậc thềm đọc lớn cho cả phố nghe, chỉ trả đúng ba lượng lãi như giấy trắng mực đen và khéo léo mời vị công tử đi ngang cùng dân phố làm chứng',
          nextNodeId: 'ch4_co_minh_hien',
          highlight: true,
          effects: { capital: 12, fame: 12, bonds: 6 },
        },
        {
          id: 'q3d_outsmart_thugs',
          text: 'Giữ vẻ mặt điềm nhiên pha luôn năm ly trà sữa thơm nhất mời cả đám, đồng thời sai A Mạch kín đáo chạy lên nha môn phố Đông mời viên tuần bộ từng mua trà sáng nay tới uống miễn phí',
          nextNodeId: 'ch4_nobles_queue',
          effects: { capital: 10, fame: 10 },
        },
        {
          id: 'q3d_fight_thugs',
          text: 'Tức tối hất thẳng gáo nước trà nóng về phía tên mặt sẹo rồi vớ cây đòn gánh xông ra đuổi đánh bọn Hắc Hổ ngay trước mặt bao nhiêu khách hàng',
          nextNodeId: 'ch4_nobles_queue',
          isPenaltyTrap: true,
          effects: { capital: -18, fame: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['khe uoc', 'doc lon', 'lam chung', 'cong tu', 'ba luong'],
          response:
            'Giọng nói đanh thép của bạn thu hút cả phố Đông lẫn vị công tử cầm quạt xếp dừng chân — chỉ một cái phẩy quạt nhẹ của hắn đã khiến tên mặt sẹo tái mặt cầm đúng ba lượng rút lui không dám hé răng.',
          targetNodeId: 'ch4_co_minh_hien',
          effects: { capital: 12, fame: 12, bonds: 6 },
        },
        {
          keywords: ['nha mon', 'tuan bo', 'a mach', 'quan', 'keo dai'],
          response:
            'Trong lúc đám côn đồ còn đang ngớ người vì ly trà sữa ngon bất ngờ, tiếng bước chân viên tuần bộ phố Đông vang tới khiến chúng vội vàng ôm ba lượng lãi chuồn thẳng.',
          targetNodeId: 'ch4_nobles_queue',
          effects: { capital: 10, fame: 10 },
        },
        {
          keywords: ['hat nuoc', 'danh', 'don ganh', 'xo xat'],
          response:
            'Cuộc ẩu đả nổ ra làm vỡ tan hai nồi đất và lật nhào cả quầy gỗ — dù bọn côn đồ bỏ chạy nhưng bạn mất trắng buổi bán hàng lẫn niềm tin của khách phố Đông.',
          targetNodeId: 'ch4_nobles_queue',
          effects: { capital: -18, fame: -18 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_co_minh_hien',
      defaultCustomReaction:
        'Bạn giữ chặt bản lĩnh của một người kinh doanh hiện đại, không để đám côn đồ dễ dàng dọa nạt hay cướp công sức của mình.',
    },

    // =========================================================================
    // CHƯƠNG 4 — CUỘC GẶP ĐỊNH MỆNH VỚI CÔNG TỬ CỐ MINH HIÊN
    // =========================================================================
    ch4_co_minh_hien: {
      id: 'ch4_co_minh_hien',
      chapter: 4,
      chapterTitle: 'Vị công tử áo gấm cầm quạt xếp',
      location: 'Sạp Trà Sữa Hạ Ký · Hoàng hôn nắng nhạt',
      paragraphs: [
        'Hoàng hôn buông lớp nắng màu mật ong xuống mái ngói phố Đông, cũng là lúc lượt khách cuối cùng trong ngày vừa rời đi. Bạn đang xoay người lau lại chiếc quầy tre thì tiếng quạt xếp mở ra *xoạch* một tiếng thanh thúy ngay trước mặt. Ngẩng đầu lên, bạn chạm phải một đôi mắt phượng hơi xếch đầy vẻ biếng nhác nhưng ẩn sau đó lại là tia sáng sắc bén đến lạ thường.',
        'Đứng trước sạp là một chàng thanh niên chừng hai mươi tư tuổi, khoác trường bào lụa tơ tằm màu xanh trúc thêu vân mây tinh xảo, bên hông treo miếng ngọc bội bạch ngọc chạm khắc hình kỳ lân — thứ đồ mà dù chẳng rành cổ ngoạn, bạn vẫn liếc mắt biết ngay trị giá hơn cả trăm căn sạp phố Đông cộng lại. Hắn nghiêng đầu nhìn tấm biển gỗ “Hạ Ký Trà Sữa”, khóe môi nhếch lên nụ cười nửa đùa nửa thật: “Nghe đồn cả phố Đông hôm nay phát cuồng vì thứ nước màu đất trộn hạt tròn đen của cô chủ họ Hạ. Bản công tử lặn lội từ phố Tây sang đây, chẳng hay còn sót lại một ly nào cho kẻ rảnh rỗi này nếm thử không?”',
        'A Mạch đứng sau quầy khẽ kéo áo bạn, thì thầm gấp gáp: “Tỷ ơi, người này hình như là Cố công tử — nổi tiếng ăn chơi khắp kinh thành, nghe đâu mỗi bữa trà ở Vạn Hương Lầu tiêu cả chục lượng bạc nhưng cực kỳ khó tính đấy!” Bạn nhìn ra ngoài ngõ: hai gã thị vệ mặc áo vải thô đứng cách đó chục bước nhưng dáng đứng thẳng tắp như tùng bách, đích thị là hạng cao thủ ẩn mình.',
        'Cố Minh Hiên thong thả đặt một thỏi bạc năm lượng trắng lóa xuống mặt quầy tre, cười cợt nhả: “Uống mà không ngon như lời đồn, ta đập bỏ tấm biển gỗ này làm củi nướng gà. Còn nếu thực sự có bản lĩnh làm bản công tử sáng mắt... thỏi bạc này chẳng cần thối lại.”',
        'Ánh mắt hắn vừa trêu chọc vừa mang ý thử thách rõ rệt. Trong gian bếp phía sau, ngoài nồi hồng trà sữa trân châu đường đen còn ấm, bạn vừa tình cờ đánh thử thành công một bát **kem sữa muối biển** bông mịn bằng chiếc phới tre tự chế — vũ khí bí mật bạn vốn định để dành cho thực đơn tháng sau!',
      ],
      briefParagraphs: [
        'Cuối ngày bán hàng, vị công tử ăn chơi khét tiếng khó tính Cố Minh Hiên khoác áo gấm xanh trúc ghé tới, đặt hẳn thỏi bạc năm lượng xuống quầy thách thức: uống ngon thì thưởng, dở thì đập biển!',
        'Nhìn miếng ngọc bội kỳ lân quý giá bên hông hắn và bát kem sữa muối biển bạn vừa đánh thử thành công trong bếp, bạn biết đây là cơ hội ngàn vàng để đưa Hạ Ký bước vào giới thượng lưu kinh thành.',
      ],
      choices: [
        {
          id: 'q4m_cheese_foam',
          text: 'Không nịnh bợ cũng chẳng e sợ, mỉm cười pha ngay ly “Trà Ô Long Kem Muối Biển” có lớp bọt sữa mặn béo mịn phủ trên mặt, mời hắn uống không dùng ống hút để cảm trọn hai tầng hương vị',
          nextNodeId: 'ch5_east_street_boom',
          highlight: true,
          effects: { bonds: 14, fame: 10 },
        },
        {
          id: 'q4m_vip_order',
          text: 'Pha ly trà sữa trân châu đường đen chuẩn mực nhất, rồi khéo léo trả lại bốn lượng chín tiền lẻ kèm lời mời hắn làm “Khách Quý Số Một” đặt trước hai mươi ly cho buổi tiệc phủ công tử',
          nextNodeId: 'ch5_east_street_boom',
          effects: { capital: 14, bonds: 10 },
        },
        {
          id: 'q4m_chase_away',
          text: 'Ghét thái độ ngạo mạn dọa đập biển của gã công tử bột, đẩy mạnh thỏi bạc trả lại rồi lớn tiếng đuổi thẳng hắn ra khỏi sạp trước mặt mấy vị tiểu thư còn nán lại cuối phố',
          nextNodeId: 'ch5_east_street_boom',
          isPenaltyTrap: true,
          effects: { bonds: -18, fame: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['kem', 'muoi bien', 'o long', 'bot sua', 'dac biet'],
          response:
            'Khoảnh khắc lớp kem muối biển mịn mặn hòa cùng trà Ô Long thanh chát chạm lên môi, nụ cười cợt nhả của Cố Minh Hiên hoàn toàn biến mất — thay vào đó là ánh mắt kinh ngạc rực sáng như vừa tìm thấy báu vật.',
          targetNodeId: 'ch5_east_street_boom',
          effects: { bonds: 14, fame: 10 },
        },
        {
          keywords: ['tra lai bac', 'dat truoc', 'khach quy', 'vip', 'hai muoi ly'],
          response:
            'Thấy một cô chủ nhỏ không hề hoa mắt trước thỏi bạc năm lượng mà còn tỉnh táo chốt đơn tiệc hai mươi ly ngay lập tức, Cố Minh Hiên bật cười khoái chí gật đầu cái rụp.',
          targetNodeId: 'ch5_east_street_boom',
          effects: { capital: 14, bonds: 10 },
        },
        {
          keywords: ['duoi', 'khong ban', 'day bac', 'mang'],
          response:
            'Cố Minh Hiên nhướn mày khép quạt quay đi không nói thêm lời nào, còn đám tiểu thư cuối phố thì thì thầm bảo bạn gan to bằng trời dám đắc tội cả công tử phủ Trấn Quốc Công.',
          targetNodeId: 'ch5_east_street_boom',
          effects: { bonds: -18, fame: -14 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_east_street_boom',
      defaultCustomReaction:
        'Sự tự tin và hương vị có một không hai của ly trà sữa khiến vị công tử áo gấm dừng bước lâu hơn dự định, mở ra một mối nhân duyên đầy bất ngờ.',
    },

    ch4_nobles_queue: {
      id: 'ch4_nobles_queue',
      chapter: 4,
      chapterTitle: 'Cuộc đụng độ giữa hàng nha hoàn quyền quý',
      location: 'Đầu phố Đông · Xế chiều tấp nập',
      paragraphs: [
        'Mới sang ngày thứ tư mở bán, con ngõ nhỏ vốn yên ắng của phố Đông đã biến thành nơi tụ hội của hàng loạt nha hoàn, tiểu đồng mặc áo lụa đủ màu sắc từ các phủ đại quan. Ai nấy đều cầm khay gỗ và túi bạc, nhao nhao đòi mua năm ly, mười ly “trà sữa hạt ngọc đen” mang về cho tiểu thư nhà mình thưởng thức lúc xế chiều.',
        'Đúng lúc hàng người đang xếp nối đuôi nhau ngay ngắn, một tên quản sự mặc áo gấm nâu của **Thẩm Ký Trà Lầu** dẫn hai gã tay chân chen ngang thẳng lên đầu hàng, hất văng chiếc thẻ tre trong tay một nha hoàn phủ Hàn Lâm. Gã hừ lạnh lớn tiếng: “Hạ cô nương bán thứ trà sữa pha tạp không ra thể thống trà đạo này, đã xin phép Hội Quán Trà Lầu kinh thành chưa? Nhìn xem, làm tắc nghẽn cả đường phố thế này, cẩn thận quan tuần tra tới hốt sạch nồi niêu!”',
        'Không khí trước sạp lập tức đông cứng lại. Mấy cô nha hoàn e ngại thế lực Hội Trà Lầu liền lùi lại nửa bước. Đúng lúc bạn định bước ra đáp trả, một giọng cười lười biếng mà vang rõ như ngọc rơi trên đĩa bạc bỗng cất lên từ phía chiếc kiệu hoa màu xanh trúc vừa hạ màn bên kia đường: “Ồ? Từ bao giờ Hội Quán Trà Lầu kiêm luôn chức phủ doãn Kinh Triệu đi quản cả chuyện người dân xếp hàng mua trà thế kia?”',
        'Rèm kiệu vén lên, một chàng công tử tuấn tú phi phàm khoác áo gấm thêu vân trúc thong thả bước ra, tay phe phẩy chiếc quạt xếp vẽ cành mai. Tên quản sự Thẩm Ký vừa nhìn thấy khuôn mặt ấy liền biến sắc, vội vàng chắp tay cúi rạp: “Thì ra là Cố Thế tử đại giá quang lâm... tiểu nhân không dám lộng ngôn!” Nói rồi gã lấm lét liếc bạn một cái đầy hằn học trước khi dẫn đám tay chân chuồn thẳng.',
        'Cố Minh Hiên bước tới trước quầy tre của bạn, đôi mắt phượng nheo lại nhìn nồi trân châu óng ánh rồi ghé sát giọng đầy hứng thú: “Bản công tử vừa giúp cô chủ giải vây một màn khá đẹp đấy. Nào, cô định lấy thứ gì đặc sắc nhất trong sạp này để tạ ơn ta đây?”',
      ],
      briefParagraphs: [
        'Hàng nha hoàn các phủ lớn xếp dài trước sạp Hạ Ký bị quản sự Hội Quán Trà Lầu kéo tới gây sự dọa dẫm, nhưng bất ngờ được Cố Minh Hiên — vị công tử phủ Trấn Quốc Công — nhẹ nhàng một câu đuổi khéo.',
        'Cố Minh Hiên ghé tới quầy tre, nheo mắt đòi bạn mang ra món đặc sắc nhất để “tạ ơn giải vây” trước sự chứng kiến của hàng chục tiểu thư, nha hoàn quyền quý.',
      ],
      choices: [
        {
          id: 'q4n_secret_menu',
          text: 'Mỉm cười cúi chào cảm tạ rồi tự tay pha món bí mật “Ô Long Kem Muối Biển Trân Châu Nóng” mời hắn trước mắt cả phố, nhân tiện quảng bá luôn dòng trà cao cấp sắp ra mắt',
          nextNodeId: 'ch5_east_street_boom',
          highlight: true,
          effects: { fame: 12, bonds: 12 },
        },
        {
          id: 'q4n_business_pitch',
          text: 'Dâng ly trà sữa ngon nhất kèm một hộp bánh đường nâu tặng kèm, đồng thời đề nghị hợp tác cung cấp trà chiều độc quyền cho các buổi tụ họp của giới công tử bạn hắn',
          nextNodeId: 'ch5_east_street_boom',
          effects: { capital: 14, bonds: 8 },
        },
        {
          id: 'q4n_cold_shoulder',
          text: 'Sợ mang ơn quý tộc rồi bị kiểm soát, bạn lạnh nhạt đáp mình không nhờ hắn xen vào và thu tiền ly trà của hắn đắt gấp đôi người thường để tỏ rõ ranh giới',
          nextNodeId: 'ch5_east_street_boom',
          isPenaltyTrap: true,
          effects: { bonds: -18, fame: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['kem', 'muoi bien', 'cam ta', 'dac biet', 'quang ba'],
          response:
            'Cố Minh Hiên nhấp một ngụm kem muối biển béo mặn liền vỗ quạt khen lớn “Tuyệt phẩm thiên hạ!” — chỉ một câu nói của Thế tử đã khiến đám nha hoàn xung quanh đồng loạt đặt cọc cho cả tuần sau.',
          targetNodeId: 'ch5_east_street_boom',
          effects: { fame: 12, bonds: 12 },
        },
        {
          keywords: ['hop tac', 'tra chieu', 'dat hang', 'ban be'],
          response:
            'Cố Minh Hiên bật cười trước sự nhạy bén thương trường của cô chủ nhỏ, lập tức rút lệnh bài gỗ hẹn chiều mai mang danh sách năm phủ vương tôn đặt trà chiều sang.',
          targetNodeId: 'ch5_east_street_boom',
          effects: { capital: 14, bonds: 8 },
        },
        {
          keywords: ['lanh nhat', 'khong nho', 'thu gap doi', 'ranh gioi'],
          response:
            'Thái độ cứng nhắc thiếu khéo léo khiến Cố Minh Hiên nhún vai cười nhạt bỏ đi, còn các nha hoàn phủ lớn thì lắc đầu bảo Hạ cô nương quá kiêu ngạo chẳng biết đối nhân xử thế.',
          targetNodeId: 'ch5_east_street_boom',
          effects: { bonds: -18, fame: -14 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_east_street_boom',
      defaultCustomReaction:
        'Bạn khéo léo đáp lễ vị công tử áo gấm bằng chính hương vị đỉnh cao của Hạ Ký, khiến tên tuổi quán trà sữa lan nhanh vào tận các phủ đệ lớn trong kinh thành.',
    },

    // =========================================================================
    // CHƯƠNG 5 — CAO TRÀO HỒI I: CƠN SỐT BA DÃY PHỐ & TỐI HẬU THƯ
    // =========================================================================
    ch5_east_street_boom: {
      id: 'ch5_east_street_boom',
      chapter: 5,
      chapterTitle: 'Cơn sốt ba dãy phố và thiệp đỏ của Hội Trà Lầu',
      location: 'Phố Đông · Nửa tháng sau ngày khai trương',
      paragraphs: [
        'Chỉ vỏn vẹn nửa tháng, căn sạp gỗ cũ kỹ cuối phố Đông đã trở thành kỳ tích buôn bán được nhắc tới nhiều nhất khắp kinh thành Đại Cảnh. Mỗi buổi sáng từ giờ Mão, hàng người xếp đợi mua “Hạ Ký Trà Sữa” đã kéo dài ngoằn ngoèo qua ba dãy phố — từ các vị tiểu thư khuê các ngồi kiệu chờ nha hoàn mua hộ, các chàng thư sinh Quốc Tử Giám cho tới cả các vị võ tướng cao lớn cũng cầm ống tre hút trân châu ngon lành! Món nợ bốn lượng với lão Tôn Béo đã được bạn trả sạch từ tuần đầu; trong rương gỗ của Hạ Ký lúc này đã rủng rỉnh hơn tám mươi lượng bạc ròng.',
        'Thế nhưng căn sạp chật hẹp đã quá tải đến cực điểm. Bếp đất chỉ có hai lò nấu không sao đáp ứng nổi năm trăm ly mỗi ngày; trời vừa đổ cơn mưa rào là cả trăm khách đứng đợi ướt lướt thướt, nhiều quý tiểu thư bắt đầu than phiền muốn có chỗ ngồi lịch sự uống trà trò chuyện. Đúng lúc bạn đang tìm mặt bằng mới, một tin vui bay tới: căn trà lâu hai tầng bỏ trống có ban công hướng ra **hồ Liễu** cực đẹp ở phố Chính đang rao sang nhượng với giá thuê trăm lượng một năm.',
        'Niềm vui chưa kịp nguôi thì một bức thiệp màu đỏ thẫm đóng dấu triện vàng được đưa tới đặt cộp lên quầy. Là thiệp của **Thẩm Vạn Phú** — Hội trưởng Hội Quán Trà Lầu kinh thành! Nội dung viết vô cùng hoa mỹ nhưng câu chữ sắc lạnh như dao: mời Hạ Ký “gia nhập đại gia đình Hội Trà Lầu” để được bảo hộ kinh doanh, với điều kiện nộp ngay năm mươi lượng hội phí, bàn giao toàn bộ bí quyết nấu trân châu và chia sáu thành lợi nhuận hằng tháng; nếu từ chối thì “tự chịu trách nhiệm trước mọi sóng gió thương trường”.',
        'Trong căn phòng nhỏ phía sau, Cố Minh Hiên ngồi tựa cửa sổ phe phẩy quạt, ánh mắt thoáng nét nghiêm túc hiếm thấy: “Thẩm Vạn Phú đã thấy mùi nguy hiểm từ quán của nàng rồi. Một khi mở rộng ra phố Chính, lão ta chắc chắn sẽ đánh tới tấp. Căn trà lâu hai tầng bên hồ Liễu là vị trí kim cương — ta có thể bỏ vốn góp ba thành cùng nàng đứng tên thuê, dùng danh nghĩa phủ Trấn Quốc Công làm lá chắn bước đầu; hoặc nếu nàng muốn tự lực hoàn toàn cũng chẳng sao, nhưng tuyệt đối đừng ký vào tờ giấy bán thân của Hội Trà Lầu!”',
        'Ngoài cửa, tiếng khách gọi trà vẫn rộn ràng không ngớt. Đây là bước ngoặt lớn nhất kể từ ngày bạn xuyên không: từ một căn sạp mì dột nát bước lên vị thế một trà lâu hai tầng chính quy giữa lòng kinh thành — và chính thức tuyên chiến với thế lực bảo thủ lâu đời nhất của Hội Quán Trà Lầu!',
      ],
      briefParagraphs: [
        'Nửa tháng sau, Hạ Ký gây sốt xếp hàng dài ba dãy phố nhưng sạp nhỏ đã quá tải. Cơ hội thuê trà lâu hai tầng tuyệt đẹp bên hồ Liễu xuất hiện đúng lúc Thẩm Vạn Phú gửi thiệp đỏ ép bạn nộp công thức và sáu thành lãi gia nhập Hội Trà Lầu.',
        'Cố Minh Hiên đề nghị góp vốn ba thành làm lá chắn giúp bạn khai trương trà lâu mới — đã đến lúc quyết định cách mở rộng cơ nghiệp cho chặng đường lớn hơn!',
      ],
      choices: [
        {
          id: 'q5_partner_co',
          text: 'Bắt tay hợp tác minh bạch cùng Cố Minh Hiên: lập khế ước chia cổ phần 7–3 rõ ràng, mượn uy danh phủ Trấn Quốc Công thuê ngay trà lâu hai tầng bên hồ Liễu và thẳng thừng từ chối Hội Trà Lầu',
          nextNodeId: 'ch6_grand_opening',
          highlight: true,
          effects: { capital: 12, bonds: 12, fame: 8 },
        },
        {
          id: 'q5_crowdfund_vip',
          text: 'Cảm ơn thiện ý của Cố Minh Hiên nhưng muốn giữ 100% quyền tự chủ — phát hành hai trăm “Thẻ Bạc Hội Viên Hạ Ký” nạp trước một lượng tặng thêm hai tiền để huy động đủ vốn tự thuê trà lâu hồ Liễu',
          nextNodeId: 'ch6_independent_launch',
          effects: { capital: 14, fame: 12 },
        },
        {
          id: 'q5_sign_guild',
          text: 'Lo sợ đối đầu với Hội Trà Lầu sẽ không yên ổn, cắn răng nộp trước năm mươi lượng hội phí ký giấy “bảo hộ thương hiệu” với quản sự của Thẩm Vạn Phú mà không đọc kỹ điều khoản độc quyền',
          nextNodeId: 'ch6_independent_launch',
          isPenaltyTrap: true,
          effects: { capital: -22, fame: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['hop tac', 'co minh hien', 'co phan', 'ho lieu', 'tu choi'],
          response:
            'Cố Minh Hiên ký tên roẹt roẹt vào bản khế ước 7–3 đầy phấn khởi, cười bảo đây là phi vụ làm ăn thú vị nhất đời hắn — còn thiệp đỏ của Thẩm Vạn Phú lập tức bị bạn trả nguyên vẹn về Hội Trà Lầu.',
          targetNodeId: 'ch6_grand_opening',
          effects: { capital: 12, bonds: 12, fame: 8 },
        },
        {
          keywords: ['the bac', 'hoi vien', 'tu chu', 'huy dong', 'nap truoc'],
          response:
            'Chiêu “Thẻ Bạc Hội Viên nạp trước hưởng ưu đãi” chưa từng có trong lịch sử Đại Cảnh bán hết veo chỉ trong hai ngày, giúp bạn gom đủ trăm lượng bạc sạch tự tay ký hợp đồng trà lâu hồ Liễu!',
          targetNodeId: 'ch6_independent_launch',
          effects: { capital: 14, fame: 12 },
        },
        {
          keywords: ['ky giay', 'nop tien', 'gia nhap', 'hoi tra lau', 'bao ho'],
          response:
            'Vừa cầm năm mươi lượng hội phí của bạn xong, quản sự Hội Trà Lầu liền trở mặt ép bạn giao sổ công thức — bạn mất trắng nửa gia sản mới kịp giật lại bản hợp đồng trong cay đắng.',
          targetNodeId: 'ch6_independent_launch',
          effects: { capital: -22, fame: -14 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_grand_opening',
      defaultCustomReaction:
        'Bạn cất tấm thiệp đỏ đầy hăm dọa vào ngăn kéo, ánh mắt kiên định hướng về tòa trà lâu hai tầng bên bờ hồ Liễu — thời đại của Hạ Ký Trà Lầu chính thức bắt đầu.',
    },

    // =========================================================================
    // CHƯƠNG 6 — KHAI TRƯƠNG TRÀ LẦU HAI TẦNG & CÚ ĐÁNH LÉN ĐẦU TIÊN
    // =========================================================================
    ch6_grand_opening: {
      id: 'ch6_grand_opening',
      chapter: 6,
      chapterTitle: 'Khai trương Hạ Ký Trà Lầu hai tầng',
      location: 'Hạ Ký Trà Lầu · Bờ hồ Liễu ngày lành tháng tốt',
      paragraphs: [
        'Pháo hồng nổ vang rền bên bờ hồ Liễu liễu rủ xanh biếc, tấm vải điều đỏ thẫm trượt xuống để lộ bức hoành phi gỗ mun chạm bốn chữ mạ vàng tinh tế: **“Hạ Ký Trà Lầu”** — chính tay Cố Minh Hiên viết tặng bằng nét chữ phóng khoáng như rồng bay phượng múa. Toàn bộ tầng một được bạn cải tạo theo phong cách hiện đại hóa khéo léo: quầy gỗ thông sáng bóng, thực đơn treo trên những thẻ gỗ xoay lật tinh gọn bán mang đi; còn tầng hai là “Nhã Các Vọng Liễu” trải chiếu trúc, đặt bình phong lụa trắng cho các vị tiểu thư, công tử ngồi thưởng thức **Trà Ô Long Kem Muối Biển** và chơi trò thả đèn đố chữ.',
        'Mới quá giờ Tỵ, cả hai tầng trà lâu đã chật kín thực khách. Tiếng khen ngợi hương vị kem mặn béo hòa cùng lớp trà thơm dịu lan rộn khắp ban công lộng gió. A Mạch nay đã khoác bộ áo chưởng quỹ tập sự xanh ngọc, chạy lên chạy xuống điều phối bốn tiểu nhị mới tuyển đầy ra dáng. Cố Minh Hiên đứng bên cột sơn son tầng hai nhìn xuống, khóe môi mang nụ cười tự hào dịu dàng đến lạ.',
        'Thế nhưng niềm vui chưa trọn một canh giờ thì biến cố ập tới như sét đánh ngang tai! Giữa sảnh tầng một đông nghịt, ba gã đàn ông mặc áo vải xám vừa nhấp hai ngụm trà sữa trân châu bỗng đồng loạt ôm bụng ngã lăn ra sàn gỗ, sùi bọt trắng xóa và gào lên thảm thiết: “Ái chà! Đau đứt ruột mất rồi! Cứu mạng với! Trà sữa của Hạ Ký có bỏ tà dược làm hại người! Hạt đen kia là độc dược đấy bà con ơi!”',
        'Cả hai tầng trà lâu lập tức náo loạn. Mấy vị tiểu thư kinh hãi đánh rơi chén sứ, khách đang xếp hàng ngoài cửa cũng sợ hãi lùi dạt ra tận mép hồ. Một gã trong đám ăn vạ còn cố tình rống to hơn: “Ta nghe nói thứ trà đục này dùng bùa mê và độc thảo để khiến người ta nghiện! Quan phủ đâu, tới đóng cửa tiệm yêu nữ này ngay!” Nhìn kỹ vào góc khóe miệng dính thứ bột trắng có mùi xà phòng loãng cùng đôi mắt đảo liên hồi của tên cầm đầu, bạn lập tức nhận ra trò bẩn của **Thẩm Vạn Phú**!',
        'Bên kia đường, mấy tên tay chân của Hội Trà Lầu đã chực sẵn để tung tin khắp kinh thành ngay khi bạn sơ hở. Chỉ một bước xử lý sai lầm ngay lúc này — dù là hoảng loạn hay nhượng bộ — cũng sẽ khiến công sức suốt cả tháng qua đổ sông đổ bể.',
      ],
      briefParagraphs: [
        'Ngày khai trương Hạ Ký Trà Lầu hai tầng bên hồ Liễu rực rỡ đông nghẹt khách thì bất ngờ ba tên ăn vạ do Thẩm Vạn Phú cài vào lăn ra sàn sùi bọt trắng, gào thét vu khống “trà sữa có tà dược gây ngộ độc”.',
        'Khách hàng hoảng loạn, kẻ tung tin đang chực sẵn ngoài cửa — bạn phải ra tay xử lý dứt khoát ngay giữa sảnh tầng một trước khi tin đồn nhấn chìm cả trà lâu!',
      ],
      choices: [
        {
          id: 'q6g_public_doctor',
          text: 'Giữ bình tĩnh mỉm cười, lớn tiếng mời lão đại phu uy tín nhất tiệm thuốc Hồi Xuân Đường đối diện sang bắt mạch công khai, đồng thời cầm chính ly trà tên ăn vạ uống dở ngửa cổ uống cạn trước trăm con mắt',
          nextNodeId: 'ch7_rumor_storm',
          highlight: true,
          effects: { fame: 16, bonds: 10 },
        },
        {
          id: 'q6g_track_culprit',
          text: 'Ra hiệu cho Cố Minh Hiên chặn kín cửa không cho đám ăn vạ chuồn mất, cho A Mạch báo quan tuần tra lập biên bản và âm thầm bám theo tên đồng bọn đứng rỉ tai ngoài gốc liễu',
          nextNodeId: 'ch7_spy_kitchen',
          effects: { capital: 12, fame: 12 },
        },
        {
          id: 'q6g_hush_money',
          text: 'Hoảng hồn sợ ngày khai trương đổ bể mất hết thể diện trước giới quý tộc, vội vàng móc hai mươi lượng bạc nhét vào tay tên ăn vạ van xin chúng im miệng rời đi ngay lập tức',
          nextNodeId: 'ch7_rumor_storm',
          isPenaltyTrap: true,
          effects: { capital: -20, fame: -22 },
        },
      ],
      customReactions: [
        {
          keywords: ['dai phu', 'bat mach', 'uong can', 'hoi xuan duong', 'chung minh'],
          response:
            'Cử chỉ uống cạn ly trà không chút chớp mắt của bạn và lời phán “mạch tượng khỏe như trâu, miệng chỉ ngậm bồ kết tạo bọt” của lão đại phu khiến cả sảnh bùng nổ tiếng vỗ tay rần rần!',
          targetNodeId: 'ch7_rumor_storm',
          effects: { fame: 16, bonds: 10 },
        },
        {
          keywords: ['chan cua', 'bao quan', 'theo doi', 'dong bon', 'a mach'],
          response:
            'Nhờ Cố Minh Hiên khóa chặt lối ra và A Mạch lần theo dấu vết, bạn không chỉ giao nộp bọn ăn vạ cho nha môn mà còn phát hiện ra một âm mưu nhắm thẳng vào gian bếp của mình.',
          targetNodeId: 'ch7_spy_kitchen',
          effects: { capital: 12, fame: 12 },
        },
        {
          keywords: ['nhet bac', 'bit mieng', 'hoi lo', 'tra tien'],
          response:
            'Hành động vội vã nhét bạc bịt miệng trước mắt trăm người chẳng khác nào tự thú nhận trà có độc — đám ăn vạ vừa ôm bạc chạy vừa cười ha hả để lại sảnh trà lâu vắng tanh.',
          targetNodeId: 'ch7_rumor_storm',
          effects: { capital: -20, fame: -22 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_rumor_storm',
      defaultCustomReaction:
        'Bạn giữ vững cái đầu lạnh của một doanh nhân bản lĩnh, từng bước tháo gỡ màn kịch bẩn ngay trước sự chứng kiến của thực khách bờ hồ Liễu.',
    },

    ch6_independent_launch: {
      id: 'ch6_independent_launch',
      chapter: 6,
      chapterTitle: 'Đứng vững bằng đôi chân mình bên bờ hồ Liễu',
      location: 'Hạ Ký Trà Lầu · Tầng một sảnh đón khách',
      paragraphs: [
        'Không cần dựa dẫm vào bóng dáng bất kỳ phủ đệ quyền quý nào, bạn tự tay kéo dải lụa đỏ khai trương **Hạ Ký Trà Lầu** hai tầng bên bờ hồ Liễu giữa tiếng reo hò của hơn hai trăm vị khách sở hữu Thẻ Bạc Hội Viên. Quầy pha chế được thiết kế mở hoàn toàn với nồi đồng đánh bóng loáng, tủ gỗ xếp ngay ngắn từng hộp trà Mân Nam, mật mía Lĩnh Nam và vò sữa tươi ướp đá — sạch sẽ, tinh tươm đến mức ai bước vào cũng phải trầm trồ.',
        'Cố Minh Hiên dù không góp cổ phần nhưng vẫn hào phóng gửi tới hai chậu bạch trà cổ thụ làm quà mừng khai trương kèm tờ thiếp viết một dòng chữ gọn lỏn: *“Thẩm lão hồ ly đang đứng ở lầu đối diện đấy, cô chủ nhỏ cẩn thận đòn hiểm.”* Bạn vừa mỉm cười cất tấm thiếp vào tay áo thì ngoài sảnh đã rộ lên tiếng cãi vã dữ dội.',
        'Ba gã mặt mày bặm trợn giả dạng khách mua mang đi bỗng ném phịch ống tre trà sữa xuống nền gạch làm nước bắn tung tóe khắp váy lụa của mấy cô tiểu thư. Gã to con nhất ôm cổ ho sặc sụa rồi chỉ thẳng vào mặt bạn gào lên: “Bà con ơi tránh xa ra! Thứ hạt đen trong quán này có trộn bùa tà dược với bột đá vôi! Ta vừa nuốt một viên đã thấy đau bụng dữ dội, đầu óc quay cuồng đây này!”',
        'Trong chớp mắt, tiếng xì xào hoảng hốt bùng lên như ong vỡ tổ. Nhiều vị hội viên mới ghé lần đầu lập tức rụt tay khỏi ly trà đang cầm. Bạn liếc nhanh qua vũng trà sữa dưới sàn: những viên trân châu hoàn toàn nguyên vẹn, còn gã kia miệng thì gào đau đứt ruột nhưng gân cổ nổi rõ, hơi thở đều tăm tắp, bàn tay trái còn lén nắm chặt một gói bột trắng định rắc thêm vào thùng trà dự phòng trên quầy!',
        'Từ trên tầng ba của tòa trà lâu phía đối diện bên kia bờ hồ, bóng dáng áo gấm màu nâu sẫm của Thẩm Vạn Phú thấp thoáng sau rèm trúc. Màn phá rối ngay ngày khai trương này là phép thử khắc nghiệt đầu tiên dành cho nữ chủ nhân độc lập của Hạ Ký.',
      ],
      briefParagraphs: [
        'Tự lực khai trương Hạ Ký Trà Lầu hai tầng cực kỳ hoành tráng thì ngay buổi sáng, ba kẻ lạ mặt đã ném ly trà xuống sàn ăn vạ, la lối trà sữa trộn tà dược và lén định rắc bột lạ vào thùng trà.',
        'Cố Minh Hiên đã gửi thiếp cảnh báo từ trước — giữa tiếng xì xào hoảng loạn của hàng trăm thực khách, bạn phải lật tẩy trò bẩn của Thẩm Vạn Phú ngay tại chỗ.',
      ],
      choices: [
        {
          id: 'q6i_catch_hand',
          text: 'Nhanh như chớp bước tới gạt mạnh cổ tay trái gã ăn vạ làm rơi gói bột lạ xuống bàn trước mặt trăm người, lập tức mời đại phu đối diện kiểm tra gói bột lẫn ly trà chứng minh trong sạch',
          nextNodeId: 'ch7_spy_kitchen',
          highlight: true,
          effects: { fame: 16, capital: 8 },
        },
        {
          id: 'q6i_calm_proof',
          text: 'Điềm tĩnh rót ngay hai chén trà từ chính thùng trà bị vu khống, một chén tự mình uống cạn, một chén mời viên tuần bộ phố Chính vừa tới chứng thực rồi treo thưởng năm lượng cho ai tìm ra kẻ thuê bọn ăn vạ',
          nextNodeId: 'ch7_rumor_storm',
          effects: { fame: 14, bonds: 10 },
        },
        {
          id: 'q6i_pay_off',
          text: 'Sợ to chuyện sẽ khiến phủ Kinh Triệu đóng cửa quán mất sạch tiền cọc mặt bằng, vội vàng lôi gã kia vào góc khuất nhét hai mươi lượng bạc xin giảng hòa cho xong chuyện',
          nextNodeId: 'ch7_rumor_storm',
          isPenaltyTrap: true,
          effects: { capital: -20, fame: -22 },
        },
      ],
      customReactions: [
        {
          keywords: ['bat tay', 'goi bot', 'dai phu', 'lat tay', 'bang chung'],
          response:
            'Gói bột xổ nhẹ trộn phấn trắng rơi lộp bộp ra giữa sảnh khiến đám ăn vạ cứng họng tái mét — không chỉ giải oan ngoạn mục, bạn còn thu giữ được manh mối nối thẳng tới nội gián trong bếp!',
          targetNodeId: 'ch7_spy_kitchen',
          effects: { fame: 16, capital: 8 },
        },
        {
          keywords: ['uong can', 'tuan bo', 'treo thuong', 'chung thuc'],
          response:
            'Phong thái hiên ngang tự uống cạn chén trà cùng màn treo thưởng năm lượng của bạn khiến đám ăn vạ chột dạ bỏ chạy tán loạn trong tiếng cười chê của thực khách.',
          targetNodeId: 'ch7_rumor_storm',
          effects: { fame: 14, bonds: 10 },
        },
        {
          keywords: ['nhuong bo', 'nhet bac', 'giang hoa', 'tra tien'],
          response:
            'Cảnh bạn lén nhét bạc cho đám ăn vạ bị hai tên tay chân Hội Trà Lầu cố tình la làng cho cả phố biết — khách hàng lũ lượt trả lại thẻ hội viên trong sự thất vọng.',
          targetNodeId: 'ch7_rumor_storm',
          effects: { capital: -20, fame: -22 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_spy_kitchen',
      defaultCustomReaction:
        'Không chút nao núng trước thủ đoạn bỉ ổi, bạn lập tức lật ngược thế cờ giữa sảnh Hạ Ký để bảo vệ thanh danh mới dựng.',
    },

    // =========================================================================
    // CHƯƠNG 7 — CƠN BÃO TIN ĐỒN & BÓNG ĐEN NỘI GIÁN
    // =========================================================================
    ch7_rumor_storm: {
      id: 'ch7_rumor_storm',
      chapter: 7,
      chapterTitle: 'Cơn bão tin đồn “Trà sữa tà dược”',
      location: 'Hạ Ký Trà Lầu · Ba ngày sau vụ náo loạn',
      paragraphs: [
        'Dù bạn đã thoát hiểm ngay tại sảnh hôm khai trương, nọc độc của Thẩm Vạn Phú không dừng lại ở đó. Chỉ sau ba ngày, khắp các quán rượu bình dân, bến đò và cả những buổi thuyết thư ngoài chợ Tây đều râm ran một bài vè ác ý: *“Trà đen trộn sữa hóa ma dược / Hạt tròn nhai dẻo rút tinh thần / Uống ba ngày liền quên cơm cháo / Hao bạc tổn thân khổ muôn phần!”* Những lời đồn thổi vô căn cứ nhưng đánh trúng nỗi sợ tâm linh của người xưa lan đi nhanh như cháy rừng.',
        'Lượng khách ngồi tầng hai Nhã Các giảm mạnh gần một nửa. Nhiều bà mẹ nghiêm cấm con gái không được mua trà sữa Hạ Ký nữa; thậm chí hai vị phu nhân phủ quan lớn từng rất mê kem muối biển cũng sai nha hoàn tới hỏi dò xem “hạt đen kia có thực sự làm từ rễ cây lạ xứ Man Di hay không”. Nhìn dãy bàn gỗ tầng hai trống quá nửa giữa buổi trưa, A Mạch tức đến đỏ mặt, siết chặt chiếc khăn lau bàn: “Đích thị là lão cáo già Thẩm Vạn Phú bỏ tiền thuê bọn thuyết thư bôi nhọ mình! Tỷ ơi, để em ra chợ Tây cãi tay đôi với chúng nó!”',
        'Đúng lúc đó, Cố Minh Hiên từ cầu thang gỗ bước lên, trên tay cầm một tờ giấy bản chép lại đúng bài vè chợ Tây. Sắc mặt hắn trầm ổn: “Ta vừa sai người tra ra — bốn tên thuyết thư ở chợ Tây mỗi tên nhận năm lượng bạc của quản sự Vạn Hương Lầu để đọc bài vè này suốt bảy ngày. Đối phó với tin đồn mập mờ kiểu cổ đại, càng giấu giếm hoặc càng cãi vã ầm ĩ thì dân chúng càng nghi ngờ.”',
        'Bạn tựa người vào lan can tầng hai, ánh nắng chiếu xuống mặt hồ Liễu lấp lánh khiến đầu óc bạn bỗng lóe sáng một chiến dịch xử lý khủng hoảng truyền thông kinh điển thời hiện đại: **minh bạch hóa tuyệt đối**! Người ta sợ cái họ không nhìn thấy — vậy nếu bạn phơi bày công khai nguyên liệu sạch tinh tươm hoặc nhờ giới danh nho, quý nữ uy tín nhất kinh thành làm người chứng thực thì sao?',
        'Nhưng bên cạnh đó, lửa giận trong lòng cũng thúc giục bạn kéo người sang thẳng cửa Vạn Hương Lầu của Thẩm Vạn Phú đòi công đạo cho hả dạ. Một quyết định bình tĩnh sẽ biến nguy thành cơ, còn một cơn nóng giận sẽ đẩy Hạ Ký thẳng vào bẫy của quan tuần tra.',
      ],
      briefParagraphs: [
        'Thẩm Vạn Phú bỏ bạc mua chuộc đám thuyết thư chợ Tây tung bài vè ác ý vu khống trà sữa Hạ Ký có “tà dược gây nghiện”, khiến lượng khách tầng hai sụt giảm mất một nửa chỉ sau ba ngày.',
        'Cố Minh Hiên mang bằng chứng tới bàn cách ứng phó — bạn cần chọn phương án xử lý khủng hoảng dư luận thông minh thay vì rơi vào bẫy khiêu khích của Hội Trà Lầu.',
      ],
      choices: [
        {
          id: 'q7r_open_kitchen',
          text: 'Tổ chức sự kiện “Bếp Mở Minh Bạch Ba Ngày” ngay trước sân hồ Liễu: trưng bày công khai bột sắn dây trắng tinh, đường mía Lĩnh Nam và sữa tươi nấu tại chỗ, mời trẻ nhỏ và các bậc lão nho tự tay nặn thử trân châu',
          nextNodeId: 'ch8_milk_crisis',
          highlight: true,
          effects: { fame: 16, bonds: 10 },
        },
        {
          id: 'q7r_poetry_salon',
          text: 'Phối hợp cùng Cố Minh Hiên tổ chức buổi “Hội Thơ Phẩm Trà Mùa Hạ” trên tầng hai Nhã Các, mời tiểu thư các phủ danh môn và trạng nguyên mới đỗ tới viết thơ vịnh trà sữa dập tắt lời đồn chợ búa',
          nextNodeId: 'ch8_milk_crisis',
          effects: { bonds: 14, fame: 12 },
        },
        {
          id: 'q7r_storm_guild',
          text: 'Nóng máu không chịu nổi sự vu khống, kéo theo A Mạch và đám phụ bếp xông thẳng vào sảnh chính Vạn Hương Lầu đập bàn mắng nhiếc Thẩm Vạn Phú tay đôi ngay trước mặt đội quan tuần tra đi ngang',
          nextNodeId: 'ch8_milk_crisis',
          isPenaltyTrap: true,
          effects: { fame: -22, bonds: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['bep mo', 'minh bach', 'cong khai', 'tu tay nan', 'nguyen lieu'],
          response:
            'Cảnh hàng trăm người dân kinh thành tận mắt thấy bột sắn dây trắng ngần cùng mật mía sạch biến thành những viên trân châu thơm phức đã thổi bay mọi tin đồn tà dược trong vòng một buổi sáng!',
          targetNodeId: 'ch8_milk_crisis',
          effects: { fame: 16, bonds: 10 },
        },
        {
          keywords: ['hoi tho', 'quy toc', 'co minh hien', 'trang nguyen', 'pham tra'],
          response:
            'Bài thơ tuyệt cú ca ngợi “Ngọc huyền hòa sữa trắng, hương trà vương gió thu” của vị tân khoa Trạng nguyên tại Nhã Các lập tức được chép tay truyền khắp kinh thành, khiến bài vè chợ Tây thành trò cười!',
          targetNodeId: 'ch8_milk_crisis',
          effects: { bonds: 14, fame: 12 },
        },
        {
          keywords: ['xong vao', 'dap ban', 'cai nhau', 'van huong lau', 'mang'],
          response:
            'Bạn rơi đúng vào bẫy khiêu khích của Thẩm Vạn Phú: viên tuần bộ lập tức ghi sổ Hạ Ký gây rối trật tự, còn dân chúng thì càng tin lời đồn Hạ cô nương chột dạ hóa giận.',
          targetNodeId: 'ch8_milk_crisis',
          effects: { fame: -22, bonds: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_milk_crisis',
      defaultCustomReaction:
        'Giữ cái đầu tỉnh táo giữa tâm bão dư luận, bạn dùng sự thật và bản lĩnh làm ăn đàng hoàng để đập tan những lời bôi nhọ bẩn thỉu.',
    },

    ch7_spy_kitchen: {
      id: 'ch7_spy_kitchen',
      chapter: 7,
      chapterTitle: 'Bóng đen trong gian bếp kem muối biển',
      location: 'Hậu viện Hạ Ký Trà Lầu · Canh hai đêm khuya',
      paragraphs: [
        'Bầu trời đêm trên hồ Liễu mây đen kéo kín, gió luồn qua khe cửa sổ gian bếp hậu viện phát ra tiếng rít khe khẽ. Trên chiếc bàn gỗ nhỏ trong phòng riêng của bạn, A Mạch vừa đặt xuống một tờ quảng cáo in mực đỏ mới lượm được ngoài phố Tây: **Vạn Hương Lầu** của Thẩm Vạn Phú tuyên bố đúng ba ngày nữa sẽ tung ra món tuyệt phẩm mới mang tên *“Sữa Bọt Tuyết Ngàn Vàng”* — mô tả lớp kem mặn béo phủ trên nền trà Ô Long giống hệt công thức kem muối biển độc quyền của Hạ Ký!',
        'Sống lưng bạn chợt lạnh đi một nhịp. Kỹ thuật đánh bọt kem sữa tươi bằng tay ở nhiệt độ lạnh kết hợp tỷ lệ muối biển rang và chút đường bột là bí quyết tối mật bạn chỉ mới dạy đúng bốn người trong gian bếp hậu viện: A Mạch, bà vú Lý (người phụ nữ góa chồng chăm chỉ quê ở Hà Nam), tiểu nhị Tống Tam (gã phụ bếp mới tuyển vào tuần trước rất nhanh nhẹn) và cô bé Tiểu Đào phụ rửa chén.',
        '“Tỷ ơi, sáng nay em thấy góc ngăn tủ đựng sổ ghi chép tỷ lệ đánh kem bị xê dịch mất một phân!” A Mạch hạ giọng căng thẳng. “Không lẽ trong bếp mình thực sự có nội gián ăn bạc của Thẩm Vạn Phú? Nếu để Vạn Hương Lầu lấy được tỷ lệ chuẩn xác rồi tung ra bán phá giá trước cả khi mình hoàn thiện dòng trà mới, khách tầng hai sẽ chạy sang bên đó hết mất!”',
        'Bạn soi ngọn đèn dầu tới gần cuốn sổ bìa vải xanh trên giá bếp: mép trang ghi công thức kem muối biển quả nhiên có một dấu vân tay mờ dính chút bột trà xanh lẫn vết dầu mè — loại dầu mà bình thường nhà bếp Hạ Ký không dùng tới, nhưng lại là thứ hay dính ở mấy quán bánh rán gần cửa sau Vạn Hương Lầu! Rõ ràng kẻ phản bội mới chỉ kịp chép được phần khung sơ bộ và chắc chắn sẽ mò vào bếp thêm một lần nữa đêm nay để lấy nốt công thức bí quyết giữ bọt lâu tan.',
        'Ngọn bấc đèn dầu khẽ nổ *lách tách*. Lúc này bạn nắm quyền chủ động trong bóng tối: đặt một cái bẫy tinh vi để tóm gọn kẻ phản bội tại trận, điều tra âm thầm tránh oan sai, hay nổi nóng thanh trừng ngay cả đội bếp cho khuất mắt?',
      ],
      briefParagraphs: [
        'Vạn Hương Lầu bất ngờ rao bán món “Sữa Bọt Tuyết” sao chép gần giống kem muối biển độc quyền của Hạ Ký — dấu vân tay lạ trên cuốn sổ bếp chứng tỏ có nội gián ngay trong bốn người làm bếp của bạn!',
        'Kẻ gian mới chỉ lấy được nửa công thức và nhiều khả năng sẽ lẻn vào bếp đêm nay lần nữa. Bạn phải quyết định cách vạch mặt nội gián mà không làm tan rã đội ngũ.',
      ],
      choices: [
        {
          id: 'q7s_fake_recipe',
          text: 'Tương kế tựu kế: viết ngay một tờ “Bí Quyết Đánh Kem Giữ Bọt” giả có tỷ lệ muối mặn chát và pha chút giấm gạo để lộ thiên trên bàn bếp, rồi cùng A Mạch nấp sau cánh cửa chờ canh ba bắt quả tang',
          nextNodeId: 'ch8_recipe_theft',
          highlight: true,
          effects: { fame: 14, capital: 12 },
        },
        {
          id: 'q7s_quiet_audit',
          text: 'Không đánh rắn động cỏ — lặng lẽ trò chuyện thăm dò riêng từng người bếp vào sáng sớm hôm sau, kiểm tra vết mực nâu dưới móng tay và nhờ Cố Minh Hiên cho người canh ngoài ngõ sau Vạn Hương Lầu',
          nextNodeId: 'ch8_recipe_theft',
          effects: { bonds: 14, capital: 10 },
        },
        {
          id: 'q7s_fire_all',
          text: 'Mất bình tĩnh nghi ngờ tất cả mọi người, sáng sớm lập tức đuổi việc thẳng cổ cả bà vú Lý, Tống Tam lẫn Tiểu Đào mà không thèm điều tra — tự mình đóng cửa bếp làm hết mọi việc',
          nextNodeId: 'ch8_recipe_theft',
          isPenaltyTrap: true,
          effects: { capital: -18, bonds: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['cong thuc gia', 'bay', 'bat qua tang', 'canh ba', 'giam'],
          response:
            'Đúng canh ba, bóng đen lẻn vào bếp soi đèn chép lấy tờ công thức giả không ai khác chính là gã phụ bếp Tống Tam — bạn vừa tóm sống được hắn vừa chuẩn bị cho Vạn Hương Lầu một vố muối mặn nhớ đời!',
          targetNodeId: 'ch8_recipe_theft',
          effects: { fame: 14, capital: 12 },
        },
        {
          keywords: ['am tham', 'dieu tra', 'mong tay', 'co minh hien', 'khong danh ran'],
          response:
            'Sự điềm tĩnh và tôn trọng người vô tội của bạn khiến bà vú Lý và Tiểu Đào cảm động phát khóc, đồng lòng chỉ ra hành tung lén lút của Tống Tam gặp quản sự Vạn Hương Lầu sau ngõ.',
          targetNodeId: 'ch8_recipe_theft',
          effects: { bonds: 14, capital: 10 },
        },
        {
          keywords: ['duoi het', 'duoi viec', 'thanh trung', 'nghi oan'],
          response:
            'Cơn nóng nảy đuổi sạch cả người trung thành khiến bếp Hạ Ký tê liệt mất hai ngày liền, còn kẻ nội gián thật sự thì ung dung ôm công thức chạy thẳng sang Vạn Hương Lầu lĩnh thưởng!',
          targetNodeId: 'ch8_recipe_theft',
          effects: { capital: -18, bonds: -18 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_recipe_theft',
      defaultCustomReaction:
        'Bạn nén chặt sự phẫn nộ vào trong, giăng sẵn lưới chờ kẻ phản bội tự chui đầu vào rọ ngay trong đêm kinh thành yên tĩnh.',
    },

    // =========================================================================
    // CHƯƠNG 8 — KHỦNG HOẢNG SỮA TƯƠI & CUỘC CHIẾN PHÁ GIÁ
    // =========================================================================
    ch8_milk_crisis: {
      id: 'ch8_milk_crisis',
      chapter: 8,
      chapterTitle: 'Khủng hoảng sữa tươi giữa nắng lửa tháng Sáu',
      location: 'Sân sau Hạ Ký Trà Lầu · Rạng sáng oi bức',
      paragraphs: [
        'Mới đầu giờ Mão mà nắng tháng Sáu kinh thành đã gay gắt như muốn nung chảy cả mặt đường đá xanh. Thế nhưng điều khiến bạn toát mồ hôi lạnh hơn cả cái nóng mùa hè lại là tin dữ A Mạch hớt hải chạy từ cổng thành về báo: ba trang trại bò sữa ngoại ô vốn giao hàng đều đặn cho Hạ Ký sáng nay đồng loạt tuyên bố hủy hẹn! Không chỉ vậy, chủ hầm băng phía Bắc kinh thành cũng bất ngờ từ chối bán đá lạnh cho người của bạn với cái cớ “đã ký độc quyền hết mùa hè”.',
        'Chẳng cần đoán cũng biết bàn tay đen đứng sau: **Thẩm Vạn Phú**! Đánh tin đồn không hạ được Hạ Ký, lão cáo già Hội Trà Lầu liền vung ra hàng trăm lượng bạc bao tiêu sạch sẽ nguồn sữa bò tươi lẫn đá lạnh quanh kinh thành để bóp nghẹt cổ họng bạn giữa cao điểm mùa nắng nóng. Mở nắp vò sành trong kho lạnh, bạn đếm lại: lượng sữa tươi còn sót từ hôm qua chỉ đủ bán kịch kim tới giữa buổi sáng — phần còn lại ở đáy vò đã bắt đầu có mùi hơi chua nhẹ vì thiếu đá ướp!',
        'Bên ngoài sảnh chính, mấy chục thực khách đang vẫy quạt phành phạch chờ gọi món **Trà Sữa Kem Muối Biển Ướp Lạnh** giải nhiệt. Nếu đóng cửa nghỉ bán đột ngột giữa mùa hè, khách quen sẽ tràn hết sang các trà lâu của Thẩm Vạn Phú; còn nếu cố bán đồ kém chất lượng, danh tiếng bạn dày công xây dựng sẽ lập tức sụp đổ.',
        'Nhìn sọt đào chín mọng thơm nức, mấy trái cam vàng, nhánh sả tươi và bao đậu nành hạt mẩy cùng hạnh nhân bóc vỏ chất góc kho, đôi mắt cô chủ tiệm trà sữa thế kỷ hai mươi mốt chợt lóe lên tia sáng rực rỡ! Ai bảo quán trà sữa chỉ được bán mỗi trà pha sữa bò? Mùa hè oi ả thế này mà tung ra dòng **Trà Hoa Quả Tươi (Trà Đào Cam Sả)** thanh mát hoặc **Trà Sữa Hạnh Nhân Đậu Nành Rang** thì chẳng khác nào mở ra một đại dương mới mà Thẩm Vạn Phú có ôm hết đàn bò cả kinh thành cũng khóc ròng!',
        'Cùng lúc đó, Cố Minh Hiên cũng ghé xe ngựa vào sân sau, vén rèm báo tin hắn biết một trang trại dê sữa lớn nằm tít sau chân núi Thanh Sơn phía Tây chưa bị Hội Trà Lầu chạm tới, đồng thời ở đó có một giếng đá ngầm lạnh buốt tự nhiên quanh năm.',
      ],
      briefParagraphs: [
        'Giữa nắng lửa tháng Sáu, Thẩm Vạn Phú chơi đòn tuyệt tình: vung bạc bao tiêu toàn bộ nguồn sữa bò tươi lẫn hầm đá lạnh quanh kinh thành khiến kho của Hạ Ký cạn sạch chỉ còn đủ bán hết buổi sáng.',
        'Trong kho vẫn còn đầy đào chín, cam vàng, sả tươi, đậu nành hạnh nhân — và Cố Minh Hiên vừa tới báo tin về một trại dê sữa kèm giếng đá lạnh tự nhiên ở chân núi Thanh Sơn.',
      ],
      choices: [
        {
          id: 'q8m_fruit_tea',
          text: 'Đổi chiều gió ngay trong buổi sáng: tung bộ sưu tập mùa hè “Trà Đào Cam Sả Thanh Nhiệt” và “Trà Sữa Đậu Nành Hạnh Nhân Rang” thơm bùi không cần sữa bò, tặng kèm quạt giấy Hạ Ký cho mỗi ly',
          nextNodeId: 'ch9_lantern_night',
          highlight: true,
          effects: { fame: 16, capital: 12 },
        },
        {
          id: 'q8m_mountain_trip',
          text: 'Lập tức lên xe ngựa cùng Cố Minh Hiên xuyên đường núi sang trại dê sữa phía Tây Thanh Sơn ký khế ước độc quyền dài hạn, đồng thời học cách dùng nước giếng đá ngầm ướp lạnh trà không tốn tiền băng',
          nextNodeId: 'ch9_lantern_night',
          effects: { bonds: 16, capital: 10 },
        },
        {
          id: 'q8m_dilute_milk',
          text: 'Tiếc tiền bỏ đi nửa vò sữa sắp chua ở đáy kho, cắn răng pha loãng với nước giếng, chút bột gạo cho sánh và thật nhiều đường mật để cố bán cầm cự thêm hai ngày',
          nextNodeId: 'ch9_guild_ultimatum',
          isPenaltyTrap: true,
          effects: { fame: -24, bonds: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['tra dao', 'hoa qua', 'cam sa', 'dau nanh', 'hanh nhan'],
          response:
            'Ly Trà Đào Cam Sả vàng óng thơm lừng mát rượi lập tức gây cơn sốt mới giữa trưa hè — còn Thẩm Vạn Phú thì méo mặt nhìn hàng trăm vò sữa bò ôm hàng ế chỏng chơ chua hết trong kho!',
          targetNodeId: 'ch9_lantern_night',
          effects: { fame: 16, capital: 12 },
        },
        {
          keywords: ['thanh son', 'trai de', 'co minh hien', 'gieng da', 'len xe'],
          response:
            'Chuyến đi xuyên rừng thông núi Thanh Sơn cùng Cố Minh Hiên không chỉ giúp bạn nắm trọn nguồn sữa dê thơm béo độc quyền mà còn kéo hai trái tim lại gần nhau hơn bao giờ hết.',
          targetNodeId: 'ch9_lantern_night',
          effects: { bonds: 16, capital: 10 },
        },
        {
          keywords: ['pha loang', 'sua chua', 'bot gao', 'cam cu'],
          response:
            'Mùi sữa lên men chua lợ bị năm vị tiểu thư nhận ra ngay ngụm đầu tiên — chiều hôm ấy hai người còn bị đau bụng nhẹ, biến lời đồn của Hội Trà Lầu thành cơn ác mộng có thật!',
          targetNodeId: 'ch9_guild_ultimatum',
          effects: { fame: -24, bonds: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_lantern_night',
      defaultCustomReaction:
        'Trước đòn phong tỏa nguyên liệu hiểm độc, bạn không hề khuất phục mà lập tức biến khó khăn mùa hè thành cơ hội sáng tạo bùng nổ.',
    },

    ch8_recipe_theft: {
      id: 'ch8_recipe_theft',
      chapter: 8,
      chapterTitle: 'Cuộc chiến phá giá và đòn phản công kem khè lửa',
      location: 'Phố Chính đối diện Vạn Hương Lầu · Sáng sớm',
      paragraphs: [
        'Tống Tam — gã phụ bếp ăn bạc của Thẩm Vạn Phú — cuối cùng đã lộ nguyên hình. Tuy bạn ngăn chặn được phần lớn bí quyết cốt lõi, nhưng trước đó hắn vẫn kịp tuồn kỹ thuật nấu trân châu sơ cấp và công thức đánh bọt kem bản nháp sang **Vạn Hương Lầu**. Sáng nay, Thẩm Vạn Phú cho treo băng rôn đỏ rực khắp ba tầng lầu đối diện, đập chiêng đánh trống rao bán món *“Vạn Hương Trà Sữa Bọt Tuyết”* với mức giá gây sốc: chỉ **mười lăm văn một ly**, rẻ bằng đúng một nửa giá của Hạ Ký!',
        'Chiến thuật lấy thịt đè người của kẻ nắm trong tay cả Hội Trà Lầu lập tức tạo ra sức ép nghẹt thở. Một bộ phận khách bình dân ham rẻ kéo sang bên kia đường xếp hàng thử món mới; nhiều tiểu thương xì xào bảo rằng Hạ Ký sắp bị cá lớn nuốt gọn vì làm sao đọ lại núi bạc của Thẩm gia trong cuộc đua giảm giá. A Mạch chạy sang mua lén một ly của Vạn Hương Lầu về cho bạn nếm thử rồi nhăn mặt: “Tỷ ơi, trân châu bên đó hơi nhão, bọt sữa thì đánh chưa tới nên mau tan lắm — nhưng họ bán rẻ quá nên người ta vẫn đổ sang xem đông nghịt!”',
        'Bạn nhấp một ngụm trà nhái của đối thủ, khóe môi lại bất giác cong lên đầy tự tin. Trong kinh doanh hiện đại, kẻ sao chép luôn chạy sau người sáng tạo một bước — và thứ ngu ngốc nhất là lao vào cuộc chiến đốt tiền bán lỗ vốn với gã nhà giàu chỉ để giành đám khách chạy theo giá rẻ!',
        'Ánh mắt bạn lia qua nồi đường đen đang sôi sục, vài quả trứng gà ta tươi rói và thanh sắt nung đỏ trong lò than hồng. Một tuyệt chiêu từng làm mưa làm gió khắp châu Á thế kỷ hai mươi mốt lập tức bật ra trong đầu bạn: **Trà Sữa Nướng Kem Trứng Khè Lửa (Crème Brûlée Milk Tea)**! Đánh lớp kem trứng vani sánh mịn phủ lên mặt ly trà sữa, rắc một tầng đường nâu mịn rồi dùng thanh sắt nung đỏ áp sát mặt đường ngay trước mắt khách hàng — tiếng *xèo xèo* vui tai cùng lớp vỏ đường caramel cháy cạnh giòn rụm thơm nức mũi sẽ khiến món trà nhái nguội ngắt bên kia đường lập tức biến thành hàng thứ phẩm!',
        'Bên cạnh đó, bạn cũng đang giữ trong tay bản cung khai có dấu điểm chỉ của Tống Tam thừa nhận chuyện Thẩm Vạn Phú bỏ ba mươi lượng bạc thuê người ăn cắp công thức. Đòn phản công sáng nay nằm hoàn toàn trong lòng bàn tay bạn.',
      ],
      briefParagraphs: [
        'Sau vụ nội gián Tống Tam, Vạn Hương Lầu tung ra món trà sữa nhái bán phá giá chỉ mười lăm văn một ly — rẻ bằng một nửa Hạ Ký — hòng dùng tiền đè bẹp bạn trên phố Chính.',
        'Thay vì hoảng sợ, bạn nắm trong tay hai lá bài tẩy: nâng cấp tuyệt phẩm “Trà Sữa Kem Trứng Khè Lửa” làm trực tiếp trước mặt khách, hoặc công bố lời khai của Tống Tam lật bộ mặt ăn cắp của Thẩm Vạn Phú.',
      ],
      choices: [
        {
          id: 'q8r_brulee_upgrade',
          text: 'Tuyệt đối không giảm giá — lập tức ra mắt màn trình diễn “Trà Sữa Kem Trứng Khè Lửa” nướng đường caramel thơm lừng ngay tại quầy tầng một, biến mỗi ly trà thành một màn biểu diễn nghệ thuật đẳng cấp',
          nextNodeId: 'ch9_lantern_night',
          highlight: true,
          effects: { fame: 16, capital: 12 },
        },
        {
          id: 'q8r_public_confession',
          text: 'Tha cho Tống Tam khỏi án lao ngục với điều kiện hắn bước ra trước bậc thềm phố Chính thú nhận toàn bộ chuyện Thẩm Vạn Phú bỏ bạc mua chuộc ăn cắp công thức, lật ngược hoàn toàn dư luận kinh thành',
          nextNodeId: 'ch9_guild_ultimatum',
          effects: { fame: 14, bonds: 12 },
        },
        {
          id: 'q8r_price_war',
          text: 'Nóng máu quyết ăn thua đủ với Thẩm Vạn Phú: lập tức hạ giá toàn bộ trà sữa Hạ Ký xuống còn mười văn một ly bán lỗ vốn suốt nửa tháng hòng giật lại đám khách ham rẻ',
          nextNodeId: 'ch9_guild_ultimatum',
          isPenaltyTrap: true,
          effects: { capital: -24, fame: -10 },
        },
      ],
      customReactions: [
        {
          keywords: ['khe lua', 'kem trung', 'caramel', 'nang cap', 'bieu dien'],
          response:
            'Tiếng *xèo* giòn tan cùng mùi đường nướng quyện kem trứng béo ngậy lan tỏa khắp phố Chính khiến cả hàng khách bên Vạn Hương Lầu bỏ ly chạy ùa sang Hạ Ký đứng xem chật cứng!',
          targetNodeId: 'ch9_lantern_night',
          effects: { fame: 16, capital: 12 },
        },
        {
          keywords: ['tong tam', 'thu nhan', 'cong bo', 'vach mat', 'du luan'],
          response:
            'Lời thú nhận đẫm nước mắt của Tống Tam ngay giữa phố Chính khiến khách hàng Vạn Hương Lầu phẫn nộ quay lưng, mắng Thẩm Vạn Phú là thứ thương nhân hèn hạ ăn cắp của một cô gái nhỏ!',
          targetNodeId: 'ch9_guild_ultimatum',
          effects: { fame: 14, bonds: 12 },
        },
        {
          keywords: ['giam gia', 'muoi van', 'ban lo', 'pha gia'],
          response:
            'Mỗi ly bán ra là một lần móc tiền túi bù lỗ — sau nửa tháng đốt tiền vô nghĩa, ngân khố Hạ Ký thủng một lỗ khổng lồ còn Thẩm Vạn Phú thì ngồi rung đùi cười khẩy.',
          targetNodeId: 'ch9_guild_ultimatum',
          effects: { capital: -24, fame: -10 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_lantern_night',
      defaultCustomReaction:
        'Bạn chọn lấy chất lượng và sự sáng tạo làm vũ khí sắc bén nhất, khiến mọi nỗ lực bắt chước của Vạn Hương Lầu đều trở nên khập khiễng nực cười.',
    },

    // =========================================================================
    // CHƯƠNG 9 — CAO TRÀO HỒI II: ĐÊM HOA ĐĂNG & TIN ĐẠI HỘI NGỰ TRÀ
    // =========================================================================
    ch9_lantern_night: {
      id: 'ch9_lantern_night',
      chapter: 9,
      chapterTitle: 'Đêm hoa đăng hồ Liễu và tin chấn động từ cung cấm',
      location: 'Lan can tầng hai Hạ Ký Trà Lầu · Đêm rằm tháng Bảy',
      paragraphs: [
        'Đêm rằm tháng Bảy, mặt hồ Liễu rực rỡ như một dải ngân hà rơi xuống trần gian với hàng ngàn chiếc hoa đăng hình sen hồng trôi lững lờ trong gió thu dịu nhẹ. Vượt qua bao sóng gió từ tin đồn tà dược đến cuộc chiến phá giá, Hạ Ký Trà Lầu nay đứng sừng sững như địa điểm sầm uất bậc nhất kinh thành. Khi vị khách cuối cùng vừa rời đi, tầng hai Nhã Các trở lại vẻ tĩnh lặng thanh tao chỉ còn tiếng chuông gió bằng ngọc khẽ rung bên rèm trúc.',
        'Cố Minh Hiên tựa khuỷu tay lên lan can gỗ lim, ánh đèn lồng hắt lên góc nghiêng tuấn tú của hắn một lớp hào quang ấm áp lạ thường. Không còn vẻ ăn chơi cợt nhả thường thấy, hắn nhẹ nhàng đẩy về phía bạn một chén trà hoa nhài còn ấm, khẽ thở dài: “Hạ Nguyên này, nàng có bao giờ thắc mắc vì sao một Thế tử phủ Trấn Quốc Công như ta lại suốt ngày giả vờ ăn chơi lêu lổng ngoài phố chợ không?”',
        'Nhìn ánh mắt sâu thẳm của hắn phản chiếu ánh đèn hoa đăng, bạn im lặng lắng nghe. Hắn khẽ cười tự giễu: “Phụ vương ta nắm binh quyền quá lớn, triều đình luôn dè chừng. Nếu ta tỏ ra quá sắc sảo hay tham vọng công danh, phủ Trấn Quốc Công sẽ thành cái gai trong mắt nhiều kẻ. Ta giả làm kẻ rảnh rỗi chỉ biết thưởng trà ngắm hoa để bảo vệ cả gia tộc — thế nhưng gặp được nàng ở góc sạp mì cũ nát phố Đông, nhìn nàng dùng năm lượng bạc lẻ khuấy động cả kinh thành bằng sự chân thành và sáng tạo, lần đầu tiên ta thấy lòng mình thực sự sống dậy.”',
        'Không khí giữa hai người vừa dịu dàng lắng đọng thì Cố Minh Hiên chợt lấy từ trong tay áo ra một cuộn công văn niêm phong dấu son đỏ thẫm, sắc mặt lập tức trở nên trang trọng: “Ta mang tới cho nàng một cơ hội đổi đời — cũng là trận chiến sinh tử thực sự với Hội Trà Lầu. Cuối tháng sau là lễ **Đại Thọ Lục Tuần của Hoàng Thái Hậu**. Điện Từ Ninh vừa hạ chỉ tổ chức **Đại Hội Ngự Trà** tuyển chọn thức uống dâng tiệc thọ! Kẻ đoạt giải Nhất sẽ được ban kim bài ‘Thiên Hạ Đệ Nhất Trà’, miễn thuế ba năm và danh chính ngôn thuận mở chuỗi khắp Đại Cảnh.”',
        'Hắn gõ nhẹ ngón tay lên cuộn giấy, giọng trầm hẳn xuống: “Nhưng Thẩm Vạn Phú đã sớm lo lót với phủ Nội Vụ để đưa ra quy định ngầm: quán trà nào dự thi mà thua cuộc thảm hại sẽ bị tước quyền kinh doanh trên trục phố Chính vì tội ‘bôi nhọ trà đạo kinh thành’. Đây là cái bẫy lớn nhất đời lão ta giăng ra cho nàng — nhưng nếu thắng, chẳng còn ai trong thiên hạ dám chèn ép Hạ Ký nữa!”',
      ],
      briefParagraphs: [
        'Đêm rằm hoa đăng yên bình bên hồ Liễu, Cố Minh Hiên lần đầu trút bỏ vẻ ăn chơi, tâm sự nỗi lòng che giấu tài năng để bảo vệ gia tộc và bày tỏ sự trân trọng sâu sắc dành cho bạn.',
        'Hắn mang tới tin chấn động từ cung cấm: Hoàng Thái Hậu sắp mở Đại Hội Ngự Trà nhân lễ đại thọ lục tuần — thắng sẽ nhận kim bài Thiên Hạ Đệ Nhất Trà, nhưng thua sẽ rơi thẳng vào bẫy tước quyền kinh doanh của Thẩm Vạn Phú!',
      ],
      choices: [
        {
          id: 'q9l_accept_challenge',
          text: 'Chạm chén trà hoa nhài cùng Cố Minh Hiên, mỉm cười nhận lời tham dự Đại Hội Ngự Trà và bắt tay ngay vào việc nghiên cứu món trà sữa cung đình vừa thanh tao vừa lưu hương khó quên',
          nextNodeId: 'ch10_sugar_war',
          highlight: true,
          effects: { fame: 12, bonds: 14 },
        },
        {
          id: 'q9l_fortify_supply',
          text: 'Giữ cái đầu lạnh chiến lược: đồng ý dự thi nhưng trước hết dồn lực kiểm tra toàn bộ chuỗi cung ứng đường đen, lá trà thượng hạng và tích trữ quỹ dự phòng đề phòng Thẩm Vạn Phú đánh úp hậu phương',
          nextNodeId: 'ch10_spice_alliance',
          effects: { capital: 14, fame: 10 },
        },
        {
          id: 'q9l_boast_banquet',
          text: 'Phấn khích nghĩ mình đã cầm chắc phần thắng, vung bạc mở tiệc khao quân linh đình ba ngày liền cho khách hàng và vô tư khoe hết ý tưởng món trà sữa dâng Thái Hậu ngay giữa sảnh đông người',
          nextNodeId: 'ch10_sugar_war',
          isPenaltyTrap: true,
          effects: { capital: -18, fame: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['dong y', 'du thi', 'ngu tra', 'cham chen', 'nghien cuu'],
          response:
            'Tiếng hai chén sứ chạm nhau thanh thúy dưới ánh hoa đăng — Cố Minh Hiên nhìn bạn bằng ánh mắt tràn đầy tin tưởng, hứa sẽ cùng bạn bước vào trận đánh lớn nhất kinh thành.',
          targetNodeId: 'ch10_sugar_war',
          effects: { fame: 12, bonds: 14 },
        },
        {
          keywords: ['cung ung', 'duong den', 'de phong', 'hau phuong', 'du phong'],
          response:
            'Sự cẩn trọng của bạn khiến Cố Minh Hiên khâm phục gật đầu — linh cảm sắc bén của một chủ tiệm dày dạn mách bảo bạn rằng cơn bão nguyên liệu sắp ập tới trước ngày tiến cung!',
          targetNodeId: 'ch10_spice_alliance',
          effects: { capital: 14, fame: 10 },
        },
        {
          keywords: ['mo tiec', 'khoe', 'khao quan', 'ba ngay'],
          response:
            'Ba ngày mở tiệc xa hoa đốt sạch một khoản bạc lớn, tệ hơn nữa là tai mắt Hội Trà Lầu ngồi lẫn trong đám khách đã chép sạch từng ý tưởng món thi của bạn mang về báo cáo Thẩm Vạn Phú!',
          targetNodeId: 'ch10_sugar_war',
          effects: { capital: -18, fame: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_sugar_war',
      defaultCustomReaction:
        'Dưới ánh trăng thu vằng vặc bên hồ Liễu, bạn chính thức ghi tên Hạ Ký vào danh sách dự thi Đại Hội Ngự Trà — sẵn sàng viết nên kỳ tích mới.',
    },

    ch9_guild_ultimatum: {
      id: 'ch9_guild_ultimatum',
      chapter: 9,
      chapterTitle: 'Bữa tiệc Hồng Môn Yến tại Hội Quán Trà Lầu',
      location: 'Đại sảnh Hội Quán Trà Lầu · Chiều thu gió lớn',
      paragraphs: [
        'Bức thiếp mời mạ vàng thứ hai của **Thẩm Vạn Phú** đến vào một buổi chiều thu đầy gió. Lần này, gã hội trưởng già đích thân mời bạn tới đại sảnh Hội Quán Trà Lầu để “hòa giải thương chiến và bàn chuyện dự thi Đại Hội Ngự Trà”. Biết rõ đây là một bữa Hồng Môn Yến không lành, bạn vẫn chỉnh tề áo lụa tím nhạt, dẫn theo A Mạch ung dung bước thẳng vào tòa kiến trúc nguy nga tám mái cong của Hội Trà Lầu.',
        'Trong sảnh lớn nồng mùi trầm hương cổ kính, hơn mười vị chưởng quỹ trà lâu lâu đời nhất kinh thành đã ngồi chật hai dãy ghế gỗ trắc. Ngồi ở vị trí chủ tọa, Thẩm Vạn Phú vuốt chòm râu bạc, nhấp một ngụm trà Long Tỉnh rồi ném cái nhìn trịch thượng xuống phía bạn: “Hạ cô nương quả nhiên tuổi trẻ tài cao, dám đơn thương độc mã làm loạn phố Chính suốt hai tháng qua. Tiếc thay, trò mới lạ kiểu đàn bà con nít cũng sắp tới hồi kết rồi.”',
        'Lão phất tay ra hiệu cho quản sự trải ra tấm cáo thị đóng dấu đỏ của cung đình: cuối tháng sau nhân lễ đại thọ lục tuần của Hoàng Thái Hậu sẽ mở **Đại Hội Ngự Trà**. Thẩm Vạn Phú cười khẩy đầy đe dọa: “Lão phu đã đề cử đích danh Hạ Ký dự thi với tư cách đại diện ‘tân phái’. Nếu cô thắng được danh trà ngàn vàng của Hội Trà Lầu, lão phu tự nguyện dâng biển hiệu. Còn nếu thứ nước sữa tạp nham của cô làm ô uế ngự tiền thì xin mời tự giác dọn khỏi kinh thành — hoặc ngay bây giờ bán lại Hạ Ký cho ta với giá ba trăm lượng bạc, ta tha cho một con đường sống!”',
        'Cả mười vị chưởng quỹ hai bên đồng loạt cười ồ lên phụ họa. Một gã bụng phệ còn hùa theo: “Ba trăm lượng là Hội trưởng thương tình lắm rồi đấy tiểu cô nương! Một tháng nữa tới kỳ thi, ngay cả đường mật mía Lĩnh Nam cô cũng sắp chẳng còn hạt nào mà nấu trân châu đâu!” Câu nói lỡ miệng của gã kia lập tức khiến Thẩm Vạn Phú quắc mắt lườm cảnh cáo — nhưng bạn đã nghe rõ mồn một từng chữ!',
        'Cố Minh Hiên vốn đang chờ ngoài cổng lớn bằng xe ngựa phủ Trấn Quốc Công để đề phòng bất trắc. Ngay lúc này, giữa vòng vây của mười mấy con cáo già thương trường, thái độ và nước cờ đáp trả của bạn sẽ định đoạt cục diện của toàn bộ trận chiến cuối cùng.',
      ],
      briefParagraphs: [
        'Thẩm Vạn Phú mở Hồng Môn Yến tại Hội Quán Trà Lầu, ép bạn hoặc bán đứt Hạ Ký lấy ba trăm lượng bạc, hoặc phải đối đầu trực diện tại Đại Hội Ngự Trà trước mặt Hoàng Thái Hậu.',
        'Một chưởng quỹ phe đối thủ lỡ miệng tiết lộ âm mưu sắp cắt sạch nguồn đường mật mía Lĩnh Nam của bạn — thời khắc quyết định để đáp trả lũ cáo già ngay giữa đại sảnh đã tới!',
      ],
      choices: [
        {
          id: 'q9g_bold_accept',
          text: 'Mỉm cười thong dong đặt chén trà cạch xuống bàn: từ chối lời mua chuộc rẻ mạt, hiên ngang nhận lời thách đấu Đại Hội Ngự Trà và lập tức về chuẩn bị đối phó âm mưu đường mật Lĩnh Nam',
          nextNodeId: 'ch10_sugar_war',
          highlight: true,
          effects: { fame: 14, bonds: 10 },
        },
        {
          id: 'q9g_divide_guild',
          text: 'Nhận ra vài chưởng quỹ trà lâu nhỏ ngồi cuối hàng cũng đang bị Thẩm Vạn Phú chèn ép, bạn khéo léo nói lời ôn hòa tôn trọng trà đạo truyền thống và ngầm gieo lời mời hợp tác với những người bị gạt ra rìa',
          nextNodeId: 'ch10_spice_alliance',
          effects: { bonds: 14, capital: 10 },
        },
        {
          id: 'q9g_lose_temper',
          text: 'Mất kiểm soát trước lời khinh miệt, hất đổ khay trà cổ trên bàn Hội Trà Lầu rồi lớn tiếng đặt cược thêm toàn bộ gia sản Hạ Ký nếu chẳng may thua cuộc thi Ngự Trà',
          nextNodeId: 'ch10_sugar_war',
          isPenaltyTrap: true,
          effects: { capital: -20, fame: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['thach dau', 'tu choi', 'nhan loi', 'du thi', 'duong mat'],
          response:
            'Khí chất bất khuất của bạn giữa đại sảnh Hội Trà Lầu khiến đám cáo già im phăng phắc — còn bạn đã kịp nắm thóp âm mưu bóp nghẹt đường mật Lĩnh Nam trước cả khi rời cửa!',
          targetNodeId: 'ch10_sugar_war',
          effects: { fame: 14, bonds: 10 },
        },
        {
          keywords: ['hop tac', 'chia re', 'on hoa', 'chuong quy nho'],
          response:
            'Lời nói vừa mềm mỏng vừa sắc sảo của bạn lập tức chạm đúng nỗi ấm ức của hai vị chủ quán trà nhỏ bị Thẩm Vạn Phú bóc lột — đêm đó họ liền lén tới cửa sau Hạ Ký xin kết minh!',
          targetNodeId: 'ch10_spice_alliance',
          effects: { bonds: 14, capital: 10 },
        },
        {
          keywords: ['hat do', 'dat cuoc', 'mat binh tinh', 'gia san'],
          response:
            'Thẩm Vạn Phú cười ha hả lập tức cho người chép giấy cược có mười vị chưởng quỹ làm chứng — bạn tự tay trói mình vào thế cực kỳ bất lợi về cả tiền bạc lẫn thanh danh.',
          targetNodeId: 'ch10_sugar_war',
          effects: { capital: -20, fame: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_sugar_war',
      defaultCustomReaction:
        'Bạn ngẩng cao đầu rời khỏi đại sảnh Hội Quán Trà Lầu, biết rõ rằng ba mươi ngày tới sẽ là trận quyết chiến định đoạt ngôi vị số một của giới trà kinh thành.',
    },

    // =========================================================================
    // CHƯƠNG 10 — THƯƠNG CHIẾN ĐƯỜNG ĐEN TRƯỚC THỀM ĐẠI THỌ
    // =========================================================================
    ch10_sugar_war: {
      id: 'ch10_sugar_war',
      chapter: 10,
      chapterTitle: 'Thương chiến đường đen tại bến sông Kinh Thành',
      location: 'Kho hàng bến sông Lạc Thủy · Mười ngày trước Đại Hội Ngự Trà',
      paragraphs: [
        'Sương sớm phủ trắng mặt sông Lạc Thủy khi những đoàn thuyền buôn từ phương Nam vừa cập bến, mang theo mặt hàng quý giá nhất mùa thu: đường mật mía cô thủ công vùng Lĩnh Nam — linh hồn tạo nên hương thơm cháy nhẹ đặc trưng cho những viên trân châu đường đen trứ danh của Hạ Ký. Thế nhưng khi bạn cùng A Mạch mang túi bạc tới kho bến sông như thường lệ, toàn bộ năm mươi sọt đường đen thượng hạng đã bị đóng dấu chữ **“Thẩm”** đỏ chót!',
        'Tên quản kho bến sông cười cầu tài nhưng giọng đầy vẻ bất lực: “Hạ chưởng quỹ tới muộn một bước rồi! Sáng tinh mơ hôm nay, Thẩm hội trưởng cùng thương hội Muối Đường đã vung bạc mua đứt sạch sành sanh cả chuyến tàu này, thậm chí đặt cọc luôn hai chuyến tháng sau! Bây giờ muốn mua đường đen Lĩnh Nam trong kinh thành, chỉ có thể sang cửa hàng phân phối của thương hội — mà giá họ vừa hét lên gấp năm lần ngày thường!”',
        'Đúng lúc đó, một tên cò mồi ăn mặc bảnh bao từ góc kho bước ra chắp tay cười giả lả: “Hạ cô nương đừng lo lắng quá! Thương hội chúng tôi rất trọng chữ tín — nếu Hạ Ký cần gấp mười sọt đường để kịp bán và dự thi Ngự Trà, chỉ cần chồng đủ hai trăm năm mươi lượng bạc mặt là ta giao hàng ngay tận cửa!” Nhìn nụ cười đầy toan tính của gã kia, bạn thừa hiểu Thẩm Vạn Phú muốn dùng một mũi tên bắn trúng hai đích: hoặc ép bạn cạn kiệt ngân khố vì mua đường giá cắt cổ, hoặc làm bạn mất nguyên liệu chủ lực ngay trước thềm cuộc thi cung đình!',
        'May thay, Cố Minh Hiên vốn đã sớm điều tra sổ thuế hải quan cũ và gửi cho bạn một tờ bản đồ vẽ tay chi tiết: cách cổng Nam kinh thành hai mươi dặm, dọc bãi bồi ven sông có hơn chục hộ nông dân trồng giống mía tím địa phương. Vì quy mô nhỏ lẻ và chưa biết cách lọc mật nên bấy lâu nay thương hội lớn không thèm ngó ngàng tới — nhưng với kỹ nghệ cô đường bằng vôi sống gạn trong và nấu hai lửa của thế kỷ hai mươi mốt, bạn hoàn toàn có thể tự lập xưởng cô ra loại **đường đen tươi sạch** còn thơm gấp bội hàng Lĩnh Nam!',
        'Còn đúng mười ngày nữa là tới Đại Hội Ngự Trà. Giữa bến sông ồn ã tiếng khuân vác, bạn phải quyết định đòn phản công kinh tế táo bạo nhất từ trước tới nay để phá vỡ thế độc quyền tàn bạo của Thẩm Vạn Phú.',
      ],
      briefParagraphs: [
        'Mười ngày trước Đại Hội Ngự Trà, Thẩm Vạn Phú liên kết thương hội Muối Đường thu mua sạch toàn bộ lô đường mật mía Lĩnh Nam tại bến sông rồi hét giá bán lại gấp năm lần hòng bóp chết Hạ Ký.',
        'Nhờ bản đồ sổ thuế của Cố Minh Hiên, bạn phát hiện vùng bãi bồi cổng Nam có hàng chục hộ nông dân trồng mía tím nhỏ lẻ — cơ hội để tự chủ nguồn đường đen hoặc lập liên minh phá thế độc quyền!',
      ],
      choices: [
        {
          id: 'q10s_own_mill',
          text: 'Cười khẩy từ chối tên cò mồi, lập tức thuê xe bò cùng A Mạch xuống bãi bồi cổng Nam thu mua tận gốc mía tím của nông dân và dựng lò cô đường đen thủ công sạch ngay tại xưởng riêng của Hạ Ký',
          nextNodeId: 'ch11_palace_rehearsal',
          highlight: true,
          effects: { capital: 14, fame: 12 },
        },
        {
          id: 'q10s_farmer_coop',
          text: 'Không chỉ mua mía mà còn ký khế ước bao tiêu lâu dài giúp nông dân cổng Nam thoát nghèo, đồng thời mời nhóm tiểu thương đang bị Hội Trà Lầu chèn ép cùng góp sức mở rộng mạng lưới cung ứng',
          nextNodeId: 'ch11_franchise_spark',
          effects: { bonds: 14, capital: 10 },
        },
        {
          id: 'q10s_overpay_sugar',
          text: 'Sợ không kịp thời gian tự nấu đường sẽ lỡ mất kỳ thi Ngự Trà, bấm bụng dốc sạch bạc dự phòng mua lại mười sọt đường đen giá cắt cổ gấp năm lần từ chính tay cò mồi của Thẩm Vạn Phú',
          nextNodeId: 'ch11_palace_rehearsal',
          isPenaltyTrap: true,
          effects: { capital: -24, bonds: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['cong nam', 'tu nau', 'mia tim', 'xuong duong', 'nong dan'],
          response:
            'Chỉ sau ba ngày dựng lò cô mật bằng kỹ thuật gạn trong hiện đại, những mẻ đường đen mía tím thơm nồng bóng mẩy ra lò với giá vốn rẻ bằng một phần tư — khiến thương hội Muối Đường ôm cả núi đường Lĩnh Nam chết đứng!',
          targetNodeId: 'ch11_palace_rehearsal',
          effects: { capital: 14, fame: 12 },
        },
        {
          keywords: ['bao tieu', 'lien minh', 'tieu thuong', 'hop tac'],
          response:
            'Bản khế ước bao tiêu công bằng của bạn khiến cả làng mía cổng Nam và hàng loạt tiểu thương phố chợ tôn Hạ Ký làm chỗ dựa tinh thần, gieo mầm cho một liên minh thương mại chưa từng có!',
          targetNodeId: 'ch11_franchise_spark',
          effects: { bonds: 14, capital: 10 },
        },
        {
          keywords: ['mua lai', 'gap nam', 'co moi', 'chap nhan'],
          response:
            'Hai trăm năm mươi lượng bạc chảy thẳng vào túi Thẩm Vạn Phú chỉ để đổi lấy mười sọt đường — quỹ dự phòng của Hạ Ký cạn kiệt thê thảm trong tiếng cười khoái trá của đối thủ.',
          targetNodeId: 'ch11_palace_rehearsal',
          effects: { capital: -24, bonds: -12 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_palace_rehearsal',
      defaultCustomReaction:
        'Bạn kiên quyết không khuất phục trước trò đầu cơ ép giá, tự mình mở ra một con đường cung ứng mới khiến cả thương hội Muối Đường phải ngỡ ngàng.',
    },

    ch10_spice_alliance: {
      id: 'ch10_spice_alliance',
      chapter: 10,
      chapterTitle: 'Liên minh hoa quế và mật ong rừng',
      location: 'Sân sau Hạ Ký Trà Lầu · Chiều thu lộng gió',
      paragraphs: [
        'Đúng như bạn tiên liệu từ sớm, chưa đầy hai ngày sau khi danh sách Đại Hội Ngự Trà công bố, Thẩm Vạn Phú đã bắt tay thương hội Muối Đường khóa chặt toàn bộ nguồn đường đen Lĩnh Nam vào kinh thành, đẩy giá tăng vọt gấp năm lần. Mấy vị chưởng quỹ trà lâu nhỏ từng ngầm bắt tay với bạn hớt hải chạy tới hậu viện Hạ Ký, mặt mày lo lắng: “Hạ cô nương ơi, bọn Thẩm gia định ép chết hết tất cả chúng ta trước ngày đại lễ! Không có đường mật Lĩnh Nam, trà sữa trân châu sao giữ nổi hương vị?”',
        'Nhưng trái ngược với vẻ cuống quýt của mọi người, bạn lại đang ung dung đảo trên chảo gang một mẻ **hoa quế vàng khô** thơm nức cùng những chum **mật ong rừng nguyên chất** vừa thu mua từ sơn dân vùng Tây Bắc. Bạn mỉm cười nâng chiếc thìa gỗ múc dòng mật vàng óng ánh: “Ai bảo trà sữa nhất định chỉ có mỗi đường đen mới ngon? Đường đen hợp mùa xuân hạ đậm đà, còn tiết trời thu mát mẻ thế này — và nhất là để dâng lên bậc tôn quý tuổi cao như Hoàng Thái Hậu — vị ngọt thanh dịu của **mật ong hoa quế** và **trân châu khoai môn gạo rang** mới chính là cực phẩm!”',
        'Cả đám chưởng quỹ nhỏ nghe xong đều trợn tròn mắt rồi đồng loạt vỗ đùi tán thưởng! Nhờ chủ động dự phòng trước, bạn không hề bị động trước chiêu đầu cơ đường đen của Thẩm Vạn Phú. Trái lại, hàng chục tiểu thương bán mật ong, trà hoa và nông sản địa phương vốn lâu nay bị Hội Trà Lầu chèn ép nay đều muốn quy tụ dưới ngọn cờ của Hạ Ký để lập nên một **Liên Minh Cung Ứng Tự Do** không phụ thuộc vào bọn đầu cơ.',
        'Trong lúc bàn bạc, một chủ tiệm bánh ngọt lâu năm ở cửa Tây bất ngờ đặt ra một đề xuất khiến tim bạn đập rộn ràng: “Hạ cô nương, quán chúng tôi bán bánh ế lắm rồi. Nếu cô nương chịu dạy chúng tôi cách pha mấy món trà hoa quả, trà sữa hoa quế chuẩn vị và cho treo tấm biển phân hiệu Hạ Ký, chúng tôi nguyện chỉ nhập cốt trà và trân châu từ xưởng của cô và chia lợi nhuận sòng phẳng!”',
        'Đó chính là tia lửa của mô hình **Nhượng quyền thương hiệu (Franchise)** — thứ vũ khí từng tạo nên những đế chế đồ uống tỷ đô ở thế kỷ hai mươi mốt! Song cùng lúc ấy, Cố Minh Hiên cũng gửi mật thư báo rằng cần bạn sớm sang phủ Trấn Quốc Công diễn tập lễ nghi tiến cung trước Đại Hội Ngự Trà.',
      ],
      briefParagraphs: [
        'Thẩm Vạn Phú khóa sạch đường đen Lĩnh Nam nhưng bị bạn hóa giải ngoạn mục nhờ dòng mật ong hoa quế và trân châu khoai môn gạo rang chuẩn bị từ trước — thậm chí còn quy tụ được cả nhóm tiểu thương bị chèn ép.',
        'Một chủ tiệm cửa Tây bất ngờ đề nghị xin học nghề và treo biển phân hiệu Hạ Ký, mở ra tia lửa cho mô hình nhượng quyền đầu tiên của Đại Cảnh — đồng thời Cố Minh Hiên cũng gửi thư hẹn sang phủ diễn tập lễ nghi tiến cung.',
      ],
      choices: [
        {
          id: 'q10a_build_franchise',
          text: 'Nắm bắt ngay cơ hội vàng: giữ chân nhóm tiểu thương uy tín nhất lại bàn thảo kế hoạch lập chuỗi “Hạ Ký Phân Hiệu” phủ khắp bốn cửa thành bằng quy trình chuẩn hóa chặt chẽ',
          nextNodeId: 'ch11_franchise_spark',
          highlight: true,
          effects: { capital: 14, fame: 12 },
        },
        {
          id: 'q10a_palace_focus',
          text: 'Tạm ký khế ước cung ứng mật ong hoa quế ổn định hậu phương, sau đó lập tức tới phủ Trấn Quốc Công cùng Cố Minh Hiên tìm hiểu khẩu vị thật sự của Hoàng Thái Hậu trước ngày thi',
          nextNodeId: 'ch11_palace_rehearsal',
          effects: { bonds: 14, fame: 10 },
        },
        {
          id: 'q10a_speculate_sugar',
          text: 'Thấy giá đường đen đang sốt cao, bạn nổi lòng tham dốc sạch vốn nhàn rỗi đi gom thêm đường cát trắng chợ đen định đầu cơ bán ngược lại kiếm lời trước khi lo chuyện cuộc thi',
          nextNodeId: 'ch11_palace_rehearsal',
          isPenaltyTrap: true,
          effects: { capital: -22, fame: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['nhuong quyen', 'phan hieu', 'bon cua thanh', 'tieu thuong', 'chuoi'],
          response:
            'Ý tưởng “Nhượng quyền phân hiệu” với cốt trà độc quyền khiến cả nhóm tiểu thương sáng mắt như thấy trời quang — một đội quân đồng minh thương mại của Hạ Ký chính thức hình thành!',
          targetNodeId: 'ch11_franchise_spark',
          effects: { capital: 14, fame: 12 },
        },
        {
          keywords: ['dien tap', 'thai hau', 'co minh hien', 'khau vi', 'phu tran quoc'],
          response:
            'Sau khi ổn định hậu phương mật hoa quế, bạn mang hộp mẫu trà mới thẳng tiến phủ Trấn Quốc Công để chuẩn bị đòn chí mạng ngay trên sân khấu cung đình.',
          targetNodeId: 'ch11_palace_rehearsal',
          effects: { bonds: 14, fame: 10 },
        },
        {
          keywords: ['dau co', 'gom duong', 'cho den', 'kiem loi'],
          response:
            'Thẩm Vạn Phú bất ngờ xả hàng dìm giá ngay hôm sau khiến lô đường chợ đen bạn ôm lỗ nặng — bài học nhớ đời về việc chạy theo trò cờ bạc của đối thủ!',
          targetNodeId: 'ch11_palace_rehearsal',
          effects: { capital: -22, fame: -14 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_franchise_spark',
      defaultCustomReaction:
        'Không sa lầy vào trò chơi độc quyền của Thẩm Vạn Phú, bạn mở ra hướng đi hoàn toàn mới bằng sự sáng tạo và lòng tin của giới tiểu thương kinh thành.',
    },

    // =========================================================================
    // CHƯƠNG 11 — CẠM BẪY CUNG ĐÌNH & MÔ HÌNH NHƯỢNG QUYỀN
    // =========================================================================
    ch11_palace_rehearsal: {
      id: 'ch11_palace_rehearsal',
      chapter: 11,
      chapterTitle: 'Buổi thử trà bí mật và vị thái giám giả mạo',
      location: 'Hậu viện phủ Trấn Quốc Công · Ba ngày trước Đại Hội Ngự Trà',
      paragraphs: [
        'Hậu viện phủ Trấn Quốc Công tĩnh mịch rợp bóng trúc xanh, hương trà thơm thoang thoảng trong gian thủy tạ bên hồ sen tàn. Cố Minh Hiên đã đích thân mời tới một nhân vật vô cùng đặc biệt: **Lão công công Tôn Phúc** — người từng hầu cận phòng trà điện Từ Ninh suốt ba mươi năm mới vừa cáo lão hồi hương. Sau khi nhấp thử ly trà sữa trân châu đường đen bản gốc của bạn, lão công công vuốt nhẹ tay áo, chậm rãi lắc đầu đầy thâm ý.',
        '“Hạ cô nương tay nghề quả thực tuyệt diệu, hương vị béo thơm này ngoài cung chắc chắn vạn người mê,” lão Tôn Phúc hạ giọng thì thầm. “Nhưng Hoàng Thái Hậu nay đã lục tuần, gần đây tỳ vị yếu nên rất kỵ đồ ngọt gắt và quá béo ngấy! Thứ duy nhất khiến người luôn xúc động nhớ mãi chính là mùi **cốm gạo rang** và **hoa quế mùa thu** thuở thiếu nữ ở cố hương Giang Nam. Cô nương nhớ kỹ: trà dâng điện Từ Ninh phải thanh như sương sớm, hậu vị ngọt dịu lắng sâu, tuyệt đối đừng phô trương quá đà!”',
        'Lời vàng ngọc ấy như mở toang cánh cửa bí mật trong đầu bạn! Bạn lập tức ghi chép công thức nâng cấp: nền trà Ô Long nhài ủ lạnh phối sữa hạnh nhân thanh béo, lớp kem tuyết mỏng nhẹ thoang thoảng muối biển, thêm trân châu khoai môn gạo rang dẻo mềm tẩm chút mật hoa quế vàng ươm. Cố Minh Hiên đứng bên cạnh mài mực giúp bạn, ánh mắt dịu dàng khẽ trêu: “Nhìn dáng vẻ nàng chăm chú nghiên cứu món mới, ta cứ ngỡ nàng sắp phát minh ra thuốc trường sinh bất lão đến nơi rồi.”',
        'Thế nhưng ngay khi buổi thử trà vừa kết thúc vào chạng vạng, một gã đàn ông mặc áo dài xanh lam kiểu thái giám phủ Nội Vụ, tay cầm phong công văn đỏ, hùng hổ tới gõ cổng sau Hạ Ký nơi A Mạch đang đóng gói nguyên liệu dự thi. Gã hất hàm giọng the thé: “Phụng lệnh Tổng quản Nội Vụ phủ! Trước khi vào Ngự Hoa Viên, toàn bộ hũ trà, mật hoa và bột trân châu của Hạ Ký phải giao nộp về kho cung để kiểm duyệt độc tố trước hai ngày! Mau khuân hết ra đây kẻo mang tội khi quân!”',
        'A Mạch vội vàng chạy sang phủ Trấn Quốc Công báo tin cho bạn. Một cơn ớn lạnh chạy dọc sống lưng: theo quy củ lão Tôn Phúc vừa dặn, việc kiểm độc chỉ diễn ra trực tiếp tại cổng Ngự Hoa Viên vào sáng ngày thi, làm gì có chuyện thu nguyên liệu trước hai ngày! Đây rõ ràng là đòn đánh tráo hoặc hạ độc vào nguyên liệu dự thi của kẻ nào đó có móc nối trong Nội Vụ phủ!',
      ],
      briefParagraphs: [
        'Nhờ lão công công từng hầu cận điện Từ Ninh chỉ điểm, bạn biết Hoàng Thái Hậu kỵ đồ ngọt gắt nhưng rất nhớ hương gạo rang và hoa quế thuở thiếu thời — từ đó sáng tạo ra tuyệt phẩm dự thi hoàn hảo.',
        'Ngay chạng vạng, một kẻ xưng là thái giám phủ Nội Vụ bất ngờ tới đòi thu giữ toàn bộ hũ nguyên liệu dự thi của Hạ Ký “kiểm duyệt trước hai ngày” — dấu hiệu rõ rệt của một cái bẫy đánh tráo độc hiểm!',
      ],
      choices: [
        {
          id: 'q11p_expose_fake',
          text: 'Nhờ Cố Minh Hiên mang ngay lệnh bài phủ Trấn Quốc Công ra đối chiếu ấn triện công văn, lật tẩy tại chỗ gã thái giám giả mạo ăn tiền của Thẩm Vạn Phú và âm thầm hoàn thiện công thức Trà Sữa Gạo Rang Hoa Quế',
          nextNodeId: 'ch12_empress_tasting',
          highlight: true,
          effects: { fame: 14, bonds: 14 },
        },
        {
          id: 'q11p_decoy_box',
          text: 'Giữ vẻ mặt ngoan ngoãn niêm phong giao cho gã kia một hòm nguyên liệu phổ thông làm mồi nhử, còn toàn bộ trà thượng hạng và mật hoa quế thật thì giấu kỹ trong hòm gỗ trắc do A Mạch canh gác suốt đêm',
          nextNodeId: 'ch12_imperial_contest',
          effects: { capital: 12, fame: 12 },
        },
        {
          id: 'q11p_hand_over',
          text: 'Nghe hai chữ “khi quân” liền chột dạ sợ đắc tội người trong cung, vội vàng ra lệnh cho A Mạch giao sạch toàn bộ hũ trà quý và trân châu đã chuẩn bị suốt tuần cho gã kia mang đi mà không kiểm tra kỹ',
          nextNodeId: 'ch12_imperial_contest',
          isPenaltyTrap: true,
          effects: { fame: -22, capital: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['doi chieu', 'lenh bai', 'lat tay', 'gia mao', 'co minh hien'],
          response:
            'Vừa thấy lệnh bài phủ Trấn Quốc Công và con dấu triện giả bị chỉ rõ nét khắc sai, tên thái giám rởm sợ vỡ mật quỳ rạp khai tuột chuyện quản sự Hội Trà Lầu thuê hắn tới rắc muối đắng vào trà của bạn!',
          targetNodeId: 'ch12_empress_tasting',
          effects: { fame: 14, bonds: 14 },
        },
        {
          keywords: ['moi nhu', 'giau ky', 'nguyen lieu that', 'hom go', 'a mach'],
          response:
            'Gã gian tế hớn hở ôm hòm nguyên liệu rởm mang đi phá hoại mà không hề biết toàn bộ tinh hoa thật sự của Hạ Ký vẫn đang an toàn tuyệt đối trong tay bạn và A Mạch!',
          targetNodeId: 'ch12_imperial_contest',
          effects: { capital: 12, fame: 12 },
        },
        {
          keywords: ['giao nop', 'dua het', 'so hai', 'khi quan'],
          response:
            'Hai ngày sau khi nhận lại hòm nguyên liệu trước giờ thi, toàn bộ lá trà quý đã bị tráo thành trà mốc còn hũ mật thì bị pha nước muối đắng nghét — bạn phải chạy đôn chạy đáo mua gấp đồ thay thế tốn cả đống bạc!',
          targetNodeId: 'ch12_imperial_contest',
          effects: { fame: -22, capital: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_imperial_contest',
      defaultCustomReaction:
        'Tỉnh táo trước những cái bẫy mang danh cung đình, bạn bảo toàn nguyên vẹn bí quyết lẫn nguyên liệu tinh túy nhất cho giờ phút quyết định tại Ngự Hoa Viên.',
    },

    ch11_franchise_spark: {
      id: 'ch11_franchise_spark',
      chapter: 11,
      chapterTitle: 'Mô hình nhượng quyền đầu tiên của Đại Cảnh',
      location: 'Sảnh hậu viện Hạ Ký Trà Lầu · Đêm trước đại lễ',
      paragraphs: [
        'Ngọn đèn dầu sáng rực suốt canh hai trên chiếc bàn dài ở hậu viện Hạ Ký. Trước mặt bạn là năm vị chủ tiệm nhỏ uy tín nhất từ bốn cửa thành Đông – Tây – Nam – Bắc kinh thành: có chú Trần bán chè đậu đỏ ở cửa Nam, cô Bảy bán bánh hoa quế ở cửa Tây, hai vợ chồng anh Lý ở cửa Bắc và bác Ngô thợ trà lâu năm ở phố Đông. Tất cả đều đang chăm chú lắng nghe bản kế hoạch kỳ diệu chưa từng xuất hiện trong lịch sử thương mại cổ đại mà bạn vừa trải ra trên giấy Tuyên Thành.',
        '“Chúng ta sẽ không đánh lẻ để Hội Quán Trà Lầu bóp chết từng người nữa,” giọng bạn trong trẻo đầy sức hút. “Từ hôm nay, tôi lập ra hệ thống **Hạ Ký Phân Hiệu**. Các vị không cần tự mày mò công thức hay lo bị Thẩm Vạn Phú cắt nguồn nguyên liệu. Xưởng trung tâm của Hạ Ký sẽ cung cấp độc quyền cốt trà rang, bột trân châu chuẩn hóa và mật mía hoa quế sạch mỗi sáng; đổi lại, mỗi phân hiệu được treo biển gỗ khắc dấu **Hạ Ký**, bán đồng giá, tuân thủ nghiêm ngặt ba quy tắc vệ sinh và chia hai thành doanh thu bản quyền!”',
        'Cả gian phòng lặng đi đúng ba nhịp rồi bùng lên tiếng vỗ tay rào rào! Bác Ngô cảm động tới mức run cả chòm râu: “Trời ơi, làm như vậy thì dù ở góc thành nào dân chúng cũng được uống trà sữa Hạ Ký chuẩn vị mà chẳng phải xếp hàng hai canh giờ ở hồ Liễu! Mà bọn Thẩm Vạn Phú có muốn phá cũng không thể nào phá nổi cùng lúc sáu quán phủ kín cả bốn cửa thành!”',
        'Thế nhưng ngay ngoài sân cũng đã có thêm hơn mười lăm gã chủ tiệm tạp hóa, quán rượu nhỏ nghe tin đồn kéo tới năn nỉ xin nộp bạc mua ngay biển hiệu Hạ Ký. Có gã còn vỗ ngực hứa chồng luôn năm mươi lượng bạc mặt ngay đêm nay chỉ để được treo tấm biển Hạ Ký vào sáng mai mà không cần qua khóa học pha chế hay kiểm tra vệ sinh bếp núc.',
        'Trong kinh doanh nhượng quyền, tốc độ mở rộng mang lại núi bạc trước mắt, nhưng kiểm soát chất lượng mới là sinh mệnh sống còn của thương hiệu. Chỉ cần một phân hiệu làm ăn gian dối bán đồ bẩn, cái tên Hạ Ký sẽ sụp đổ dây chuyền ngay trước thềm Đại Hội Ngự Trà!',
      ],
      briefParagraphs: [
        'Bạn trình bày mô hình “Nhượng quyền thương hiệu cổ trang — Hạ Ký Phân Hiệu” trước nhóm tiểu thương bốn cửa thành: xưởng trung tâm cấp cốt trà và trân châu chuẩn hóa, tạo thành liên minh đánh gãy thế độc quyền của Hội Trà Lầu.',
        'Hơn mười lăm chủ tiệm lạ mặt lập tức kéo tới vung bạc đòi mua gấp biển hiệu mà không muốn qua kiểm duyệt chất lượng — bạn phải quyết định giữa tăng trưởng bền vững hay thu bạc nóng tức thì!',
      ],
      choices: [
        {
          id: 'q11f_strict_standard',
          text: 'Kiên quyết từ chối đám chủ tiệm ham lợi nhanh, soạn bản “Điều Lệ Hạ Ký Mười Điều” chặt chẽ về vệ sinh và tỷ lệ pha chế — chỉ chọn đúng năm chủ quán tâm huyết nhất mở chuỗi phân hiệu chuẩn mực đầu tiên',
          nextNodeId: 'ch12_imperial_contest',
          highlight: true,
          effects: { capital: 16, fame: 12 },
        },
        {
          id: 'q11f_support_honest',
          text: 'Miễn luôn tiền cọc ban đầu cho năm gia đình tiểu thương nghèo chịu khó học nghề nghiêm túc, tự tay đào tạo họ suốt hai ngày đêm — lấy chữ Tín và lòng người làm nền móng bất khả xâm phạm',
          nextNodeId: 'ch12_empress_tasting',
          effects: { bonds: 16, fame: 10 },
        },
        {
          id: 'q11f_sell_mass_brand',
          text: 'Thấy bạc mặt trước mắt quá hấp dẫn, gật đầu bán luôn biển hiệu Hạ Ký đại trà cho tất cả hai mươi quán trong đêm để gom ngay trăm lượng bạc mà chẳng thèm kiểm tra tay nghề hay bếp núc của họ',
          nextNodeId: 'ch12_imperial_contest',
          isPenaltyTrap: true,
          effects: { fame: -22, bonds: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['dieu le', 'chat che', 'nam quan', 'tieu chuan', 'tu choi'],
          response:
            'Bản “Điều Lệ Hạ Ký Mười Điều” chuẩn mực khiến cả năm vị chưởng quỹ phân hiệu tâm phục khẩu phục — từng ly trà ra lò ở bốn cửa thành đều thơm ngon đồng nhất như chính tay bạn pha!',
          targetNodeId: 'ch12_imperial_contest',
          effects: { capital: 16, fame: 12 },
        },
        {
          keywords: ['mien coc', 'ho tro', 'chu tin', 'dao tao', 'gia dinh ngheo'],
          response:
            'Tấm lòng nghĩa hiệp của Hạ chưởng quỹ lan truyền khắp bốn cửa thành trong một đêm — đến cả tai các vị cung nữ đi mua đồ bên ngoài, gieo thiện cảm lớn trước giờ bạn tiến vào điện Từ Ninh!',
          targetNodeId: 'ch12_empress_tasting',
          effects: { bonds: 16, fame: 10 },
        },
        {
          keywords: ['ban dai tra', 'hai muoi quan', 'gom bac', 'khong kiem tra'],
          response:
            'Chỉ sau hai ngày, mấy quán mua biển hiệu vội vàng đã pha trà loãng toẹt với trân châu sống sượng bán kiếm lời — khách hàng khắp kinh thành mắng chửi cái tên Hạ Ký không tiếc lời!',
          targetNodeId: 'ch12_imperial_contest',
          effects: { fame: -22, bonds: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_imperial_contest',
      defaultCustomReaction:
        'Bạn đặt chữ Tín lên hàng đầu, xây dựng mạng lưới phân hiệu Hạ Ký vững chắc sẵn sàng tung đòn quyết định sau Đại Hội Ngự Trà.',
    },

    // =========================================================================
    // CHƯƠNG 12 — ĐẠI HỘI NGỰ TRÀ TRƯỚC MẶT HOÀNG THÁI HẬU
    // =========================================================================
    ch12_imperial_contest: {
      id: 'ch12_imperial_contest',
      chapter: 12,
      chapterTitle: 'Bếp than bị phá giữa Ngự Hoa Viên',
      location: 'Ngự Hoa Viên trước điện Từ Ninh · Giờ Thìn ngày đại thọ',
      paragraphs: [
        'Cờ phướn ngũ sắc bay phần phật dưới bầu trời thu trong vắt của tử cấm thành. Trước bậc thềm bạch ngọc điện Từ Ninh, **Hoàng Thái Hậu Tạ thị** khoác phượng bào màu tím sẫm thêu hoa mẫu đơn vàng ngồi đoan trang trên bảo tọa, bên cạnh là Hoàng đế và hơn trăm vị vương tôn, quận chúa cùng các đại thần triều đình. Sáu quán trà danh tiếng nhất kinh thành đã dàn hàng ngang trên sáu bàn pha chế gỗ hương, khói trà thơm ngào ngạt hòa cùng hương cúc vàng nở rộ khắp vườn ngự.',
        'Đứng ở vị trí trung tâm, **Thẩm Vạn Phú** khoác áo gấm thêu kim tuyến kiêu hãnh dâng lên chén **“Long Tỉnh Hoàng Kim Đệ Nhất Xuân”** hái từ ba cây trà cổ thụ ngàn năm, pha bằng nước sương mai hứng trên lá sen lúc canh năm. Vừa đặt khay ngọc lên bàn giám khảo, lão liền quay sang hướng quầy gỗ mộc mạc của bạn, cất giọng sang sảng đầy cay độc: “Khởi bẩm Thái Hậu, trà đạo Đại Cảnh ngàn năm thanh khiết! Hôm nay có kẻ đem thứ nước trộn sữa bò với bột dẻo chốn chợ búa vào chốn tôn nghiêm này, thần e rằng làm vấy bẩn thanh danh đại lễ!”',
        'Những tiếng xì xào lập tức nổi lên trong hàng quan văn bảo thủ. Hoàng Thái Hậu khẽ nâng mi mắt nhìn về phía bạn, ánh nhìn uy nghiêm nhưng ẩn chứa tia tò mò: “Trà ngon hay dở phải để đầu lưỡi phân định. Hạ thị, đến lượt ngươi rồi — hãy dâng tuyệt phẩm của quán ngươi lên đây!”',
        'Bạn cúi đầu hành lễ đoan trang rồi bước tới bếp lò đồng của mình. Thế nhưng ngay khoảnh khắc cầm quạt nan thổi lửa để đun sôi nồi nước cốt trà sữa và sên lớp đường hoa quế, tim bạn chợt thót lại một nhịp! Những cục than hoa trong lò chỉ xèo lên vài làn khói trắng đục cay mắt rồi tắt ngấm — ai đó đã lén tưới **nước muối ẩm** lên toàn bộ thùng than dự phòng của bạn ngay trước giờ khai hội! Thời gian quy định chỉ còn đúng một khắc đồng hồ (mười lăm phút); nhìn sang bên cạnh, khóe môi Thẩm Vạn Phú đã nhếch lên nụ cười độc địa chờ xem bạn mất mặt trắng tay trước mặt Thái Hậu!',
        'Giữa hàng trăm cặp mắt dõi theo nín thở, mồ hôi rịn nhẹ nơi thái dương nhưng đầu óc cô chủ tiệm trà sữa thế kỷ hai mươi mốt vẫn sắc lạnh như dao. Trong hòm gỗ của bạn có sẵn một bình bạc cao cổ hai lớp nắp kín, vò đá tuyết sạch lấy từ hầm băng ngự thiện, nước cốt **Trà Lài Ô Long ủ lạnh qua đêm**, sữa hạnh nhân tươi thanh mát và hũ mật hoa quế thơm lừng. Ở phía rìa sân, Cố Minh Hiên cũng đang ra dấu tay báo hiệu hắn đã xin sẵn khẩu lệnh mượn lò than dự phòng của đội ngự thiện nếu bạn cần lửa gấp!',
      ],
      briefParagraphs: [
        'Giữa Đại Hội Ngự Trà rực rỡ trước điện Từ Ninh, Thẩm Vạn Phú vừa dâng danh trà ngàn vàng vừa mỉa mai trà sữa Hạ Ký là thứ “tạp nham chợ búa” làm ô uế trà đạo.',
        'Đúng tới lượt bạn pha chế thì phát hiện toàn bộ than hoa của quầy mình bị kẻ gian lén tưới nước muối ẩm không thể nhóm lửa — chỉ còn đúng một khắc đồng hồ để bạn ứng biến ngoạn mục trước mặt Hoàng Thái Hậu!',
      ],
      choices: [
        {
          id: 'q12c_cold_shaker',
          text: 'Bỏ hẳn bếp than — bình tĩnh bước ra trước ngự tiền trình diễn kỹ nghệ “Lắc Bình Bạc Băng Tuyết” (Shaker cổ trang) có một không hai, pha món “Trà Lài Hoa Quế Sữa Hạnh Nhân Kem Tuyết” mát rượi thanh tao ngay giữa trưa thu nắng ấm',
          nextNodeId: 'ch13_grand_counterattack',
          highlight: true,
          effects: { fame: 16, bonds: 12 },
        },
        {
          id: 'q12c_backup_stove',
          text: 'Gật đầu nhận tín hiệu của Cố Minh Hiên mượn ngay lò than ngự thiện, vừa khéo léo sên lớp đường hoa quế gạo rang ấm nóng vừa cất giọng dịu dàng kể câu chuyện về hạt trà dân gian hòa vị sữa ngọt gắn kết lòng người',
          nextNodeId: 'ch13_grand_counterattack',
          effects: { capital: 14, fame: 12 },
        },
        {
          id: 'q12c_public_outburst',
          text: 'Tức giận mất kiểm soát, chỉ thẳng mặt Thẩm Vạn Phú tố cáo lão phá hoại bếp than mà không có nhân chứng vật chứng, rồi cuống cuồng đổ nước nguội vào pha đại ly trà chưa tan hết bột dâng lên ngự án',
          nextNodeId: 'ch13_grand_counterattack',
          isPenaltyTrap: true,
          effects: { fame: -24, bonds: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['lac lanh', 'binh bac', 'shaker', 'bang tuyet', 'khong can lua'],
          response:
            'Tiếng đá tuyết va vào thành bình bạc *lách cách* nhịp nhàng theo động tác xoay cổ tay điệu nghệ của bạn khiến cả Ngự Hoa Viên sững sờ — ly trà sữa hoa quế kem tuyết mát rượi khiến Hoàng Thái Hậu uống xong liền rơi lệ cảm động!',
          targetNodeId: 'ch13_grand_counterattack',
          effects: { fame: 16, bonds: 12 },
        },
        {
          keywords: ['lo than', 'ngu thien', 'co minh hien', 'ke chuyen', 'gao rang'],
          response:
            'Bằng bản lĩnh điềm tĩnh và câu chuyện ấm áp về chén trà nuôi lớn dân thường, ly trà sữa gạo rang hoa quế nóng hổi của bạn đã hoàn toàn chinh phục trái tim vị Thái Hậu lục tuần!',
          targetNodeId: 'ch13_grand_counterattack',
          effects: { capital: 14, fame: 12 },
        },
        {
          keywords: ['to cao', 'cai nhau', 'pha dai', 'nuoc nguoi', 'noi nong'],
          response:
            'Cơn nóng nảy thất nghi trước ngự tiền cùng ly trà vón cục khiến các đại thần cau mày chê trách — dù Hoàng Thái Hậu rộng lượng không bắt tội, uy danh Hạ Ký vẫn chịu một đòn giáng nặng nề!',
          targetNodeId: 'ch13_grand_counterattack',
          effects: { fame: -24, bonds: -18 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_grand_counterattack',
      defaultCustomReaction:
        'Trong khoảnh khắc ngàn cân treo sợi tóc trước mặt Hoàng Thái Hậu, bạn giữ vững đôi tay vững vàng của người nghệ nhân để tạo nên chén trà làm chấn động cả cung đình.',
    },

    ch12_empress_tasting: {
      id: 'ch12_empress_tasting',
      chapter: 12,
      chapterTitle: 'Chén trà cố hương trong điện Từ Ninh',
      location: 'Thềm ngọc điện Từ Ninh · Vòng chung khảo Đại Hội Ngự Trà',
      paragraphs: [
        'Nhờ sự chuẩn bị kín kẽ từ trước, bạn xuất sắc vượt qua vòng sơ khảo để bước thẳng vào vòng đối đầu trực diện cuối cùng ngay trên thềm bạch ngọc điện Từ Ninh — chỉ còn đúng hai cái tên tranh ngôi vị quán quân: **Vạn Hương Lầu** của Thẩm Vạn Phú và **Hạ Ký Trà Lầu** của bạn! Hai bên hành lang, các vị phi tần, quận chúa đều nín thở ngóng chờ; hương hoa quế tháng Tám trong vườn ngự quyện cùng mùi trầm ấm áp khiến không gian vừa trang nghiêm vừa huyền diệu.',
        'Thẩm Vạn Phú bước lên trước, hai tay nâng chiếc chén ngọc bích đựng loại **“Long Tỉnh Hoàng Kim”** đắt ngang vàng ròng. Lão cao giọng diễn thuyết hoa mỹ về lễ nghi cổ điển, rồi cố ý liếc xéo sang bạn: “Thưa Thái Hậu, bậc đế vương tôn quý chỉ xứng dùng thanh trà nguyên bản hái từ đỉnh núi mây phủ. Thứ trà trộn sữa, trộn hạt bột của đám thương nhân phố chợ tuy hợp miệng trẻ con nhưng quá đỗi tầm thường, e rằng không xứng đứng chung hàng với trà đạo Đại Cảnh!”',
        'Hoàng Thái Hậu Tạ thị nhấp một ngụm nhỏ Long Tỉnh, gật đầu xã giao: “Trà thơm, hậu ngọt, Thẩm hội trưởng quả có lòng.” Sau đó, bà hướng ánh mắt hiền từ nhưng đầy quyền uy về phía bạn: “Còn Hạ cô nương? Ai gia nghe các cung nữ nhắc mãi về quán trà sữa bên hồ Liễu làm cả kinh thành mê mẩn. Hôm nay ngươi mang thứ gì tới thuyết phục ai gia rằng trà sữa cũng là một nhánh của trà đạo?”',
        'Bạn bình tĩnh vén tay áo, tự tay rót dòng **Trà Ô Long Nhài Gạo Rang** màu hổ phách trong veo hòa cùng lớp sữa hạnh nhân ấm dịu, điểm lên mặt một tầng kem tuyết mỏng nhẹ như mây thu, rồi thả từng viên trân châu khoai môn nhỏ xíu ướp **mật hoa quế vàng ươm**. Hương cốm gạo rang bùi thơm hòa cùng mùi hoa quế dịu dàng lập tức lan tỏa khắp bậc thềm điện Từ Ninh — không hề ngọt gắt, không hề ngấy béo, mà gợi lên đúng cảm giác thanh bình của một buổi chiều thu cố hương Giang Nam!',
        'Trước khi bạn bưng khay ngọc dâng lên ngự án, một gã giám khảo vốn ăn bạc của Thẩm Vạn Phú bất ngờ xen ngang bắt bẻ: “Khoan đã! Thức uống của ngươi có cả hạt bột lẫn sữa, dùng muỗng hay uống trực tiếp đều mất vẻ đoan trang chốn cung đình — ngươi giải thích sao đây?”',
      ],
      briefParagraphs: [
        'Vòng chung khảo Đại Hội Ngự Trà trên thềm điện Từ Ninh là màn đối đầu trực diện giữa trà Long Tỉnh ngàn vàng của Thẩm Vạn Phú và tuyệt phẩm “Trà Sữa Gạo Rang Hoa Quế Trân Châu Khoai Môn” của bạn.',
        'Hương cốm gạo rang và hoa quế vừa tỏa ra đã khiến ánh mắt Hoàng Thái Hậu sáng lên, nhưng một tên giám khảo ăn hối lộ của Thẩm Vạn Phú lập tức xen ngang bắt bẻ cách thưởng thức “thiếu đoan trang”!',
      ],
      choices: [
        {
          id: 'q12e_poetic_answer',
          text: 'Mỉm cười ôn hòa dâng kèm chiếc ống hút ngọc bích chạm vân sen và thìa bạc nhỏ, đáp rằng: “Trà đạo cao nhất không nằm ở vẻ cầu kỳ xa cách, mà ở chỗ sưởi ấm lòng người — hạt trân châu tròn đầy như lời chúc Thái Hậu phúc thọ viên mãn!”',
          nextNodeId: 'ch13_grand_counterattack',
          highlight: true,
          effects: { fame: 16, bonds: 14 },
        },
        {
          id: 'q12e_craft_demo',
          text: 'Bình tĩnh giải thích từng công đoạn chọn trà Mân Nam, rang cốm gạo mới, ủ mật hoa quế ít ngọt dưỡng tỳ vị cho người cao tuổi — dùng kiến thức ẩm thực thực tế làm tên giám khảo kia cứng họng hoàn toàn',
          nextNodeId: 'ch13_grand_counterattack',
          effects: { capital: 14, fame: 14 },
        },
        {
          id: 'q12e_mock_judge',
          text: 'Chướng mắt trước thái độ thiên vị trắng trợn, lập tức quay sang châm biếm tên giám khảo là kẻ ăn bạc hủ lậu không biết thưởng thức rồi tự tiện nhắc thẳng tên Thẩm Vạn Phú hối lộ ngay giữa điện Từ Ninh',
          nextNodeId: 'ch13_grand_counterattack',
          isPenaltyTrap: true,
          effects: { fame: -22, bonds: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['phuc tho', 'vien man', 'suoi am', 'ong hut ngoc', 'chuc tho'],
          response:
            'Nghe lời chúc tinh tế và nhấp ngụm trà gạo rang hoa quế thanh dịu, đôi mắt Hoàng Thái Hậu lập tức rưng rưng xúc động: “Đây chính là mùi hương cố hương sáu mươi năm rồi ai gia mới được gặp lại!”',
          targetNodeId: 'ch13_grand_counterattack',
          effects: { fame: 16, bonds: 14 },
        },
        {
          keywords: ['duong ty vi', 'giai thich', 'it ngot', 'cong doan', 'am thuc'],
          response:
            'Sự am hiểu sâu sắc về dưỡng sinh và kỹ nghệ phối trà của bạn khiến ngay cả các vị Thái y đứng hầu cũng gật đầu khen ngợi, dập tắt hoàn toàn lời bắt bẻ của phe Thẩm Vạn Phú.',
          targetNodeId: 'ch13_grand_counterattack',
          effects: { capital: 14, fame: 14 },
        },
        {
          keywords: ['cham biem', 'hoi lo', 'hu lau', 'cai lai'],
          response:
            'Lời chỉ trích thiếu chứng cứ ngay giữa điện Từ Ninh khiến Hoàng đế nhíu mày không vui về lễ nghi — dù chén trà của bạn rất ngon nhưng chiến thắng bị phủ một bóng mây đáng tiếc!',
          targetNodeId: 'ch13_grand_counterattack',
          effects: { fame: -22, bonds: -18 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_grand_counterattack',
      defaultCustomReaction:
        'Chén trà sữa gạo rang hoa quế bằng cả tấm lòng đã chạm tới ký ức sâu kín nhất của Hoàng Thái Hậu, tạo nên bước ngoặt vang dội khắp triều đình Đại Cảnh.',
    },

    // =========================================================================
    // CHƯƠNG 13 — CAO TRÀO TỔNG PHẢN CÔNG & ĐẾ CHẾ TRÀ HOA QUẢ
    // =========================================================================
    ch13_grand_counterattack: {
      id: 'ch13_grand_counterattack',
      chapter: 13,
      chapterTitle: 'Màn phản công công khai và đế chế Trà Hoa Quả',
      location: 'Quảng trường Chợ Đông · Ba ngày sau Đại Hội Ngự Trà',
      paragraphs: [
        'Cả kinh thành Đại Cảnh chấn động trước lời phán quyết vang vọng từ điện Từ Ninh! Sau khi uống cạn chén trà sữa hoa quế thanh tao của bạn, Hoàng Thái Hậu đã xúc động ban xuống một câu nói truyền đi khắp ngõ ngách phố phường: *“Trà đạo đâu chỉ dành cho kẻ ngồi lầu cao; thứ hòa được tinh hoa đất trời mà làm lòng người ấm áp, mới xứng danh tuyệt phẩm!”* **Hạ Ký Trà Lầu** hiên ngang vượt qua Vạn Hương Lầu để giành ngôi đầu Đại Hội Ngự Trà, nhận kim bài mạ vàng **“Thiên Hạ Đệ Nhất Tân Trà”**!',
        'Thế nhưng con thú cùng đường bao giờ cũng cắn trả điên cuồng nhất. Bị giáng một đòn trí mạng vào danh dự, **Thẩm Vạn Phú** không chịu nhận thua mà tung ra canh bạc cuối cùng cực kỳ tàn độc: lão ra lệnh cho toàn bộ hơn hai mươi trà lâu lớn thuộc Hội Trà Lầu đồng loạt đóng cửa đình công, tuyên bố tẩy chay mọi thương nhân dám bán lá trà thượng hạng cho Hạ Ký, đồng thời gửi giấy khiêu chiến thương chiến công khai đòi ép thị trường trà kinh thành rơi vào hỗn loạn để triều đình phải đứng ra hòa giải có lợi cho lão!',
        'Thế nhưng Thẩm Vạn Phú đã tính nhầm một điều lớn nhất: đối thủ của lão không phải một cô gái cổ đại thụ động, mà là một nữ chiến lược gia thương mại đã nhìn thấy trước toàn bộ bàn cờ! Đúng ba ngày sau lễ đại thọ, giữa quảng trường Chợ Đông rợp cờ hoa, Hạ Nguyên cùng A Mạch và Cố Minh Hiên chính thức bấm nút cho màn tổng phản công chấn động nhất lịch sử kinh thành!',
        'Trên tay bạn lúc này nắm trọn ba quân bài quyết định: thứ nhất là hệ thống **chuỗi phân hiệu Trà Sữa & Trà Hoa Quả bốn cửa thành** kèm dòng ly sứ vẽ tứ quý sưu tầm theo mùa đang khiến giới trẻ kinh thành phát cuồng; thứ hai là tập sổ sách bằng chứng thép do Cố Minh Hiên thu thập chứng minh Thẩm Vạn Phú cấu kết thương hội Muối Đường đầu cơ ép giá và thuê người phá hoại Đại Hội Ngự Trà; và thứ ba là những nghệ nhân pha trà truyền thống chân chính bên trong Hội Trà Lầu vốn đã quá ngán ngẩm sự độc đoán của Thẩm gia.',
        'Gió thu thổi tung vạt áo lụa tím của bạn trên bậc thềm cao trước quảng trường đông nghẹt hàng ngàn dân kinh thành. Đây là cú chốt hạ định đoạt vị thế tối thượng của Hạ Ký — hãy chọn đòn phản công khôn ngoan nhất, đừng để sự tham lam nhất thời phá hỏng chiến thắng huy hoàng ngay trước vạch đích!',
      ],
      briefParagraphs: [
        'Hạ Ký đoạt giải Nhất Đại Hội Ngự Trà cùng lời khen chấn động từ Hoàng Thái Hậu! Bị dồn tới đường cùng, Thẩm Vạn Phú ép hơn hai mươi trà lâu đình công phong tỏa lá trà để gây sức ép ngược.',
        'Giữa quảng trường Chợ Đông đông nghẹt dân chúng, bạn nắm trong tay chuỗi phân hiệu Trà Hoa Quả bốn cửa thành, bằng chứng đầu cơ của Thẩm gia và cơ hội thu phục các nghệ nhân trà truyền thống — đã tới giờ tung cú chốt hạ!',
      ],
      choices: [
        {
          id: 'q13_four_gates_launch',
          text: 'Khai trương đồng loạt bốn phân hiệu “Hạ Ký Trà Sữa & Trà Hoa Quả” tại Đông – Tây – Nam – Bắc kinh thành, ra mắt bộ ly sứ tứ quý sưu tầm và công khai bằng chứng Thẩm Vạn Phú đầu cơ trục lợi lên phủ Kinh Triệu',
          nextNodeId: 'ch14_imperial_decree',
          highlight: true,
          effects: { capital: 16, fame: 16 },
        },
        {
          id: 'q13_unite_artisans',
          text: 'Công bố chứng cứ sai phạm của riêng Thẩm Vạn Phú nhưng rộng lượng mở vòng tay mời các nghệ nhân trà truyền thống chân chính hợp tác tạo dòng “Danh Trà Sữa Thủ Công” — thu phục hoàn toàn nhân tâm khiến lão cáo già bị chính đồng minh quay lưng',
          nextNodeId: 'ch14_imperial_decree',
          effects: { bonds: 16, fame: 14 },
        },
        {
          id: 'q13_reckless_buyout',
          text: 'Thừa thắng nổi lòng tham muốn nuốt trọn cả ngành trà trong một đêm: bất chấp lời khuyên ngăn của Cố Minh Hiên và A Mạch, đi vay nóng hàng ngàn lượng bạc để thâu tóm ồ ạt toàn bộ hai mươi mặt bằng cũ kỹ của Hội Trà Lầu',
          nextNodeId: 'ch14_imperial_decree',
          isPenaltyTrap: true,
          effects: { capital: -24, bonds: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['bon cua thanh', 'khai truong', 'ly su', 'bang chung', 'tra hoa qua'],
          response:
            'Tiếng pháo khai trương đồng loạt vang rền cả bốn cửa kinh thành hòa cùng lệnh áp giải điều tra Thẩm Vạn Phú của phủ Kinh Triệu — đế chế đồ uống Hạ Ký chính thức bước lên đỉnh cao huy hoàng!',
          targetNodeId: 'ch14_imperial_decree',
          effects: { capital: 16, fame: 16 },
        },
        {
          keywords: ['nghe nhan', 'hop tac', 'nhan tam', 'thu cong', 'quay lung'],
          response:
            'Các bậc lão nghệ nhân trà đạo từng nhìn bạn bằng con mắt nghi ngại nay đồng loạt cúi đầu bái phục tấm lòng rộng lượng của Hạ chưởng quỹ — Hội Trà Lầu bảo thủ tự khắc tan rã mà không cần đổ một giọt máu!',
          targetNodeId: 'ch14_imperial_decree',
          effects: { bonds: 16, fame: 14 },
        },
        {
          keywords: ['vay nong', 'thau tom', 'mua het', 'hai muoi mat bang'],
          response:
            'Ôm một lúc hai mươi mặt bằng cũ kỹ cùng núi nợ khổng lồ khiến dòng tiền Hạ Ký rơi vào vòng xoáy khủng hoảng mới — Cố Minh Hiên và A Mạch nhìn bạn đầy thất vọng khi thấy ánh mắt bạn mờ đi vì tham vọng!',
          targetNodeId: 'ch14_imperial_decree',
          effects: { capital: -24, bonds: -16 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_imperial_decree',
      defaultCustomReaction:
        'Cú phản công ngoạn mục ngay giữa quảng trường Chợ Đông đã đặt dấu chấm hết cho thời kỳ độc quyền hủ lậu của Thẩm Vạn Phú, đưa cái tên Hạ Ký trở thành huyền thoại khắp Đại Cảnh.',
    },

    // =========================================================================
    // CHƯƠNG 14 — NGÃ RẼ ĐỊNH MỆNH DƯỚI ĐÈN LỒNG HỒ LIỄU
    // =========================================================================
    ch14_imperial_decree: {
      id: 'ch14_imperial_decree',
      chapter: 14,
      chapterTitle: 'Thánh chỉ phong thưởng và lời cầu hôn bên hồ Liễu',
      location: 'Sân thượng Hạ Ký Trà Lầu · Đêm thu lá vàng rực ánh đèn',
      paragraphs: [
        'Hội Quán Trà Lầu cũ chính thức giải thể sau khi Thẩm Vạn Phú bị phủ Kinh Triệu tịch biên gia sản vì tội đầu cơ thao túng giá đường và phá hoại Đại Hội Ngự Trà. Chỉ trong nửa năm kể từ buổi sáng tỉnh dậy bên nồi đường nâu sôi lục bục ở căn sạp mì dột nát cuối phố Đông, cái tên **Hạ Nguyên** đã từ một cô gái mồ côi vô danh trở thành nhân vật truyền kỳ được cả kinh thành Đại Cảnh nhắc đến với sự ngưỡng mộ xen lẫn yêu mến.',
        'Đêm thu trong vắt, trăng tròn treo lơ lửng trên mặt hồ Liễu gợn sóng bạc. Phía dưới tầng một, A Mạch vừa khóa cánh cửa gỗ lim cuối cùng, lòng rộn ràng chuẩn bị cho buổi lễ đón khâm sai sáng mai. Trên bàn trà bằng đá hoa cương nơi sân thượng lộng gió, phong công văn báo trước nội dung thánh chỉ phong thưởng của điện Từ Ninh đang nằm ngay ngắn bên cạnh hai ly **Trà Sữa Gạo Rang Hoa Quế** còn vương làn khói mỏng.',
        'Sáng mai, thánh chỉ sẽ mở ra trước mặt bạn những ngã rẽ huy hoàng nhất đời người: hoặc tiếp nhận kim bài **“Hoàng Thương Trà Sữa”** nắm đặc quyền mở rộng mạng lưới nhượng quyền đi khắp mười ba châu quận Đại Cảnh; hoặc đón nhận vinh dự chưa từng có tiền lệ trong lịch sử triều đại — được Hoàng Thái Hậu đích thân sắc phong **Nhất Phẩm Nữ Quan Ngự Trà** vừa chưởng quản trà đạo cung đình vừa bảo trợ cho thương hiệu Hạ Ký!',
        'Tiếng bước chân quen thuộc vang lên sau lưng. Cố Minh Hiên khoác chiếc áo choàng màu xanh trúc thanh nhã, không còn cầm cây quạt xếp ăn chơi thuở nào nữa. Hắn chậm rãi bước tới bên lan can, đặt lên bàn một chiếc hộp gấm nhỏ viền chỉ vàng. Khi nắp hộp mở ra, bên trong là cây trâm bạch ngọc chạm khắc tinh xảo hình **hai chiếc lá trà quấn quýt một viên trân châu tròn đầy** nằm cạnh chiếc ấn triện gỗ đàn hương nhỏ khắc chữ *“Hạ – Cố đồng tâm”*.',
        'Đôi mắt phượng vốn luôn pha chút biếng nhác của vị Thế tử phủ Trấn Quốc Công lúc này sâu thẳm và chân thành đến lạ thường, thậm chí đầu ngón tay hắn còn khẽ run lên một chút khi nắm lấy tay bạn: “Hạ Nguyên, ta đã thưa rõ với phụ vương, từ bỏ mọi cuộc tranh đoạt quyền lực chốn triều đường. Nàng muốn dựng nên đế chế trà sữa khuynh đảo từ kinh thành tới tận Giang Nam, ta nguyện làm quân sư giữ sổ sách đồng hành cùng nàng; nàng muốn lui về bên căn trà lâu đầu tiên này ngày ngày pha trà ngọt ngắm hoa rơi, ta cũng nguyện nhóm bếp cùng nàng trọn đời. Thậm chí nếu nàng bước vào điện Từ Ninh làm nữ quan, ta cũng chờ nàng mỗi chiều tan triều. Chỉ xin nàng đừng đẩy ta ra xa... Đêm nay, trái tim nàng muốn chọn con đường nào?”',
      ],
      briefParagraphs: [
        'Hội Trà Lầu cũ tan rã, Thẩm Vạn Phú đền tội — sáng mai khâm sai sẽ tuyên đọc thánh chỉ phong thưởng cho Hạ Nguyên, mở ra quyền lực Hoàng Thương hoặc sắc phong Nữ Quan Ngự Trà hiếm có trong lịch sử.',
        'Dưới ánh đèn lồng lung linh bên hồ Liễu, Cố Minh Hiên mở hộp gấm trao cây trâm bạch ngọc hình lá trà và lời cầu hôn chân thành — đã tới giây phút bạn định đoạt chương cuối cùng cho cuộc đời mới tại Đại Cảnh.',
      ],
      choices: [
        {
          id: 'q14_empire',
          text: 'Nhận kim bài Hoàng Thương, nắm chặt tay Cố Minh Hiên và kéo cả A Mạch vào giấc mơ lớn: mở rộng chuỗi nhượng quyền “Hạ Ký Trà Sữa” từ kinh thành xuyên suốt tới tận Giang Nam, dựng nên Đế Chế Ẩm Thực huyền thoại của cả triều đại',
          nextNodeId: 'end_true_empire',
          highlight: true,
          requires: { stat: 'capital', min: 70 },
          lockedHint: 'Cần Bạc vốn ≥ 70 để đủ thực lực dựng nên Đế Chế Trà Sữa khắp thiên hạ',
          effects: { capital: 10, fame: 8, bonds: 8 },
        },
        {
          id: 'q14_sweet_love',
          text: 'Mỉm cười để Cố Minh Hiên tự tay cài cây trâm ngọc lá trà lên tóc — giao chuỗi phân hiệu cho A Mạch tiếp quản còn mình cùng chàng giữ lại căn trà lâu đầu tiên bên hồ Liễu, ngày ngày pha trà ngọt ngắm hoa rơi trăm năm',
          nextNodeId: 'end_sweet_love',
          requires: { stat: 'bonds', min: 70 },
          lockedHint: 'Cần Tâm ý khách quý ≥ 70 để chạm tới mối duyên son sắt cùng Cố Minh Hiên',
          effects: { bonds: 12, fame: 4 },
        },
        {
          id: 'q14_royal_tea',
          text: 'Tiếp nhận thánh chỉ hiếm có trong lịch sử — bước vào điện Từ Ninh trở thành Nhất Phẩm Nữ Quan Ngự Trà đầu tiên của Đại Cảnh, viết nên bộ “Tân Trà Kinh” kết hợp tinh hoa cung đình và trà sữa dân gian',
          nextNodeId: 'end_royal_tea',
          requires: { stat: 'fame', min: 75 },
          lockedHint: 'Cần Danh tiếng ≥ 75 để được Hoàng Thái Hậu đích thân sắc phong Nữ Quan Ngự Trà',
          effects: { fame: 12, bonds: 6 },
        },
        {
          id: 'q14_lonely_rich',
          text: 'Lạnh lùng khép nắp hộp gấm từ chối cả lời cầu hôn lẫn chức nữ quan để giữ quyền lực độc tôn tuyệt đối — dồn toàn bộ tâm trí thâu tóm sạch mọi thương hội trà đường kinh thành, quyết tâm giàu nứt vách dù phải đi một mình',
          nextNodeId: 'end_lonely_rich',
          effects: { capital: 15, bonds: -20 },
        },
      ],
      customReactions: [
        {
          keywords: ['de che', 'hoang thuong', 'giang nam', 'mo rong', 'chuoi'],
          response:
            'Ánh mắt bạn sáng rực khát vọng của một nữ doanh nhân kiệt xuất — Cố Minh Hiên bật cười nắm chặt tay bạn, sẵn sàng cùng bạn đưa ly trà sữa Hạ Ký đi khắp bốn biển.',
          targetNodeId: 'end_true_empire',
        },
        {
          keywords: ['cau hon', 'dong y', 'tram ngoc', 'ho lieu', 'ben nhau'],
          response:
            'Cây trâm bạch ngọc lá trà cài lên mái tóc bạn dưới ánh trăng thu — nụ cười hạnh phúc của Cố Minh Hiên ấm áp hơn mọi ngọn đèn hoa đăng trên mặt hồ Liễu.',
          targetNodeId: 'end_sweet_love',
        },
        {
          keywords: ['nu quan', 'thai hau', 'cung dinh', 'ngu tra', 'tan tra kinh'],
          response:
            'Bạn chọn mang hơi thở tươi mới của thời đại mình bước thẳng vào chốn tử cấm thành cổ kính, mở ra một kỷ nguyên rực rỡ chưa từng có cho nghệ thuật trà đạo Đại Cảnh.',
          targetNodeId: 'end_royal_tea',
        },
        {
          keywords: ['tu choi', 'mot minh', 'giau', 'doc ton', 'thau tom'],
          response:
            'Nắp hộp gấm khép lại đánh *cạch* lạnh lẽo trong gió đêm — bạn chọn ngai vàng bằng bạc trắng, đánh đổi bằng khoảng trống chẳng gì lấp nổi nơi trái tim.',
          targetNodeId: 'end_lonely_rich',
        },
      ],
      defaultCustomTargetNodeId: 'end_lonely_rich',
      defaultCustomReaction:
        'Dưới bầu trời sao thu rực rỡ của kinh thành Đại Cảnh, bạn khẽ mỉm cười trước quyết định cuối cùng của cuộc đời mình.',
    },

    // =========================================================================
    // CHƯƠNG 15 — BỐN KẾT CỤC LỚN (EPILOGUES)
    // =========================================================================
    end_true_empire: {
      id: 'end_true_empire',
      chapter: 15,
      chapterTitle: 'Đế chế hương vị từ kinh thành tới Giang Nam',
      location: 'Tổng hiệu Hạ Ký Trà Lầu · Ba năm sau ngày đại lễ',
      paragraphs: [
        'Ba năm sau ngày nhận kim bài **“Hoàng Thương Trà Sữa”**, bản đồ Đại Cảnh xuất hiện một kỳ quan ẩm thực chưa từng có trong sử sách: từ phố Đông kinh thành, bến sông Lạc Thủy cho tới tận Tô Châu, Hàng Châu mộng mơ nơi Giang Nam, đâu đâu người ta cũng bắt gặp mái hiên treo tấm biển gỗ mun mạ vàng **“Hạ Ký”** cùng hàng dài thực khách vui vẻ cầm ống tre thưởng thức trân châu đường đen, trà đào cam sả và trà sữa gạo rang hoa quế. Hơn sáu mươi phân hiệu nhượng quyền hoạt động trơn tru như một cỗ máy hoàn hảo, mang lại nguồn lợi nhuận khổng lồ và tạo công ăn việc làm cho hàng ngàn hộ nông dân trồng trà, trồng mía khắp mười ba châu quận.',
        'Trong gian tổng hành dinh tầng hai nhìn thẳng ra mặt hồ Liễu xanh biếc, A Mạch — nay đã trở thành Tổng Chưởng Quỹ trẻ tuổi sắc sảo nhất kinh thành ở tuổi mười bảy — vừa bước vào đặt xuống bàn cuốn sổ quyết toán mùa thu dày cộp. Cậu cười híp mắt: “Tỷ ơi, chi nhánh Hàng Châu vừa báo doanh thu tháng này vượt cả kinh thành rồi! À, mấy vị thương nhân Tây Vực đi ngang bến cảng cũng vừa gửi thư xin học cách mang bột trân châu vượt sa mạc sang xứ họ đấy!”',
        'Ngay lúc bạn đang mỉm cười xem bản vẽ mẫu bình sứ giữ nhiệt mới cho mùa đông, một vòng tay ấm áp nhẹ nhàng choàng qua vai từ phía sau. Cố Minh Hiên — nay là vị phu quân kiêm Tổng Quân Sư tài ba của đế chế Hạ Ký — đặt xuống bên tay bạn một ly **Trà Ô Long Kem Muối Biển** tự tay chàng đánh bọt cẩn thận, trên mặt kem còn khéo léo rắc bột ca cao vẽ hình một trái tim hơi méo mó cực kỳ đáng yêu.',
        '“Nữ vương trà sữa của Đại Cảnh định làm việc tới tận canh ba nữa sao?” Cố Minh Hiên ghé sát bên tai bạn cười khẽ, ánh mắt phượng tràn ngập yêu chiều. “Phu nhân quên hôm nay là kỷ niệm ba năm ngày bản công tử đặt thỏi bạc năm lượng đòi đập biển gỗ ở sạp mì dột nát cuối phố Đông rồi à?”',
        'Bạn bật cười dựa vào vai chàng, nhấp một ngụm kem muối biển béo mặn hòa cùng hương trà thơm dịu. Nhìn xuống dòng người tấp nập dưới ánh đèn lồng rực rỡ bên bờ hồ Liễu, từ năm lượng bạc lẻ và nồi đường nâu sôi lục bục năm nào, bạn không chỉ dựng nên một đế chế làm giàu vang danh thiên cổ — mà còn tìm thấy bến đỗ ấm áp trọn vẹn nhất giữa lòng cổ đại.',
      ],
      briefParagraphs: [
        'Ba năm sau, kim bài Hoàng Thương đưa hệ thống nhượng quyền Hạ Ký phủ sóng hơn sáu mươi phân hiệu từ kinh thành tới tận Giang Nam, biến Hạ Nguyên thành nữ thương nhân huyền thoại của cả triều đại Đại Cảnh.',
        'A Mạch trưởng thành thành Tổng Chưởng Quỹ xuất sắc, còn Cố Minh Hiên trở thành vị phu quân kiêm quân sư luôn tự tay pha ly trà kem muối biển cho bạn mỗi chiều — sự nghiệp rực rỡ và tình yêu viên mãn trọn vẹn.',
      ],
      choices: [],
      ending: {
        id: 'qts_true_empire',
        code: 'KẾT CỤC CHÂN THỰC',
        title: 'Nữ Vương Trà Sữa Đại Cảnh',
        subtitle: 'Đế chế hương vị · Sự nghiệp và tình duyên viên mãn',
        tier: 'true',
        summary:
          'Từ 5 lượng bạc lẻ và nồi đường nâu, Hạ Nguyên xây dựng thành công đế chế nhượng quyền trà sữa lớn nhất Đại Cảnh, đồng hành trọn đời cùng phu quân Cố Minh Hiên và người em tri kỷ A Mạch.',
      },
    },

    end_sweet_love: {
      id: 'end_sweet_love',
      chapter: 15,
      chapterTitle: 'Vị ngọt hồ Liễu trăm năm bên người thương',
      location: 'Hạ Ký Trà Lầu · Một buổi chiều xuân hoa đào rơi',
      paragraphs: [
        'Gió xuân nhè nhẹ thổi qua mặt hồ Liễu gợn sóng lăn tăn, mang theo những cánh hoa đào hồng phấn bay là đà rơi xuống bậc thềm gỗ của **Hạ Ký Trà Lầu** — căn trà lâu hai tầng đầu tiên gắn liền với biết bao kỷ niệm của bạn và Cố Minh Hiên. Giữ đúng lời hứa năm ấy, bạn đã giao lại toàn bộ hệ thống bốn phân hiệu lớn cho A Mạch và các đồ đệ tâm huyết tiếp quản điều hành, chỉ giữ lại đúng ngôi lầu nhỏ bên hồ này làm nơi mỗi ngày chỉ bán đúng một trăm ly trà thủ công theo cảm hứng bốn mùa.',
        'Dẫu chỉ bán trăm ly mỗi ngày, hương vị ngọt ngào an nhiên của căn trà lâu nhỏ vẫn khiến thực khách khắp kinh thành thương nhớ tìm tới. Hôm nay trời xuân dịu nắng, bạn mặc chiếc váy lụa màu tím nhạt, trên búi tóc mây cài ngay ngắn cây trâm bạch ngọc hình hai chiếc lá trà quấn lấy viên trân châu tròn đầy. Trong gian bếp nhỏ ấm áp, nồi trân châu đường đen vẫn sôi lục bục tỏa hương caramel quyến rũ y hệt ngày đầu tiên bạn đặt chân tới thế giới này.',
        'Cánh cửa bếp khẽ mở, Cố Minh Hiên khoác chiếc áo vải lanh màu xanh trúc gọn gàng, tay áo xắn cao đến khuỷu, trên chóp mũi tuấn tú thậm chí còn dính một vệt bột khoai môn trắng muốt! Chàng bưng khay hoa quế mới phơi nắng bước vào, cười rạng rỡ như nắng sớm: “Phu nhân xem thử, hôm nay tay nghề vê trân châu của phu quân đã tròn đều đủ chuẩn chín phần mười của nàng chưa? Mà khoan — đừng có cười, ta còn hái được cả rổ đào chín mọng ngoài vườn phủ Trấn Quốc Công để chiều nay hai vợ chồng làm trà đào đây!”',
        'Bạn bật cười kiễng chân dùng khăn tay chấm nhẹ vệt bột trên mũi vị Thế tử năm nào từng khiến bao tiểu thư kinh thành ngưỡng vọng. Không còn những đêm thức trắng đấu trí với Thẩm Vạn Phú, không còn áp lực tranh quyền đoạt lợi chốn thương trường khốc liệt — tài sản cổ phần từ chuỗi phân hiệu A Mạch gửi về mỗi quý đã thừa sức để hai người sống sung túc mấy đời, dành trọn thời gian du ngoạn sơn thủy và sáng tạo những món ngọt nhỏ bé cho riêng nhau.',
        'Hoàng hôn nhuộm vàng ban công Vọng Liễu. Hai chiếc ghế tre đặt sát nhau, hai ly trà sữa ấm nóng khẽ chạm vào nhau trong tiếng chuông gió ngân vang. Hóa ra phép màu lớn nhất của chuyến xuyên không này không chỉ là biến đường nâu thành vàng bạc, mà là mang tới một người sẵn sàng cùng bạn nhóm bếp pha trà đi hết trăm năm.',
      ],
      briefParagraphs: [
        'Trao chuỗi phân hiệu lớn cho A Mạch tiếp quản, bạn cùng Cố Minh Hiên giữ lại căn trà lâu đầu tiên bên bờ hồ Liễu — mỗi ngày thong thả pha đúng một trăm ly trà thủ công theo mùa.',
        'Dưới ánh nắng xuân hoa đào rơi, vị Thế tử hào hoa năm nào nay sẵn sàng xắn tay áo vê trân châu, phơi hoa quế bên bạn — một cuộc sống giàu có bình yên và ngọt ngào trọn vẹn trăm năm.',
      ],
      choices: [],
      ending: {
        id: 'qts_sweet_love',
        code: 'KẾT CỤC LÃNG MẠN',
        title: 'Vị Ngọt Hồ Liễu Trăm Năm',
        subtitle: 'Trà thơm bên người thương · An nhiên tự tại',
        tier: 'good',
        summary:
          'Gác lại tranh đấu thương trường sau khi giao chuỗi phân hiệu cho A Mạch, Hạ Nguyên kết duyên trăm năm cùng Cố Minh Hiên, sống đời ngọt ngào an yên bên căn trà lâu đầu tiên cạnh hồ Liễu.',
      },
    },

    end_royal_tea: {
      id: 'end_royal_tea',
      chapter: 15,
      chapterTitle: 'Nhất Phẩm Ngự Trà Nữ Quan viết nên Tân Trà Kinh',
      location: 'Điện Từ Ninh & Ngự Trà Viện · Mùa thu hai năm sau',
      paragraphs: [
        'Chuông đồng trên lầu Ngọ Môn ngân vang chín tiếng trang nghiêm giữa buổi sớm mùa thu trong vắt. Dọc hành lang bạch ngọc dẫn vào điện Từ Ninh, các cung nữ và thái giám đều cung kính cúi đầu hành lễ mỗi khi bóng dáng thanh nhã trong bộ quan phục màu tím khói thêu hoa quế vàng bước ngang qua: **Hạ Nguyên — Nhất Phẩm Ngự Trà Nữ Quan đầu tiên trong lịch sử Đại Cảnh**!',
        'Sắc chỉ hiếm có của Hoàng Thái Hậu và Hoàng đế không chỉ trao cho bạn quyền chưởng quản toàn bộ **Ngự Trà Viện** trong tử cấm thành, mà còn cho phép bạn giữ nguyên thân phận nữ chủ nhân danh dự của chuỗi Hạ Ký Trà Lầu ngoài dân gian. Tại điện Từ Ninh hôm nay, Hoàng Thái Hậu Tạ thị đang mỉm cười đầy mãn nguyện nhấp từng ngụm **“Ngự Trà Sữa Sen Tuyết Hạt Ngọc”** — món dưỡng sinh ít ngọt mới nhất bạn sáng tạo riêng cho tiệc tiếp đón sứ thần Tây Vực, khiến cả phái đoàn ngoại bang uống xong phải trầm trồ xin mang công thức về dâng quốc vương.',
        'Trên bàn gỗ đàn hương trong Ngự Trà Viện, bộ sách ba quyển mang tên **《Đại Cảnh Tân Trà Kinh》** do chính bạn biên soạn vừa được triều đình khắc bản in ấn phát hành khắp thiên hạ. Cuốn sách ghi chép tỉ mỉ từ nghệ thuật phối trà cổ truyền, cách chọn sữa tươi và mật mía sạch cho tới kỹ thuật pha chế trà hoa quả, trà sữa dưỡng sinh — chính thức đưa thứ thức uống từng bị Hội Trà Lầu mỉa mai là “tạp nham chợ búa” bước lên đỉnh cao văn hóa ẩm thực quốc gia!',
        'Khi ánh hoàng hôn nhuộm đỏ mái ngói lưu ly, bạn rời cửa cung bước xuống bậc thềm đá trắng. Dưới gốc cây ngân hạnh lá vàng rơi lả tả ngay ngoài cổng Tây Hoa Môn, chiếc xe ngựa xanh trúc quen thuộc của phủ Trấn Quốc Công vẫn luôn đậu sẵn ở đó như suốt bảy trăm ngày qua. Cố Minh Hiên đứng tựa thành xe, tay cầm chiếc áo choàng ấm và một túi hạt dẻ rang nóng hổi, mỉm cười vẫy tay: “Hạ đại nhân tan triều rồi đấy à? Tối nay A Mạch nấu nồi lẩu đường nâu ở hồ Liễu chờ đại nhân về chấm điểm đấy!”',
        'Từ một cô gái mồ côi giữ căn sạp mì dột nát cuối phố Đông với năm lượng bạc lẻ, tên tuổi Hạ Nguyên đã khắc sâu vào chính sử Đại Cảnh bằng hương thơm ngọt dịu không bao giờ phai — vừa rạng danh sử sách, vừa giữ trọn những người tri kỷ luôn chờ mình ngoài cổng thành.',
      ],
      briefParagraphs: [
        'Trở thành Nhất Phẩm Ngự Trà Nữ Quan đầu tiên của Đại Cảnh, Hạ Nguyên chưởng quản Ngự Trà Viện, sáng tạo tiệc trà tiếp đón sứ thần và biên soạn bộ 《Đại Cảnh Tân Trà Kinh》 lưu danh sử sách.',
        'Mỗi chiều tan triều ngoài cổng Tây Hoa Môn, Cố Minh Hiên vẫn luôn đứng chờ dưới tán ngân hạnh vàng với áo choàng ấm để đón bạn trở về hồ Liễu — vinh quang tột đỉnh mà trái tim vẫn trọn vẹn ấm áp.',
      ],
      choices: [],
      ending: {
        id: 'qts_royal_tea',
        code: 'KẾT CỤC BÍ MẬT',
        title: 'Nhất Phẩm Ngự Trà Nữ Quan',
        subtitle: 'Từ sạp mì dột nát tới điện Từ Ninh · Lưu danh sử sách',
        tier: 'secret',
        summary:
          'Đạt đỉnh cao danh vọng, Hạ Nguyên được sắc phong Nhất Phẩm Ngự Trà Nữ Quan đầu tiên của Đại Cảnh, biên soạn Tân Trà Kinh lưu danh muôn thuở mà vẫn giữ trọn tấm chân tình chờ đợi của Cố Minh Hiên.',
      },
    },

    end_lonely_rich: {
      id: 'end_lonely_rich',
      chapter: 15,
      chapterTitle: 'Ngồi trên núi vàng giữa căn lầu lạnh lẽo',
      location: 'Đại sảnh Hạ Ký Thương Hội · Đêm đông tuyết rơi',
      paragraphs: [
        'Tuyết đầu mùa rơi lả tả ngoài khung cửa sổ chạm trổ tinh xảo mạ vàng ròng của tòa **Hạ Ký Thương Hội** nguy nga năm tầng — tòa kiến trúc đồ sộ nhất kinh thành được dựng lên ngay trên nền đất cũ của Hội Quán Trà Lầu năm xưa. Trong kho ngầm phía dưới, hơn mười rương vàng nén và hàng trăm vạn lượng ngân phiếu xếp cao ngang đầu người. Cả kinh thành Đại Cảnh gọi bạn bằng danh xưng đầy kính sợ: **“Hạ Cự Phú”** — người phụ nữ giàu nứt vách nắm trọn bảy thành thị trường trà, đường và sữa của cả triều đại.',
        'Thế nhưng căn đại sảnh lát đá cẩm thạch rộng thênh thang đêm nay lại lạnh lẽo đến rợn người. Trên bàn gỗ tử đàn sáng bóng chỉ đặt độc một chiếc chén sứ đựng ly trà sữa trân châu đường đen do đầu bếp hạng nhất pha theo đúng công thức chuẩn xác từng phân — thế mà khi đưa lên môi nhấp thử, bạn lại thấy cổ họng đắng chát và nhạt nhẽo lạ thường.',
        'Từ cái đêm bạn lạnh lùng khép nắp hộp gấm bạch ngọc để theo đuổi quyền lực độc tôn, những người từng đứng bên bạn từ thuở hàn vi lần lượt rời xa từng người một. A Mạch — cậu bé từng sẵn sàng thức trắng đêm quạt bếp cho bạn — đã cúi đầu xin nghỉ sau khi bạn thẳng tay ép phá sản cả những chủ tiệm nhỏ yếu thế vì không đáp ứng đủ chỉ tiêu lợi nhuận; cậu để lại chiếc tạp dề vải xanh cũ kỹ cùng một câu nói khiến bạn day dứt mãi: *“Hạ tỷ tỷ ngày xưa ở sạp phố Đông từng bảo làm trà là để người uống thấy ấm lòng... tỷ của bây giờ, em không nhận ra nữa rồi.”*',
        'Còn Cố Minh Hiên? Nửa năm sau đêm thu bên hồ Liễu, chàng xin phụ vương ra trấn thủ biên ải phía Bắc, chẳng mang theo gì ngoài chiếc quạt xếp vẽ cành mai năm nào. Tin cuối cùng bạn nghe về chàng là vào mùa xuân năm ngoái, khi có người khách buôn kể rằng vị Thế tử từng nổi tiếng cười nói phong lưu ấy nay trở nên trầm mặc ít lời, mỗi khi ngang qua quán trà nhỏ nào cũng chỉ dừng bước nhìn từ xa rồi lặng lẽ quay ngựa đi.',
        'Tuyết vẫn rơi dày ngoài hiên, phủ trắng xóa mặt hồ Liễu im lìm. Bạn đứng dậy soi mình trong tấm gương đồng lớn viền ngọc: trên người toàn gấm vóc châu báu lộng lẫy mà chẳng còn ai gọi bạn một tiếng “Hạ Nguyên” thân thương, cũng chẳng còn ai ngồi đối diện chạm chén trà ấm lúc đêm về. Bạn đã chiến thắng mọi đối thủ, đứng trên đỉnh cao giàu sang tuyệt đối — nhưng lại vô tình trở thành bản sao cô độc của chính những kẻ bạn từng khinh ghét thuở ban đầu.',
      ],
      briefParagraphs: [
        'Chấp nhận đánh đổi tất cả để theo đuổi quyền lực độc tôn, Hạ Nguyên trở thành “Hạ Cự Phú” giàu nứt vách nắm trọn bảy thành thương nghiệp trà đường Đại Cảnh, ngồi trong tòa lầu năm tầng mạ vàng rực rỡ.',
        'Thế nhưng A Mạch đã thất vọng rời đi vì sự tàn nhẫn của bạn, còn Cố Minh Hiên cũng lặng lẽ ra biên ải phía Bắc — giữa đêm tuyết rơi lạnh buốt, bạn ngồi trên núi vàng mà ly trà sữa trên tay lại đắng nghét cô độc.',
      ],
      choices: [],
      ending: {
        id: 'qts_lonely_rich',
        code: 'KẾT CỤC BI THƯƠNG',
        title: 'Giàu Nứt Vách Nhưng Cô Độc',
        subtitle: 'Ngồi trên núi vàng · Đánh mất tất cả người thương',
        tier: 'sad',
        summary:
          'Bất chấp tất cả để thâu tóm độc quyền thương trường, Hạ Nguyên trở thành cự phú giàu có bậc nhất kinh thành nhưng đánh mất cả tình yêu của Cố Minh Hiên lẫn lòng trung thành của A Mạch.',
      },
    },
  },
}
