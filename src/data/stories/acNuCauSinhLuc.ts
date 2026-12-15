import type { StoryDefinition } from '../../types/story'

export const acNuCauSinhLuc: StoryDefinition = {
  id: 'ac-nu-cau-sinh-luc',
  slug: 'ac-nu-cau-sinh-luc',
  title: 'Ác Nữ Cầu Sinh Lục',
  genre: 'Xuyên Không Làm Giàu',
  genreSlug: 'xuyen-khong',
  subgenres: ['Xuyên Không', 'Ác Nữ Hoàn Lương', 'Làm Giàu Cổ Trang'],
  accentColor: '#c070d8',
  glowColor: 'rgba(192, 112, 216, 0.36)',
  coverImage: './covers/ac-nu-cau-sinh-luc.svg',
  protagonist: 'Tống Thanh Ca',
  protagonistAge: '21 tuổi',
  protagonistSummary:
    'Chuyên gia bào chế hóa mỹ phẩm hiện đại xuyên vào thân xác nữ phản diện bị cả kinh thành ghê tởm, quyết tâm xé bỏ kịch bản ghen tuông để khởi nghiệp làm giàu nơi trang viên hoang vu.',
  readCountDisplay: '227',
  estimatedMinutes: 39,
  totalEndings: 6,
  hook: 'Vừa mở mắt đã đứng bên bờ hồ sen phủ Thị Lang, đối diện ánh mắt lạnh buốt như băng của vị hôn phu Trấn Bắc Vương Tiêu Cảnh Hoài đang ôm nữ chính Bạch Liên Nhi ướt sũng trong tay. Tờ giấy hủy hôn rơi xuống mũi giày thêu, gia tộc sắp tống bạn ra trang viên đất hoang Thanh Sơn chờ chết đói — bạn khẽ cười, cầm bút ký phăng tên mình: “Đàn ông có thể bỏ, nhưng khế đất và ba trăm lượng bạc hồi môn thì một xu cũng đừng hòng thiếu!”',
  synopsis:
    'Xuyên vào cuốn tiểu thuyết cổ trang ngược tâm thành nữ phụ ác độc Tống Thanh Ca — kẻ vừa mang tiếng đẩy nữ chính Bạch Liên Nhi xuống hồ sen, sắp bị Trấn Bắc Vương Tiêu Cảnh Hoài hủy hôn và bị cha ruột trục xuất ra trang viên hoang vu phía Nam để chết đói trong mùa đông giá rét. Quẳng sạch kịch bản ghen tuông ngu ngốc, Tống Thanh Ca dùng tri thức hóa mỹ phẩm hiện đại và cái đầu thương nhân sắc lạnh để đổi giấy từ hôn lấy sổ đất hoang cùng vốn liếng rời kinh. Từ những bánh xà phòng hương hoa, thỏi son sáp ong không chì cho đến tơ nhuộm lam thảo lưu hương ba ngày, “Thanh Ca Hương Các” khuấy đảo toàn kinh thành — nhưng càng giàu có, bạn càng chạm vào đường dây buôn muối lậu đẫm máu ẩn sau nụ cười thánh thiện của chính nữ chính nguyên tác.',
  openingTip:
    'Đừng để tính khí kiêu căng của “ác nữ nguyên bản” dẫn lối — những lựa chọn nóng nảy, coi thường dân làng hay cả tin lời đường mật của Bạch Liên Nhi sẽ khiến Gia sản hoặc An nguy tụt dốc thảm hại. Nếu Gia sản hoặc An nguy rơi xuống ≤ 15, bạn sẽ lập tức rơi vào bi kịch định sẵn!',
  characters: [
    {
      name: 'Tống Thanh Ca',
      role: 'Bạn nhập vai · Đích nữ phủ Tống Thị Lang',
      tagline: 'Xé bỏ kịch bản ác nữ ghen tuông, dùng trí tuệ làm giàu tự viết lại vận mệnh.',
      avatarInitials: 'TC',
      accent: '#c070d8',
    },
    {
      name: 'Tiêu Cảnh Hoài',
      role: 'Trấn Bắc Vương · Vị hôn phu cũ',
      tagline: 'Thiết diện vô tình, đa nghi lạnh lẽo nhưng trọng chứng cứ và công tư phân minh.',
      avatarInitials: 'CH',
      accent: '#f0c040',
    },
    {
      name: 'Bạch Liên Nhi',
      role: 'Nữ chính nguyên tác · Đứng tên Từ Thiện Đường',
      tagline: 'Dáng vẻ mong manh như sen trắng đẫm sương, sau lưng che giấu dã tâm buôn muối lậu và sát thủ.',
      avatarInitials: 'LN',
      accent: '#e84050',
    },
    {
      name: 'A Trúc',
      role: 'Nha hoàn thân cận của Tống Thanh Ca',
      tagline: 'Miệng nhanh tay lẹ, trung thành tuyệt đối, cánh tay phải đắc lực từ hoang thôn đến kinh thành.',
      avatarInitials: 'AT',
      accent: '#68c8a0',
    },
  ],
  stats: [
    {
      key: 'wealth',
      label: 'Gia sản',
      initial: 45,
      min: 0,
      max: 100,
      color: '#f0c040',
    },
    {
      key: 'safety',
      label: 'An nguy',
      initial: 50,
      min: 0,
      max: 100,
      color: '#e84050',
    },
    {
      key: 'hearts',
      label: 'Nhân tâm',
      initial: 35,
      min: 0,
      max: 100,
      color: '#c070d8',
    },
  ],
  startNodeId: 'ch1_lotus_pond',
  aiSystemPrompt:
    'Bạn là người dẫn truyện cho tiểu thuyết xuyên không cổ trang làm giàu "Ác Nữ Cầu Sinh Lục". Người chơi nhập vai Tống Thanh Ca — nữ chuyên gia hóa mỹ phẩm hiện đại xuyên vào nữ phản diện sắp bị hủy hôn và đày ra trang viên hoang vu Thanh Sơn. Đối thủ là nữ chính bạch liên hoa giả tạo Bạch Liên Nhi đứng sau đường dây buôn muối lậu, còn vị hôn phu cũ Trấn Bắc Vương Tiêu Cảnh Hoài dần bị chinh phục bởi bản lĩnh sắc sảo của cô. Văn phong cổ trang sinh động, giàu chất làm giàu thực tế, đối thoại sắc bén, giàu kịch tính.',
  nodes: {
    // =========================================================================
    // CHƯƠNG 1 — MỞ MÀN BỜ HỒ SEN
    // =========================================================================
    ch1_lotus_pond: {
      id: 'ch1_lotus_pond',
      chapter: 1,
      chapterTitle: 'Bờ hồ sen và tờ giấy từ hôn',
      location: 'Hậu hoa viên phủ Tống Thị Lang · Kinh thành chiều thu',
      paragraphs: [
        'Gió thu thổi qua mặt hồ sen phủ đầy lá tàn, mang theo mùi bùn ẩm lạnh lẽo đánh thẳng vào khứu giác khiến bạn bừng tỉnh. Chỉ một giây trước, bạn còn đang gục đầu bên bàn thí nghiệm chưng cất tinh dầu hoa sơn trà sau ba mươi tiếng tăng ca liên tiếp; vậy mà mở mắt ra, trên người đã khoác bộ váy lụa tím rực rỡ cài đầy trâm vàng nặng trĩu, xung quanh là tiếng xì xào khinh bỉ của hàng chục tiểu thư, công tử kinh thành đang vây quanh cây cầu đá trắng.',
        'Cách mũi giày thêu kim tuyến của bạn ba bước chân, một nam tử mặc trường bào huyền sắc viền chỉ bạc đang bế ngang một thiếu nữ áo trắng ướt sũng nước hồ. Gương mặt góc cạnh tuấn mỹ như tạc tượng của hắn lạnh buốt như sương giá biên ải — chính là Trấn Bắc Vương Tiêu Cảnh Hoài, vị hôn phu trên danh nghĩa của nguyên chủ Tống Thanh Ca. Trong vòng tay hắn, nữ chính nguyên tác Bạch Liên Nhi run lẩy bẩy như cành liễu gặp bão, đôi mắt ngấn lệ ngước nhìn bạn đầy sợ hãi: “Tống tỷ tỷ... muội biết tỷ không ưa muội ở nhờ phủ Tống, nhưng muội chỉ định hái đài sen kính lão phu nhân thôi, tỷ hà tất phải đẩy muội xuống nước...”',
        'Ký ức của cuốn tiểu thuyết ngược tâm bạn đọc dở đêm qua lập tức tràn về sắc nét như lưỡi dao. Theo đúng nguyên tác, ngay lúc này Tống Thanh Ca sẽ mất trí gào thét, lao vào cào xé Bạch Liên Nhi, bị Tiêu Cảnh Hoài chán ghét ném thẳng giấy hủy hôn vào mặt, rồi bị cha ruột Tống Hạc Niên tống cổ ra trang viên hoang vu Thanh Sơn phía Nam không một đồng phòng thân, cuối cùng chết cóng giữa mùa đông tuyết phủ.',
        'Ánh mắt Tiêu Cảnh Hoài quét qua bạn như nhìn thứ rác rưởi bẩn thỉu. Hắn đặt Bạch Liên Nhi xuống cho đám nha hoàn khoác áo choàng, đoạn lạnh lùng rút từ ống tay áo một phong giấy đỏ buộc lụa đen ném thẳng lên lan can đá trước mặt bạn: “Tống Thanh Ca, bản vương từng nể mặt Tống đại nhân mà dung thứ sự kiêu ngạo của cô. Nhưng hôm nay cô dám ra tay mưu hại người vô tội giữa thanh thiên bạch nhật — hôn ước Trấn Bắc Vương phủ đến đây chấm dứt. Từ nay về sau, nam hôn nữ giá, hai nhà chẳng còn can hệ!”',
        'Đám đông quý nữ lập tức bật cười khinh miệt, kế mẫu Liễu thị đứng bên cạnh giả vờ lấy khăn chấm nước mắt nhưng khóe môi lại nhếch lên đầy đắc ý. Chỉ có cô nha hoàn nhỏ A Trúc mặc áo vải xanh run rẩy níu chặt góc tay áo bạn, sợ tiểu thư nhà mình lại nổi cơn điên mà tự chuốc họa sát thân. Bạn liếc nhanh xuống bậc đá rêu xanh bên mép hồ — nơi in rõ hai dấu gót giày thêu trượt lùi có chủ ý của Bạch Liên Nhi — rồi thong thả nhìn tờ giấy từ hôn đang rung nhẹ trong gió thu.',
      ],
      briefParagraphs: [
        'Bạn xuyên không thành nữ phản diện bị cả kinh thành ghét bỏ Tống Thanh Ca ngay khoảnh khắc Bạch Liên Nhi vừa ướt sũng leo lên từ hồ sen và khóc lóc vu oan bạn đẩy ả xuống nước.',
        'Trấn Bắc Vương Tiêu Cảnh Hoài lạnh lùng ném tờ giấy hủy hôn lên lan can đá trước sự hả hê của cả phủ Tống. Nếu làm loạn như nguyên tác, bạn sẽ bị tống ra hoang thôn chết đói — đây là giây phút quyết định bạn xé kịch bản hay chìm theo bi kịch cũ.',
      ],
      choices: [
        {
          id: 'c1_sign_clean',
          text: 'Bình tĩnh chỉ rõ dấu gót giày tự bước lùi của Bạch Liên Nhi trên rêu xanh để khỏi mang tiếng sát nhân, đoạn mỉm cười ký phăng giấy từ hôn và tuyên bố sẽ tự rời phủ nhận trang viên đất hoang cùng hồi môn mẹ ruột',
          nextNodeId: 'ch2_ancestral_hall',
          highlight: true,
          effects: { wealth: 7, safety: 8, hearts: 6 },
        },
        {
          id: 'c1_feign_weak',
          text: 'Không tranh cãi vô ích với đám đông thiên vị, lập tức ôm ngực giả vờ trúng gió ngất xỉu để A Trúc nhân lúc hỗn loạn đưa mình thẳng về kiểm kê rương hồi môn của mẫu thân quá cố trước khi kế mẫu kịp tẩu tán',
          nextNodeId: 'ch2_dowry_vault',
          effects: { wealth: 10, safety: 5 },
        },
        {
          id: 'c1_slap_trap',
          text: 'Nổi cơn tam bành theo tính khí ác nữ cũ, lao thẳng tới tát Bạch Liên Nhi một bạt tai nảy lửa và gào lên chửi Tiêu Cảnh Hoài mù mắt tin lời hồ ly tinh',
          nextNodeId: 'ch2_ancestral_hall',
          isPenaltyTrap: true,
          effects: { safety: -20, hearts: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['dau giay', 'ky giay', 'tu hon', 'hoi mon', 'vach tran'],
          response:
            'Giọng nói điềm tĩnh lạnh lùng của bạn khiến nụ cười trên môi Bạch Liên Nhi chợt cứng lại, còn đôi mày kiếm của Tiêu Cảnh Hoài thoáng nhíu sâu vì bất ngờ.',
          targetNodeId: 'ch2_ancestral_hall',
          effects: { wealth: 7, safety: 8, hearts: 6 },
        },
        {
          keywords: ['ngat', 'kho', 'hoi mon', 'kiem ke', 'cua hoi mon'],
          response:
            'Bạn đổ gục gọn gàng vào tay A Trúc khiến buổi luận tội giữa vườn sen lập tức rối loạn, tạo ra nửa canh giờ quý giá để bạn quay về giữ chặt tài sản mẹ ruột để lại.',
          targetNodeId: 'ch2_dowry_vault',
          effects: { wealth: 10, safety: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch2_ancestral_hall',
      defaultCustomReaction:
        'Khí chất bình thản khác hẳn mọi ngày của bạn khiến cả hậu hoa viên lặng ngắt vài nhịp thở — câu chuyện của Tống Thanh Ca từ khoảnh khắc này đã chệch hoàn toàn khỏi quỹ đạo nguyên tác.',
    },

    // =========================================================================
    // CHƯƠNG 2 — PHỦ TỐNG ĐOẠN TUYỆT (2 NHÁNH)
    // =========================================================================
    ch2_ancestral_hall: {
      id: 'ch2_ancestral_hall',
      chapter: 2,
      chapterTitle: 'Từ đường họ Tống và khế đất hoang',
      location: 'Từ đường phủ Tống Thị Lang · Hoàng hôn',
      paragraphs: [
        'Ánh nến bạch lạp trong từ đường họ Tống chập chờn hắt lên hàng bài vị gỗ đen uy nghiêm. Tống Hạc Niên — vị Hộ bộ Thị lang vốn chỉ coi trọng thể diện và lợi ích — giận dữ đập chén trà sứ vỡ tan dưới chân bạn. “Nghịch nữ! Mất mặt với Trấn Bắc Vương phủ chưa đủ, ngươi còn dám mạnh miệng đòi ký giấy từ hôn trước bao nhiêu quan khách! Nếu hôm nay ta không phạt ngươi ra trang viên Thanh Sơn hối lỗi, thanh danh phủ họ Tống biết giấu vào đâu?”',
        'Kế mẫu Liễu thị đứng bên cạnh khéo léo vuốt ngực cho ông, giọng ngọt như mật nhưng lời nào cũng đâm thẳng vào tim: “Lão gia bớt giận, Thanh Ca tuổi trẻ nông nổi thôi. Hay là cứ làm theo ý con bé — giao cho nó trang viên Thanh Sơn phía Nam để tĩnh tâm tu dưỡng, phủ ta cũng đỡ mang tiếng bạc đãi đích nữ. Chỉ là trang viên ấy mấy năm nay mất mùa, trong phủ lại đang kẹt bạc sửa sang sính lễ cho Nhị tiểu thư, nên bạc lộ phí đành cho nó ba mươi lượng gọi là...”',
        'Bạn đứng thẳng lưng trước án thờ, trong đầu cười lạnh một tiếng. Ba mươi lượng bạc cho một chuyến đi năm trăm dặm về vùng đất cằn cỗi ngập nợ tô thuế? Kế mẫu định dùng cách nhã nhặn nhất để đẩy bạn tới chỗ chết đói không kèn không trống! Còn trang viên Thanh Sơn tuy ruộng lúa khô cằn nhưng nằm sát chân núi rừng rậm, nguồn nước suối trong vắt và đầy rẫy hoa sơn trà, sáp ong rừng, cây bồ kết cùng thảo dược quý — trong mắt kẻ mù mịt thương nghiệp là đất chết, nhưng trong mắt một chuyên gia hóa mỹ phẩm thì đó chính là mỏ vàng thiên nhiên!',
        'Quay đầu nhìn sang cánh cửa gỗ mở hé, bạn nhận ra hai vị tộc lão họ Tống vốn trọng gia pháp và một viên lại mục phủ Thuận Thiên (đến làm chứng việc hủy hôn) vẫn đang đứng ngoài hiên trà chưa kịp rời đi. Đồng thời, trong tay áo A Trúc vẫn đang giữ chiếc hộp sơn mài đựng bản sao khế ước hồi môn năm xưa của mẹ ruột bạn — bà vốn xuất thân thương hộ giàu có đất Giang Nam, để lại không ít điền sản bị Liễu thị lén nuốt trọn suốt mười năm qua.',
        'Mùi hương trầm cháy nghi ngút giữa gian từ đường lạnh lẽo. Cha ruột bạn đang chờ bạn sợ hãi quỳ xuống cầu xin tha thứ, còn kế mẫu thì chỉ mong bạn nổi nóng cãi cọ để tiện tay tống cổ bạn ra khỏi cổng sau ngay trong đêm tay trắng.',
      ],
      briefParagraphs: [
        'Trong từ đường phủ Tống, cha ruột giận dữ muốn trục xuất bạn ra trang viên đất hoang Thanh Sơn, còn kế mẫu Liễu thị giả nhân giả nghĩa định cắt lộ phí xuống còn vỏn vẹn ba mươi lượng bạc để bạn tự chết đói nơi hoang thôn.',
        'Ngoài hiên vẫn còn tộc lão họ Tống và viên lại mục phủ Thuận Thiên chưa rời đi. Đây là cơ hội duy nhất để bạn biến cuộc trục xuất thành màn chia gia sản hợp pháp đầy lợi thế.',
      ],
      choices: [
        {
          id: 'c2a_notary_deal',
          text: 'Mời thẳng tộc lão họ Tống cùng viên lại mục phủ Thuận Thiên vào làm chứng, chấp nhận đất hoang Thanh Sơn nhưng ép ký văn thư miễn tô thuế ba năm, giao đủ 300 lượng bạc hồi môn mẹ ruột và trả tự do cho A Trúc',
          nextNodeId: 'ch3_south_road',
          highlight: true,
          effects: { wealth: 9, safety: 7, hearts: 5 },
        },
        {
          id: 'c2a_secret_ledger',
          text: 'Giả vờ nhún nhường nhận ba trăm lượng bạc cùng khế đất, rồi ghé sát tai kế mẫu nhắc nhẹ về khoản bạc bà ta biển thủ từ của hồi môn mẹ ruột để ép bà ta phải cấp thêm hai thuyền dược liệu tồn kho đi đường thủy',
          nextNodeId: 'ch3_waterway_escape',
          effects: { wealth: 11, safety: 5 },
        },
        {
          id: 'c2a_tear_deed_trap',
          text: 'Kiêu ngạo xé nát văn thư ngay trước án thờ, tuyên bố đích nữ Tống gia không thèm nhận một đồng bạc bẩn nào rồi tay trắng dắt A Trúc bỏ ra khỏi cổng phủ giữa đêm',
          nextNodeId: 'ch3_south_road',
          isPenaltyTrap: true,
          effects: { wealth: -22, safety: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['toc lao', 'quan phu', 'lam chung', '300 luong', 'van thu'],
          response:
            'Trước mặt tộc lão và lại mục phủ Thuận Thiên, Tống Hạc Niên sợ mất mặt quan trường đành nghiến răng đóng ấn đồng ý giao đủ ba trăm lượng bạc cùng khế đất Thanh Sơn miễn thuế ba năm.',
          targetNodeId: 'ch3_south_road',
          effects: { wealth: 9, safety: 7, hearts: 5 },
        },
        {
          keywords: ['duong thuy', 'thuyen', 'ke mau', 'duoc lieu', 'bien thu'],
          response:
            'Liễu thị tái mét mặt khi nghe bạn đọc vanh vách số tiền bà ta rút ruột năm xưa, vội vã sai người chuẩn bị thuyền chở thêm hàng chục hòm dược liệu cũ để bịt miệng bạn.',
          targetNodeId: 'ch3_waterway_escape',
          effects: { wealth: 11, safety: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_south_road',
      defaultCustomReaction:
        'Ngọn nến trong từ đường bùng sáng một nhịp rồi dịu xuống — từ giây phút dấu son đỏ đóng lên tờ khế đất Thanh Sơn, bạn đã chính thức cắt đứt sợi dây trói buộc với phủ Tống.',
    },

    ch2_dowry_vault: {
      id: 'ch2_dowry_vault',
      chapter: 2,
      chapterTitle: 'Kho hồi môn và món nợ của Bạch Liên Nhi',
      location: 'Tiểu viện Hải Đường & Kho tây phủ Tống · Chạng vạng',
      paragraphs: [
        'Mượn cớ trúng gió choáng váng, bạn rời khỏi vườn sen trước khi kế mẫu kịp trở tay, lập tức dẫn A Trúc lao thẳng tới gian kho phía Tây nơi cất giữ rương hồi môn của mẫu thân quá cố. Khi ổ khóa đồng nặng trịch vừa bật mở, mùi gỗ long não pha chút ẩm mốc phả ra — và cảnh tượng bên trong đủ khiến bất kỳ ai cũng sôi máu: mười hai chiếc rương son từng chất đầy gấm vóc, trang sức và ngân phiếu giờ chỉ còn lại lác đác vài hộp gỗ rỗng và mấy cuộn vải cũ đã sờn mép.',
        'Bạn lập tức kéo chiếc tủ sách nhỏ sau vách gỗ, lấy ra cuốn sổ cái bí mật mà mẹ nguyên chủ giấu trong ngăn đáy kép trước khi lâm bệnh qua đời. Lật nhanh từng trang mực xanh, đôi mắt bạn chợt sắc lạnh: trong vòng ba năm qua, kế mẫu Liễu thị đã lén rút hơn hai nghìn lượng bạc từ hồi môn của bạn, trong đó một khoản lớn tới tám trăm lượng lại ghi rõ là “tạm ứng cho Bạch tiểu thư mở Từ Thiện Đường cứu tế dân nghèo kinh thành”!',
        'Thì ra danh tiếng “Bồ Tát sống” nhân hậu của nữ chính Bạch Liên Nhi khắp kinh thành lại được đánh bóng bằng chính tiền mồ hôi nước mắt của mẹ ruột ác nữ! Đúng lúc bạn vừa khép cuốn sổ lại, tiếng bước chân nhẹ nhàng vang lên ngoài hành lang. Bạch Liên Nhi đã thay bộ váy lụa xanh nhạt khô ráo, tay bưng chén chè hạt sen bốc khói, đứng ngoài ngưỡng cửa khẽ cắn môi đầy vẻ áy náy: “Tống tỷ tỷ... muội nghe tin tỷ không khỏe nên đích thân nấu chè sang thăm. Chuyện ban nãy ở hồ sen thật ra là muội lỡ chân, muội xin lỗi tỷ... chỉ xin tỷ đừng vì giận muội mà làm khó phu nhân chuyện sổ sách trong kho...”',
        'Trong ánh chiều tà nhập nhoạng, đôi mắt long lanh nước của Bạch Liên Nhi thoáng lóe lên một tia dò xét sắc lẹm khi ả liếc thấy cuốn sổ mực xanh trên tay bạn. Bên ngoài tiểu viện, mấy tên gia đinh cường tráng của Liễu thị đã lấp ló cầm gậy chờ sẵn, chỉ cần bạn sơ hở là chúng sẽ xông vào giật sổ phi tang ngay lập tức.',
        'A Trúc đứng chắn trước cửa sổ, thì thầm gấp gáp: “Tiểu thư, lão gia sắp sai người tới tống chúng ta đi rồi! Trong chiếc hộp gỗ đàn hương dưới đáy tủ vẫn còn ba trăm lượng ngân phiếu tiền trang và khế đất trang viên Thanh Sơn mà phu nhân chưa tìm thấy!”',
      ],
      briefParagraphs: [
        'Tranh thủ kiểm kê kho hồi môn của mẹ ruột, bạn phát hiện kế mẫu đã rút ruột hàng nghìn lượng bạc — trong đó tám trăm lượng được đem cho Bạch Liên Nhi dựng danh tiếng “Từ Thiện Đường” khắp kinh thành.',
        'Bạch Liên Nhi lập tức xuất hiện ngoài cửa với vẻ mặt yếu đuối xin xỏ, còn gia đinh của kế mẫu đã bao vây bên ngoài chực chờ giật lại cuốn sổ cái. Bạn phải vừa giữ trọn vốn liếng vừa thoát khỏi phủ Tống an toàn.',
      ],
      choices: [
        {
          id: 'c2b_leverage_ledger',
          text: 'Cầm cuốn sổ cái bước ra hiên lớn nơi các gia nhân đều nghe thấy, ép kế mẫu và Bạch Liên Nhi phải lập tức hoàn trả 300 lượng bạc ròng cùng khế đất Thanh Sơn đóng ấn quan phủ ngay tại chỗ nếu không muốn cả kinh thành biết “Từ Thiện Đường” dùng tiền ăn cắp',
          nextNodeId: 'ch3_south_road',
          highlight: true,
          effects: { wealth: 10, safety: 7, hearts: 5 },
        },
        {
          id: 'c2b_quiet_boat',
          text: 'Thu gọn hộp gỗ đàn hương chứa 300 lượng ngân phiếu và bản sao sổ cái vào hành lý, giả vờ thỏa hiệp nhận khế đất hoang cùng bốn xe lương thực dược liệu rồi âm thầm thuê thuyền rời kinh theo đường thủy trước nửa đêm',
          nextNodeId: 'ch3_waterway_escape',
          effects: { wealth: 9, safety: 8, hearts: 4 },
        },
        {
          id: 'c2b_pity_trap',
          text: 'Mềm lòng trước vẻ mặt khóc lóc tội nghiệp của Bạch Liên Nhi, tin lời ả hứa “tháng sau sẽ trả đủ cả vốn lẫn lời” mà giao lại cuốn sổ cái lẫn chiếc hộp ngân phiếu cho ả giữ hộ',
          nextNodeId: 'ch3_south_road',
          isPenaltyTrap: true,
          effects: { wealth: -24, safety: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['tu thien duong', 'an cap', 'cong khai', 'ep tra', '300 luong'],
          response:
            'Gương mặt thanh tao của Bạch Liên Nhi thoáng tái nhợt trước ánh nhìn tò mò của đám gia nhân. Sợ vỡ lở danh tiếng, Liễu thị buộc phải nghiến răng giao đủ bạc và khế đất đóng dấu ngay chiều hôm đó.',
          targetNodeId: 'ch3_south_road',
          effects: { wealth: 10, safety: 7, hearts: 5 },
        },
        {
          keywords: ['thuyen', 'duong thuy', 'am tham', 'ngan phieu', 'roi kinh'],
          response:
            'Bỏ mặc những lời giả tạo sau lưng, bạn cùng A Trúc lặng lẽ thu gom trọn vẹn vốn liếng rồi lên chiếc thuyền buôn đã thuê sẵn ở bến Nam trước khi màn đêm buông xuống.',
          targetNodeId: 'ch3_waterway_escape',
          effects: { wealth: 9, safety: 8, hearts: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch3_south_road',
      defaultCustomReaction:
        'Nắm chặt khế đất Thanh Sơn cùng túi bạc nặng tay, bạn ngoái nhìn cánh cổng son phủ Tống lần cuối — ngày trở lại kinh thành, bạn sẽ khiến tất cả những kẻ hôm nay coi thường mình phải ngước nhìn.',
    },

    // =========================================================================
    // CHƯƠNG 3 — ĐƯỜNG RỜI KINH ĐẦY SÁT CƠ (2 NHÁNH)
    // =========================================================================
    ch3_south_road: {
      id: 'ch3_south_road',
      chapter: 3,
      chapterTitle: 'Hẻm núi Quỷ Khốc giữa hoàng hôn',
      location: 'Đường núi dẫn về Nam Sơn · Cách trang viên Thanh Sơn ba mươi dặm',
      paragraphs: [
        'Hai chiếc xe ngựa rời cổng Nam kinh thành lúc gà gáy canh năm, mang theo ba trăm lượng bạc, vài rương quần áo vải thô, ít dụng cụ thủy tinh và hai thùng nguyên liệu sơ chế bạn tranh thủ mua vội ngoài chợ dược liệu. Qua hai ngày xóc nảy trên quan đạo, khi dãy núi xanh thẫm vùng Thanh Sơn đã hiện ra mờ ảo ở chân trời, trời bỗng chuyển tối sầm vì mây đen kéo tới.',
        'Đột nhiên, gã xa phu mặt sẹo do phủ Tống thuê hộ không đi theo đường cái rộng chạy qua trấn Thanh Hà mà đánh lái ngoặt thẳng vào một khe núi đá dựng đứng cỏ mọc quá đầu người. A Trúc vén rèm nhíu mày: “Tiểu thư, hình như đi nhầm đường rồi! Nơi này là hẻm Quỷ Khốc, quanh năm không có bóng nhà dân!” Gã xa phu cười khẩy ngoài càng xe: “Đường tắt này nhanh hơn nửa canh giờ, cô nương sợ tối thì cứ ngồi yên trong xe!”',
        'Bạn không đáp, chỉ lặng lẽ quan sát qua khe cửa gỗ. Dọc hai bên vách đá có những dấu vết cành cây mới bị chặt gọn để tạo tầm ngắm cung tên; trên mặt đất đầy đá cuội lại vương vãi vài mảnh sắt đen góc cạnh — chính là chông sắt làm què ngựa! Một tiếng huýt sáo giả tiếng chim cú vang lên khô khốc từ trên mỏm đá phía trước, và ngay lập tức, gã xa phu khẽ nới lỏng dây cương, tay phải mò xuống dưới ghế gỗ rút ra một con dao ngắn.',
        'Thì ra có kẻ chẳng hề muốn để “ác nữ” sống sót đến tận trang viên Thanh Sơn! Dù là kế mẫu Liễu thị sợ bạn cầm sổ sách trả thù hay Bạch Liên Nhi muốn nhổ cỏ tận gốc, thì nếu chiếc xe này lăn sâu thêm năm mươi bước nữa vào bụng hẻm Quỷ Khốc, cả chủ tớ bạn lẫn ba trăm lượng bạc sẽ biến mất dưới danh nghĩa “gặp sơn tặc giữa đường”.',
        'Quay đầu nhìn lại phía sau cách nửa dặm, bụi đường đang cuộn lên theo tiếng vó ngựa đều đặn của một đoàn xe hàng có cắm cờ vàng tiêu cục Trấn Viễn đang đi trên quan đạo chính. Trong tay áo bạn lúc này có túi bột tiêu ớt trộn vôi bột bạn tự pha trước khi xuất hành phòng thân, cùng một túi bạc vụn lỉnh kỉnh.',
      ],
      briefParagraphs: [
        'Trên đường về Thanh Sơn, gã xa phu phủ Tống cố tình đánh xe rẽ vào hẻm núi Quỷ Khốc vắng vẻ — nơi đã rải chông sắt và có tiếng chim cú ra hiệu phục kích.',
        'Gã xa phu vừa mò tay xuống rút dao găm, còn phía sau nửa dặm có một đoàn tiêu cục đang đi qua quan đạo chính. Bạn chỉ còn vài nhịp thở để thoát khỏi cái bẫy giết người cướp của này.',
      ],
      choices: [
        {
          id: 'c3a_pepper_escort',
          text: 'Bất ngờ tung nắm bột tiêu ớt trộn vôi thẳng vào mặt gã xa phu nội gián, cùng A Trúc giật cương quay đầu xe lao ngược ra quan đạo rồi chi 15 lượng bạc thuê đội tiêu cục Trấn Viễn hộ tống thẳng về trang viên',
          nextNodeId: 'ch4_barren_estate',
          highlight: true,
          effects: { safety: 10, wealth: -3, hearts: 5 },
        },
        {
          id: 'c3a_feint_market',
          text: 'Ném hộp pháo sáng tự chế trộn bột lưu huỳnh xuống chân ngựa đám cướp tạo khói mù đặc quánh, đánh xe băng qua lối mòn ven suối chạy thẳng vào trấn chợ Thanh Hà đông đúc để lánh nạn và thuê người bản địa',
          nextNodeId: 'ch4_village_market',
          effects: { safety: 8, wealth: 4, hearts: 4 },
        },
        {
          id: 'c3a_ignore_trap',
          text: 'Tiếc mấy lượng bạc thuê tiêu cục lại chủ quan nghĩ mình là tiểu thư phủ Thị Lang không sơn tặc nào dám đụng, quát gã xa phu cứ đi thẳng qua hẻm núi cho nhanh tới nơi',
          nextNodeId: 'ch4_barren_estate',
          isPenaltyTrap: true,
          effects: { safety: -22, wealth: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['bot ot', 'tieu cuc', 'ho tong', 'quay dau', 'xa phu'],
          response:
            'Gã xa phu ôm mặt kêu thảm thiết lăn khỏi càng xe. Nhờ thuê kịp đội tiêu cục Trấn Viễn có võ nghệ cao cường, đám sát thủ giả sơn tặc trên vách đá đành nghiến răng rút lui không dám lộ mặt.',
          targetNodeId: 'ch4_barren_estate',
          effects: { safety: 10, wealth: -3, hearts: 5 },
        },
        {
          keywords: ['khoi', 'tran thanh ha', 'cho', 'phao', 'chay thoat'],
          response:
            'Màn khói cay xè bất ngờ bùng lên khiến đám cướp rối loạn đội hình. Bạn khéo léo điều khiển xe ngựa thoát ra khỏi hẻm đá, lao thẳng về phía ánh đèn ấm áp của trấn Thanh Hà.',
          targetNodeId: 'ch4_village_market',
          effects: { safety: 8, wealth: 4, hearts: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_barren_estate',
      defaultCustomReaction:
        'Thoát khỏi hẻm Quỷ Khốc trong gang tấc, bạn siết chặt dây cương nhìn dãy núi Thanh Sơn sẫm màu phía trước — bài học sinh tồn đầu tiên giữa chốn cổ đại đã khắc sâu vào xương tủy.',
    },

    ch3_waterway_escape: {
      id: 'ch3_waterway_escape',
      chapter: 3,
      chapterTitle: 'Đêm sương trên bến sông Thanh Hà',
      location: 'Khoang thuyền buôn sông Thanh Hà · Canh ba sương dày',
      paragraphs: [
        'Con thuyền gỗ chở bạn, A Trúc cùng những hòm dược liệu rời bến Nam kinh thành trong màn sương lạnh đầu thu. Mặt sông đen thẫm như mực, chỉ nghe tiếng mái chèo khua nước đều đều và tiếng gió rít qua rặng lau sậy đôi bờ. Tưởng đi đường thủy sẽ tránh được tai mắt trên quan đạo, nhưng khi thuyền vừa vào khúc quanh vắng vẻ gần bến Thanh Hà, khứu giác nhạy bén của bạn chợt ngửi thấy mùi khói thuốc mê ngai ngái luồn qua khe cửa khoang!',
        'Bạn lập tức lấy khăn ướt bịt mũi cho A Trúc rồi ghé mắt nhìn qua khe ván gỗ. Ngoài mũi thuyền, hai gã lái đò mặt lạnh không nói một lời đã dừng chèo, lẳng lặng ghé sát mạn một chiếc thuyền đen không treo đèn đang nấp trong đám lau sậy. Một giọng đàn ông trầm khàn từ thuyền đen vọng sang: “Hàng của Từ Thiện Đường chuyến này đi gấp, không được để bất kỳ ai nhìn thấy thuyền muối! Đã nhận bạc của Liễu phu nhân thì xử lý gọn hai chủ tớ nhà họ Tống kia rồi đẩy xuống sông làm mồi cho cá luôn đi!”',
        'Tim bạn thắt lại một nhịp, nhưng đầu óc lại tỉnh táo lạnh như băng. Chỉ một câu đối thoại vô tình nghe lỏm trong đêm sương mà đã lộ ra hai bí mật động trời: một là kế mẫu Liễu thị thực sự thuê người giết bạn trên đường đi; hai là cái tên “Từ Thiện Đường” của Bạch Liên Nhi lại dính líu tới những “thuyền muối” lậu chạy chui giữa đêm khuya!',
        'Gã lái đò cầm thanh đoản đao sáng loáng bắt đầu rón rén bước về phía cửa khoang thuyền, nghĩ rằng thuốc mê đã hạ gục hai cô gái yếu đuối bên trong. Trên chiếc bàn gỗ nhỏ trong khoang lúc này có bình dầu thắp đèn, một hũ bột ớt khô dược liệu và sợi dây thừng nối thẳng với chiếc thuyền nhỏ dự phòng buộc phía đuôi tàu.',
        'Đêm sương dày đặc che khuất tầm nhìn ngoài mười bước chân — nếu xử lý khéo léo, bạn không chỉ giữ được toàn bộ tính mạng lẫn vốn liếng mà còn thoát thẳng vào bờ trấn Thanh Hà hoặc về trang viên trước khi bình minh ló rạng.',
      ],
      briefParagraphs: [
        'Đi thuyền về phương Nam, bạn bị gã lái đò thả khói mê định giết người phi tang theo lệnh kế mẫu, đồng thời vô tình nghe lỏm chuyện thuyền muối lậu của “Từ Thiện Đường” đang nấp trong rặng lau sậy.',
        'Gã lái đò cầm đoản đao sắp đẩy cửa khoang thuyền bước vào. Bạn phải lập tức phản kích thoát thân trong màn sương dày đặc.',
      ],
      choices: [
        {
          id: 'c3b_oil_escape',
          text: 'Giả vờ bất tỉnh chờ gã lái đò vừa mở cửa liền hất bình dầu hòa bột ớt vào mắt hắn, đẩy gã ngã nhào xuống nước rồi cùng A Trúc cắt dây chèo thuyền nhỏ xuôi dòng về thẳng bến Thanh Sơn cùng rương bạc',
          nextNodeId: 'ch4_barren_estate',
          highlight: true,
          effects: { safety: 10, wealth: 5, hearts: 4 },
        },
        {
          id: 'c3b_alarm_town',
          text: 'Châm lửa đốt bó rơm khô ném sang mạn thuyền đen gây hỗn loạn rồi đánh chiêng đồng báo cháy vang cả khúc sông, khiến thuyền muối lậu hoảng sợ tháo chạy còn thuyền bạn cập thẳng vào bến chợ trấn Thanh Hà',
          nextNodeId: 'ch4_village_market',
          effects: { safety: 9, hearts: 7, wealth: 3 },
        },
        {
          id: 'c3b_confront_trap',
          text: 'Mở toang cửa khoang xông ra lớn tiếng đe dọa sẽ báo quan bắt bọn buôn muối lậu mà không hề có vũ khí hay người ứng cứu bên cạnh',
          nextNodeId: 'ch4_barren_estate',
          isPenaltyTrap: true,
          effects: { safety: -24, wealth: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['dau', 'bot ot', 'thuyen nho', 'cat day', 'gia vo'],
          response:
            'Cú tập kích bất ngờ khiến gã lái đò rơi tõm xuống sông lạnh. Trong màn sương mù mịt, bạn và A Trúc chèo gọn chiếc thuyền nhỏ cùng hộp ngân phiếu cập bến chân núi Thanh Sơn an toàn.',
          targetNodeId: 'ch4_barren_estate',
          effects: { safety: 10, wealth: 5, hearts: 4 },
        },
        {
          keywords: ['dot', 'bao chay', 'chieng', 'tran thanh ha', 'muoi lau'],
          response:
            'Ánh lửa bùng lên cùng tiếng chiêng vang rền làm cả đám buôn muối lậu hoảng hồn cắt neo bỏ chạy tán loạn, để lại cho bạn con đường rộng mở cập bến trấn Thanh Hà.',
          targetNodeId: 'ch4_village_market',
          effects: { safety: 9, hearts: 7, wealth: 3 },
        },
      ],
      defaultCustomTargetNodeId: 'ch4_barren_estate',
      defaultCustomReaction:
        'Rời khỏi mặt sông lạnh buốt khi trời hửng sáng, hai chữ “thuyền muối Từ Thiện Đường” đã in hằn trong tâm trí bạn như một thanh kiếm phòng thân cho ngày sau.',
    },

    // =========================================================================
    // CHƯƠNG 4 — ĐẶT CHÂN TỚI THANH SƠN (2 NHÁNH)
    // =========================================================================
    ch4_barren_estate: {
      id: 'ch4_barren_estate',
      chapter: 4,
      chapterTitle: 'Trang viên hoang vu và ánh mắt tá điền',
      location: 'Cổng gỗ trang viên Thanh Sơn · Sáng sớm mù sương',
      paragraphs: [
        'Cánh cổng gỗ mục nát treo tấm biển “Thanh Sơn Trang” nghiêng ngả hiện ra sau khúc quanh rợp bóng thông già. Trước mắt bạn không phải khu điền trang thơ mộng nào, mà là một tòa nhà gạch cũ rêu phong, mái ngói vỡ lỗ chỗ, mảnh sân phơi rộng ngập cỏ dại cao ngang đầu gối. Xa hơn một chút là ba mươi mái nhà tranh xiêu vẹo của các hộ tá điền, làn khói bếp buổi sáng mỏng tang như sắp tắt ngấm giữa gió núi se lạnh.',
        'Vừa thấy bóng dáng một tiểu thư mặc áo gấm bước xuống xe, tiếng trống tre báo động lập tức vang lên từ đầu xóm. Chưa đầy nửa khắc, hơn năm mươi tá điền nam nữ mặt mũi hốc hác, quần áo vá chằng vá đụp đã vây kín trước cổng gỗ, tay lăm lăm cuốc xẻng và đòn gánh. Đứng đầu là một ông lão râu bạc lưng còng tên Lão Trương, ánh mắt đầy cảnh giác và uất ức: “Tống tiểu thư! Nghe tin phủ Thị Lang đày cô về đây, nhưng chúng tôi nói thẳng — đất Thanh Sơn ba năm hạn hán chẳng trổ nổi hạt thóc, quản gia cũ lại thu tô cắt cổ khiến dân làng ăn vỏ cây cầm hơi rồi! Cô có đánh chết chúng tôi cũng không có thêm một đấu gạo nào nộp tô đâu!”',
        'Đằng sau Lão Trương, một gã đàn ông béo lùn mặc áo vải bông sạch sẽ — chính là quản gia cũ Chu Mập do kế mẫu Liễu thị cài cắm từ ba năm trước — khẽ nheo mắt cười thầm đầy ác ý. Hắn đã sớm rêu rao khắp thôn rằng Tống đại tiểu thư là ác nữ máu lạnh bị kinh thành đuổi về để bóp cổ dân làng lấy tiền tiêu xài, hòng mượn tay tá điền đuổi bạn đi hoặc gây bạo loạn ngay ngày đầu tiên.',
        'A Trúc sợ hãi kéo áo bạn lùi lại nửa bước, nhưng bạn chỉ bình tĩnh quét mắt qua khuôn mặt gầy guộc của mấy đứa trẻ con đang nép sau lưng mẹ, rồi phóng tầm mắt lên sườn núi xanh ngắt phía sau trang viên — nơi hoa sơn trà dại đang nở đỏ rực từng vạt lớn, xen lẫn những bụi bồ kết sai trĩu quả và rặng bạc hà rừng ngào ngạt hương thơm.',
        'Trong cuộc chiến sinh tồn ở cổ đại, có bạc mà không có lòng người thì trang viên này chỉ là nấm mồ hoang. Muốn dựng nên một xưởng chế tác thảo dược giữ kín bí phương và chống chọi được với kẻ thù kinh thành, những con người đói khổ trước mặt bạn chính là đội quân trung thành quý giá nhất nếu bạn biết cách thu phục.',
      ],
      briefParagraphs: [
        'Đặt chân tới trang viên Thanh Sơn hoang tàn, bạn lập tức bị hơn năm mươi tá điền đói khổ cầm cuốc gậy vây kín cổng vì tin lời xúi giục của tên quản gia cũ Chu Mập rằng “ác nữ kinh thành” về đây để bóc lột họ.',
        'Phía sau trang viên là cả một ngọn núi ngập tràn hoa sơn trà, bồ kết và thảo dược quý — nhưng bạn phải chinh phục được lòng tin của dân làng trước khi có thể bắt tay khởi nghiệp.',
      ],
      choices: [
        {
          id: 'c4a_porridge_wages',
          text: 'Bước thẳng ra trước đám đông xé bỏ sổ nợ tô cũ, sai người mua gạo thịt nấu ngay nồi cháo nóng phát miễn phí, tuyên bố từ nay ai theo mình lên núi hái hoa dại và dựng xưởng đều được trả 25 văn tiền công tươi mỗi ngày!',
          nextNodeId: 'ch5_first_batch',
          highlight: true,
          effects: { hearts: 13, wealth: -4, safety: 6 },
        },
        {
          id: 'c4a_share_profit',
          text: 'Mời Lão Trương và các thợ mộc giỏi vào sảnh chính đối chiếu sổ sách vạch mặt Chu Mập ăn chặn lương thực, đồng thời ký khế ước chia hai thành lợi nhuận xưởng thảo dược cho toàn thôn cùng làm chủ',
          nextNodeId: 'ch5_herbal_mountain',
          effects: { hearts: 11, wealth: 7, safety: 4 },
        },
        {
          id: 'c4a_whip_trap',
          text: 'Nổi cơn thịnh nộ của đại tiểu thư, giật roi ngựa quất mạnh xuống đất quát mắng đám tá điền là đồ dân đen ngu muội và dọa báo quan huyện bắt giam kẻ nào dám cãi lời',
          nextNodeId: 'ch5_first_batch',
          isPenaltyTrap: true,
          effects: { hearts: -22, safety: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['xoa no', 'chao', 'tien cong', 'hai hoa', 'tra cong'],
          response:
            'Khi những tờ giấy nợ tô ố vàng bị bạn tự tay xé vụn tung bay trong gió và mùi cháo thịt nóng lan tỏa khắp sân, những chiếc cuốc trên tay dân làng đồng loạt hạ xuống trong những giọt nước mắt vỡ òa.',
          targetNodeId: 'ch5_first_batch',
          effects: { hearts: 13, wealth: -4, safety: 6 },
        },
        {
          keywords: ['vach mat', 'chu map', 'chia loi nhuan', 'lao truong', 'tho moc'],
          response:
            'Chu Mập cứng họng khi cuốn sổ ăn chặn thóc giống bị lật tẩy trước toàn thôn. Lão Trương cảm kích quỳ xuống xin dẫn toàn bộ thanh niên trai tráng lên núi giúp bạn mở xưởng ngay sáng hôm sau.',
          targetNodeId: 'ch5_herbal_mountain',
          effects: { hearts: 11, wealth: 7, safety: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_first_batch',
      defaultCustomReaction:
        'Gió núi thổi qua cánh cổng gỗ cũ kỹ của Thanh Sơn Trang — nỗi sợ hãi về “ác nữ kinh thành” bắt đầu nhường chỗ cho một tia hy vọng lần đầu tiên nhen nhóm trong mắt những người nông dân nghèo.',
    },

    ch4_village_market: {
      id: 'ch4_village_market',
      chapter: 4,
      chapterTitle: 'Phiên chợ Thanh Hà và nhân tài bị lãng quên',
      location: 'Phố chợ trấn Thanh Hà · Cách Thanh Sơn mười dặm',
      paragraphs: [
        'Trấn Thanh Hà nằm sát bến nước lớn nên buổi sớm khá nhộn nhịp, nhưng hầu hết các sạp hàng chỉ bày bán vải thô, muối hạt đen và vài bó thuốc nam héo úa. Bạn thay bộ áo vải bông xanh nhạt giản dị, đội nón cói che nửa mặt cùng A Trúc rảo bước khắp dãy phố để khảo sát giá cả nguyên liệu: mỡ lợn sạch, sáp ong thô, dầu hạt trà ép lạnh, vôi tôi, ống tre cùng các chum sành nung kín — mọi thứ đều rẻ hơn kinh thành gấp năm lần!',
        'Đi tới cuối con hẻm thợ thủ công, bạn dừng chân trước một xưởng mộc đóng cửa nửa chừng. Một thanh niên vóc dáng rắn rỏi tay cầm bào gỗ đang cãi nhau với tên thu nợ mặc áo gấm của tiệm thuốc lớn nhất trấn. Gã thu nợ cười khẩy: “Cố Thanh Nham, cái nồi đồng chưng cất hai tầng quái dị cha ngươi chế ra chẳng ai thèm mua, còn nợ ba mươi lượng tiền đồng nữa, hôm nay không trả thì dỡ mái xưởng!”',
        'Đôi mắt bạn lập tức sáng rực khi liếc vào trong sân xưởng: thứ bị gã thu nợ chê là “quái dị” kia lại có cấu tạo gần giống hệ thống ống dẫn ngưng tụ hơi nước bằng đồng đỏ — đúng thứ thiết bị chưng cất tinh dầu tinh khiết mà bạn đang đau đầu không biết tìm thợ đâu để đóng! Không chỉ thế, bên cạnh sạp trà đối diện, mấy bà lão người dân tộc vùng núi đang bán những gùi lá cây thanh đại (chàm tự nhiên) tươi rói mà chẳng mấy ai biết cách lên men để nhuộm ra thứ màu xanh ngọc bích thượng hạng không phai.',
        'Trong túi bạn có ba trăm lượng bạc, nhưng trước khi về tiếp quản trang viên Thanh Sơn cách đây mười dặm, nếu bỏ tiền đầu tư ngay ở trấn chợ này thì phải tính toán thật kỹ: chi tiêu khôn ngoan sẽ có ngay nhân tài đắc lực và thiết bị vàng, còn vung tay quá trán hoặc thiếu phòng bị sẽ khiến tên gian thương địa phương đánh hơi thấy món hời.',
        'Cố Thanh Nham siết chặt nắm tay nhìn chiếc nồi đồng tâm huyết của cha mình sắp bị đập nát, còn gã thu nợ thì đã vung gậy gỗ lên cao.',
      ],
      briefParagraphs: [
        'Dừng chân khảo sát phiên chợ trấn Thanh Hà trước khi về Thanh Sơn, bạn phát hiện nguyên liệu thảo dược nơi đây cực kỳ rẻ, đồng thời bắt gặp chàng thợ đồng tài hoa Cố Thanh Nham sắp bị xiết nợ đập nát bộ nồi chưng cất tinh dầu quý giá.',
        'Đây là cơ hội hiếm có để chiêu mộ nhân tài chế tác thiết bị và thu mua nguồn lá nhuộm thảo mộc — nhưng mỗi lượng bạc bỏ ra lúc này đều ảnh hưởng trực tiếp tới vốn khởi nghiệp của bạn.',
      ],
      choices: [
        {
          id: 'c4b_recruit_artisan',
          text: 'Bỏ ra 30 lượng bạc trả dứt nợ cho Cố Thanh Nham, mua trọn bộ nồi chưng cất đồng đỏ và mời chàng về làm Tổng công tượng xưởng Thanh Sơn với mức lương hậu hĩnh kèm phần trăm hoa hồng',
          nextNodeId: 'ch5_first_batch',
          highlight: true,
          effects: { wealth: 6, hearts: 10, safety: 6 },
        },
        {
          id: 'c4b_indigo_contract',
          text: 'Dùng 25 lượng bạc vừa chuộc chiếc nồi đồng vừa ký hợp đồng bao tiêu toàn bộ lá thanh đại và sáp ong rừng với các bà lão miền núi, nhờ họ chỉ thêm những khe rừng thảo dược bí mật sau núi Thanh Sơn',
          nextNodeId: 'ch5_herbal_mountain',
          effects: { wealth: 9, hearts: 9, safety: 4 },
        },
        {
          id: 'c4b_flash_gold_trap',
          text: 'Phô trương tung cả thỏi vàng lớn trước mặt đám đông để áp đảo tên thu nợ và ép mua rẻ xưởng gỗ của Cố Thanh Nham với giá mạt hạng, khiến cả phố ghen ghét còn bọn lưu manh lập tức bám đuôi',
          nextNodeId: 'ch5_first_batch',
          isPenaltyTrap: true,
          effects: { wealth: -18, hearts: -16, safety: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['co thanh nham', 'tra no', 'noi dong', 'moi ve', 'cong tuong'],
          response:
            'Cố Thanh Nham sững sờ rồi cảm kích cúi đầu nhận lời ngay lập tức. Chàng thợ trẻ không ngờ giữa lúc cùng đường lại gặp được vị chủ nhân thực sự hiểu giá trị bộ nồi chưng cất của cha mình.',
          targetNodeId: 'ch5_first_batch',
          effects: { wealth: 6, hearts: 10, safety: 6 },
        },
        {
          keywords: ['thanh dai', 'sap ong', 'bao tieu', 'ba lao', 'thao duoc'],
          response:
            'Nhận được tiền cọc sòng phẳng, các bà lão miền núi vui mừng vẽ ngay cho bạn tấm bản đồ dẫn tới thung lũng lam thảo ẩn sâu sau sườn núi Thanh Sơn.',
          targetNodeId: 'ch5_herbal_mountain',
          effects: { wealth: 9, hearts: 9, safety: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch5_first_batch',
      defaultCustomReaction:
        'Rời trấn Thanh Hà với những thiết bị và nguồn nguyên liệu quý giá đầu tiên, cỗ máy làm giàu của Tống Thanh Ca cuối cùng đã bắt đầu chuyển bánh.',
    },

    // =========================================================================
    // CHƯƠNG 5 — ACT I MIDPOINT: MẺ HÀNG ĐẦU TIÊN & BÍ MẬT SAU NÚI (2 NHÁNH)
    // =========================================================================
    ch5_first_batch: {
      id: 'ch5_first_batch',
      chapter: 5,
      chapterTitle: 'Mẻ xà phòng hương hoa và kẻ phá hoại',
      location: 'Xưởng chưng cất trang viên Thanh Sơn · Đêm trăng sáng',
      paragraphs: [
        'Mười ngày cải tạo gian kho cũ phía Đông trang viên trôi qua trong không khí hối hả chưa từng thấy. Dưới sự chỉ dẫn tỉ mỉ của bạn, những chiếc lò gạch giữ nhiệt đều, bể lọc nước tro gỗ sồi lấy dung dịch kiềm tinh khiết và dàn ống ngưng tụ hơi nước chiết xuất tinh dầu hoa sơn trà đã hoàn chỉnh. Đám phụ nữ trong thôn lần đầu tiên được phát tạp dề vải trắng sạch sẽ, học cách rửa sạch cánh hoa bằng nước suối lạnh và cân đong tỉ lệ dầu hạt trà, sáp ong rừng chuẩn xác đến từng đồng cân.',
        'Mùi hương ngọt thanh của hoa sơn trà quyện với vị the mát của bạc hà rừng và chút thơm dịu của mật ong lan tỏa khắp cả thung lũng Thanh Sơn, át sạch bầu không khí tiêu điều suốt mấy năm qua. Khi mẻ xà phòng dưỡng da đầu tiên được đổ vào hàng trăm khuôn gỗ khắc hoa văn cánh sen — cùng ba mươi ống son sáp ong pha sắc đỏ cánh hoa hồng dại không hề chứa chì độc — ai nấy đều trầm trồ không ngớt. Chỉ cần ủ khô thêm ba ngày nữa là bạn có thể mang lô hàng thử nghiệm này tiến quân thẳng về các thương hộ giàu có.',
        'Thế nhưng nửa đêm hôm ấy, khi trăng non vừa chếch qua đỉnh thông, A Trúc hớt hải chạy vào thư phòng báo khẽ: “Tiểu thư! Ngoài sân kho có bóng người lén lút xách hai vò lớn mùi rất khắm! Em nhìn kỹ thì chính là tên quản gia cũ Chu Mập — hắn đang định đổ dầu thiu trộn bột gây ngứa vào ba bể phôi xà phòng vừa nấu xong!”',
        'Bạn lập tức hiểu ra mọi chuyện: kế mẫu Liễu thị chắc chắn đã gửi mật thư thúc giục tên quản gia cũ phá nát xưởng của bạn ngay từ trong trứng nước. Nếu ba bể phôi trị giá gần trăm lượng bạc kia bị hỏng hoặc tệ hơn — bị bán ra thị trường gây dị ứng da mặt cho các vị phu nhân — thì danh tiếng của bạn sẽ tan tành trước cả khi kịp mở tiệm, thậm chí còn bị quan phủ bắt giam tội bán thuốc độc!',
        'Bên ngoài hành lang, gió đêm thổi qua những rặng trúc xào xạc. Ba đội dân làng trực đêm đang ngủ ở gian nhà gần đó, còn Chu Mập chỉ còn cách bể phôi xà phòng vài bước chân với nắp vò dầu ôi đã mở sẵn.',
      ],
      briefParagraphs: [
        'Mẻ xà phòng hoa sơn trà và son sáp ong không chì đầu tiên của trang viên Thanh Sơn vừa đổ khuôn thành công, tỏa hương thơm ngát khắp thung lũng.',
        'Nửa đêm, tên quản gia cũ Chu Mập (tay chân của kế mẫu) lẻn vào xưởng định đổ dầu thiu trộn bột gây ngứa phá hỏng toàn bộ bể phôi. Bạn phải ra tay dứt khoát để vừa bảo toàn sản phẩm vừa lập uy tuyệt đối.',
      ],
      choices: [
        {
          id: 'c5a_catch_redhanded',
          text: 'Ra hiệu đánh kẻng gọi toàn thể dân làng ập tới bắt quả tang Chu Mập tại trận, dùng chính nước sạch và bánh xà phòng mới tẩy rửa thử trên tay trước mặt mọi người để đập tan tin đồn “yêu thuật” rồi tống cổ hắn về phủ Tống làm lời cảnh cáo',
          nextNodeId: 'ch6_scent_pavilion',
          highlight: true,
          effects: { wealth: 10, hearts: 9, safety: 7 },
        },
        {
          id: 'c5a_double_agent',
          text: 'Âm thầm khống chế Chu Mập và thu giữ mật thư của kế mẫu làm bằng chứng, rồi lập tức đóng gói lô xà phòng và son dưỡng tinh xảo nhất gửi tặng miễn phí cho các phu nhân thương hộ lớn ở kinh thành tạo cơn sốt trước ngày khai trương',
          nextNodeId: 'ch6_scent_pavilion',
          effects: { wealth: 13, safety: 6, hearts: 4 },
        },
        {
          id: 'c5a_trust_steward_trap',
          text: 'Cho rằng Chu Mập chỉ làm liều vì bị cắt bổng lộc, mềm lòng tha thứ và vẫn giao chìa khóa kho nguyên liệu cho hắn quản lý tiếp để đỡ tốn công tìm người mới',
          nextNodeId: 'ch6_scent_pavilion',
          isPenaltyTrap: true,
          effects: { wealth: -22, safety: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['bat qua tang', 'dan lang', 'tong co', 'canh cao', 'thu'],
          response:
            'Ánh đuốc bừng sáng cả sân xưởng khiến Chu Mập mặt cắt không còn giọt máu. Sau đêm đó, dân làng Thanh Sơn tự nguyện chia nhau canh gác xưởng suốt bốn canh giờ, coi trang viên như chính ngôi nhà của mình.',
          targetNodeId: 'ch6_scent_pavilion',
          effects: { wealth: 10, hearts: 9, safety: 7 },
        },
        {
          keywords: ['mat thu', 'bang chung', 'tang mien phi', 'kinh thanh', 'phu nhan'],
          response:
            'Những hộp gỗ chạm khắc đựng bánh xà phòng hoa sơn trà thơm ngát lập tức gây chấn động khắp khuê phòng các quý phu nhân kinh thành — hàng trăm đơn đặt trước bay về Thanh Sơn như tuyết rơi.',
          targetNodeId: 'ch6_scent_pavilion',
          effects: { wealth: 13, safety: 6, hearts: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_scent_pavilion',
      defaultCustomReaction:
        'Lô sản phẩm đầu tiên ra lò hoàn mỹ không tì vết, biến trang viên hoang vu từng bị cả kinh thành chê cười thành cỗ máy đẻ ra vàng ròng chỉ sau một mùa thu.',
    },

    ch5_herbal_mountain: {
      id: 'ch5_herbal_mountain',
      chapter: 5,
      chapterTitle: 'Thung lũng lam thảo và vết muối trắng bí ẩn',
      location: 'Khe núi sâu phía sau Thanh Sơn · Buổi trưa nắng nhẹ',
      paragraphs: [
        'Theo sự dẫn đường của Lão Trương và nhóm trai tráng trong thôn, bạn băng qua con suối đá trong vắt tiến vào thung lũng ẩn sau vách núi Thanh Sơn. Đúng như dự đoán, khí hậu ẩm mát nơi đây nuôi dưỡng cả một biển cây thanh đại xanh biếc lẫn những bụi quế rừng, hoa sơn trà và trầm hương tự nhiên mọc dày đặc. Chỉ cần kết hợp kỹ thuật lên men chàm hiện đại với tinh dầu hoa tự nhiên, xưởng của bạn sẽ sản xuất được loại “lụa hương lam ngọc” — mềm mượt như nước, càng phơi nắng càng ánh sắc thanh tao và lưu hương suốt ba ngày không tan!',
        'Trong lúc dân làng vui mừng cắt những gùi lá thanh đại đầu tiên, bạn men theo bờ suối lên cao thêm trăm bước để kiểm tra nguồn nước sạch làm xưởng nhuộm. Bất chợt, mũi giày vải của bạn giẫm lên một vệt đất bị bánh xe thồ cày sâu hoắm, giấu sơ sài dưới lớp lá khô. Cúi xuống nhặt một nhúm hạt trắng lấp lánh rơi vãi bên miệng hang đá tối om gần đó rồi chấm nhẹ đầu ngón tay nếm thử, đồng tử bạn lập tức co rút: đó không phải phèn chua, mà là **muối trắng tinh luyện cực phẩm**!',
        'Triều Đại Cảnh kiểm soát muối sắt cực kỳ nghiêm ngặt, buôn lậu quá trăm cân đã đủ tội chém đầu chu di! Vậy mà sâu trong ngọn núi hoang sau trang viên Thanh Sơn — nơi vốn mang tiếng chẳng ai thèm đặt chân tới — lại có dấu vết vận chuyển muối lậu quy mô hàng chục xe thồ, thậm chí trên cành gai gần cửa hang còn vướng một mẩu chỉ tơ màu tím nhạt cực kỳ tinh xảo mà dân thường không bao giờ dùng để khâu bao tải!',
        'Một cơn gió lạnh bất ngờ thổi ra từ miệng hang đá sâu hun hút. Trong bóng tối xa xăm dường như có tiếng nước nhỏ giọt hòa lẫn tiếng người nói chuyện khe khẽ bị vách đá dội lại. Lão Trương ở phía dưới thung lũng vẫn chưa hay biết gì, còn mẩu chỉ tơ tím trong tay bạn lại gợi lên một dự cảm bất an mơ hồ về thế lực ẩn mình sau bức màn kinh thành.',
        'Bạn đứng giữa ranh giới của hai lựa chọn: một bên là kho báu thảo dược đủ giúp bạn phát tài rực rỡ, một bên là ổ kiến lửa buôn muối lậu có thể thiêu rụi cả trang viên nếu đánh động sai thời điểm.',
      ],
      briefParagraphs: [
        'Lên thung lũng sau núi Thanh Sơn tìm thấy cả biển cây thanh đại và thảo dược quý để làm lụa nhuộm hương hoa, bạn lại vô tình phát hiện dấu bánh xe thồ, hạt muối trắng tinh lậu và một mẩu chỉ tơ tím lạ vương trước miệng hang đá bí ẩn.',
        'Trong hang dường như có người đang ẩn nấp. Nếu xử lý khôn ngoan, bạn vừa thu hoạch trọn vẹn nguồn nguyên liệu làm giàu vừa nắm giữ thông tin sinh tử; ngược lại, liều lĩnh tiến vào sẽ rước họa sát thân.',
      ],
      choices: [
        {
          id: 'c5b_mark_quietly',
          text: 'Thu giữ mẩu chỉ tơ tím và vẽ kín bản đồ vị trí hang đá, tuyệt đối không đánh động kẻ bên trong; rút quân gọn gàng cùng đầy gùi lá thanh đại về hoàn thiện lô lụa hương hoa và xà phòng tiến quân kinh thành',
          nextNodeId: 'ch6_scent_pavilion',
          highlight: true,
          effects: { wealth: 11, safety: 9, hearts: 5 },
        },
        {
          id: 'c5b_mountain_watch',
          text: 'Dùng thảo dược bào chế thuốc mỡ trị nấm da miễn phí tặng các hộ thợ săn chân núi, khéo léo lập mạng lưới tai mắt ngầm ghi chép lịch trình đoàn xe muối lậu mà vẫn mở rộng xưởng nhuộm rực rỡ',
          nextNodeId: 'ch6_scent_pavilion',
          effects: { hearts: 11, safety: 8, wealth: 6 },
        },
        {
          id: 'c5b_enter_cave_trap',
          text: 'Tò mò châm đuốc một mình xông thẳng vào sâu trong hang đá để bắt tận tay bọn buôn muối lậu mà không mang theo hộ vệ hay vũ khí phòng thân',
          nextNodeId: 'ch6_scent_pavilion',
          isPenaltyTrap: true,
          effects: { safety: -24, wealth: -10 },
        },
      ],
      customReactions: [
        {
          keywords: ['mau chi', 'ban do', 'im lang', 'rut lui', 'nhuom lua'],
          response:
            'Bạn cất kỹ mẩu chỉ tơ tím vào túi gấm và lặng lẽ rút khỏi cửa hang không để lại dấu vết. Một tháng sau, những cuộn lụa nhuộm lam thảo lưu hương cùng xà phòng hoa sơn trà của Thanh Sơn chính thức sẵn sàng làm chao đảo kinh thành.',
          targetNodeId: 'ch6_scent_pavilion',
          effects: { wealth: 11, safety: 9, hearts: 5 },
        },
        {
          keywords: ['tho san', 'tai mat', 'thuoc mo', 'theo doi'],
          response:
            'Nhờ tấm lòng rộng rãi và tay nghề bào chế thần kỳ, các thợ săn bản địa lập tức trở thành tai mắt trung thành bảo vệ vòng ngoài cho trang viên Thanh Sơn.',
          targetNodeId: 'ch6_scent_pavilion',
          effects: { hearts: 11, safety: 8, wealth: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch6_scent_pavilion',
      defaultCustomReaction:
        'Những cuộn lụa xanh ngọc thoảng hương hoa sơn trà và hàng trăm hộp mỹ phẩm thảo dược nối đuôi nhau lên xe tiến về kinh thành — còn bí mật về hang muối trắng trở thành con bài tẩy lặng lẽ trong tay áo bạn.',
    },

    // =========================================================================
    // CHƯƠNG 6 — ACT II CONVERGENCE: THANH CA HƯƠNG CÁC CHẤN ĐỘNG KINH THÀNH
    // =========================================================================
    ch6_scent_pavilion: {
      id: 'ch6_scent_pavilion',
      chapter: 6,
      chapterTitle: '“Thanh Ca Hương Các” gây sốt kinh thành',
      location: 'Phố Đông kinh thành · Ngày khai trương Thanh Ca Hương Các',
      paragraphs: [
        'Ba tháng sau ngày bị đuổi khỏi phủ Tống, một tòa lầu gỗ ba tầng sơn son thếp vàng thanh nhã mang tấm biển chữ triện “Thanh Ca Hương Các” bất ngờ khai trương ngay ngã tư phồn hoa nhất phố Đông kinh thành. Chẳng cần trống chiêng ầm ĩ, chỉ riêng mùi hương thanh khiết của hoa sơn trà, hoa nhài và lá bạc hà rừng tỏa ra từ những khay thử đặt trước hiên cũng đủ khiến hàng chục cỗ xe ngựa của các phủ quan lớn dừng bánh kéo kín cả một góc phố.',
        'Bên trong cửa tiệm, những kệ gỗ hương trưng bày từng hộp xà phòng dưỡng nhan trắng mịn như ngọc thạch, những ống son sáp ong khắc hoa văn mảnh mai không hề có vị chì tanh như phấn son thông thường, và đặc biệt là ba mươi cuộn “lụa hương lam ngọc” xanh biếc ánh nước lưu hương ba ngày. Bạn vận bộ váy lụa màu tím khói giản dị nhưng sang trọng, không cài trâm vàng nặng nề mà chỉ giắt một nhánh trâm bạch ngọc, nụ cười thương nhân điềm tĩnh thanh tao khiến các vị phu nhân vừa bước vào đã lập tức bị cuốn hút. Chỉ trong hai canh giờ đầu tiên, toàn bộ năm trăm lễ hộp khai trương đã bán sạch không còn một mảnh, mang về hơn tám trăm lượng bạc ròng!',
        'Đúng lúc tiếng đồng xu leng keng đang reo vui sau quầy thu ngân thì đám đông ngoài cửa bỗng dạt sang hai bên. Cha ruột bạn Tống Hạc Niên, kế mẫu Liễu thị cùng nữ chính Bạch Liên Nhi xuất hiện trước thềm đá. Vừa nhìn thấy cảnh tiền bạc chảy vào như nước, đôi mắt Liễu thị lập tức sáng rực lòng tham; còn Tống Hạc Niên vội vàng nặn ra nụ cười hiền từ chưa từng có: “Thanh Ca! Con gái quả nhiên có bản lĩnh, không uổng công phủ Tống ta cấp cho con trang viên Thanh Sơn làm vốn! Bấy lâu nay cha cứ áy náy mãi, hôm nay đến đây vừa mừng con khai trương, vừa bàn chuyện sáp nhập hương phường này vào sổ cái gia tộc để phủ Tống làm chỗ dựa cho con!”',
        'Đứng nép sau lưng ông ta, Bạch Liên Nhi vẫn mặc váy trắng thướt tha như đóa sen sương, dịu dàng cất giọng đủ to để các quý nữ xung quanh nghe rõ: “Chúc mừng Tống tỷ tỷ làm ăn phát đạt! Chỉ là nghe nói mỹ phẩm của tỷ dùng loại nước tro và dầu rừng lạ lắm, không biết có hại da mặt các vị phu nhân như lời đồn không... Nếu tỷ đồng ý để phụ thân đứng ra bảo lãnh và cho Từ Thiện Đường của muội nhập chung bán gây quỹ, chắc chắn không ai dám dị nghị nữa đâu!”',
        'Một đòn vừa ăn cướp công sức vừa ngầm gieo rắc nghi ngờ chất lượng sản phẩm — cả hai mẹ con kế mẫu lẫn đóa sen trắng kia quả nhiên phối hợp ăn ý đến buồn nôn! Ngoài góc phố đối diện, trên tầng hai trà lâu Thanh Phong, một vị công tử mặc trường bào xanh sẫm ngồi bên cửa sổ đang đặt chén trà xuống, ánh mắt sâu thẳm hướng thẳng về phía bạn chờ xem màn đáp trả.',
      ],
      briefParagraphs: [
        'Ba tháng sau, “Thanh Ca Hương Các” khai trương giữa phố Đông kinh thành và lập tức cháy sạch hàng chỉ trong hai canh giờ nhờ xà phòng hoa sơn trà, son sáp ong không chì và lụa hương lam ngọc.',
        'Thấy tiền đổ về như nước, cha ruột và kế mẫu lập tức kéo tới đòi sáp nhập cửa tiệm vào gia sản phủ Tống, còn Bạch Liên Nhi khéo léo gieo nghi ngờ về thành phần mỹ phẩm để ép bạn chia phần cho Từ Thiện Đường của ả.',
      ],
      choices: [
        {
          id: 'c6_show_contract',
          text: 'Mỉm cười rút ngay bản khế đoạn tuyệt đóng dấu phủ Thuận Thiên treo trước đại sảnh để cả kinh thành chứng kiến phủ Tống không có nửa xu cổ phần, đồng thời tuyên bố nếu họ muốn nhập hàng thì xếp hàng trả tiền mặt như khách thường',
          nextNodeId: 'ch7_family_greed',
          highlight: true,
          effects: { wealth: 9, hearts: 8, safety: 6 },
        },
        {
          id: 'c6_lead_test_show',
          text: 'Tổ chức màn “kiểm nghiệm bạc trắng” ngay trước cửa tiệm: chà trâm bạc lên son phấn chứa chì của tiệm đối thủ mà Bạch Liên Nhi đang dùng khiến bạc đen kịt, còn son thảo dược Thanh Ca sáng bóng không tì vết — rồi rút về Thanh Sơn chuẩn bị đợt hàng mới',
          nextNodeId: 'ch7_prince_disguise',
          effects: { wealth: 11, hearts: 9, safety: 4 },
        },
        {
          id: 'c6_follow_charity',
          text: 'Bình tĩnh từ chối khéo lời sáp nhập, nhưng nhạy bén chú ý tới mùi thảo dược lẫn mùi muối biển lạ lùng trên vạt áo gã quản sự đi theo Bạch Liên Nhi nên quyết định bí mật lần theo hắn về tận Từ Thiện Đường',
          nextNodeId: 'ch7_charity_hall_spy',
          effects: { safety: 9, wealth: 5, hearts: 5 },
        },
        {
          id: 'c6_family_share_trap',
          text: 'Mềm lòng trước vẻ mặt rưng rưng nhắc chuyện “máu mủ tình thâm” của phụ thân, đồng ý ký giấy chia bốn thành lợi nhuận hàng tháng cho phủ Tống để cầu yên ổn',
          nextNodeId: 'ch7_family_greed',
          isPenaltyTrap: true,
          effects: { wealth: -24, hearts: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['khe uoc', 'doan tuyet', 'khong chia', 'tram bac', 'kiem nghiem'],
          response:
            'Bản văn thư đóng dấu quan phủ cùng màn thử trâm bạc sắc bén khiến sắc mặt cha con Tống Hạc Niên và Bạch Liên Nhi lập tức tối sầm trong tiếng cười ồ ngưỡng mộ của hàng trăm quý nữ phố Đông.',
          targetNodeId: 'ch7_family_greed',
          effects: { wealth: 10, hearts: 8, safety: 5 },
        },
        {
          keywords: ['tu thien duong', 'theo doi', 'muoi', 'quan su'],
          response:
            'Bạn giữ nụ cười nhã nhặn tiễn khách rồi lập tức giao tiệm cho chưởng quầy tin cẩn, cải trang theo sát dấu vết gã quản sự của Từ Thiện Đường vào khu phố Tây.',
          targetNodeId: 'ch7_charity_hall_spy',
          effects: { safety: 9, wealth: 5, hearts: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch7_family_greed',
      defaultCustomReaction:
        'Danh tiếng “Thanh Ca Hương Các” sau buổi khai trương lập tức vang dội khắp kinh thành — nhưng ánh mắt lạnh như rắn của Bạch Liên Nhi khi quay lưng rời đi báo hiệu sóng gió mới chỉ bắt đầu.',
    },

    // =========================================================================
    // CHƯƠNG 7 — ÂM MƯU KINH THÀNH & CUỘC TÁI NGỘ VƯƠNG GIA (3 NHÁNH)
    // =========================================================================
    ch7_family_greed: {
      id: 'ch7_family_greed',
      chapter: 7,
      chapterTitle: 'Tin đồn thất thiệt và chén trà Tụ Vân',
      location: 'Thanh Ca Hương Các & Trà lâu Tụ Vân · Mười ngày sau',
      paragraphs: [
        'Bẽ mặt ra về trước cả trăm quan khách phố Đông, kế mẫu Liễu thị căm tức đến mất ăn mất ngủ. Chỉ ba ngày sau, khắp các trà quán và khu chợ kinh thành bỗng rộ lên tin đồn quái ác: “Xà phòng trắng của Tống Thanh Ca thực chất nấu từ mỡ người và tro cốt yêu quái ở hoang thôn, bôi lên mặt ba ngày đầu thì trắng nhưng một tháng sau sẽ lở loét hư nhan!” Mấy tiểu thư nhẹ dạ lập tức kéo tới trước cửa Thanh Ca Hương Các đòi trả hàng, khiến bầu không khí buôn bán náo nhiệt bỗng chốc căng thẳng như dây đàn.',
        'Đúng lúc cửa tiệm đang chịu áp lực dư luận, một tiểu đồng mặc áo trắng mang tới tấm thiếp thơm mùi hoa sen của Bạch Liên Nhi. Nét chữ mềm mại thanh tú trên giấy hoa tiên viết rằng ả vô cùng đau lòng khi thấy tỷ tỷ bị kẻ xấu hãm hại thanh danh, muốn mời bạn chiều nay một mình tới nhã gian tầng ba Trà lâu Tụ Vân “uống chén trà thanh tâm giảng hòa, đồng thời tiết lộ tên kẻ tung tin đồn giúp tỷ”.',
        'A Trúc tức giận giậm chân: “Tiểu thư đừng tin con hồ ly tinh ấy! Rõ ràng chính ả với Liễu phu nhân tung tin đồn, giờ còn giả vờ tốt bụng mời trà — trong chén trà kia chắc chắn có thuốc mê hoặc thuốc hủy dung đó!” Bạn lật nhẹ tấm thiếp thơm mùi sen, đôi mắt chợt nheo lại khi ngửi thấy một hương vị hắc nhẹ cực kỳ quen thuộc ẩn dưới mùi hoa sen — đó là mùi của bột **Hương Thủy Thảo**, thứ dược liệu chỉ mọc ở vùng ven biển nơi sản xuất muối!',
        'Không chỉ là một cái bẫy ghen tuông vớ vẩn của khuê phòng — kẻ đứng sau tin đồn này rõ ràng đang muốn kéo sập Thanh Ca Hương Các để ép bạn bán rẻ lại trang viên Thanh Sơn, nơi có con đường núi bí mật nối với hang muối lậu! Nếu bạn khéo léo xử lý cuộc khủng hoảng dư luận này, Thanh Ca Hương Các chẳng những không sụp đổ mà còn vươn lên thành đệ nhất danh hiệu được cả hoàng thất chú ý.',
        'Ngoài phố, đám khách hiếu kỳ đang tụ tập ngày một đông trước cửa tiệm, còn thời hạn hẹn tại Trà lâu Tụ Vân cũng chỉ còn chưa đầy một canh giờ nữa.',
      ],
      briefParagraphs: [
        'Kế mẫu và Bạch Liên Nhi tung tin đồn xà phòng Thanh Ca nấu từ tro cốt yêu quái khiến khách hàng hoang mang kéo tới đòi trả hàng, đồng thời Bạch Liên Nhi gửi thiếp mời bạn tới Trà lâu Tụ Vân “giảng hòa”.',
        'Bạn tinh ý nhận ra cái bẫy nhằm vừa hủy hoại thanh danh vừa ép bạn nhả lại trang viên Thanh Sơn. Bạn phải chọn cách vừa đập tan tin đồn vừa phản kích đúng huyệt tử của đối thủ.',
      ],
      choices: [
        {
          id: 'c7a_imperial_doctor',
          text: 'Phớt lờ cái bẫy trà lâu, lập tức mời Thái y nghỉ hưu uy tín nhất kinh thành tới mở công khai bảng nguyên liệu thảo dược trước trăm dân, đồng thời tung bộ lễ hộp “Sơn Trà Bạch Ngọc” tặng kèm lời cam kết bồi thường gấp mười lần nếu kích ứng',
          nextNodeId: 'ch8_royal_banquet',
          highlight: true,
          effects: { wealth: 11, hearts: 10, safety: 6 },
        },
        {
          id: 'c7a_silver_needle_tea',
          text: 'Chủ động nhận lời tới Trà lâu Tụ Vân nhưng bố trí A Trúc cùng hai tráng đinh mật phục ngoài cửa, dùng trâm bạc lật tẩy chén trà pha thuốc an thần rồi giả vờ rút lui thẳng về Thanh Sơn kiểm tra xưởng',
          nextNodeId: 'ch8_night_visitor',
          effects: { safety: 9, wealth: 6, hearts: 5 },
        },
        {
          id: 'c7a_drink_tea_trap',
          text: 'Tin lời khóc lóc chân thành của Bạch Liên Nhi trong nhã gian rằng ả chỉ muốn hòa giải, chủ quan uống cạn chén trà hoa sen ả tự tay rót mà không đề phòng',
          nextNodeId: 'ch8_night_visitor',
          isPenaltyTrap: true,
          effects: { safety: -24, hearts: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['thai y', 'cong khai', 'kiem nghiem', 'boi thuong', 'dap tan'],
          response:
            'Lời chứng thực bằng danh dự của vị lão Thái y khiến tin đồn ác ý tan như bọt biển! Ngay hôm sau, cả Trưởng Công chúa cũng sai người gửi thiếp mời bạn mang sản phẩm tới dự buổi trà hội mùa thu.',
          targetNodeId: 'ch8_royal_banquet',
          effects: { wealth: 11, hearts: 10, safety: 6 },
        },
        {
          keywords: ['tram bac', 'tu van', 'phuc kich', 'vach tran'],
          response:
            'Đầu trâm bạc vừa chạm mặt trà đã lập tức chuyển màu xám đục khiến Bạch Liên Nhi suýt đánh rơi ấm sứ. Sau màn cảnh cáo lạnh lùng đó, bạn lập tức quay về trang viên Thanh Sơn củng cố hậu phương.',
          targetNodeId: 'ch8_night_visitor',
          effects: { safety: 9, wealth: 6, hearts: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_royal_banquet',
      defaultCustomReaction:
        'Tin đồn ác ý chẳng những không đánh gục được Thanh Ca Hương Các mà còn trở thành bàn đạp miễn phí khiến tên tuổi của bạn vang tới tận tai các bậc quyền quý hoàng thất.',
    },

    ch7_prince_disguise: {
      id: 'ch7_prince_disguise',
      chapter: 7,
      chapterTitle: 'Vị thương khách áo chàm trong cơn mưa núi',
      location: 'Hiên gỗ trang viên Thanh Sơn · Chiều mưa tầm tã',
      paragraphs: [
        'Sau màn dùng trâm bạc đánh bại son phấn chứa chì giữa phố Đông, đơn đặt hàng đổ về Thanh Ca Hương Các nhiều gấp ba lần dự tính. Bạn lập tức trở về trang viên Thanh Sơn đốc thúc Cố Thanh Nham dựng thêm bốn lò chưng cất mới và mở rộng vườn ươm hoa sơn trà. Chiều hôm ấy, mây đen vần vũ kéo đến phủ kín đỉnh núi, cơn mưa thu tầm tã đổ xuống biến con đường đất thành suối bùn đỏ quạch.',
        'Đúng lúc bạn đang tự tay phân loại những mẻ thuốc mỡ bạch cập trị vết thương và tinh dầu tràm trà dưới hiên xưởng thì tiếng vó ngựa gấp gáp vang lên ngoài cổng gỗ. Một nam tử cao lớn khoác áo tơi rơm và trường bào vải chàm ướt sũng bước xuống ngựa, phía sau là hai tùy tùng vóc dáng trầm ổn nhưng tay luôn đặt hờ gần chuôi đoản đao giấu dưới vạt áo. Người đi đầu tháo chiếc nón lá rộng vành, lộ ra khuôn mặt lạnh lùng góc cạnh hơi tái đi vì lạnh — và đôi mắt đen sâu thẳm sắc bén như chim ưng săn mồi.',
        'Tim bạn khẽ nảy lên một nhịp nhưng nét mặt vẫn không gợn sóng. Dù người kia cố tình mặc đồ thương nhân buôn trà và dán thêm chút râu quai nón giả nhẹ, vết sẹo mảnh dài ba phân nơi cổ tay trái khi hắn đưa tay đón chén nước gừng cùng khí chất quân vương bức người kia không thể lẫn đi đâu được: chính là vị hôn phu cũ **Trấn Bắc Vương Tiêu Cảnh Hoài**!',
        '“Trời mưa sạt lở đường núi, tại hạ họ Tiêu, đi buôn dược liệu ngang qua đây không may bị đá lăn làm xước vai, nghe nói Thanh Sơn Trang có loại thuốc mỡ thảo dược cầm máu rất hay nên mạo muội xin tá túc một đêm và mua ít thuốc.” Giọng nói trầm thấp của hắn vang lên đầy vẻ dò xét. Rõ ràng hắn cũng đã nhận ra bạn ngay từ ánh nhìn đầu tiên — nhưng nhìn thấy cô “ác nữ kiêu căng” ngày nào giờ đây mặc áo vải thô xắn tay áo, mái tóc búi gọn bằng trâm gỗ, điềm tĩnh tính toán sổ sách giữa những người tá điền thân thiện kính mến, sâu trong đáy mắt Tiêu Cảnh Hoài lộ rõ sự kinh ngạc khó lòng che giấu.',
        'Qua vết bùn đỏ dính đặc trưng trên ủng da của hắn, bạn lập tức đoán ra hắn vừa lặn lội điều tra từ phía khe núi hang muối lậu sau Thanh Sơn về, thậm chí vết thương trên vai kia e rằng là do đụng độ phải bọn thám tử buôn muối lậu! Ngoài cổng mưa gió vẫn gào thét, còn vị Vương gia lạnh lùng đang đứng ngay trước hiên nhà bạn.',
      ],
      briefParagraphs: [
        'Quay về trang viên Thanh Sơn mở rộng xưởng, bạn gặp một “thương nhân” áo chàm bị thương ở vai xin tá túc tránh mưa và mua thuốc mỡ thảo dược — vừa liếc vết sẹo nơi cổ tay, bạn nhận ra ngay đó là vị hôn phu cũ Trấn Bắc Vương Tiêu Cảnh Hoài đang cải trang điều tra vùng núi.',
        'Ánh mắt hắn sững sờ khi thấy “ác nữ” năm xưa nay sống độc lập, sắc sảo và được dân làng kính mến. Bạn phải chọn thái độ đối xử với vị khách đặc biệt đầy nguy hiểm này.',
      ],
      choices: [
        {
          id: 'c7b_fair_host',
          text: 'Giả vờ không nhận ra thân phận Vương gia, đối đãi lịch sự công bằng như khách thương bình thường, tự tay pha thuốc mỡ thảo dược bán đúng giá và bố trí phòng sạch sẽ — để phong thái đường hoàng của bạn tự đập tan định kiến cũ trong lòng hắn',
          nextNodeId: 'ch8_night_visitor',
          highlight: true,
          effects: { safety: 9, hearts: 9, wealth: 6 },
        },
        {
          id: 'c7b_hint_salt',
          text: 'Khi trao lọ thuốc mỡ cầm máu, khéo léo nhắc bóng gió rằng vùng núi sau Thanh Sơn dạo này ban đêm hay có “đoàn xe chở đá trắng” rất nguy hiểm, mở trước một khe cửa hợp tác tin tức với Trấn Bắc Vương rồi hẹn ngày tái ngộ tại kinh thành',
          nextNodeId: 'ch8_royal_banquet',
          effects: { safety: 11, wealth: 7, hearts: 4 },
        },
        {
          id: 'c7b_mock_kick_trap',
          text: 'Cố tình giễu cợt chuyện hủy hôn ở hồ sen năm trước rồi lớn tiếng đuổi thẳng vị khách áo chàm ra ngoài cơn bão, vô tình đánh động đám thám tử muối lậu đang rình mò quanh chân núi',
          nextNodeId: 'ch8_night_visitor',
          isPenaltyTrap: true,
          effects: { safety: -22, hearts: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['khong nhan ra', 'khach thuong', 'thuoc mo', 'cong bang', 'lich su'],
          response:
            'Tiêu Cảnh Hoài im lặng rất lâu khi nhìn bạn chuyên chú băng bó vết thương và tính tiền thuốc sòng phẳng từng đồng — hình ảnh cô tiểu thư nông cạn ngày trước bên bờ hồ sen hoàn toàn vỡ tan trong tâm trí hắn.',
          targetNodeId: 'ch8_night_visitor',
          effects: { safety: 9, hearts: 9, wealth: 6 },
        },
        {
          keywords: ['da trang', 'muoi lau', 'hop tac', 'sau nui'],
          response:
            'Đồng tử Tiêu Cảnh Hoài lập tức sắc lại khi nghe hai chữ “đá trắng”. Hắn gật đầu đầy thâm ý, để lại một thỏi bạc khắc dấu mây ẩn như lời hẹn hợp tác mật tại kinh thành.',
          targetNodeId: 'ch8_royal_banquet',
          effects: { safety: 11, wealth: 7, hearts: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_night_visitor',
      defaultCustomReaction:
        'Cơn mưa thu ngoài hiên vẫn rơi tầm tã, nhưng từ đêm nay trở đi, ánh mắt Trấn Bắc Vương Tiêu Cảnh Hoài nhìn về phía Tống Thanh Ca đã hoàn toàn thay đổi.',
    },

    ch7_charity_hall_spy: {
      id: 'ch7_charity_hall_spy',
      chapter: 7,
      chapterTitle: 'Bí mật dưới hầm rượu Từ Thiện Đường',
      location: 'Khu kho sau Từ Thiện Đường · Phố Tây kinh thành lúc chạng vạng',
      paragraphs: [
        'Bám theo gã quản sự áo xám rời khỏi Thanh Ca Hương Các qua ba con hẻm ngoắt ngoéo phía Tây kinh thành, bạn dừng bước nấp sau bức tường gạch đổ nhìn sang khuôn viên rộng lớn treo biển gỗ “Bạch Thị Từ Thiện Đường”. Ban ngày, sân trước nơi này luôn rộn ràng tiếng khen ngợi vì Bạch Liên Nhi thường xuyên cho phát cháo loãng và áo cũ cho người ăn xin, nhờ thế mà danh tiếng “Bồ Tát sống” của ả vang vọng khắp tận hoàng cung.',
        'Thế nhưng khi trời sập tối và đám người ăn xin đã giải tán, cảnh tượng phía sân sau Từ Thiện Đường lại hoàn toàn khác biệt. Bốn chiếc xe ngựa mui kín phủ bạt đen lặng lẽ lùi vào cổng hậu; đám phu khuân vác không phải người làm công bình thường mà đều là những gã đàn ông mắt sắc lạnh, bước chân vững chãi như đám giang hồ quen đao kiếm. Từng bao tải lớn trắng toát rơi vãi chút bột muối mịn trên nền gạch — và thứ khiến bạn lạnh sống lưng là sợi **chỉ tơ màu tím nhạt** khâu kín miệng mỗi bao tải!',
        'Nép sát bên khe cửa sổ hầm kho, bạn còn nghe rõ giọng nói mềm mại nhưng lạnh băng khác hẳn vẻ yếu đuối thường ngày của Bạch Liên Nhi vọng ra từ bên trong: “Lô muối trắng từ kho Thanh Sơn tháng này chậm mất năm ngày rồi, Hộ bộ Thị lang thúc giục gắt lắm! Đều tại con tiện nhân Tống Thanh Ca tự dưng dọn về cái trang viên chết tiệt đó làm xưởng, khiến xe hàng phải đi vòng đường sông tốn kém! Bảo người của Lý quản sự tuần sau tung tin đồn hạ bệ tiệm của nó, tiện thể chuẩn bị sẵn đám sát thủ — nếu nó không chịu bán lại đất Thanh Sơn thì cứ cho nó biến mất vĩnh viễn đi!”',
        'Toàn thân bạn căng như dây cung! Cuốn tiểu thuyết gốc vốn tô hồng Bạch Liên Nhi thành đoá hoa sen trắng vô hại, ai ngờ sau lưng ả lại là mắt xích rửa tiền và tàng trữ muối lậu cho cả phe quan tham Hộ bộ! Trang viên Thanh Sơn mà kế mẫu cố tình đẩy bạn tới năm xưa hóa ra lại vô tình đâm thẳng vào yết hầu đường dây vận chuyển phi pháp của ả!',
        'Bất chợt, một con chó giữ nhà trong sân kho khẽ gầm gừ đánh hơi về phía góc tường bạn đang ẩn nấp, còn cánh cửa hầm kho phía trước chỉ cách bạn chục bước chân đang để hở một chồng hóa đơn xuất nhập hàng đặt ngay trên thùng gỗ.',
      ],
      briefParagraphs: [
        'Lén bám theo gã quản sự về tận sân sau Từ Thiện Đường, bạn tận mắt chứng kiến những bao tải muối lậu khâu chỉ tơ tím và nghe chính miệng Bạch Liên Nhi ra lệnh phá hoại Thanh Ca Hương Các, thậm chí thủ tiêu bạn để cướp lại đất Thanh Sơn.',
        'Đúng lúc đó, chó giữ nhà bắt đầu đánh hơi về phía góc tường bạn ẩn nấp, trong khi chồng hóa đơn xuất nhập nằm ngay gần khe cửa hầm kho.',
      ],
      choices: [
        {
          id: 'c7c_grab_sample',
          text: 'Ném miếng thịt khô tẩm bột bạc hà cay đánh lạc hướng con chó giữ nhà, nhanh tay nhặt lấy một mẩu bao tải dính muối có khâu chỉ tơ tím cùng tờ phiếu xuất hàng rơi ngoài bậc cửa rồi rút êm ngay về chuẩn bị đối sách ở hội tiệc quý tộc',
          nextNodeId: 'ch8_royal_banquet',
          highlight: true,
          effects: { safety: 10, wealth: 6, hearts: 6 },
        },
        {
          id: 'c7c_warn_estate',
          text: 'Không tham lam mạo hiểm tiến sâu thêm, lập tức ghi nhớ mặt tên quản sự và số lượng xe muối rồi phi ngựa xuyên đêm trở về trang viên Thanh Sơn bố trí phòng thủ chống tập kích',
          nextNodeId: 'ch8_night_visitor',
          effects: { safety: 11, hearts: 7 },
        },
        {
          id: 'c7c_rush_inside_trap',
          text: 'Nổi máu nóng muốn lấy trọn cuốn sổ cái trên bàn nên liều lĩnh xông thẳng vào gian hầm kho khi đám hộ vệ áo đen vẫn còn đứng ngay bên trong',
          nextNodeId: 'ch8_night_visitor',
          isPenaltyTrap: true,
          effects: { safety: -25, wealth: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['chi to tim', 'phieu xuat', 'thit kho', 'rut em', 'tang chung'],
          response:
            'Miếng thịt tẩm bột bạc hà khiến con chó hắt hơi lùi lại, giúp bạn thu gọn mẩu bao muối chỉ tím và tờ hóa đơn mật trước khi biến mất vào con hẻm tối như một bóng ma.',
          targetNodeId: 'ch8_royal_banquet',
          effects: { safety: 10, wealth: 6, hearts: 6 },
        },
        {
          keywords: ['ve thanh son', 'phong thu', 'phi ngua', 'bao dong'],
          response:
            'Biết rõ kẻ thù sắp ra tay nhắm vào xưởng thảo dược, bạn không chần chừ một khắc, lập tức phóng ngựa xuyên đêm trở về củng cố phòng tuyến Thanh Sơn.',
          targetNodeId: 'ch8_night_visitor',
          effects: { safety: 11, hearts: 7 },
        },
      ],
      defaultCustomTargetNodeId: 'ch8_night_visitor',
      defaultCustomReaction:
        'Rời khỏi con hẻm tối sau Từ Thiện Đường, lớp mặt nạ hoa sen trắng của Bạch Liên Nhi trong mắt bạn đã hoàn toàn vỡ vụn — cuộc chiến từ nay không còn là chuyện làm giàu đơn thuần nữa, mà là trận chiến sinh tử.',
    },

    // =========================================================================
    // CHƯƠNG 8 — TIÊU CẢNH HOÀI SỮNG SỜ & ĐẠI HỘI HƯƠNG PHƯỜNG (2 NHÁNH)
    // =========================================================================
    ch8_night_visitor: {
      id: 'ch8_night_visitor',
      chapter: 8,
      chapterTitle: 'Đêm mưa xưởng thảo dược và ánh mắt Vương gia',
      location: 'Xưởng chưng cất Thanh Sơn · Đêm mưa bão cuối thu',
      paragraphs: [
        'Cơn mưa bão cuối thu trút xuống dãy núi Thanh Sơn như thác đổ. Nước suối dâng cao đục ngầu đe dọa tràn thẳng vào gian kho chứa hơn hai tấn hoa sơn trà sấy khô và ba trăm bình tinh dầu nguyên chất. Giữa đêm đen chớp giật sáng rực bầu trời, bạn buộc gọn mái tóc ướt sũng, mặc áo vải ngắn ống tay xắn cao quá khuỷu, một tay cầm đuốc một tay cầm xẻng gỗ bình tĩnh chỉ huy năm mươi thanh niên trai tráng trong thôn khơi rãnh thoát nước và xếp bao cát đắp đê quanh xưởng.',
        '“Kho Đông giữ tinh dầu ưu tiên đắp cao thêm ba tấc! Các thím đưa bọn nhỏ lên gian nhà gạch trên đồi nấu trà gừng nóng cho mọi người! Đừng ai liều mình ra sát bờ suối — mất hàng ta làm lại được, mất người thì không!” Giọng nói trong trẻo mà đầy uy lực của bạn vang át tiếng sấm rền. Dân làng đồng thanh hô vang đáp lại, chẳng ai tiếc sức mình vì họ biết trang viên này đang nuôi sống cả trăm miệng ăn của thôn Thanh Sơn.',
        'Đúng lúc con đê đất vừa đắp xong chặn đứng dòng nước lũ, ánh đèn lồng dầu rực sáng xuất hiện ngoài cổng trang viên. Một đội kỵ binh mặc áo choàng đen dừng ngựa gọn gàng dưới màn mưa, và người bước xuống đầu tiên — lần này không còn cải trang nữa, khoác trường bào huyền sắc thêu vân mây bạc uy nghi — chính là Trấn Bắc Vương Tiêu Cảnh Hoài! Bên hông hắn đeo thanh trường kiếm vỏ đen, ánh mắt sâu thẳm xuyên qua làn mưa rơi dừng chặt trên khuôn mặt lấm tấm bùn đất nhưng rạng rỡ kiên cường của bạn.',
        'Vị Vương gia từng lạnh lùng tuyên bố hủy hôn bên bờ hồ sen đứng im dưới mái hiên rất lâu, đôi mày kiếm thoáng dãn ra mang theo sự chấn động khó tả. Khi hai người ngồi đối diện nhau trong gian thư phòng ấm ánh lò than sau đó nửa canh giờ, Tiêu Cảnh Hoài đích thân đặt một mẩu vải bao tải dính muối lên bàn gỗ: “Tống cô nương, bản vương phụng mật chỉ điều tra đường dây buôn muối lậu lớn nhất vùng Nam Sơn suốt nửa năm nay. Hôm nay tới đây vừa để trả ơn thuốc mỡ, vừa muốn hỏi thật lòng — cô có biết sau lưng trang viên Thanh Sơn đang cất giữ bí mật gì không? Và... cô rốt cuộc là ai, sao hoàn toàn khác hẳn Tống Thanh Ca năm xưa?”',
        'Ngọn lửa than hồng kêu lách tách giữa căn phòng tĩnh mịch. Đây là lần đầu tiên Tiêu Cảnh Hoài nhìn bạn như một đối thủ và một đồng minh ngang hàng thực sự — không còn chút khinh miệt nào của quá khứ. Nếu bạn khéo léo nắm bắt cơ hội này, Trấn Bắc Vương phủ sẽ trở thành lá chắn thép vững chắc nhất cho cả bạn lẫn đế chế Thanh Ca Hương Các.',
      ],
      briefParagraphs: [
        'Giữa đêm mưa bão, Tiêu Cảnh Hoài chính thức xuất hiện với thân phận Trấn Bắc Vương đúng lúc bạn đang xắn tay áo chỉ huy dân làng đắp đê cứu xưởng — sự kiên cường và nhân tâm của bạn khiến vị hôn phu cũ hoàn toàn sững sờ.',
        'Trong thư phòng, Tiêu Cảnh Hoài đặt mẩu bao muối lậu lên bàn và thẳng thắn đề nghị trao đổi thông tin về đường dây buôn muối sau núi Thanh Sơn. Một liên minh định mệnh đang nằm ngay trong tầm tay bạn.',
      ],
      choices: [
        {
          id: 'c8a_fair_alliance',
          text: 'Mỉm cười rót cho ngài chén trà gừng nóng, đặt thẳng tấm bản đồ hang muối sau núi cùng mẩu chỉ tơ tím lên bàn: “Vương gia muốn phá án muối lậu, dân nữ muốn bảo vệ xưởng làm ăn — chúng ta hợp tác công bằng, đôi bên cùng có lợi!”',
          nextNodeId: 'ch9_salt_trail',
          highlight: true,
          effects: { safety: 10, hearts: 8, wealth: 6 },
        },
        {
          id: 'c8a_show_estate',
          text: 'Không vội nói chuyện chính sự mà dẫn ngài đi thăm sổ lương công bằng, gian lớp học buổi tối cho con tá điền và kho hàng chuẩn bị dự Hội thương nhân Nam Đô, dùng chính sự quang minh chính đại để chinh phục hoàn toàn lòng tin của Vương gia',
          nextNodeId: 'ch9_merchant_guild',
          effects: { hearts: 11, wealth: 8, safety: 5 },
        },
        {
          id: 'c8a_chase_away_trap',
          text: 'Nổi tính đa nghi cực đoan, giận dữ nhắc lại chuyện hủy hôn cũ rồi sai gia đinh đóng sầm cổng lớn đuổi cả đội hộ vệ Trấn Bắc Vương ra ngoài trời mưa bão',
          nextNodeId: 'ch9_merchant_guild',
          isPenaltyTrap: true,
          effects: { safety: -20, hearts: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['hop tac', 'ban do', 'chi to tim', 'cong bang', 'muoi lau'],
          response:
            'Nhìn thấy mẩu chỉ tơ tím và tấm bản đồ vẽ tỉ mỉ từng lối mòn sau núi, khóe môi lạnh lẽo của Tiêu Cảnh Hoài hiếm hoi nhếch lên một nụ cười tán thưởng thực sự: “Tống Thanh Ca, quả nhiên bản vương đã nhìn lầm cô suốt bấy lâu nay.”',
          targetNodeId: 'ch9_salt_trail',
          effects: { safety: 10, hearts: 8, wealth: 6 },
        },
        {
          keywords: ['so luong', 'lop hoc', 'tham quan', 'thuong hoi', 'quang minh'],
          response:
            'Bước qua gian lớp học sáng đèn và khu xưởng ngăn nắp thơm ngát hương hoa, ánh mắt Tiêu Cảnh Hoài dịu hẳn xuống. Ngài để lại tấm ngọc bài của Vương phủ đề phòng kẻ xấu gây khó dễ cho bạn tại Hội thương nhân Nam Đô.',
          targetNodeId: 'ch9_merchant_guild',
          effects: { hearts: 11, wealth: 8, safety: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_salt_trail',
      defaultCustomReaction:
        'Đêm mưa dần tạnh trên mái ngói Thanh Sơn — bức tường băng giá giữa Trấn Bắc Vương và vị hôn thê cũ đã nứt vỡ hoàn toàn, mở ra một ván cờ mới đầy kịch tính.',
    },

    ch8_royal_banquet: {
      id: 'ch8_royal_banquet',
      chapter: 8,
      chapterTitle: 'Yến tiệc hoa cúc phủ Trưởng Công chúa',
      location: 'Hoa viên phủ Vĩnh Ninh Trưởng Công chúa · Kinh thành giữa thu',
      paragraphs: [
        'Ánh nắng thu vàng mật rải khắp khuôn viên rộng lớn của phủ Vĩnh Ninh Trưởng Công chúa — vị hoàng tỷ quyền uy và cực kỳ sành điệu của đương kim Hoàng đế. Hàng trăm chậu cúc đại đóa đua nở tỏa hương thanh tao, xung quanh là hàng chục phu nhân nhất phẩm và tiểu thư danh giá bậc nhất kinh thành. Nhờ màn kiểm nghiệm thảo dược vang dội của Thanh Ca Hương Các, bạn nhận được tấm thiếp mời đặc biệt tới dâng hương phẩm mùa thu — điều mà đến cả phủ Tống Thị Lang nhiều năm nay cũng chưa từng với tới!',
        'Bạn xuất hiện trong bộ áo dài lụa hương lam ngọc tự nhuộm, sắc xanh thanh nhã như mặt hồ thu khiến cả vườn tiệc lập tức xôn xao ngưỡng mộ. Không ngờ vừa bước qua cổng vòm hoa, bạn lại chạm mặt Bạch Liên Nhi đang ngồi cạnh Trưởng Công chúa với tư cách “nhà thiện nguyện tiêu biểu”, và ngay bên dãy ghế nam khách phía đối diện rèm trúc, Trấn Bắc Vương Tiêu Cảnh Hoài cũng đang ngồi phẩm trà cùng vài vị đại thần!',
        'Thấy bạn được Trưởng Công chúa mỉm cười vẫy gọi, ánh mắt Bạch Liên Nhi thoáng lóe tia ghen tức lạnh lẽo nhưng trên môi vẫn giữ nguyên nụ cười dịu dàng: “Trưởng Công chúa, Tống tỷ tỷ làm ra xà phòng và lụa thơm thật khéo tay! Chỉ là nghe nói da mặt Công chúa vốn mẫn cảm, dạo gần đây còn hay nổi mẩn đỏ vì phấn hoa mùa thu; hương liệu đậm đặc trong lụa và son của Thanh Ca Hương Các e rằng sẽ làm Công chúa khó chịu chăng? Chi bằng cứ dùng loại phấn ngọc trai cung tiến của tiệm Vạn Bảo Đường do muội tiến cử thì hơn!”',
        'Không khí cả bữa tiệc lập tức đông cứng lại. Nếu mỹ phẩm của bạn thực sự khiến Trưởng Công chúa bị dị ứng ngay tại yến tiệc, nhẹ thì mất sạch uy tín kinh thành, nặng thì mang tội khi quân! Nhưng bạn đã sớm chuẩn bị sẵn bài tủ: trước khi tới đây, bạn đã biết bệnh dị ứng phấn hoa của Trưởng Công chúa thực chất bị làm nặng thêm bởi bột thủy ngân và hương liệu tổng hợp trong loại phấn ngọc trai Vạn Bảo Đường kia; nên trong chiếc hộp gỗ trầm bạn mang theo hôm nay là bộ **kem dưỡng hoa cúc La Mã kết hợp sáp ong nguyên chất không hương liệu** chuyên làm dịu da mẫn cảm!',
        'Sau tấm rèm trúc thưa, Tiêu Cảnh Hoài khẽ nâng chén trà, ánh mắt sâu thẳm dõi theo từng cử chỉ của bạn — còn Trưởng Công chúa thì đang tò mò nhìn chiếc hộp gỗ trầm trên tay bạn.',
      ],
      briefParagraphs: [
        'Được mời tới yến tiệc mùa thu phủ Vĩnh Ninh Trưởng Công chúa, bạn chạm mặt Bạch Liên Nhi đang cố tình kích động nỗi lo dị ứng da của Trưởng Công chúa để hạ bệ Thanh Ca Hương Các và tâng bốc tiệm Vạn Bảo Đường của phe ả.',
        'Trước sự chứng kiến của hàng chục quý phu nhân và ánh mắt dõi theo của Tiêu Cảnh Hoài sau rèm trúc, bạn phải tung ra nước cờ sắc sảo để vừa bảo vệ danh tiếng vừa giành lấy danh hiệu cung ứng hoàng thất.',
      ],
      choices: [
        {
          id: 'c8b_soothing_balm',
          text: 'Bình tĩnh mở hộp kem dưỡng hoa cúc không hương liệu đặc chế riêng cho da mẫn cảm, giải thích cặn kẽ tác hại của bột chì trong phấn Vạn Bảo Đường và xin thử trực tiếp lên mu bàn tay Trưởng Công chúa khiến cơn ngứa dịu ngay lập tức!',
          nextNodeId: 'ch9_merchant_guild',
          highlight: true,
          effects: { wealth: 12, hearts: 10, safety: 6 },
        },
        {
          id: 'c8b_prince_signal',
          text: 'Dùng bộ dưỡng da thảo dược chinh phục Trưởng Công chúa xong, khéo léo mượn cớ ra hành lang ngắm cúc để trao riêng cho Tiêu Cảnh Hoài manh mối về sợi chỉ tơ tím khâu bao muối lậu liên quan tới Từ Thiện Đường',
          nextNodeId: 'ch9_salt_trail',
          effects: { safety: 11, hearts: 8, wealth: 6 },
        },
        {
          id: 'c8b_argue_loud_trap',
          text: 'Mất bình tĩnh trước lời châm chọc của Bạch Liên Nhi, lớn tiếng mắng ả là đồ giả nhân giả nghĩa ngay trước mặt Trưởng Công chúa mà chưa đưa ra bằng chứng cụ thể',
          nextNodeId: 'ch9_merchant_guild',
          isPenaltyTrap: true,
          effects: { hearts: -20, safety: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['kem duong', 'hoa cuc', 'mu ban tay', 'bot chi', 'thu truc tiep'],
          response:
            'Chỉ sau nửa chén trà, vùng da ửng đỏ trên mu bàn tay Trưởng Công chúa dịu mát rõ rệt! Trưởng Công chúa vui mừng tháo ngay chiếc vòng phỉ thúy ban thưởng và chỉ định Thanh Ca Hương Các làm nguồn cung ứng đặc biệt cho Vương phủ!',
          targetNodeId: 'ch9_merchant_guild',
          effects: { wealth: 12, hearts: 10, safety: 6 },
        },
        {
          keywords: ['tieu canh hoai', 'chi to tim', 'hanh lang', 'trao manh moi'],
          response:
            'Gặp nhau nơi hành lang vắng bóng người, Tiêu Cảnh Hoài đón lấy mẩu chỉ tơ tím từ tay bạn với ánh mắt nghiêm nghị sâu xa: “Tống Thanh Ca, ván cờ muối lậu này có cô góp sức, kẻ đứng sau sắp không giấu được đuôi nữa rồi.”',
          targetNodeId: 'ch9_salt_trail',
          effects: { safety: 11, hearts: 8, wealth: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch9_merchant_guild',
      defaultCustomReaction:
        'Rời khỏi phủ Trưởng Công chúa với đơn đặt hàng cung đình nặng tay, cái tên Tống Thanh Ca giờ đây đã thực sự khiến cả thương giới lẫn triều đình kinh thành phải kiêng nể.',
    },

    // =========================================================================
    // CHƯƠNG 9 — PHÁ MẠCH MUỐI LẬU & ĐẤU TRÍ THƯƠNG HỘI (2 NHÁNH)
    // =========================================================================
    ch9_salt_trail: {
      id: 'ch9_salt_trail',
      chapter: 9,
      chapterTitle: 'Sợi chỉ tơ tím và con dấu Từ Thiện Đường',
      location: 'Mật thất Trấn Bắc Vương phủ & Xưởng dệt Tây Thành · Đêm cuối thu',
      paragraphs: [
        'Dưới ánh đèn dầu sáng rực trong mật thất Trấn Bắc Vương phủ, bản đồ vùng núi Thanh Sơn trải rộng kín mặt bàn gỗ lim. Những mũi tên đỏ do Tiêu Cảnh Hoài đánh dấu nối liền từ mỏ muối ven biển, men theo sông Thanh Hà, giấu tạm trong hang đá sau núi Thanh Sơn rồi chảy thẳng vào các kho hàng bí mật tại kinh thành. Bên cạnh bản đồ là hai mẫu vật đặt song song: một bao tải muối lậu thu được ở chân núi Thanh Sơn và một chiếc túi thơm phát chẩn của Từ Thiện Đường — cả hai đều được khâu bằng đúng một loại **chỉ tơ màu tím nhạt pha sợi gai dầu cực bền**!',
        '“Bản vương đã sai ám vệ tra khắp mười tám xưởng dệt kinh thành,” Tiêu Cảnh Hoài trầm giọng nói, ngón tay thon dài gõ nhẹ lên bản danh sách điều tra, “loại chỉ tơ tím pha gai dầu này không bán ngoài chợ. Toàn bộ đều do xưởng tư nhân mang tên ‘Thanh Liên Phường’ đặt dệt riêng — mà chủ sở hữu ẩn danh trên khế đất chính là Bạch Liên Nhi, còn người đứng tên bảo kê quan lộ lại là Hộ bộ Tả Thị lang Lý Chấn — đồng liêu thân cận của cha cô!”',
        'Sợi dây liên kết cuối cùng đã khớp khít đến rợn người! Bạch Liên Nhi mượn danh Từ Thiện Đường đi khắp các phủ quan lớn để làm tai mắt và rửa sạch hàng chục vạn lượng bạc muối lậu; kế mẫu Liễu thị nhận tiền đút lót để ép bạn ký từ hôn rồi đẩy bạn về Thanh Sơn hòng tiện tay thủ tiêu một cái gai trong mắt; không ngờ bạn không chết mà lại biến đất hoang thành thương hiệu lừng lẫy và vô tình ngồi chặn ngay trên yết hầu kho muối của chúng!',
        '“Nhưng chỉ riêng cuộn chỉ tơ tím chưa đủ để định tội Bạch Liên Nhi trước Kim Loan điện,” Tiêu Cảnh Hoài nhíu mày nhìn bạn, ánh mắt ẩn chứa sự lo lắng rất khẽ mà chính ngài cũng chưa nhận ra, “ả ta được Thái hậu và nhiều phu nhân tin yêu vì danh tiếng làm từ thiện. Chúng ta cần hóa đơn xuất nhập có dấu son và chữ ký tay của ả, đồng thời phải đề phòng ả đánh hơi thấy động tĩnh mà ra tay đốt xưởng Thanh Sơn trước.”',
        'Gió lạnh đầu đông rít qua khung cửa sổ mật thất. Bạn nhận ra cuộc đối đầu giữa “ác nữ hoàn lương” và “nữ chính bạch liên hoa” đang tiến sát hồi quyết định — chỉ một nước đi sai lầm cũng có thể đánh rắn động cỏ khiến cả trang viên Thanh Sơn gặp đại họa.',
      ],
      briefParagraphs: [
        'Cùng Tiêu Cảnh Hoài đối chiếu chứng cứ trong mật thất Vương phủ, bạn xác nhận loại chỉ tơ tím khâu bao muối lậu chính là hàng đặt riêng của Bạch Liên Nhi và thế lực Hộ bộ Thị lang Lý Chấn đứng sau.',
        'Tuy nhiên để kéo đổ vỏ bọc “Bồ Tát sống” của ả trước triều đình, bạn cần tang chứng hóa đơn chữ ký tay vững chắc đồng thời gia cố an toàn cho xưởng Thanh Sơn trước khi ả chó cùng rứt giậu.',
      ],
      choices: [
        {
          id: 'c9a_decoy_buyer',
          text: 'Cử thương lái giả từ miền Tây tới Từ Thiện Đường đặt mua lô lớn vải bao bố và chỉ tơ tím với giá gấp đôi, ép lấy cho bằng được hóa đơn đóng dấu son chữ ký tay của Bạch Liên Nhi làm bằng chứng sắt đá',
          nextNodeId: 'ch10_arson_plot',
          highlight: true,
          effects: { safety: 9, wealth: 8, hearts: 5 },
        },
        {
          id: 'c9a_fortify_estate',
          text: 'Rút trước một phần lớn ngân lượng kinh thành về quỹ dự phòng an toàn, gửi mật thư gấp về Thanh Sơn sai Lão Trương và Cố Thanh Nham đào mương nước, gia cố tường kho và tổ chức dân làng tập diễn phòng hỏa đêm khuya',
          nextNodeId: 'ch10_arson_plot',
          effects: { safety: 12, hearts: 8, wealth: 4 },
        },
        {
          id: 'c9a_warning_letter_trap',
          text: 'Nôn nóng muốn dằn mặt kẻ thù nên viết thư nặc danh kèm một đoạn chỉ tơ tím gửi thẳng tới phủ Bạch Liên Nhi cảnh cáo ả dừng tay, vô tình đánh rắn động cỏ để lộ sạch kế hoạch điều tra',
          nextNodeId: 'ch10_arson_plot',
          isPenaltyTrap: true,
          effects: { safety: -22, wealth: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['thuong lai', 'hoa don', 'chu ky', 'dau son', 'tu thien duong'],
          response:
            'Tham món lời béo bở trước mùa đông, gã quản sự Từ Thiện Đường đã trình Bạch Liên Nhi ký nháy lên tờ biên nhận xuất kho hai trăm cuộn chỉ tơ tím — sợi dây thòng lọng cuối cùng đã lọt gọn vào tay bạn.',
          targetNodeId: 'ch10_arson_plot',
          effects: { safety: 9, wealth: 8, hearts: 5 },
        },
        {
          keywords: ['gia co', 'phong hoa', 'muong nuoc', 'du phong', 'thanh son'],
          response:
            'Mệnh lệnh khẩn cấp của bạn kịp thời giúp trang viên Thanh Sơn chuyển toàn bộ sổ cái cùng nửa kho tinh dầu quý xuống hầm đá kiên cố ngay trước khi tuyết đầu mùa rơi xuống.',
          targetNodeId: 'ch10_arson_plot',
          effects: { safety: 12, hearts: 8, wealth: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_arson_plot',
      defaultCustomReaction:
        'Những bông tuyết đầu mùa bắt đầu lác đác rơi trên mái ngói kinh thành — và ngay đêm ấy, một bóng đen lén lút mang hũ dầu hỏa đã mò tới bức tường phía Bắc trang viên Thanh Sơn.',
    },

    ch9_merchant_guild: {
      id: 'ch9_merchant_guild',
      chapter: 9,
      chapterTitle: 'Đại hội thương nhân Nam Đô và bẫy độc quyền',
      location: 'Hội quán Thương hội kinh thành · Ngày đấu thầu cung ứng mùa đông',
      paragraphs: [
        'Hội quán Thương hội kinh thành rộng lớn nghi ngút hương trà và tiếng bàn tán rôm rả của hơn sáu mươi đại chưởng quầy đến từ khắp mười hai châu. Hôm nay là kỳ đấu thầu quan trọng nhất năm: chọn nhà cung ứng độc quyền hương liệu, xà phòng dưỡng da và lụa nhuộm thảo dược cho các Vương phủ cùng Nội vụ phủ mùa đông này. Chỉ cần giành được hợp đồng này, Thanh Ca Hương Các sẽ nghiễm nhiên đứng đầu hàng ngũ đại thương hộ kinh thành, gia sản nhân lên gấp bội!',
        'Thế nhưng ngay khi bạn vừa bước vào đại sảnh, hội trưởng thương hội — một lão béo thân cận với tiệm Vạn Bảo Đường và Hộ bộ Thị lang — đã cười khẩy tuyên bố quy định mới vừa ban hành sáng nay: “Để bảo đảm nguồn cung ổn định, hương phường nào muốn dự thầu phải nộp ngay trước năm trăm lượng tiền ký quỹ, đồng thời chứng minh có nguồn cung nguyên liệu thảo dược ổn định không bị thương hội cắt đứt!”',
        'Một tiếng xì xào nổi lên khắp đại sảnh. Bạn lập tức nhìn thấy ba chủ tiệm bán sáp ong và dầu thực vật lớn nhất kinh thành đồng loạt cúi mặt lảng tránh ánh mắt mình — rõ ràng họ vừa bị thế lực đứng sau Bạch Liên Nhi ép giá và đe dọa cắt đứt nguồn cung nguyên liệu cho Thanh Ca Hương Các ngay trước giờ đấu thầu! Ngồi trên hàng ghế khách mời danh dự, Bạch Liên Nhi khẽ che miệng mỉm cười dịu dàng nhìn bạn, ánh mắt như muốn nói rằng một tiểu thương đơn độc như bạn chẳng bao giờ thắng nổi mạng lưới quyền lực của ả.',
        'Nhưng Bạch Liên Nhi đã quên mất hai điều chết người: thứ nhất, Thanh Ca Hương Các hoàn toàn tự chủ nguyên liệu từ rừng núi Thanh Sơn và hợp đồng thu mua trực tiếp với bà con miền núi chứ không hề phụ thuộc bọn lái buôn trung gian kinh thành! Thứ hai, trong túi bạn hôm nay vừa có lợi nhuận dồi dào từ các lễ hộp cháy hàng, vừa có bản phương án liên minh “Thương hội Thủ công Thanh Sơn” cho phép các tiểu thương độc lập cùng nhập hàng chia lợi công bằng.',
        'Tiếng chuông đồng báo giờ nộp hồ sơ đấu thầu chỉ còn cách một nén nhang. Cả đại sảnh đang nín thở chờ xem cô chủ trẻ tuổi của Thanh Ca Hương Các sẽ chịu thua rút lui hay lật ngược cả bàn cờ thương giới kinh thành!',
      ],
      briefParagraphs: [
        'Tại đại hội đấu thầu cung ứng mùa đông, phe Bạch Liên Nhi và hội trưởng thương hội cấu kết ra quy định ký quỹ 500 lượng và ép các đầu mối nguyên liệu lớn đồng loạt cắt nguồn hàng của Thanh Ca Hương Các.',
        'Trước ánh mắt đắc ý của đối thủ, bạn nắm trong tay lợi thế tự chủ vùng nguyên liệu Thanh Sơn và sự ủng hộ của giới tiểu thương — đây là thời điểm lật ngược thế cờ ngay giữa thương hội.',
      ],
      choices: [
        {
          id: 'c9b_direct_supply',
          text: 'Ung dung đặt năm trăm lượng ngân phiếu lên bàn đấu thầu, công khai bảng giá tự chủ nguyên liệu từ vùng núi Thanh Sơn thấp hơn Vạn Bảo Đường ba phần và mời luôn các tiểu thương bị chèn ép gia nhập chuỗi phân phối Thanh Ca!',
          nextNodeId: 'ch10_arson_plot',
          highlight: true,
          effects: { wealth: 13, hearts: 10, safety: 5 },
        },
        {
          id: 'c9b_expose_salt_link',
          text: 'Thắng thầu bằng mẫu lụa hương lam ngọc thượng hạng xong, cố ý công bố ngay giữa hội quán rằng các bao nguyên liệu của Vạn Bảo Đường có mùi muối mặn bất thường khiến lão hội trưởng biến sắc mặt — rồi lập tức điều hộ vệ về phòng thủ Thanh Sơn',
          nextNodeId: 'ch10_arson_plot',
          effects: { safety: 10, wealth: 9, hearts: 5 },
        },
        {
          id: 'c9b_borrow_usury_trap',
          text: 'Hoảng hốt tưởng mình sắp thua thầu nên vội vàng ký giấy vay nóng lãi suất cắt cổ của tiền trang ngầm do phe Hộ bộ lập ra để đấu giá mù quáng vượt mức',
          nextNodeId: 'ch10_arson_plot',
          isPenaltyTrap: true,
          effects: { wealth: -25, safety: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['tu chu', 'thanh son', 'tieu thuong', '500 luong', 'phan phoi'],
          response:
            'Hơn hai mươi tiểu thương từng bị Vạn Bảo Đường chèn ép lập tức đứng dậy vỗ tay hưởng ứng! Hợp đồng cung ứng mùa đông chính thức rơi gọn vào tay Thanh Ca Hương Các trong cơn tức giận tím mặt của Bạch Liên Nhi.',
          targetNodeId: 'ch10_arson_plot',
          effects: { wealth: 13, hearts: 10, safety: 5 },
        },
        {
          keywords: ['muoi man', 'van bao duong', 'phong thu', 'ho ve'],
          response:
            'Câu nhắc nhẹ về mùi muối mặn trên bao hàng khiến lão hội trưởng đánh rơi cả chén trà. Biết đối phương sắp dùng hạ sách ngoài thương trường, bạn lập tức cho người gấp rút tăng cường phòng vệ tại Thanh Sơn.',
          targetNodeId: 'ch10_arson_plot',
          effects: { safety: 10, wealth: 9, hearts: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch10_arson_plot',
      defaultCustomReaction:
        'Giành thắng lợi tuyệt đối trên thương trường, bạn hiểu rất rõ kẻ thua cuộc như Bạch Liên Nhi sẽ không còn dùng luật buôn bán nữa — và lưỡi dao trong bóng tối đã bắt đầu rút khỏi vỏ.',
    },

    // =========================================================================
    // CHƯƠNG 10 — ACT III CRISIS: BỘ MẶT THẬT CỦA BẠCH LIÊN NHI
    // =========================================================================
    ch10_arson_plot: {
      id: 'ch10_arson_plot',
      chapter: 10,
      chapterTitle: 'Thích khách đêm tuyết và lệnh bài hoa sen',
      location: 'Sân kho Đông trang viên Thanh Sơn · Đêm tuyết đầu mùa',
      paragraphs: [
        'Tuyết đầu mùa rơi dày đặc phủ trắng xóa mái ngói và những vườn hoa sơn trà ngủ đông của trang viên Thanh Sơn. Canh hai đêm ấy, giữa lúc gió bắc rít qua khe cửa gỗ lạnh buốt thấu xương, tiếng chó sủa dữ dội vang lên từ góc kho chứa tinh dầu. Nhờ lớp lưới báo động bằng dây gai buộc chuông đồng mà bạn và Cố Thanh Nham căng sẵn quanh tường rào, đám trai tráng trực đêm lập tức tóm gọn một bóng đen mặc dạ hành phục đang ôm hai vò dầu hỏa lén trèo qua tường Bắc!',
        'Khi bị trói chặt quỳ trước lò than hồng trong gian nhà chính, gã thích khách ban đầu còn nghiến răng định cắn độc giấu nơi khóe miệng nhưng bị A Trúc nhanh tay nhét miếng gỗ ngang hàm ngăn lại. Khám người hắn, bạn không chỉ lôi ra thanh đoản đao tẩm độc mà còn tìm thấy một tấm lệnh bài bằng đồng xanh khắc hình **hoa sen chín cánh** — chính là tín vật nội bộ quản lý kho hàng của Từ Thiện Đường — kèm theo một tờ bản đồ vẽ chi tiết từng lối đi trong trang viên Thanh Sơn!',
        'Bạn không dùng nhục hình dã man mà chỉ bình tĩnh đặt một chén dung dịch nước hoa sơn trà pha chút bột ớt nồng lên bàn, nhỏ nhẹ nói từng chữ: “Ngươi tưởng chết thay cho Bạch Liên Nhi thì vợ con ngươi ở bến sông Hoài sẽ được ả nuôi dưỡng sao? Trước khi ra tay đốt xưởng của ta, ả đã lệnh cho bọn sát thủ ở vòng ngoài chuẩn bị phóng hỏa thiêu luôn cả tổ trinh sát đi trước để diệt khẩu rồi! Nói thật toàn bộ kế hoạch đêm nay, ta không những tha mạng mà còn đưa vợ con ngươi thoát khỏi tay chúng.”',
        'Sắc mặt gã thích khách lập tức tái nhợt như người chết. Do dự vài nhịp thở trước ánh mắt điềm tĩnh mà thấu suốt của bạn, hắn cuối cùng sụp xuống khai sạch toàn bộ sự thật kinh hoàng: “Tiểu thư tha mạng! Chính Bạch tiểu thư hạ lệnh! Ả biết Trấn Bắc Vương sắp tra tới kho muối Thanh Sơn nên đêm nay quyết định đánh đòn kép: canh ba sẽ cho ba mươi sát thủ áo đen phóng hỏa đốt sạch xưởng thảo dược cùng cả trang viên để thiêu chết cô, đồng thời gài sẵn mười bao muối lậu ở cổng kho rồi sáng mai lên cổng Hoàng thành đánh trống vu oan cô cấu kết sơn tặc buôn muối lậu! Còn chính ả thì nửa đêm nay sẽ đích thân ra bến đò sông Hoài đưa rương sổ cái gốc của Từ Thiện Đường lên thuyền tẩu thoát!”',
        'Tuyết ngoài cửa sổ rơi mỗi lúc một nặng hạt. Lời khai của tên thích khách như một tia chớp xé toạc bức màn đêm: chỉ còn chưa đầy một canh giờ nữa là tới canh ba — cả ngọn lửa đốt trang viên lẫn con thuyền chở sổ cái gốc trên sông Hoài đều sắp đồng loạt khởi sự!',
      ],
      briefParagraphs: [
        'Đêm tuyết đầu mùa, dân làng bắt sống được một thích khách mang dầu hỏa và lệnh bài hoa sen chín cánh của Từ Thiện Đường đột nhập kho tinh dầu Thanh Sơn.',
        'Dưới áp lực tâm lý sắc bén của bạn, gã khai sạch âm mưu thâm độc của Bạch Liên Nhi: canh ba sẽ cho ba mươi sát thủ đốt rụi trang viên và gài muối lậu vu oan bạn, còn chính ả đang ra bến sông Hoài tẩu tán rương sổ cái gốc!',
      ],
      choices: [
        {
          id: 'c10_trap_arsonists',
          text: 'Giữ kín tin bắt được trinh sát, lập tức sơ tán toàn bộ gia quyến và tinh dầu quý xuống hầm đá, bày sẵn mương nước chống cháy cùng trận bẫy nước xà phòng trơn trượt chờ ba mươi sát thủ tự chui đầu vào rọ tại Thanh Sơn!',
          nextNodeId: 'ch11_snow_siege',
          highlight: true,
          effects: { safety: 10, wealth: 7, hearts: 8 },
        },
        {
          id: 'c10_river_ambush',
          text: 'Giao Cố Thanh Nham và Lão Trương sơ tán xưởng theo kế hoạch dự phòng, còn mình lập tức bắn pháo hiệu mật liên lạc với đội kỵ binh Trấn Bắc Vương cùng phi ngựa xuyên tuyết ra bến sông Hoài chặn bắt trực tiếp thuyền sổ cái của Bạch Liên Nhi!',
          nextNodeId: 'ch11_river_intercept',
          effects: { safety: 11, wealth: 6, hearts: 6 },
        },
        {
          id: 'c10_solo_confront_trap',
          text: 'Quá phẫn nộ trước sự tráo trở của Bạch Liên Nhi, chỉ mang theo một mình A Trúc cưỡi ngựa lao thẳng tới biệt viện của ả giữa đêm tuyết để chất vấn mặt đối mặt mà không bố trí phòng thủ hay báo cho Tiêu Cảnh Hoài',
          nextNodeId: 'ch11_snow_siege',
          isPenaltyTrap: true,
          effects: { safety: -24, hearts: -12 },
        },
      ],
      customReactions: [
        {
          keywords: ['bay', 'so tan', 'xa phong', 'muong nuoc', 'cho sat thu'],
          response:
            'Cả thôn Thanh Sơn lập tức hành động trong im lặng như một đội quân kỷ luật — tinh dầu và sổ sách rút gọn xuống hầm đá, còn những thùng nước xà phòng đặc sánh được xếp kín trên tường rào đón khách không mời.',
          targetNodeId: 'ch11_snow_siege',
          effects: { safety: 10, wealth: 7, hearts: 8 },
        },
        {
          keywords: ['song hoai', 'thuyen', 'so cai', 'tieu canh hoai', 'chan bat'],
          response:
            'Ánh pháo hiệu xanh vút lên giữa trời tuyết đen kịt — chỉ nửa khắc sau, tiếng vó ngựa thiết kỵ Trấn Bắc Vương vang rền từ sườn núi nhập đoàn cùng bạn lao thẳng về bến sông Hoài!',
          targetNodeId: 'ch11_river_intercept',
          effects: { safety: 11, wealth: 6, hearts: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch11_snow_siege',
      defaultCustomReaction:
        'Gió tuyết gào rít báo hiệu giờ canh ba đã điểm — đêm nay, giữa ngọn lửa và băng giá, màn kịch “bạch liên hoa” và “ác nữ” sẽ chính thức đi tới hồi kết.',
    },

    // =========================================================================
    // CHƯƠNG 11 — ĐÊM TUYẾT QUYẾT TỬ (2 NHÁNH)
    // =========================================================================
    ch11_snow_siege: {
      id: 'ch11_snow_siege',
      chapter: 11,
      chapterTitle: 'Đêm tuyết rực lửa tại trang viên Thanh Sơn',
      location: 'Trang viên Thanh Sơn · Canh ba giữa bão tuyết',
      paragraphs: [
        'Đúng canh ba, màn tuyết trắng xóa quanh sườn núi Thanh Sơn bỗng bị xé rách bởi hàng chục ngọn đuốc đỏ rực! Hơn ba mươi tên sát thủ áo đen bịt mặt, tay lăm lăm trường đao và bình dầu hỏa, chia ba ngả tràn qua bức tường gỗ ngoài trang viên. Kẻ cầm đầu cao lớn mang vết sẹo ngang má gầm lên khàn đặc: “Đốt sạch xưởng chưng cất! Kéo mười bao muối lậu quẳng vào sân kho chính! Gặp Tống Thanh Ca thì chém chết tại chỗ, không để một kẻ nào sống sót!”',
        'Ánh lửa bùng lên dữ dội ở mái cỏ gian nhà kho ngoài cùng, nhuộm cả bầu trời tuyết trắng thành một màu đỏ rực rợn người. Khói đen hòa mùi dầu hỏa khét lẹt cuộn lên ngùn ngụt. Thế nhưng ngay khi đám sát thủ tưởng mình đã nắm chắc phần thắng và hò hét xông sâu vào sân đá chính trước xưởng chưng cất, cánh cửa lầu gỗ tầng hai bỗng bật tung!',
        'Bạn khoác áo choàng dày viền lông thỏ, đứng hiên ngang giữa làn khói lửa tuyết bay, giọng nói lạnh lẽo sắc bén như băng đá: “Cổng đóng! Xả nước mương dập lửa vòng ngoài — đổ bẫy nước xà phòng xuống bậc sân!” Lập tức, những máng tre dẫn nước suối trên mái nhà đồng loạt xả ào xuống dập tắt ngọn lửa vừa bén sang kho chính, trong khi hai mươi thùng nước xà phòng thảo dược đặc sánh vừa pha được dân làng hất tràn xuống toàn bộ mặt sân đá lạnh cóng!',
        'Dưới nhiệt độ đóng băng giữa đêm tuyết, lớp nước xà phòng gặp đá lạnh lập tức trơn tuột như bôi mỡ! Đám sát thủ áo đen đang hùng hổ lao tới bỗng chốc trượt chân ngã nhào chồng chất lên nhau, đao kiếm văng tứ tung, chưa kịp bò dậy đã bị hàng chục tấm lưới gai lớn và túi bột ớt cay từ trên mái nhà chụp xuống trói gô! Thế nhưng tên thủ lĩnh mặt sẹo có khinh công cao cường vẫn nhảy vọt khỏi mặt sân trơn, rút thanh trường kiếm lao thẳng về phía ban công lầu gỗ nơi bạn đang đứng — đồng thời từ phía kho Tây, hai tên tàn dư lại châm lửa ném thẳng vào dãy kệ chứa lụa nhuộm!',
        'Ngoài cổng lớn phía xa, tiếng vó ngựa kỵ binh đang dồn dập vọng lại giữa màn tuyết — viện binh của Trấn Bắc Vương sắp tới nơi, nhưng trước mặt bạn chỉ còn vài nhịp thở để vừa khống chế tên thủ lĩnh sát thủ làm nhân chứng sống vừa bảo toàn tài sản xưởng Thanh Sơn!',
      ],
      briefParagraphs: [
        'Canh ba, ba mươi sát thủ của Bạch Liên Nhi phóng hỏa đốt trang viên Thanh Sơn và định gài muối lậu vu oan bạn. Nhờ chuẩn bị trước, bẫy nước xà phòng đóng băng và lưới gai của dân làng đã hạ gục phần lớn đám thích khách.',
        'Tuy nhiên tên thủ lĩnh mặt sẹo vẫn bật lên lầu gỗ lao thẳng về phía bạn, còn hai tên khác đang ném đuốc vào kho lụa nhuộm. Bạn phải quyết định thật chính xác trong khoảnh khắc sinh tử này.',
      ],
      choices: [
        {
          id: 'c11a_net_leader',
          text: 'Dùng bột vôi ớt cản mũi kiếm của tên thủ lĩnh mặt sẹo rồi cùng Cố Thanh Nham giật sập giàn gỗ khống chế bắt sống hắn làm nhân chứng sống, đồng thời ra lệnh dân làng cô lập đám cháy nhỏ cứu trọn kho hàng chính!',
          nextNodeId: 'ch12_capital_counterattack',
          highlight: true,
          effects: { safety: 11, hearts: 9, wealth: 6 },
        },
        {
          id: 'c11a_signal_cavalry',
          text: 'Chủ động bỏ lại gian kho rỗng chứa gỗ vụn làm mồi nhử lửa sáng rực trời để dẫn đường cho kỵ binh Trấn Bắc Vương ập vào tóm gọn toàn bộ sát thủ lẫn mười bao muối lậu chúng mang theo làm tang chứng!',
          nextNodeId: 'ch12_dawn_alliance',
          effects: { safety: 12, wealth: 7, hearts: 5 },
        },
        {
          id: 'c11a_rush_silver_trap',
          text: 'Quá tiếc mấy rương bạc lẻ để quên trong gian nhà phụ đang cháy nên bất chấp hiểm nguy tự mình lao thẳng vào biển lửa khói độc, bỏ mặc đội hình khiến bị mũi tên lén bắn trọng thương vai',
          nextNodeId: 'ch12_capital_counterattack',
          isPenaltyTrap: true,
          effects: { safety: -23, wealth: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['bat song', 'thu linh', 'bot ot', 'nhan chung', 'dap lua'],
          response:
            'Tên thủ lĩnh mặt sẹo trúng bụi ớt cay xè loạng choạng ngã gọn vào tấm lưới thép của Cố Thanh Nham. Khi kỵ binh Tiêu Cảnh Hoài phá cổng ập vào chỉ một khắc sau đó, cả tang chứng muối lậu lẫn nhân chứng sống đều đã nằm gọn trong tay bạn!',
          targetNodeId: 'ch12_capital_counterattack',
          effects: { safety: 11, hearts: 9, wealth: 6 },
        },
        {
          keywords: ['ky binh', 'tieu canh hoai', 'kho rong', 'bao vay', 'muoi lau'],
          response:
            'Ngọn lửa mồi nhử rực sáng soi rõ đường cho đội thiết kỵ Trấn Bắc Vương tràn xuống như thác đổ, khép kín vòng vây không để sót một tên thích khách nào tẩu thoát!',
          targetNodeId: 'ch12_dawn_alliance',
          effects: { safety: 12, wealth: 7, hearts: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_capital_counterattack',
      defaultCustomReaction:
        'Bình minh ló rạng trên trang viên Thanh Sơn tuyết phủ khói tan — ngọn lửa thù hận của Bạch Liên Nhi chẳng những không đốt chết được bạn mà còn trở thành ngọn đuốc thiêu rụi chính lớp mặt nạ của ả.',
    },

    ch11_river_intercept: {
      id: 'ch11_river_intercept',
      chapter: 11,
      chapterTitle: 'Phục kích bến sông Hoài giữa bão tuyết',
      location: 'Bến đò hoang sông Hoài · Canh ba tuyết rơi dày đặc',
      paragraphs: [
        'Gió bắc trên mặt sông Hoài lạnh sắc như dao cạo, cuốn từng mảng tuyết táp rát mặt. Nấp sau rặng lau sậy phủ tuyết trắng bên bờ Bắc, bạn và Trấn Bắc Vương Tiêu Cảnh Hoài cùng hai mươi kỵ binh áo đen nín thở nhìn xuống con thuyền buôn hai tầng không treo đèn đang hối hả chuẩn bị nhổ neo. Dưới ánh đèn bão che nửa bên mạn tàu, hàng chục tên tay chân lực lưỡng đang khiêng xuống khoang những bao muối trắng khâu chỉ tơ tím và ba chiếc rương sắt khóa đồng nặng trịch.',
        'Đứng trên mũi thuyền khoác áo choàng lông cáo trắng tinh không ai khác chính là **Bạch Liên Nhi**! Không còn chút dáng vẻ yếu ớt rưng rưng nước mắt như bên bờ hồ sen năm nào, dưới ánh lửa bập bùng, đôi mắt của vị “nữ chính nguyên tác” lúc này lạnh lẽo độc ác như rắn lục. Ả lạnh giọng thúc giục tên quản sự kế toán: “Nhanh tay lên! Canh ba xưởng Thanh Sơn bốc cháy xong thì con ả Tống Thanh Ca coi như thành tro bụi rồi! Mang sạch rương sổ cái gốc của Từ Thiện Đường và Hộ bộ rời khỏi kinh thành ngay đêm nay — sáng mai ta lên cổng thành đánh trống đăng văn khóc lóc tố cáo nó cấu kết buôn muối lậu là mọi dấu vết sạch bong!”',
        'Đứng sát cạnh bạn trong bóng tối, bàn tay đặt trên chuôi trường kiếm của Tiêu Cảnh Hoài bỗng siết chặt nổi gân xanh. Ngài quay sang nhìn bạn bằng ánh mắt vừa phẫn nộ vừa áy náy sâu sắc: “Hôm nay bản vương mới tận mắt thấy rõ bộ mặt thật của kẻ từng làm bản vương hiểu lầm cô bên bờ hồ sen... Tống Thanh Ca, bản vương nợ cô một lời xin lỗi.”',
        'Không có thời gian cho những lời cảm thán lâu hơn — dây neo sắt trên mũi thuyền đã bắt đầu được kéo lên, cánh buồm đen căng gió tuyết sắp lướt ra giữa dòng nước xiết! Nếu chiếc thuyền chở rương sổ cái gốc kia rời khỏi tầm bắn cung, Bạch Liên Nhi sẽ phi tang sạch sẽ toàn bộ chứng cứ chia chác với Hộ bộ Thị lang, sáng mai ả vẫn có thể đảo trắng thay đen giữa triều đình!',
        'Cung thủ Trấn Bắc Vương đã giương sẵn mũi tên tẩm dầu chờ lệnh, còn sát mép bờ sậy ngay trước mặt có hai chiếc thuyền nan nhỏ có thể chèo áp sát mạn tàu lớn trong vòng mười nhịp thở.',
      ],
      briefParagraphs: [
        'Phục kích tại bến sông Hoài giữa bão tuyết, bạn và Tiêu Cảnh Hoài tận tai nghe Bạch Liên Nhi lộ rõ bộ mặt độc ác chỉ huy đưa rương sổ cái muối lậu lên thuyền tẩu thoát trước khi định sáng mai đổ tội lên đầu bạn.',
        'Thuyền buôn vừa kéo neo sắp ra giữa dòng sông đóng băng. Bạn và Tiêu Cảnh Hoài phải lập tức ra tay đoạt trọn rương sổ cái gốc trước khi ả kịp ném xuống sông phi tang!',
      ],
      choices: [
        {
          id: 'c11b_cut_sail',
          text: 'Phối hợp cùng Tiêu Cảnh Hoài bắn tên lửa cắt đứt dây buồm làm thuyền mất lái dạt vào bờ nông, rồi dẫn đội ám vệ áp sát đoạt gọn cả ba rương sổ cái gốc trước khi Bạch Liên Nhi kịp vứt xuống nước!',
          nextNodeId: 'ch12_dawn_alliance',
          highlight: true,
          effects: { safety: 11, wealth: 9, hearts: 6 },
        },
        {
          id: 'c11b_capture_accountant',
          text: 'Bắt sống luôn tên quản sự kế toán đang giữ chìa khóa sổ mật trên bờ, cố ý thả cho Bạch Liên Nhi một đường sống chạy về kinh thành trong hoảng loạn để sáng mai chính ả tự chui đầu vào cái bẫy trên điện Kim Loan!',
          nextNodeId: 'ch12_capital_counterattack',
          effects: { safety: 10, hearts: 9, wealth: 6 },
        },
        {
          id: 'c11b_jump_solo_trap',
          text: 'Quá căm phẫn lao một mình nhảy lên ván thuyền tranh giằng rương sổ với Bạch Liên Nhi mà không chờ cung thủ yểm trợ, bị thích khách bên cạnh ả chém sượt vai suýt rơi xuống dòng sông băng',
          nextNodeId: 'ch12_dawn_alliance',
          isPenaltyTrap: true,
          effects: { safety: -24, wealth: -14 },
        },
      ],
      customReactions: [
        {
          keywords: ['ten lua', 'day buom', 'ap sat', 'doat so cai', 'tieu canh hoai'],
          response:
            'Mũi tên lửa của Tiêu Cảnh Hoài chém đứt phăng dây buồm chính giữa gió tuyết! Chiếc thuyền buôn chao đảo mắc cạn vào bãi cát, ba rương sổ cái đóng dấu Từ Thiện Đường lập tức rơi gọn vào tay đội thiết kỵ!',
          targetNodeId: 'ch12_dawn_alliance',
          effects: { safety: 11, wealth: 9, hearts: 6 },
        },
        {
          keywords: ['bat song', 'ke toan', 'quan su', 'tha cho', 'kim loan'],
          response:
            'Tên quản sự kế toán run như cầy sấy khai tuốt từng con số tham ô, còn Bạch Liên Nhi hoảng loạn nhảy thuyền nhỏ bỏ chạy về kinh — hoàn toàn không biết lưỡi hái công lý đã treo ngay trên cổ ả.',
          targetNodeId: 'ch12_capital_counterattack',
          effects: { safety: 10, hearts: 9, wealth: 6 },
        },
      ],
      defaultCustomTargetNodeId: 'ch12_dawn_alliance',
      defaultCustomReaction:
        'Giữa màn tuyết sáng sớm trên bến sông Hoài, ngọn gió lạnh không còn làm bạn run sợ nữa — cuốn sổ cái đen nặng trịch trong tay đã định đoạt hoàn toàn số phận của kẻ thù.',
    },

    // =========================================================================
    // CHƯƠNG 12 — PHẢN KÍCH KINH THÀNH TRƯỚC GIỜ THIẾT TRIỀU (2 NHÁNH)
    // =========================================================================
    ch12_capital_counterattack: {
      id: 'ch12_capital_counterattack',
      chapter: 12,
      chapterTitle: 'Tiếng trống đăng văn và đoàn xe tiến kinh',
      location: 'Cổng Nam kinh thành & Phố Đông · Sáng sớm tuyết tan',
      paragraphs: [
        'Dù kế hoạch đốt xưởng Thanh Sơn thất bại thảm hại, Bạch Liên Nhi vẫn là kẻ tâm cơ ngoan độc đến phút chót. Ngay khi trời vừa hửng sáng, ả khoác bộ áo trắng rách nhẹ cố tình bôi tro bụi lên gò má, khóc lóc thảm thiết chạy thẳng tới trước cổng Hoàng thành đánh vang chín hồi trống đăng văn! Trước hàng trăm dân chúng tụ tập tò mò, ả nức nở tố cáo: “Bệ hạ anh minh! Tống Thanh Ca ôm hận bị hủy hôn nên cấu kết sơn tặc vùng Nam Sơn buôn muối lậu, đêm qua sợ bại lộ còn tự đốt xưởng phi tang rồi sai người truy sát tiểu nữ hòng bịt miệng!”',
        'Hộ bộ Tả Thị lang Lý Chấn nhân cơ hội lập tức dâng sớ phụ họa xin hạ lệnh bắt giam bạn ngay tại cổng thành, còn phủ Tống Hạc Niên nghe tin thì sợ xanh mặt, vội vàng dán cáo thị trước cổng lớn lần thứ hai tuyên bố “ác nữ Tống Thanh Ca đã bị đuổi khỏi gia phả, sống chết không liên quan tới phủ Thị lang”! Cả kinh thành nhất thời xôn xao như ong vỡ tổ, mấy cửa tiệm đối thủ của Thanh Ca Hương Các hả hê tung tin bạn sắp bị chém đầu ngoài chợ Tây.',
        'Đúng lúc đội lính tuần thành của phe Hộ bộ vừa rút đao chặn ngang cổng Nam chờ bắt giải bạn như một phạm nhân trọng tội, mặt đất bỗng rung nhẹ theo tiếng bánh xe gỗ và tiếng bước chân rầm rập kéo dài nửa dặm! Từ màn sương tuyết buổi sớm, bạn ung dung bước xuống cỗ xe ngựa dẫn đầu trong bộ áo choàng gấm tím thêu hoa sơn trà rực rỡ, thần sắc điềm tĩnh cao quý chẳng hề có nửa phần chật vật.',
        'Theo ngay sau xe bạn không chỉ có ba chiếc xe chở đầy tang vật bao muối khâu chỉ tơ tím, chiếc cũi sắt giam tên thủ lĩnh sát thủ mặt sẹo còn đeo nguyên lệnh bài hoa sen chín cánh của Từ Thiện Đường, mà còn có hơn một trăm dân làng Thanh Sơn cùng ba mươi chủ tiệm tiểu thương kinh thành tự nguyện đi bộ suốt đêm giơ cao biểu ngữ làm chứng cho sự trong sạch của bạn! Gã đội trưởng lính tuần thành phe Hộ bộ lập tức sững sờ toát mồ hôi lạnh không dám động thủ.',
        'Thế nhưng ngay bên góc thành lầu, một vị tộc lão họ Tống hớt hải chạy ra kéo tay áo bạn thì thầm: “Thanh Ca ơi, Hộ bộ Thị lang quyền khuynh triều dã lắm, hay là con bỏ ra hai trăm lượng bạc đút lót cho viên đại thái giám truyền chỉ xin hoãn phiên xử lại vài ngày kẻo lên Kim Loan điện bị họ bịt miệng!” Trong khi đó, tiếng chuông đại triều từ hoàng cung đã bắt đầu ngân vang trầm hùng khắp bầu trời kinh thành.',
      ],
      briefParagraphs: [
        'Bạch Liên Nhi liều mạng đánh trống đăng văn vu cáo bạn buôn muối lậu và tự đốt xưởng, khiến Hộ bộ Thị lang hạ lệnh chặn bắt bạn ngay cổng thành còn phủ Tống vội vàng phủi sạch quan hệ.',
        'Bạn dẫn theo tang chứng muối lậu, nhân chứng sống bị trói và hơn trăm dân làng, thương hộ hiên ngang tiến tới Ngọ Môn — trước mặt là giờ thiết triều Kim Loan điện quyết định tất cả.',
      ],
      choices: [
        {
          id: 'c12a_march_meridian',
          text: 'Gạt phăng lời khuyên hèn nhát của tộc lão họ Tống, ngẩng cao đầu áp giải tên thủ lĩnh sát thủ cùng xe tang vật đi thẳng qua đại lộ phố Đông tiến vào Ngọ Môn giữa tiếng hò reo ủng hộ của hàng trăm bách tính kinh thành!',
          nextNodeId: 'ch13_golden_hall_trial',
          highlight: true,
          effects: { hearts: 11, safety: 8, wealth: 5 },
        },
        {
          id: 'c12a_sync_ledger',
          text: 'Dừng lại nửa khắc nơi tiền sảnh Ngự Sử Đài gặp Tiêu Cảnh Hoài, ghép trọn lời khai sát thủ với cuốn sổ cái chia chác bạc thuế của Hộ bộ thành bản đối chiếu sắc như dao rồi đường hoàng bước lên Kim Loan điện!',
          nextNodeId: 'ch13_silver_ledger_duel',
          effects: { safety: 10, wealth: 8, hearts: 5 },
        },
        {
          id: 'c12a_bribe_eunuch_trap',
          text: 'Dao động nghe theo lời tộc lão họ Tống, vội lấy hai trăm lượng ngân phiếu dúi cho viên thái giám truyền chỉ xin hoãn phiên xử, lập tức bị phe Hộ bộ chụp ngay tội danh hối lộ nội quan trước cổng cung!',
          nextNodeId: 'ch13_golden_hall_trial',
          isPenaltyTrap: true,
          effects: { wealth: -24, safety: -18 },
        },
      ],
      customReactions: [
        {
          keywords: ['ngo mon', 'bach tinh', 'ap giai', 'tang vat', 'ngang cao dau'],
          response:
            'Cảnh tượng hơn trăm dân làng Thanh Sơn và các tiểu thương đồng loạt quỳ gối trước Ngọ Môn xin làm chứng cho “Tống cô nương” lập tức chấn động cả kinh thành — trước khi phiên xử bắt đầu, nhân tâm đã nghiêng hẳn về phía bạn!',
          targetNodeId: 'ch13_golden_hall_trial',
          effects: { hearts: 11, safety: 8, wealth: 5 },
        },
        {
          keywords: ['tieu canh hoai', 'ngu su dai', 'so cai', 'doi chieu', 'ho bo'],
          response:
            'Tiêu Cảnh Hoài đón lấy tờ lời khai có điểm chỉ của tên sát thủ, ánh mắt sắc lạnh giao thoa cùng bạn: “Chuẩn bị xong cả rồi — hôm nay chúng ta cùng lột sạch chiếc mặt nạ hoa sen trên Kim Loan điện.”',
          targetNodeId: 'ch13_silver_ledger_duel',
          effects: { safety: 10, wealth: 8, hearts: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_golden_hall_trial',
      defaultCustomReaction:
        'Cánh cổng son uy nghiêm của Ngọ Môn từ từ mở rộng trong ánh nắng sớm chiếu rực trên nền tuyết trắng — trận đại chiến cuối cùng trước long án đã bắt đầu.',
    },

    ch12_dawn_alliance: {
      id: 'ch12_dawn_alliance',
      chapter: 12,
      chapterTitle: 'Liên minh trước bình minh Ngự Sử Đài',
      location: 'Thư phòng Trấn Bắc Vương phủ · Canh năm trước giờ đại triều',
      paragraphs: [
        'Khi bầu trời phương Đông còn mờ sương xanh nhạt, ánh nến trong thư phòng Trấn Bắc Vương phủ vẫn cháy sáng rực. Trên chiếc bàn gỗ tử đàn rộng lớn là ba chiếc rương sắt đoạt được từ thuyền sông Hoài vừa được phá khóa: từng quyển sổ cái bọc vải dầu đen hiện ra rõ mồn một hàng trăm chuyến muối lậu trị giá hơn bốn mươi vạn lượng bạc trong suốt ba năm qua, có đầy đủ dấu son của Từ Thiện Đường, chữ ký tay thanh mảnh của Bạch Liên Nhi và cả mật hiệu nhận bạc hoa hồng của Hộ bộ Tả Thị lang Lý Chấn cùng sáu viên quan châu phủ!',
        'Ngự sử Đại phu Chu lão tiên sinh — vị lão thần nổi tiếng cương trực không sợ cường quyền mà Tiêu Cảnh Hoài vừa mời tới trong đêm — run tay lật từng trang sổ cái mà râu tóc dựng đứng vì phẫn nộ: “Thật táng tận lương tâm! Mượn danh Từ Thiện Đường phát vài bát cháo loãng mua tiếng thơm, sau lưng lại hút máu ngân khố triều đình, còn dám sai sát thủ đốt xưởng giết hại lương dân!”',
        'Đúng lúc ấy, ám vệ báo về tin gấp: Bạch Liên Nhi thoát khỏi bến sông trong hoảng loạn nhưng vẫn đánh liều một phen sinh tử — ả vừa chạy tới cổng Hoàng thành đánh trống đăng văn, khóc lóc vu khống bạn buôn muối lậu, đồng thời phe Hộ bộ Thị lang đang cố vận động Thái hậu và các vị hoàng thân gây sức ép để đóng án nhanh trước khi bằng chứng kịp tới tay Hoàng đế!',
        'Tiêu Cảnh Hoài khoác lên mình bộ triều phục thân vương thêu mãng bào uy nghi, quay sang nhìn bạn thật lâu dưới ánh đèn buổi sớm. Bàn tay ấm áp của ngài khẽ chỉnh lại cổ áo choàng tím trên vai bạn, giọng trầm thấp mà kiên định chưa từng có: “Thanh Ca, bước lên Kim Loan điện hôm nay không chỉ có Bạch Liên Nhi mà còn có cả thế lực Hộ bộ và những kẻ từng nhìn nàng bằng con mắt ‘ác nữ’. Nàng có sợ không?”',
        'Bạn khẽ mỉm cười nhìn vào đôi mắt sâu thẳm của vị Vương gia từng hủy hôn với mình năm xưa: “Ta từ địa ngục đất hoang bước ra đến tận đây, lẽ nào còn sợ mấy con chuột cống trước ánh mặt trời?” Giờ đại triều đã cận kề — bạn phải chọn mũi nhọn tấn công sắc bén nhất để đập nát hoàn toàn phe địch ngay trên Kim Loan điện.',
      ],
      briefParagraphs: [
        'Tại thư phòng Trấn Bắc Vương phủ trước giờ đại triều, bạn, Tiêu Cảnh Hoài và Ngự sử Đại phu mở khóa rương sổ cái đen phơi bày hơn bốn mươi vạn lượng bạc muối lậu của Bạch Liên Nhi và Hộ bộ Thị lang.',
        'Nghe tin Bạch Liên Nhi vẫn liều mạng đánh trống đăng văn vu oan bạn trước cổng cung, bạn cùng đồng minh phải chọn mũi tấn công chí mạng nhất để lật úp toàn bộ bàn cờ trên điện Kim Loan.',
      ],
      choices: [
        {
          id: 'c12b_ledger_strike',
          text: 'Cùng Tiêu Cảnh Hoài và Ngự sử Đại phu lập bản đối chiếu tài chính chi tiết từng khoản bạc rửa tiền qua Từ Thiện Đường, để Bạch Liên Nhi tự tin đọc xong lời vu cáo trên điện rồi mới tung đòn sổ cái hạ gục toàn bộ phe Hộ bộ một mẻ!',
          nextNodeId: 'ch13_silver_ledger_duel',
          highlight: true,
          effects: { safety: 11, wealth: 9, hearts: 5 },
        },
        {
          id: 'c12b_bring_people',
          text: 'Bên cạnh sổ cái gốc, xin phép mở cửa cho đại diện dân làng Thanh Sơn, Vĩnh Ninh Trưởng Công chúa và các tiểu thương kinh thành đồng loạt dâng đơn làm chứng, dùng cả pháp lý lẫn nhân tâm đè bẹp hoàn toàn vỏ bọc “Bồ Tát sống” của ả!',
          nextNodeId: 'ch13_golden_hall_trial',
          effects: { hearts: 12, safety: 8, wealth: 5 },
        },
        {
          id: 'c12b_negotiate_father_trap',
          text: 'Chợt mềm lòng muốn chừa đường lui cho cha ruột Tống Hạc Niên nên lén xé bớt vài trang sổ có liên quan tới quan lại Hộ bộ, suýt làm lệch chứng cứ chuỗi sổ sách trước khi vào cung',
          nextNodeId: 'ch13_silver_ledger_duel',
          isPenaltyTrap: true,
          effects: { safety: -20, wealth: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['doi chieu', 'so cai', 'ho bo', 'ha guc', 'mot me'],
          response:
            'Bản tấu sớ đối chiếu từng đồng bạc được niêm phong đỏ rực. Tiêu Cảnh Hoài khẽ gật đầu hài lòng: “Để ả ta diễn trọn màn khóc lóc cuối cùng đi — càng diễn sâu, cú ngã trước long án sẽ càng tan xương nát thịt.”',
          targetNodeId: 'ch13_silver_ledger_duel',
          effects: { safety: 11, wealth: 9, hearts: 5 },
        },
        {
          keywords: ['dan lang', 'truong cong chua', 'nhan tam', 'lam chung'],
          response:
            'Nghe tin bạn sắp lên điện đối chất, Vĩnh Ninh Trưởng Công chúa đích thân phái nội thị mang phượng bài tới ủng hộ, còn dân làng Thanh Sơn xếp hàng dài suốt đại lộ chờ minh oan cho bạn!',
          targetNodeId: 'ch13_golden_hall_trial',
          effects: { hearts: 12, safety: 8, wealth: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch13_silver_ledger_duel',
      defaultCustomReaction:
        'Ba hồi trống đại triều vang rền chấn động mây tuyết — bạn sánh vai cùng Trấn Bắc Vương bước lên trăm bậc thềm đá trắng tiến thẳng vào trung tâm quyền lực tối cao của Đại Cảnh.',
    },

    // =========================================================================
    // CHƯƠNG 13 — CLIMAX: PHIÊN XỬ ĐIỆN KIM LOAN (2 NHÁNH)
    // =========================================================================
    ch13_golden_hall_trial: {
      id: 'ch13_golden_hall_trial',
      chapter: 13,
      chapterTitle: 'Phiên xử Kim Loan điện · Mặt nạ vỡ tan',
      location: 'Đại điện Kim Loan · Giờ đại triều',
      paragraphs: [
        'Điện Kim Loan rộng lớn uy nghiêm rực rỡ ánh đèn đồng giữa sáng mùa đông tuyết rơi. Phía trên bậc thềm chín cấp, Hoàng đế triều Đại Cảnh vận long bào vàng rực ngồi trầm mặc sau long án, hai bên là hơn trăm văn võ bá quan đứng nghiêm trang. Dưới nền đá cẩm thạch lạnh giá, Bạch Liên Nhi quỳ rạp trong bộ váy trắng đẫm nước mắt, diễn tròn vai nạn nhân đáng thương đến mức ngay cả vài lão thần cũng thoáng mủi lòng: “Bệ hạ! Tống Thanh Ca từ ngày bị Trấn Bắc Vương hủy hôn đã sinh lòng thù hận, về vùng Thanh Sơn cấu kết sơn tặc buôn muối lậu, đêm qua còn định giết người diệt khẩu! Xin bệ hạ làm chủ cho dân nữ!”',
        'Hộ bộ Thị lang Lý Chấn lập tức bước ra khỏi hàng quan chắp tay tâu lớn: “Bệ hạ! Thần vừa nhận báo cáo quả thật có muối lậu xuất hiện quanh Thanh Sơn, lại nghe chính phủ Tống Thị lang đã đoạn tuyệt với nữ tử ngỗ ngược này! Xin lập tức hạ ngục Tống Thanh Ca chờ ngày xử trảm!” Cha ruột bạn Tống Hạc Niên đứng cuối hàng văn quan cúi gằm mặt run lẩy bẩy, chẳng dám hé nửa lời bênh vực con gái.',
        'Giữa bầu không khí ngàn cân treo sợi tóc, giọng nói trong trẻo mà lạnh lùng của bạn vang lên chấn động cả đại điện: “Bệ hạ! Dân nữ Tống Thanh Ca không chỉ mang theo sự thật, mà còn mang theo món quà mà Bạch tiểu thư đánh rơi tại trang viên Thanh Sơn đêm qua!” Bạn vỗ nhẹ hai tiếng — lập tức, thị vệ dẫn thẳng tên thủ lĩnh sát thủ mặt sẹo bị trói chặt cùng chiếc khay đồng đựng tấm lệnh bài hoa sen chín cánh và ba bao muối trắng khâu chỉ tơ tím bước lên trước long án!',
        'Sắc mặt Bạch Liên Nhi trong nháy mắt cắt không còn một giọt máu! Ả lắp bắp định chối bay chối biến rằng bạn thuê người giả mạo, nhưng ngay khoảnh khắc ấy, Trấn Bắc Vương Tiêu Cảnh Hoài sải bước ra khỏi hàng thân vương, giơ cao hóa đơn xuất nhập chỉ tơ tím có dấu son và chữ ký tay của chính Bạch Liên Nhi, còn ngoài cửa điện, đại nội tổng quản truyền vào bức thỉnh nguyện thư mang dấu tay đỏ thẫm của hơn trăm dân làng Thanh Sơn cùng lá thư bảo đảm uy tín của Vĩnh Ninh Trưởng Công chúa!',
        'Tên thủ lĩnh sát thủ sợ tội tru di lập tức dập đầu khai sạch rành rọt từng lần nhận bạc từ tay Bạch Liên Nhi và Hộ bộ Thị lang Lý Chấn! Cả điện Kim Loan ồ lên kinh hãi khi bộ mặt “Bồ Tát sống” nhân hậu nhất kinh thành bị xé toạc trần trụi. Hoàng đế đập mạnh tay xuống long án, long nhan đại nộ quát vang: “Càn rỡ! Mượn danh từ thiện buôn muối lậu, cấu kết quan triều vu oan giết hại lương dân — Cấm vệ quân đâu, tước quan mũ Lý Chấn, tống giam Bạch Liên Nhi vào đại lao chờ ngày lưu đày khổ sai vĩnh viễn!” Trước khi bước ra khỏi hàng quan, ánh mắt Hoàng đế nhìn xuống bạn tràn ngập sự tán thưởng hiếm có: “Tống Thanh Ca, ngươi có công lớn phá án muối lậu lại biết dẫn dắt bách tính hoang thôn làm giàu — ngươi muốn trẫm ban thưởng điều gì?”',
      ],
      briefParagraphs: [
        'Trên điện Kim Loan, Bạch Liên Nhi và Hộ bộ Thị lang đang hả hê vu cáo bạn buôn muối lậu thì bạn tung ra đòn chí mạng: tên thủ lĩnh sát thủ khai nhận tội ác, lệnh bài hoa sen, hóa đơn chữ ký tay do Tiêu Cảnh Hoài trình lên và thỉnh nguyện thư của trăm dân Thanh Sơn.',
        'Mặt nạ “bạch liên hoa” vỡ nát hoàn toàn! Hoàng đế đại nộ tống giam Bạch Liên Nhi cùng phe quan tham, đồng thời đích thân hỏi bạn muốn nhận phần thưởng nào trước toàn thể văn võ bá quan.',
      ],
      choices: [
        {
          id: 'c13a_imperial_plaque',
          text: 'Cúi đầu tâu thanh nhã: chỉ xin Hoàng đế ban miễn thuế thương mại năm năm cho toàn bộ nông hộ Thanh Sơn cùng tấm biển vàng “Thiên Hạ Đệ Nhất Hương Phường” để Thanh Ca Hương Các đường hoàng mở rộng khắp thiên hạ!',
          nextNodeId: 'ch14_new_dawn',
          highlight: true,
          effects: { wealth: 12, hearts: 10, safety: 6 },
        },
        {
          id: 'c13a_royal_edict_safety',
          text: 'Xin Hoàng đế ban đạo thánh chỉ chính thức rửa sạch hoàn toàn oan danh “ác nữ” năm xưa, cắt đứt vĩnh viễn mọi ràng buộc pháp lý với phủ Tống và cho phép bạn lập đội hộ vệ thương đoàn riêng có ấn tín triều đình bảo hộ!',
          nextNodeId: 'ch14_new_dawn',
          effects: { safety: 13, hearts: 8, wealth: 5 },
        },
        {
          id: 'c13a_insult_court_trap',
          text: 'Say men chiến thắng đến mất kiểm soát, quay sang lớn tiếng mắng nhiếc luôn cả các lão thần và hoàng tộc từng nhẹ dạ tin lời Bạch Liên Nhi khiến Hoàng đế sa sầm long nhan vì thất nghi nơi đại điện',
          nextNodeId: 'ch14_new_dawn',
          isPenaltyTrap: true,
          effects: { safety: -20, hearts: -16 },
        },
      ],
      customReactions: [
        {
          keywords: ['mien thue', 'bien vang', 'thuong mai', 'huong phuong', 'thanh son'],
          response:
            'Hoàng đế bật cười sang sảng khen bạn vừa có tài kinh doanh vừa biết nghĩ cho bách tính, lập tức hạ chỉ ban biển vàng ngự bút cùng sắc lệnh miễn thuế cho toàn vùng Thanh Sơn!',
          targetNodeId: 'ch14_new_dawn',
          effects: { wealth: 12, hearts: 10, safety: 6 },
        },
        {
          keywords: ['rua oan', 'thanh chi', 'ho ve', 'doc lap', 'phu tong'],
          response:
            'Đạo thánh chỉ rửa sạch thanh danh và cấp quyền hộ vệ độc lập vang lên giữa điện Kim Loan khiến Tống Hạc Niên bẽ bàng cúi gằm mặt, còn ánh mắt Tiêu Cảnh Hoài rực sáng niềm tự hào.',
          targetNodeId: 'ch14_new_dawn',
          effects: { safety: 13, hearts: 8, wealth: 5 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_new_dawn',
      defaultCustomReaction:
        'Rời khỏi điện Kim Loan trong ánh nắng mùa đông rực rỡ, hai chữ “ác nữ” từng đè nặng lên Tống Thanh Ca cuối cùng đã hoàn toàn tan thành mây khói.',
    },

    ch13_silver_ledger_duel: {
      id: 'ch13_silver_ledger_duel',
      chapter: 13,
      chapterTitle: 'Ván cờ sổ sách trước long án',
      location: 'Đại điện Kim Loan · Phiên đối chất triều đình',
      paragraphs: [
        'Trên nền đá trắng lạnh buốt của đại điện Kim Loan, vở kịch nước mắt của Bạch Liên Nhi vừa diễn đến hồi cao trào nhất. Ả quỳ bên cạnh Hộ bộ Thị lang Lý Chấn, giọng nức nở đầy vẻ chính nghĩa: “Bệ hạ, dân nữ một lòng mở Từ Thiện Đường cứu tế người nghèo, không ngờ Tống Thanh Ca ghen ghét đến mức cấu kết sơn tặc Thanh Sơn buôn muối lậu rồi vu oan giá họa cho dân nữ!” Hàng chục quan lại phe Hộ bộ lập tức quỳ xuống đồng thanh xin chém đầu bạn để răn đe thiên hạ.',
        'Nhưng bạn chẳng hề vội vàng cãi vã tay đôi. Đợi cho Bạch Liên Nhi và Lý Chấn tự tin cam đoan trước mặt Hoàng đế rằng “Từ Thiện Đường chưa từng đụng tới một hạt muối hay một lượng bạc bẩn nào của Hộ bộ”, bạn mới khẽ gật đầu ra hiệu cho Tiêu Cảnh Hoài và Ngự sử Đại phu đồng loạt bước ra! Ba chiếc rương sắt nặng trịch từ thuyền sông Hoài được đặt ngay ngắn giữa đại điện, nắp rương bật mở lộ ra hàng chục cuốn sổ cái đen bọc vải dầu cùng những thỏi bạc quan thuế bị nấu lại vẫn còn mờ dấu triện kho bạc!',
        '“Bệ hạ,” giọng bạn sắc bén rõ ràng như tiếng bàn tính gõ nhịp, “Từ Thiện Đường của Bạch tiểu thư mỗi năm chỉ phát chưa tới ba trăm lượng tiền cháo, nhưng trong ba năm qua lại luân chuyển hơn bốn mươi hai vạn lượng bạc qua bảy tiền trang lớn! Mỗi lần Hộ bộ Thị lang Lý Chấn báo hao hụt kho muối ven biển đúng năm ngày, thì hang núi sau Thanh Sơn lại đón đúng số xe muối ấy, đóng bao bằng chỉ tơ tím đặt dệt riêng từ xưởng Thanh Liên Phường của Bạch tiểu thư — và đây là sáu mươi tư tờ biên nhận chia chác có chữ ký tay của chính hai vị!”',
        'Từng con số, từng ngày tháng, từng khoản bạc nhập xuất được bạn đọc vanh vách khớp tới từng đồng xu một khiến cả trăm văn võ bá quan kinh ngạc đến lặng ngắt như tờ! Lý Chấn chân nhũn ra quỵ hẳn xuống sàn đá, còn Bạch Liên Nhi hoàn toàn mất sạch vẻ dịu dàng thánh thiện, sắc mặt vặn vẹo gào lên điên loạn đòi lao vào xé sổ nhưng lập tức bị thị vệ ấn chặt xuống sàn! Giây phút đó, tất cả mọi người trên điện đều tận mắt thấy rõ ai mới thật sự là ác phụ điên cuồng, còn ai mới là bậc kỳ tài điềm tĩnh trí dũng song toàn!',
        'Tiêu Cảnh Hoài đứng sóng vai bên cạnh bạn, ánh mắt đầy trân trọng và dịu dàng không hề che giấu trước cả triều đình. Trên long ỷ, Hoàng đế giận dữ hạ chỉ tịch biên toàn bộ gia sản tham ô của phe Hộ bộ, tống giam Bạch Liên Nhi và Lý Chấn chờ án phạt nặng nhất, rồi mỉm cười nhìn bạn: “Tống Thanh Ca, trí tuệ tính toán và bản lĩnh đối mặt cường quyền của ngươi quả thực khiến trẫm mở rộng tầm mắt! Hôm nay công phá đại án này ngươi đứng đầu — nói trẫm nghe, ngươi mong muốn điều gì?”',
      ],
      briefParagraphs: [
        'Đợi Bạch Liên Nhi và Hộ bộ Thị lang tự tin thề độc trên Kim Loan điện, bạn cùng Tiêu Cảnh Hoài và Ngự sử Đại phu tung ra ba rương sổ cái đen phơi bày từng đồng bạc rửa tiền trong đường dây muối lậu bốn mươi hai vạn lượng.',
        'Bạch Liên Nhi phát điên giữa đại điện lộ sạch nguyên hình và bị tống giam cùng phe quan tham. Hoàng đế hết lời khen ngợi trí tuệ sắc bén của bạn và đích thân ban đặc ân trọng thưởng.',
      ],
      choices: [
        {
          id: 'c13b_trade_empire',
          text: 'Dâng sớ xin cải tổ thương lộ thảo dược phía Nam, cho phép Thanh Ca Hương Các mở chi nhánh miễn thuế tại mười hai châu lục và nhận một phần tiền thưởng phá án làm vốn khuếch trương đế chế mỹ phẩm!',
          nextNodeId: 'ch14_new_dawn',
          highlight: true,
          effects: { wealth: 13, safety: 7, hearts: 6 },
        },
        {
          id: 'c13b_independent_title',
          text: 'Không xin tiền thưởng cho riêng mình mà tâu xin Hoàng đế dùng tài sản tịch biên của phe quan tham lập quỹ cứu tế thật sự cho dân nghèo mùa đông, chỉ xin một đạo sắc phong độc lập bảo vệ toàn bộ đất đai Thanh Sơn khỏi mọi thế lực!',
          nextNodeId: 'ch14_new_dawn',
          effects: { safety: 12, hearts: 11, wealth: 4 },
        },
        {
          id: 'c13b_demand_harsh_trap',
          text: 'Quá đắc ý nên ngang ngược yêu cầu Hoàng đế phải lập tức ban lệnh tịch biên luôn cả phủ Tống Thị lang của cha ruột đưa vào túi riêng mình, khiến văn võ bá quan xì xào chê trách bạn bất hiếu tàn nhẫn',
          nextNodeId: 'ch14_new_dawn',
          isPenaltyTrap: true,
          effects: { hearts: -22, safety: -15 },
        },
      ],
      customReactions: [
        {
          keywords: ['muoi hai chau', 'thuong lo', 'de che', 'chi nhanh', 'mien thue'],
          response:
            'Hoàng đế vỗ tay khen ngợi tầm nhìn thương nghiệp hiếm có của bạn, lập tức hạ chỉ cấp giấy thông thương đặc biệt khắp mười hai châu phủ cho Thanh Ca Hương Các!',
          targetNodeId: 'ch14_new_dawn',
          effects: { wealth: 13, safety: 7, hearts: 6 },
        },
        {
          keywords: ['cuu te', 'dan ngheo', 'sac phong', 'doc lap', 'thanh son'],
          response:
            'Tấm lòng rộng lớn lấy dân làm gốc của bạn khiến ngay cả Ngự sử Đại phu nghiêm khắc cũng cúi đầu khâm phục — Hoàng đế lập tức ghi nhớ công trạng lớn lao này để ban một sắc phong chưa từng có tiền lệ.',
          targetNodeId: 'ch14_new_dawn',
          effects: { safety: 12, hearts: 11, wealth: 4 },
        },
      ],
      defaultCustomTargetNodeId: 'ch14_new_dawn',
      defaultCustomReaction:
        'Bão tuyết triều đình đã lắng xuống hoàn toàn — và ánh nắng đầu xuân sắp chiếu rọi lên trang mới rực rỡ nhất cuộc đời Tống Thanh Ca.',
    },

    // =========================================================================
    // CHƯƠNG 14 — NGÃ RẼ ĐỊNH MỆNH TRƯỚC MÙA XUÂN MỚI
    // =========================================================================
    ch14_new_dawn: {
      id: 'ch14_new_dawn',
      chapter: 14,
      chapterTitle: 'Hoa sơn trà nở rộ và bốn lối rẽ tương lai',
      location: 'Sân thượng Thanh Ca Hương Các · Đầu xuân nắng ấm',
      paragraphs: [
        'Mùa đông dài khắc nghiệt cuối cùng cũng lùi xa, nhường chỗ cho tiết trời đầu xuân trong vắt ngập tràn hương hoa sơn trà. Sau phiên xử chấn động Kim Loan điện, toàn bộ cục diện kinh thành đã đổi thay hoàn toàn: Bạch Liên Nhi bị tước sạch danh hiệu giả tạo, áp giải lưu đày tới biên ải khổ sai suốt đời; Hộ bộ Thị lang Lý Chấn cùng đám quan tham bị chém đầu tịch biên gia sản; còn phủ Tống Hạc Niên vì liên đới che giấu và bạc đãi đích nữ mà mất sạch thanh danh, từng hai lần sai người tới cửa Thanh Ca Hương Các cúi đầu xin nối lại tình cha con nhưng đều bị bạn điềm nhiên mời về.',
        'Trong khi đó, trang viên Thanh Sơn từng là vùng đất hoang vu nghèo đói năm xưa giờ đây đã hóa thành một trấn thủ công trù phú bậc nhất phía Nam: hàng trăm mái nhà ngói đỏ mới dựng san sát, tiếng cười nói rộn rã bên những khu vườn hoa sơn trà, lam thảo bạt ngàn, còn Cố Thanh Nham và Lão Trương đã trở thành những vị tổng quản uy tín đứng đầu xưởng sản xuất. Tấm biển vàng ngự bút “Thiên Hạ Đệ Nhất Hương Phường” treo lấp lánh trên cổng chính Thanh Ca Hương Các khiến khách thương từ khắp các châu phủ nườm nượp đổ về.',
        'Sáng xuân ấy, đứng trên sân thượng lầu ba nhìn xuống phố Đông sầm uất, trên chiếc bàn gỗ trầm trước mặt bạn đặt sẵn ba phong văn thư định đoạt vận mệnh tương lai: một là bản đồ thông thương mười hai châu lục cùng hiệp ước mở chuỗi chi nhánh mỹ phẩm, dược thảo độc quyền lớn nhất triều Đại Cảnh; hai là đạo thánh chỉ phong tước đặc cách vừa được nội thị hé lộ — Hoàng đế muốn phá lệ sắc phong bạn làm vị Nữ Hầu Tước Độc Lập đầu tiên nắm trọn đất phong Thanh Sơn và quyền kiểm soát thương lộ phía Nam.',
        'Và ngay bên lan can hoa sơn trà cạnh bạn, Trấn Bắc Vương Tiêu Cảnh Hoài không mặc giáp trụ hay triều phục nặng nề, chỉ vận bộ trường bào xanh mực giản dị đang lặng lẽ đặt lên bàn một chiếc hộp gấm chạm hoa sơn trà. Bên trong không phải tờ giấy hủy hôn lạnh lẽo ngày nào, mà là tấm ngọc bội truyền gia của Trấn Bắc Vương phủ cùng một tờ hôn thư bỏ trống phần chữ ký. Ánh mắt vị Vương gia từng cao ngạo lạnh lùng nhất kinh thành giờ đây chỉ còn lại sự chân thành sâu thẳm và tôn trọng tuyệt đối: “Thanh Ca, năm xưa bên bờ hồ sen là ta mù quáng phụ nàng. Hôm nay ta không dám lấy quyền thế ép buộc, chỉ muốn hỏi — nếu bản vương nguyện lấy toàn bộ chân tình và sự bình đẳng làm sính lễ, nàng có bằng lòng cho ta đi cùng nàng quãng đời còn lại không?”',
        'Gió xuân nhè nhẹ thổi qua mái tóc đen mượt, mang theo mùi hương dịu ngọt của chính mẻ tinh dầu hoa sơn trà do bàn tay bạn gây dựng từ hai bàn tay trắng. Từ một “ác nữ” sắp chết đói nơi đất hoang, bạn đã tự tay đập nát kịch bản cũ để bước lên đỉnh cao vinh quang — giờ đây, con đường nào dành cho Tống Thanh Ca hoàn toàn nằm trong lựa chọn cuối cùng của bạn.',
      ],
      briefParagraphs: [
        'Bạch Liên Nhi bị lưu đày biên ải, phe quan tham sụp đổ, phủ Tống bẽ bàng cúi đầu còn Thanh Ca Hương Các và trang viên Thanh Sơn bước lên thời kỳ hưng thịnh rực rỡ nhất.',
        'Giữa sáng xuân ngập sắc hoa sơn trà, trước mặt bạn mở ra bốn lối rẽ cuộc đời: đế chế phú quý độc tôn, chân tình bình đẳng cùng Tiêu Cảnh Hoài, sắc phong Nữ Hầu Tước Độc Lập hay khép chặt lòng mình giữa núi vàng cô liêu.',
      ],
      choices: [
        {
          id: 'c14_true_rich',
          text: 'Mỉm cười trải rộng bản đồ thương mại mười hai châu lục — chọn con đường nữ đại thương gia độc tôn phú quý, xây dựng đế chế mỹ phẩm thảo dược và tơ lụa vang danh khắp thiên hạ!',
          nextNodeId: 'end_true_rich',
          highlight: true,
          requires: { stat: 'wealth', min: 75 },
          lockedHint: 'Cần Gia sản ≥ 75 để mở khóa True Ending: Ác Nữ Độc Tôn Phú Quý',
        },
        {
          id: 'c14_love_prince',
          text: 'Mỉm cười đón lấy chiếc ngọc bội truyền gia từ tay Tiêu Cảnh Hoài — hóa giải oan gia hồ sen năm xưa thành thiên tình sử bình đẳng, cùng ngài nắm tay vừa giữ vững cơ nghiệp riêng vừa đi hết đời người',
          nextNodeId: 'end_love_prince',
          requires: { stat: 'hearts', min: 72 },
          lockedHint: 'Cần Nhân tâm ≥ 72 để mở khóa Romantic Ending: Hóa Thù Thành Yêu',
        },
        {
          id: 'c14_marquise',
          text: 'Tiến bước đón nhận đạo thánh chỉ phá lệ của Hoàng đế — trở thành vị Nữ Hầu Tước Độc Lập đầu tiên nắm giữ đất phong Thanh Sơn và thương lộ phía Nam, uy quyền lừng lẫy không lệ thuộc bất kỳ ai!',
          nextNodeId: 'end_marquise',
          requires: { stat: 'safety', min: 78 },
          lockedHint: 'Cần An nguy ≥ 78 để mở khóa Secret Ending: Nữ Hầu Tước Độc Lập',
        },
        {
          id: 'c14_cold_riches',
          text: 'Lặng lẽ khép chiếc hộp gấm trả lại Tiêu Cảnh Hoài và từ chối mọi sắc phong ràng buộc — sau bao lần bị phản bội và ám toán, bạn chỉ tin vào kho vàng bạc chất núi của riêng mình giữa cuộc đời cô liêu',
          nextNodeId: 'end_cold_riches',
        },
      ],
      customReactions: [
        {
          keywords: ['lam giau', 'thuong gia', 'de che', 'phu quy', 'muoi hai chau'],
          response:
            'Bạn gõ nhẹ ngón tay lên bản đồ mười hai châu lục, đôi mắt sáng rực khát vọng tự do và phú quý không ai có thể lung lay.',
          targetNodeId: 'end_true_rich',
        },
        {
          keywords: ['tieu canh hoai', 'yeu', 'ngoc boi', 'hon thu', 'cung nhau'],
          response:
            'Khi bàn tay bạn khẽ chạm vào chiếc ngọc bội ấm áp trong lòng bàn tay Tiêu Cảnh Hoài, ánh mắt vị Vương gia lạnh lùng nhất thiên hạ lập tức sáng bừng như đón cả mùa xuân.',
          targetNodeId: 'end_love_prince',
        },
        {
          keywords: ['hau tuoc', 'thanh chi', 'doc lap', 'quyen luc'],
          response:
            'Bạn đứng thẳng lưng đón ánh nắng bình minh chiếu rọi lên ấn tín đất phong Thanh Sơn — từ nay về sau, chính bạn là gia tộc lớn nhất của đời mình.',
          targetNodeId: 'end_marquise',
        },
      ],
      defaultCustomTargetNodeId: 'end_cold_riches',
      defaultCustomReaction:
        'Cánh hoa sơn trà khẽ rơi xuống mặt bàn gỗ trầm — cánh cửa của quá khứ khép lại, mở ra chương kết trọn vẹn cho hành trình cầu sinh của Tống Thanh Ca.',
    },

    // =========================================================================
    // CHƯƠNG 15 — 4 KẾT CỤC CHÍNH (3 HAPPY + 1 BITTERSWEET SAD)
    // =========================================================================
    end_true_rich: {
      id: 'end_true_rich',
      chapter: 15,
      chapterTitle: 'Kết cục · Ác Nữ Độc Tôn Phú Quý',
      location: 'Tổng bộ Thanh Ca Hương Các & Cảng thương mại Nam Hải · Ba năm sau',
      paragraphs: [
        'Ba năm sau ngày ký tờ giấy từ hôn bên bờ hồ sen, cái tên Tống Thanh Ca không còn gắn với hai chữ “ác nữ phủ Thị lang” nữa — mà trở thành huyền thoại sống của toàn thương giới Đại Cảnh. Dưới sự dẫn dắt sắc bén của bạn, “Thanh Ca Hương Các” đã mở rộng thành ba mươi sáu chi nhánh tráng lệ trải dài từ kinh thành tới tận Giang Nam và các thương cảng Nam Hải. Xà phòng thảo dược dưỡng nhan, son sáp ong không chì, nước hoa chưng cất lạnh và lụa hương lam ngọc không chỉ chinh phục toàn bộ hậu cung hoàng thất mà còn theo những đoàn thuyền buồm lớn vượt biển xuất khẩu sang tận Tây Vực và Đông Doanh, mang về hàng chục vạn lượng vàng ròng mỗi năm.',
        'Trang viên Thanh Sơn năm nào cằn cỗi hoang tàn nay đã trở thành “Hương Trấn Thanh Sơn” trù phú nức tiếng gần xa. Hơn năm trăm hộ nông dân và thợ thủ công đều có nhà ngói khang trang, con cái được học chữ miễn phí tại học đường do bạn xây dựng, còn A Trúc trở thành nữ đại chưởng quầy trẻ tuổi giàu có nhất kinh thành, mỗi khi nhắc tới tiểu thư nhà mình đều ánh lên niềm tự hào vô hạn. Phủ Tống Hạc Niên thì từ lâu đã sa sút đóng kín cổng, chỉ biết nhìn dòng xe chở lụa và hương liệu mang cờ hiệu chữ “Tống” của riêng bạn chạy ngang qua phố lớn trong nỗi hối hận muộn màng.',
        'Mỗi mùa hoa sơn trà nở rộ, Trấn Bắc Vương Tiêu Cảnh Hoài vẫn thường xuyên cải trang ghé thăm phòng trà tầng thượng Thanh Ca Hương Các. Ngài không thúc ép, chỉ mỉm cười mang theo vài giống hoa quý thu thập từ biên ải phía Bắc tặng bạn thử nghiệm công thức tinh dầu mới, rồi lặng lẽ ngồi đánh cờ và nghe bạn kể chuyện thương trường xuyên lục địa với ánh mắt vừa si mê vừa ngưỡng mộ sâu sắc.',
        'Chiều xuân nắng vàng rực rỡ trên bến cảng Nam Hải lộng gió, bạn mặc bộ áo gấm tím thêu kim tuyến đứng trên boong con thuyền buôn lớn nhất mang lá cờ hoa sơn trà phấp phới. Nhìn những thùng hàng tơ lụa và mỹ phẩm thảo dược nối đuôi nhau vươn ra biển lớn, bạn khẽ nâng chén trà mỉm cười mãn nguyện: xuyên không thành nữ phụ bị ghét bỏ thì đã sao? Chỉ cần trong tay có trí tuệ và bạc trắng, chính bạn mới là nữ chính độc tôn rực rỡ nhất của cuộc đời mình!',
      ],
      briefParagraphs: [
        'Ba năm sau, “Thanh Ca Hương Các” vươn mình thành đế chế mỹ phẩm thảo dược và tơ nhuộm lớn nhất Đại Cảnh với ba mươi sáu chi nhánh khắp trong ngoài nước, biến hoang thôn Thanh Sơn thành hương trấn giàu có trù phú bậc nhất.',
        'Đứng trên boong thuyền buôn lộng gió giữa nắng xuân rực rỡ, bạn nắm giữ khối gia sản đồ sộ, tự do tuyệt đối và sự kính ngưỡng của cả thiên hạ — chứng minh “ác nữ hoàn lương” hoàn toàn có thể tự viết nên truyền kỳ phú quý vô song.',
      ],
      choices: [],
      ending: {
        id: 'ancsl_true_rich',
        code: 'TRUE ENDING · 1/6',
        title: 'Ác Nữ Độc Tôn Phú Quý',
        subtitle: 'Xé bỏ kịch bản ghen tuông, dựng nên đế chế mỹ phẩm thảo dược giàu có bậc nhất thiên hạ.',
        tier: 'true',
        summary:
          'Từ trang viên đất hoang với ba trăm lượng bạc, bạn đã trở thành nữ đại thương gia phú quý độc tôn khiến cả kinh thành lẫn hoàng thất phải ngước nhìn.',
      },
    },

    end_love_prince: {
      id: 'end_love_prince',
      chapter: 15,
      chapterTitle: 'Kết cục · Hóa Thù Thành Yêu',
      location: 'Vườn hoa sơn trà Trấn Bắc Vương phủ · Đêm hoa đăng mùa thu',
      paragraphs: [
        'Khi bạn mỉm cười đặt chữ ký thanh thoát của mình lên tờ hôn thư mới ngay cạnh nét bút cứng cáp của Tiêu Cảnh Hoài, cả kinh thành đã có một phen chấn động đến vỡ òa! Không ai ngờ cặp oan gia từng ném giấy hủy hôn lạnh lùng bên bờ hồ sen năm nào lại viết nên một đám cưới rực rỡ nhất triều Đại Cảnh — nhưng lần này, không phải cuộc hôn nhân sắp đặt đầy định kiến, mà là cuộc hôn nhân bình đẳng giữa hai linh hồn đồng điệu từng cùng nhau đi qua mưa bão và lằn ranh sinh tử.',
        'Điều khiến các quý nữ kinh thành ngưỡng mộ nhất là lời thề của Trấn Bắc Vương ngay trước lễ đường: vĩnh viễn không nạp thiếp, không can thiệp quyền tự chủ sản nghiệp của vương phi, và tôn trọng tuyệt đối mọi quyết định kinh doanh của Thanh Ca Hương Các. Sau ngày thành thân, bạn không bị giam hãm sau bốn bức tường nội viện mà vẫn ung dung điều hành chuỗi xưởng thảo dược Thanh Sơn, sáng đi kiểm sổ thương hội, chiều về lại có vị Vương gia lạnh lùng nhất triều đình tự tay pha ấm trà hoa sơn trà chờ sẵn ngoài hiên.',
        'Vào những ngày nghỉ lễ, hai người thường cùng nhau cưỡi ngựa về trang viên Thanh Sơn — nơi bắt đầu lại mọi duyên phận. A Trúc và Cố Thanh Nham nay cũng đã nên duyên vợ chồng, cùng Lão Trương quản lý khu xưởng ngày càng phát đạt; dân làng Thanh Sơn mỗi lần thấy Vương gia xắn tay áo phụ Vương phi phơi cánh hoa sơn trà ngoài sân nắng đều bật cười vui vẻ cảm thán rằng chẳng ai ngờ vị chiến thần thiết diện năm xưa lại có lúc dịu dàng đến thế.',
        'Đêm hội hoa đăng mùa thu tròn hai năm sau ngày gặp lại, mặt hồ sen trong vườn Vương phủ lấp lánh hàng trăm ngọn đèn hoa trôi nhẹ. Tiêu Cảnh Hoài vòng tay ôm lấy vai bạn từ phía sau, khẽ cài lên búi tóc bạn một đóa hoa sơn trà vừa chớm nở, giọng trầm ấm thì thầm bên tai: “Thanh Ca, cảm ơn nàng năm xưa đã không khóc lóc níu kéo một kẻ mù quáng như ta, để ta có cơ hội học cách yêu lại con người rực rỡ thật sự của nàng.” Giữa làn hương hoa thanh khiết và ánh đèn lung linh, bạn tựa đầu vào bờ vai vững chãi của ngài mỉm cười — từ oan gia hóa thành tri kỷ, đây chính là đoạn kết ngọt ngào nhất vượt xa mọi trang tiểu thuyết.',
      ],
      briefParagraphs: [
        'Bạn đón nhận chân tình bình đẳng của Trấn Bắc Vương Tiêu Cảnh Hoài, biến mối oan gia hủy hôn bên bờ hồ sen năm xưa thành cuộc hôn nhân hạnh phúc trọn đời không nạp thiếp và hoàn toàn tôn trọng tự do sự nghiệp của bạn.',
        'Vừa làm chủ đế chế Thanh Ca Hương Các phát đạt, vừa có vị Vương gia từng lạnh lùng nhất thiên hạ luôn dịu dàng kề vai sát cánh dưới ánh đèn hoa đăng — cuộc đời mới của bạn ngập tràn cả phú quý lẫn ấm áp.',
      ],
      choices: [],
      ending: {
        id: 'ancsl_love_prince',
        code: 'ROMANTIC ENDING · 2/6',
        title: 'Hóa Thù Thành Yêu',
        subtitle: 'Từ oan gia hủy hôn bên hồ sen hóa thành tri kỷ bình đẳng nắm tay đi hết đời người.',
        tier: 'good',
        summary:
          'Bản lĩnh độc lập và tấm lòng nhân hậu của bạn đã chinh phục trọn vẹn trái tim vị Trấn Bắc Vương lạnh lùng, mở ra thiên tình sử ngọt ngào và tự do.',
      },
    },

    end_marquise: {
      id: 'end_marquise',
      chapter: 15,
      chapterTitle: 'Kết cục · Nữ Hầu Tước Độc Lập',
      location: 'Phủ Thanh Sơn Nữ Hầu Tước · Ngày đại lễ thụ phong',
      paragraphs: [
        'Sáng mùng chín tháng Ba, tiếng kèn đồng lễ nghi vang rền khắp đại lộ dẫn tới Ngọ Môn khi Hoàng đế ban xuống đạo thánh chỉ chưa từng có tiền lệ trong ba trăm năm lịch sử triều Đại Cảnh: sắc phong Tống Thanh Ca làm **Thanh Sơn Nữ Hầu Tước**, ban thực ấp ba nghìn hộ quanh vùng núi Thanh Sơn, nắm giữ kim bài giám sát thương lộ thảo dược và muối sắt phía Nam, được quyền lập phủ đệ riêng, truyền tước độc lập và không lệ thuộc vào bất kỳ gia tộc hay nam nhân nào!',
        'Trong bộ triều phục màu tím thẫm thêu hoa sơn trà kim tuyến uy nghi, bạn hiên ngang bước qua hàng trăm văn võ bá quan để tiếp nhận ấn vàng Hầu tước từ tay nội thị. Đứng ở hàng cuối văn quan, Tống Hạc Niên nhìn người con gái từng bị chính ông tống ra đất hoang năm xưa giờ đây phẩm hàm cao hơn cả bản thân mình tới hai bậc, khuôn mặt già nua trắng bệch cúi đầu không dám nhìn thẳng. Còn đứng ở hàng đầu thân vương, Tiêu Cảnh Hoài mỉm cười khẽ gật đầu đầy kính trọng — ngài hiểu rằng đôi cánh đại bàng như bạn sinh ra là để bay cao trên bầu trời rộng lớn chứ không phải đậu mãi trong một khuê phòng.',
        'Dưới sự cai quản trực tiếp của Thanh Sơn Nữ Hầu Tước, toàn bộ khu vực Nam Sơn chuyển mình thần kỳ: đường núi hiểm trở được mở rộng lát đá xanh phẳng lì, đường dây buôn lậu và nạn cướp bóc bị quét sạch hoàn toàn nhờ đội hộ vệ tinh nhuệ do chính bạn huấn luyện; hàng nghìn phụ nữ nghèo và góa phụ được vào làm việc trong các xưởng chưng cất hương liệu, dệt lụa nhuộm thảo dược có lương bổng độc lập và quyền học chữ ngang bằng nam giới.',
        'Nhiều năm sau, đứng trên vọng lâu cao nhất của phủ Hầu tước phóng tầm mắt nhìn dãy núi Thanh Sơn xanh ngắt trù phú trải dài tới tận chân trời, gió núi thổi tung vạt áo choàng tím rực rỡ. Sử sách Đại Cảnh trang trọng khắc ghi tên vị Nữ Hầu Tước đầu tiên từng đi lên từ đôi bàn tay trắng giữa chốn hoang thôn — kẻ đã biến hai chữ “ác nữ” thành biểu tượng bất diệt của trí tuệ, uy quyền và sự tự chủ tuyệt đối!',
      ],
      briefParagraphs: [
        'Nhờ công phá đại án muối lậu và bản lĩnh kiệt xuất, bạn phá vỡ mọi tiền lệ triều Đại Cảnh để đón nhận sắc phong Thanh Sơn Nữ Hầu Tước Độc Lập, nắm giữ đất phong ba nghìn hộ và thương lộ phía Nam.',
        'Không phụ thuộc vào gia tộc họ Tống hay bất kỳ cuộc hôn nhân nào, bạn xây dựng vùng đất Thanh Sơn hưng thịnh, trao cơ hội học chữ và tự lập cho hàng nghìn nữ tử — ghi danh sử sách như một huyền thoại nữ cường bất diệt.',
      ],
      choices: [],
      ending: {
        id: 'ancsl_marquise',
        code: 'SECRET POWER ENDING · 3/6',
        title: 'Nữ Hầu Tước Độc Lập',
        subtitle: 'Đón nhận sắc phong phá lệ của Hoàng đế, tự mình trở thành hào môn quyền quý nhất thiên hạ.',
        tier: 'secret',
        summary:
          'Sự tỉnh táo và năng lực phòng vệ kiệt xuất đưa bạn vượt khỏi khuôn khổ khuê phòng, trở thành vị Nữ Hầu Tước nắm thực quyền đầu tiên trong lịch sử.',
      },
    },

    end_cold_riches: {
      id: 'end_cold_riches',
      chapter: 15,
      chapterTitle: 'Kết cục · Phú Quý Mà Cô Liêu',
      location: 'Biệt viện sâu trong Thanh Ca Hương Các · Đêm mưa thu tĩnh lặng',
      paragraphs: [
        'Bạn lặng lẽ khép nắp chiếc hộp gấm chứa ngọc bội truyền gia đẩy nhẹ trả lại trước mặt Tiêu Cảnh Hoài, nụ cười trên môi lịch thiệp mà xa cách như một lớp sương mỏng không ai chạm tới được. Vị Trấn Bắc Vương đứng im lặng dưới tán hoa sơn trà rất lâu, cuối cùng chỉ khẽ thở dài cất chiếc hộp vào tay áo rồi quay lưng rời đi giữa buổi sáng đầy nắng — từ ngày hôm đó, ngài xin thánh chỉ quay lại trấn thủ biên ải phía Bắc xa xôi suốt nhiều năm liền.',
        'Trải qua quá nhiều màn phản bội từ máu mủ ruột thịt, những mũi tên lén trong đêm tuyết và nụ cười bọc độc dược của thế gian, một vết nứt lạnh lẽo đã âm thầm hình thành trong tim bạn. Bạn không còn muốn trao lòng tin trọn vẹn cho bất kỳ ai nữa — ngay cả sắc phong triều đình bạn cũng khéo léo từ chối vì ngại những ràng buộc chính trường, chỉ dốc toàn bộ tâm sức mở rộng Thanh Ca Hương Các và gom giữ kho vàng bạc chất cao như núi.',
        'Ba năm sau, bạn thực sự trở thành người phụ nữ giàu có bậc nhất kinh thành. Trong căn mật khố kiên cố phía sau biệt viện là hàng trăm rương vàng thoi, ngọc châu và khế đất trải dài khắp tám châu; không một kẻ nào trong thiên hạ còn dám coi thường hay động tới nửa sợi tóc của Tống Thanh Ca. Thế nhưng mỗi khi màn đêm buông xuống và tiếng mưa thu gõ lộp bộp lên mái ngói lưu ly, căn sảnh đường lộng lẫy thơm ngát hương hoa sơn trà kia lại rộng lớn và tĩnh mịch đến lạnh người.',
        'Ngồi một mình bên bàn gỗ trầm kiểm kê những trang sổ cái dày cộm dưới ánh nến cô độc, bạn bất giác đưa tay chạm nhẹ vào chiếc chén trà đã nguội ngắt từ lúc nào không hay. Bạn đã thắng toàn bộ ván cờ sinh tồn, đã đè bẹp mọi kẻ thù và có được khối gia sản nghìn người mơ ước — chỉ tiếc rằng sau lớp tường thành cao vút dựng lên để tự bảo vệ mình, trái tim bạn đã khóa chặt cửa lại với cả hơi ấm của thế gian.',
      ],
      briefParagraphs: [
        'Sau quá nhiều dối trá và ám toán, bạn từ chối chân tình của Tiêu Cảnh Hoài lẫn sắc phong triều đình, thu mình vào pháo đài vàng bạc của riêng mình tại Thanh Ca Hương Các.',
        'Bạn giàu có tột bậc và không ai dám chạm tới — nhưng giữa tòa biệt viện lộng lẫy đêm mưa thu, chỉ còn lại tiếng lật sổ sách khô khốc và nỗi cô liêu lạnh lẽo không người sẻ chia.',
      ],
      choices: [],
      ending: {
        id: 'ancsl_cold_riches',
        code: 'BITTERSWEET ENDING · 4/6',
        title: 'Phú Quý Mà Cô Liêu',
        subtitle: 'Giàu có tột bậc vượt trên mọi kẻ thù, nhưng trái tim khép kín chẳng còn tin vào hơi ấm nhân gian.',
        tier: 'sad',
        summary:
          'Bạn chiến thắng cuộc chiến sinh tồn và nắm giữ gia sản bậc nhất, nhưng đánh mất niềm tin nơi lòng người nên chọn sống đời phú quý mà cô đơn.',
      },
    },
  },

  // ===========================================================================
  // 2 KẾT CỤC SỤP ĐỔ CHỈ SỐ (TRIGGER KHI AN NGUY HOẶC GIA SẢN <= 15)
  // ===========================================================================
  statCollapseEndings: [
    {
      statKey: 'safety',
      threshold: 15,
      chapterTitle: 'Kết cục sụp đổ · Lưu Đày Lãnh Viện',
      location: 'Lãnh viện hoang phế phía Bắc kinh thành · Đêm đông tuyết phủ',
      paragraphs: [
        'Sự chủ quan và những quyết định nóng nảy liên tiếp đã để lộ quá nhiều sơ hở chí mạng trước mạng lưới sát thủ và quan tham giăng sẵn trong bóng tối. Ngay khi bạn chưa kịp trở tay phòng bị, một đội sai nha bị Hộ bộ Thị lang mua chuộc đã bất ngờ ập vào lục soát trong đêm, lôi ra những bao muối lậu bị kẻ thù gài sẵn từ trước cùng bức “mật thư thông đồng sơn tặc” giả mạo nét chữ của bạn!',
        'Không kịp gặp Trấn Bắc Vương, cũng chẳng còn đường lên điện Kim Loan kêu oan, bản án khép tội “ác nữ Tống Thanh Ca ôm hận hủy hôn, buôn muối lậu gây họa” được đóng dấu thần tốc ngay trong đêm trước sự hả hê lạnh lẽo của Bạch Liên Nhi đứng sau bức rèm xe ngựa. Toàn bộ xưởng thảo dược và gia sản bạn dày công gây dựng bị tịch biên sạch sẽ, A Trúc bị tách đi bán tới nơi xa, còn cha ruột Tống Hạc Niên chỉ lạnh lùng vứt lại một tờ giấy xóa tên khỏi gia phả để bảo toàn chiếc mũ ô sa.',
        'Ba tháng sau, giữa mùa đông tuyết rơi dày đặc cắt da cắt thịt, bạn bị giam lỏng trong căn lãnh viện hoang phế dột nát phía Bắc kinh thành với hai cánh cổng gỗ khóa xích sắt nặng trịch. Bếp than tắt ngấm từ chiều qua, bát cháo loãng lạnh ngắt đóng váng đặt trên bậc thềm đá chẳng ai buồn đoái hoài tới — mọi thứ lặp lại lạnh lẽo và tàn nhẫn đến rợn người, giống hệt từng dòng chữ định mệnh trong cuốn tiểu thuyết ngược tâm mà bạn từng muốn trốn thoát.',
        'Ngồi co ro bên khung cửa sổ rách giấy nghe gió tuyết gào rít ngoài sân vắng, bạn khẽ nhắm mắt cay đắng nhận ra: trong thế giới cổ đại đầy cạm bẫy này, chỉ cần đánh mất sự tỉnh táo và lá chắn an nguy, bánh xe nguyên tác tàn khốc sẽ lập tức nghiền nát mọi hy vọng trở mình.',
      ],
      briefParagraphs: [
        'Vì những nước đi liều lĩnh và chủ quan để lộ sơ hở chết người, bạn rơi thẳng vào cái bẫy vu khống buôn muối lậu và bị đám quan tham cấu kết cùng Bạch Liên Nhi khép án ngay trong đêm.',
        'Mất sạch xưởng thảo dược, bị gia tộc ruồng bỏ và giam cầm trong căn lãnh viện lạnh giá giữa mùa đông tuyết phủ — bạn đã rơi đúng vào bi kịch nguyên tác của ác nữ Tống Thanh Ca.',
      ],
      ending: {
        id: 'ancsl_original_doom',
        code: 'BAD ENDING · 5/6',
        title: 'Kết Cục Nguyên Tác · Lưu Đày Lãnh Viện',
        subtitle: 'Để lộ sơ hở chí mạng trước sát thủ và âm mưu vu khống, rơi đúng vào bi kịch lạnh lẽo của ác nữ nguyên tác.',
        tier: 'dark',
        summary:
          'Chỉ số An nguy sụp đổ khiến bạn không thể chống đỡ đòn tập kích và vu oan của Bạch Liên Nhi, kết thúc cuộc đời trong lãnh viện tuyết lạnh.',
      },
    },
    {
      statKey: 'wealth',
      threshold: 15,
      chapterTitle: 'Kết cục sụp đổ · Trắng Tay Chốn Hoang Thôn',
      location: 'Cổng gỗ đóng kín trang viên Thanh Sơn · Cuối đông gió bấc',
      paragraphs: [
        'Những lần vung tay sai lầm, tin nhầm kẻ xấu và bị chèn ép cắt đứt nguồn vốn liên tiếp đã rút cạn đến đồng bạc cuối cùng trong hòm tiền của trang viên Thanh Sơn. Khi lô nguyên liệu mùa đông bị phá sạch còn chủ nợ từ kinh thành mang giấy vay tới xiết nốt những bộ nồi đồng chưng cất và kệ lụa còn sót lại, ngọn lửa trong xưởng thảo dược cuối cùng cũng tắt lịm giữa cơn gió bấc rít gào.',
        'Không còn bạc trả tiền công hàng ngày, cũng chẳng còn lương thực đủ nuôi qua mùa đông dài, bạn đành cắn răng lấy nốt chiếc trâm bạch ngọc cuối cùng trên tóc đem đổi gạo chia đều cho đám tá điền để họ tìm đường sang trấn khác mưu sinh. Lão Trương đỏ hoe mắt ngập ngừng mãi rồi mới cúi đầu từ biệt; từng mái nhà tranh quanh thung lũng lần lượt tắt khói bếp, trả lại cho Thanh Sơn bầu không khí hoang vắng tiêu điều còn buồn bã hơn cả ngày bạn mới đặt chân tới.',
        'Cánh cổng gỗ bạc màu của Thanh Sơn Trang chậm rãi khép lại dưới những bông tuyết đầu mùa rơi lả tả. Đứng giữa mảnh sân phơi trống huơ trống hoác chỉ còn thoang thoảng chút mùi hoa sơn trà khô héo, bên cạnh chỉ còn mỗi A Trúc ôm bọc quần áo mỏng manh nhìn bạn đầy lo lắng. Ở phía kinh thành xa xôi kia, Bạch Liên Nhi và tiệm Vạn Bảo Đường đang mở tiệc ăn mừng độc chiếm toàn bộ thị trường mà chẳng cần tốn thêm một lưỡi đao nào.',
        'Bạn hít sâu một hơi gió đông buốt giá, siết chặt tờ khế đất nhàu nát trong tay áo. Giấc mộng xây dựng đế chế hương phẩm lừng lẫy đã vỡ tan ngay trước thềm mùa đông — muốn làm giàu cầu sinh giữa chốn cổ đại, chỉ có nhiệt huyết thôi chưa đủ mà còn phải biết giữ chặt từng đồng vốn sinh tử trong tay.',
      ],
      briefParagraphs: [
        'Vốn liếng cạn kiệt, xưởng thảo dược bị phá sạch và nợ nần chồng chất buộc bạn phải bán nốt trang sức cuối cùng trả công cho tá điền rồi ngậm ngùi đóng cửa trang viên Thanh Sơn.',
        'Giữa mùa đông gió bấc hoang vắng, giấc mộng Thanh Ca Hương Các tan thành mây khói — để lại hai chủ tớ trắng tay giữa chốn hoang thôn trong khi đối thủ hả hê độc chiếm kinh thành.',
      ],
      ending: {
        id: 'ancsl_ruined_estate',
        code: 'SAD ENDING · 6/6',
        title: 'Trắng Tay Chốn Hoang Thôn',
        subtitle: 'Cạn sạch ngân lượng và mất trắng xưởng thảo dược, ngậm ngùi khép cửa trang viên giữa mùa đông giá rét.',
        tier: 'sad',
        summary:
          'Chỉ số Gia sản chạm đáy khiến cơ nghiệp Thanh Sơn sụp đổ hoàn toàn trước mùa đông, dập tắt giấc mộng làm giàu của Tống Thanh Ca.',
      },
    },
  ],
}
