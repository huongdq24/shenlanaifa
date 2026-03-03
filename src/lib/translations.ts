
export type Language = 'vi' | 'zh';

export const translations = {
  vi: {
    nav: {
      products: 'Sản phẩm',
      about: 'Giới thiệu',
      applications: 'Ứng dụng',
      contact: 'Liên hệ',
      aiTool: 'Tư vấn AI',
    },
    hero: {
      subtitle: 'Sơn bo mạch 3 trong 1',
      title: 'NGHIÊN CỨU, SẢN XUẤT, KINH DOANH',
      highlight: 'GIẢI QUYẾT VẤN ĐỀ KHÓ KHĂN',
      description: 'Trong bảo vệ bề mặt sản phẩm và linh kiện điện tử cao cấp.',
    },
    products: {
      uv: {
        name: 'KEO PHỦ UV',
        code: 'UV系列涂覆胶',
        desc: 'Là vật liệu phủ trong suốt, độ nhớt thấp, hiệu suất cao, đáp ứng các yêu cầu môi nhất của ngành điện tử. Dòng UV có đầy đủ các loại sản phẩm với độ nhớt khác nhau.',
      },
      pu: {
        name: 'KEO POLYURETHANE',
        code: '聚氨酯系列涂覆胶',
        desc: 'Dòng keo phủ polyurethane biến tính trong suốt, bảo vệ điện tử cao cấp. Đóng rắn nhanh ở nhiệt độ phòng, ít mùi và không chứa benzen.',
      },
      silicone: {
        name: 'KEO PHỦ SILICONE',
        code: '有机硅系列涂覆胶',
        desc: 'Dòng keo phủ silicone biến tính một thành phần, đóng rắn nhanh, phù hợp với các quy trình quét, phun và nhúng.',
      },
      acrylic: {
        name: 'KEO PHỦ ACRYLIC',
        code: '丙烯酸系列涂覆胶',
        desc: 'Dòng keo phủ acrylic biến tính trong suốt, đáp ứng yêu cầu mới nhất của ngành điện tử, ít mùi và không chứa thành phần thơm.',
      },
    },
    about: {
      title: 'GIỚI THIỆU CÔNG TY',
      motto: 'Chuyên tâm – Nỗ lực – Đoàn kết – Quyết thắng',
      content1: 'Công ty TNHH Vật liệu mới Shenlanaifa Thâm Quyến là doanh nghiệp công nghệ cao chuyên nghiên cứu, sản xuất và kinh doanh sơn chống ẩm, chống bụi, chống ăn mòn.',
      content2: 'Chúng tôi sở hữu đội ngũ R&D chuyên nghiệp, hợp tác chặt chẽ với nhiều viện nghiên cứu hóa học, không ngừng nâng cao chất lượng sản phẩm.',
    },
    ai: {
      title: 'Công cụ Tư vấn Sơn phủ AI',
      description: 'Dựa trên công nghệ AI, chúng tôi giúp bạn tìm ra loại sơn phủ phù hợp nhất cho dự án của mình.',
      inputPlaceholder: 'Mô tả ứng dụng của bạn (ví dụ: bo mạch ô tô cần chống ẩm...)',
      envLabel: 'Điều kiện môi trường',
      propLabel: 'Đặc tính mong muốn',
      materialLabel: 'Vật liệu cần phủ',
      submit: 'Nhận đề xuất ngay',
      loading: 'Đang phân tích...',
      resultTitle: 'Đề xuất từ chuyên gia AI',
    },
    contact: {
      title: 'Liên hệ với chúng tôi',
      address: 'Địa chỉ văn phòng',
      addressText: 'Số nhà 317 đường Nguyễn Quyền, Khu Khả Lễ, Phường Võ Cường, Tỉnh Bắc Ninh, Việt Nam',
      phone: 'Điện thoại',
      email: 'Email',
      formName: 'Họ và tên',
      formEmail: 'Email liên hệ',
      formMsg: 'Nội dung tin nhắn',
      formSubmit: 'Gửi yêu cầu',
    }
  },
  zh: {
    nav: {
      products: '产品中心',
      about: '关于我们',
      applications: '应用领域',
      contact: '联系我们',
      aiTool: 'AI 咨询',
    },
    hero: {
      subtitle: '三合一电路板涂料',
      title: '研究、生产、销售',
      highlight: '解决困难问题',
      description: '在产品表面保护和高端电子元件领域。',
    },
    products: {
      uv: {
        name: 'UV 涂覆胶',
        code: 'UV系列涂覆胶',
        desc: '高性能、低粘度透明涂层材料，满足电子行业最新要求。UV 系列产品粘度齐全。',
      },
      pu: {
        name: '聚氨酯涂覆胶',
        code: '聚氨酯系列涂覆胶',
        desc: '透明改性聚氨酯系列，高端电子保护材料。室温快速固化，低气味，不含苯。',
      },
      silicone: {
        name: '有机硅涂覆胶',
        code: '有机硅系列涂覆胶',
        desc: '单组分改性有机硅涂层，固化快，适用于刷涂、喷涂和浸涂工艺。',
      },
      acrylic: {
        name: '丙烯酸涂覆胶',
        code: '丙烯酸系列涂覆胶',
        desc: '透明改性丙烯酸系列，满足电子行业最新要求，低气味，不含芳香成分。',
      },
    },
    about: {
      title: '公司介绍',
      motto: '专注 – 努力 – 团结 – 必胜',
      content1: '深圳深蓝乃发新材料有限公司是一家专业从事防潮、防尘、防腐涂料研发、生产和销售的高新技术企业。',
      content2: '我们拥有专业的研发团队，与多家化学研究院紧密合作，不断提升产品质量。',
    },
    ai: {
      title: 'AI 涂层咨询工具',
      description: '基于 AI 技术，我们帮您找到最适合您项目的涂层产品。',
      inputPlaceholder: '描述您的应用（例如：汽车电路板需要防潮...）',
      envLabel: '环境条件',
      propLabel: '所需特性',
      materialLabel: '待涂覆材料',
      submit: '立即获取建议',
      loading: '分析中...',
      resultTitle: 'AI 专家建议',
    },
    contact: {
      title: '联系我们',
      address: '办公地址',
      addressText: '越南北宁省武强坊可礼区阮权路 317 号',
      phone: '电话',
      email: '电子邮件',
      formName: '姓名',
      formEmail: '联系邮箱',
      formMsg: '留言内容',
      formSubmit: '发送请求',
    }
  }
};
