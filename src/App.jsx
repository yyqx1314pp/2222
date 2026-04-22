import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ChevronRight, Camera, Battery, Weight, Video, Star, Menu, X, Moon, Sun } from 'lucide-react';
import 'swiper/css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const productImages = [
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20white%20mirrorless%20camera%20product%20shot%20with%20soft%20lighting%2C%20clean%20background%2C%20high%20quality%20render&image_size=square_hd',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20white%20mirrorless%20camera%20side%20view%20with%20soft%20lighting%2C%20clean%20background%2C%20high%20quality%20render&image_size=square_hd',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20white%20mirrorless%20camera%20back%20view%20with%20soft%20lighting%2C%20clean%20background%2C%20high%20quality%20render&image_size=square_hd',
  ];

  const sceneImages = [
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20white%20camera%20on%20desk%20with%20soft%20lighting%2C%20clean%20background%2C%20high%20quality%20render&image_size=landscape_16_9',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=person%20holding%20minimalist%20white%20camera%20outdoors%2C%20soft%20lighting%2C%20clean%20background%2C%20high%20quality%20render&image_size=landscape_16_9',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20white%20camera%20night%20photography%20scene%2C%20soft%20lighting%2C%20clean%20background%2C%20high%20quality%20render&image_size=landscape_16_9',
  ];

  const features = [
    {
      icon: <Camera className="w-8 h-8 text-primary" />,
      title: "全画幅传感器",
      description: "4500万像素，出色的低光表现"
    },
    {
      icon: <Video className="w-8 h-8 text-primary" />,
      title: "4K视频",
      description: "60fps 4K视频录制，支持HDR"
    },
    {
      icon: <Weight className="w-8 h-8 text-primary" />,
      title: "轻量设计",
      description: "仅420g，口袋里的创作利器"
    },
    {
      icon: <Battery className="w-8 h-8 text-primary" />,
      title: "长续航",
      description: "单电池可拍摄400张照片"
    }
  ];

  const reviews = ["质感高级", "轻便好带", "出片干净", "操作简单", "续航给力"];

  const faqItems = [
    { question: "保修政策是什么？", answer: "我们提供1年全球联保服务，包含机身和镜头。" },
    { question: "发货时间需要多久？", answer: "下单后1-3个工作日内发货，具体时间根据地区有所不同。" },
    { question: "支持哪些支付方式？", answer: "支持信用卡、支付宝、微信支付等多种支付方式。" },
    { question: "可以无理由退货吗？", answer: "在收到产品7天内，如无损坏且包装完整，可申请无理由退货。" }
  ];

  return (
    <div className="min-h-screen">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl font-semibold">MINIMA</div>
          
          {/* 桌面导航 */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#product" className="text-sm font-medium hover:text-primary transition-colors">产品</a>
            <a href="#buy" className="text-sm font-medium hover:text-primary transition-colors">购买</a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">关于</a>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* 移动端菜单按钮 */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* 移动端菜单 */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween' }}
            className="fixed inset-0 z-50 glass flex flex-col items-center justify-center space-y-8"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 p-2"
            >
              <X className="w-6 h-6" />
            </button>
            <a href="#product" className="text-xl font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>产品</a>
            <a href="#buy" className="text-xl font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>购买</a>
            <a href="#about" className="text-xl font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>关于</a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero 首屏 */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
              MINIMA<br />
              <span className="text-primary">轻量全画幅</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              口袋里的创作利器，让每一次拍摄都成为艺术
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
                立即预约
              </button>
              <button className="px-8 py-3 border border-gray-300 dark:border-gray-700 rounded-full hover:border-primary transition-colors">
                查看详情
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img 
              src={productImages[0]} 
              alt="MINIMA 相机" 
              className="w-full h-auto rounded-lg hover-scale"
            />
          </motion.div>
        </div>
      </section>

      {/* 核心卖点区 */}
      <section className="py-20 px-6 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-semibold mb-4">核心优势</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              精心设计的每一个细节，只为提供出色的拍摄体验
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-lg card-hover"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 产品细节区 */}
      <section id="product" className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Swiper 
              spaceBetween={10}
              onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
              className="w-full"
            >
              {productImages.map((image, index) => (
                <SwiperSlide key={index}>
                  <img 
                    src={image} 
                    alt={`MINIMA 相机 ${index + 1}`} 
                    className="w-full h-auto rounded-lg hover-scale"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="flex justify-center mt-4 space-x-2">
              {productImages.map((_, index) => (
                <button 
                  key={index}
                  className={`w-2 h-2 rounded-full ${activeSlide === index ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'}`}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-semibold">产品规格</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Camera className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium">传感器</h3>
                  <p className="text-lg">4500万像素全画幅CMOS</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Video className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium">视频规格</h3>
                  <p className="text-lg">4K/60fps，支持HDR</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Weight className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium">重量</h3>
                  <p className="text-lg">420g（仅机身）</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Battery className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium">续航</h3>
                  <p className="text-lg">约400张/次充电</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 场景化展示区 */}
      <section className="py-20 px-6 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-semibold mb-4">使用场景</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              无论何时何地，MINIMA 都能捕捉精彩瞬间
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {sceneImages.map((image, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <img 
                  src={image} 
                  alt={`使用场景 ${index + 1}`} 
                  className="w-full h-64 object-cover rounded-lg hover-scale"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 用户评价/口碑区 */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-semibold mb-4">用户评价</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              来自真实用户的反馈
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {reviews.map((review, index) => (
              <span 
                key={index}
                className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium card-hover"
              >
                {review}
              </span>
            ))}
          </motion.div>

          <div className="flex justify-center mt-12 space-x-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <Star className="w-5 h-5 text-accent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 购买与预约区 */}
      <section id="buy" className="py-20 px-6 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-semibold mb-4">购买选项</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              选择适合你的版本
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg card-hover"
            >
              <h3 className="text-xl font-semibold mb-2">基础版</h3>
              <p className="text-3xl font-semibold mb-6">¥6,999</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  <span>机身</span>
                </li>
                <li className="flex items-center space-x-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  <span>电池 × 1</span>
                </li>
                <li className="flex items-center space-x-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  <span>充电器</span>
                </li>
              </ul>
              <button className="w-full py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
                立即购买
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg card-hover border-2 border-primary"
            >
              <h3 className="text-xl font-semibold mb-2">进阶版</h3>
              <p className="text-3xl font-semibold mb-6">¥8,999</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  <span>机身</span>
                </li>
                <li className="flex items-center space-x-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  <span>电池 × 2</span>
                </li>
                <li className="flex items-center space-x-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  <span>充电器</span>
                </li>
                <li className="flex items-center space-x-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  <span>24-70mm 镜头</span>
                </li>
              </ul>
              <button className="w-full py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
                立即购买
              </button>
            </motion.div>
          </div>

          <div className="mt-16">
            <h3 className="text-xl font-semibold mb-6 text-center">常见问题</h3>
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-lg"
                >
                  <h4 className="font-medium mb-2">{item.question}</h4>
                  <p className="text-muted-foreground text-sm">{item.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer id="about" className="py-12 px-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-xl font-semibold mb-4 md:mb-0">MINIMA</div>
          <div className="text-sm text-muted-foreground flex flex-col md:flex-row gap-4 md:gap-8">
            <a href="#" className="hover:text-primary transition-colors">隐私政策</a>
            <a href="#" className="hover:text-primary transition-colors">服务条款</a>
            <span>© 2026 MINIMA. 保留所有权利。</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;