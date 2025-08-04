import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Camera, Gift, Calendar, Music, ArrowRight, Play, Pause } from 'lucide-react';

// 重要时刻时间线 - 根据我们的真实故事创建
const memories = [
   {
  year: "2018.08",
  title: "因游戏结缘",
  description: "缘分让我们在虚拟世界相遇，一场游戏连接了两个有趣的灵魂，开启了我们的故事。谁能想到，一次偶然的组队会成为我们爱情的起点。",
  imageUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/c1ade18bacd61e8fe64ecdcd2f65884_20250731173943.jpg"
},
  {
    year: "2019",
    title: "确定关系",
    description: "经过一段时间的相处，我们确认了彼此的心意，正式成为恋人。从虚拟走向现实，我们的感情在日常点滴中逐渐升温，愈发坚定。",
  imageUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/8d77a98ce955bc89ce21703593636fa_20250731174418.jpg"

  },
  {
    year: "2021.03.08",
    title: "步入婚姻",
    description: "在这个特别的日子，我们许下爱的誓言，携手步入婚姻的殿堂。亲朋好友的祝福声中，我们开启了人生的新篇章，成为彼此生命中最重要的人。",
     imageUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/4942d0a2e4f8f3e22b935effdb73b5f_20250731174812.jpg"
  },
  {
    year: "2021.08.24",
    title: "新生命降临",
    description: "我们的宝贝夏安珏来到这个世界，小小的生命带来了无尽的欢乐与希望。第一次抱起他的瞬间，我们感受到了前所未有的幸福与责任。",
    imageUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/aa27cbe08af97672cb431094caf0fc3_20250731174933.png"
  },
  {
    year: "2022.08",
    title: "安珏周岁",
    description: "夏安珏的第一个生日，看着他蹒跚学步、咿呀学语，我们为他准备了小小的生日派对。这一年，我们共同学习如何成为更好的父母。",
    imageUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/bb67076a35a5549ad7c4e038b36b316_20250731175352.jpg"
  },
  {
    year: "2025.02.15",
    title: "搬新房",
    description: "我们拥有了属于自己的新家，每一个角落都充满了爱与期待。从设计到装修，每一个细节都凝聚着我们对未来生活的美好向往。",
    imageUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/f3e7911dd75598caf427e440f287e76_20250731175546.jpg"
  },
  {
    year: "2025.10",
    title: "三十而立",
    description: "庆祝你30岁生日，这是我们相识的第7年，结婚的第4年。一路走来，感恩有你相伴，未来我们将继续携手同行，创造更多美好回忆。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=30th+birthday+celebration%2C+happy+couple+blowing+candles%2C+festive+atmosphere%2C+watercolor+style&sign=b733b7ffd5644c64b614606a44d305c4"
  }
];

// 珍贵瞬间 - 照片墙
const photoGallery = [
  {
    id: 1,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/9709c453741814ef80374aefae25514_20250731160456.jpg",
    caption: "2018年 - 我们的第一次见面，你穿着粉色衣服"
  },
  {
    id: 2,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/f2535274342860f072a3ad9045960e9_20250731160457.jpg",
    caption: "第一次去日照玩，在城市夜景下比心"
  },
  {
    id: 11,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/4b62474126d85427176ea331ff413de_20250731160710.jpg",
    caption: "日照海边的自拍，青春的记忆永远珍藏"
  },
  {
    id: 12,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/8f7825316d29ec9e56ace553f32fe40_20250731160715.jpg",
    caption: "一起听海的声音，感受大自然的美好与宁静"
  },
  {
    id: 13,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/7a9af279f0acce5da96458e25ba0b6a_20250731160726.jpg",
    caption: "海边的牵手，象征我们永恒的爱情与承诺"
  },
  {
    id: 3,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/ecb75edad391c1a725e3a162a24b335_20250731160457.jpg",
    caption: "第一次一起去摘樱桃，你笑得像樱桃一样甜"
  },
  {
    id: 10,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/68f152161dd0c685d003c3fa2ae0922_20250731160706.jpg",
    caption: "呼伦贝尔之旅的登机牌，开启我们的草原冒险"
  },
  {
    id: 4,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/a3c47a7b5cc48bdfbee4ed838a4dcdc_20250731160457.jpg",
    caption: "第一次一起去呼伦贝尔自驾游，沿着边界线跑了一个圈"
  },
  {
    id: 5,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/1281ceac34402e399dc35f5f51d07ad_20250731160457.jpg",
    caption: "我们的婚纱照"
  },
  {
    id: 6,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/319854f72ef0f3ae63b56903a0a206a_20250731160457.jpg",
    caption: "我们的宝贝夏安珏刚出生不久"
  },
  {
    id: 7,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/03960f86a0bea27da3cee044c1228d5_20250731160457.jpg",
    caption: "夏安珏一岁生日，骑着小车笑得特别开心"
  },
  {
    id: 8,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/ac1faba6f7c498ebce3c81a95f534de_20250731160656.jpg",
    caption: "夏安珏的第一个春节，穿着红色衣服特别喜庆"
  },
   {
  id: 9,
  url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/a1afa8a036935787d4907f77fed001d_20250731160703.jpg",
  caption: "第一次独立准备的年夜饭"
},
  {
    id: 14,
    url: "https://lf-code-agent.coze.cn/obj/x-ai-cn/123777640962/attachment/c77b2ac1755fe0a7e50b44563841ead_20250731160729.jpg",
    caption: "乔迁新居的庆祝，我们的家充满爱与祝福"
  }
];

// 自定义钩子：处理音频播放
const useAudio = (url: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio(url);
    
    const audioElement = audioRef.current;
    
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    
    audioElement.addEventListener('play', handlePlay);
    audioElement.addEventListener('pause', handlePause);
    
    return () => {
      audioElement.removeEventListener('play', handlePlay);
      audioElement.removeEventListener('pause', handlePause);
      audioElement.pause();
    };
  }, [url]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
  };

  return { isPlaying, toggleAudio };
};

export default function BirthdayMemorial() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const { isPlaying, toggleAudio } = useAudio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
  
  // 处理滚动导航高亮
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      
      // 检测当前可见区域并更新activeSection
      const sections = ['hero', 'timeline', 'gallery', 'letter', 'wishes'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 平滑滚动到指定区域
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white text-gray-800 overflow-x-hidden">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="text-xl font-serif text-pink-600 font-bold">
            <Heart className="inline-block h-5 w-5 mr-1 text-pink-500 animate-pulse" /> 30岁的你
          </div>
          <div className="hidden md:flex space-x-6">
            {['hero', 'timeline', 'gallery', 'letter', 'wishes'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  activeSection === section 
                    ? 'text-pink-600 border-b-2 border-pink-500 pb-1' 
                    : 'text-gray-600 hover:text-pink-500'
                }`}
              >
                {section === 'hero' && '首页'}
                {section === 'timeline' && '时光轴'}
                {section === 'gallery' && '照片墙'}
                {section === 'letter' && '情书'}
                {section === 'wishes' && '生日愿望'}
              </button>
            ))}
          </div>
          <button 
            onClick={toggleAudio}
            className="p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Hero区域 */}
      <section 
        id="hero" 
        className="pt-32 pb-20 px-4 min-h-screen flex items-center relative overflow-hidden"
        style={{
          backgroundImage: "url('https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Romantic+birthday+background+with+hearts+and+flowers%2C+soft+colors%2C+watercolor+style&sign=25d5d7652bfc5336d1d2621c5cb8beef')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl mx-auto bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl"
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-pink-700 mb-6 leading-tight">
              致我最爱的你<br />30岁生日快乐
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              时光飞逝，转眼间你迎来了人生中特别的30岁。这是一个值得庆祝的里程碑，
              也是我们共同回忆与未来梦想的交汇点。这个网站是我为你准备的特别礼物，
              装满了我们的回忆和我对你无尽的爱意。
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => scrollToSection('timeline')}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center"
              >
                开始回忆之旅
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 时光轴区域 */}
      <section id="timeline" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-pink-700 mb-16 flex items-center justify-center">
              <Heart className="mr-3 h-6 w-6 text-pink-500" />
              我们的时光故事
              <Heart className="ml-3 h-6 w-6 text-pink-500" />
            </h2>
          </motion.div>
          
          <div className="relative max-w-4xl mx-auto">
            {/* 时间线中轴线 */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-pink-200 rounded-full"></div>
            
            {memories.map((memory, index) => (
              <motion.div
                key={memory.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`mb-16 relative ${index % 2 === 0 ? 'flex justify-start' : 'flex justify-end'}`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 border border-pink-100">
                    <img 
                      src={memory.imageUrl} 
                      alt={memory.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="inline-block px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm font-medium mb-3">
                        {memory.year}
                      </div>
                      <h3 className="text-xl font-bold text-pink-800 mb-2">{memory.title}</h3>
                      <p className="text-gray-600">{memory.description}</p>
                    </div>
                  </div>
                </div>
                
                {/* 时间线圆点 */}
                <div className="absolute left-1/2 transform -translate-x-1/2 top-6 w-6 h-6 rounded-full bg-pink-500 border-4 border-white shadow-md z-10"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 照片墙区域 */}
      <section id="gallery" className="py-20 px-4 bg-pink-50">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-pink-700 mb-16 flex items-center justify-center">
              <Camera className="mr-3 h-6 w-6 text-pink-500" />
              珍贵瞬间
              <Camera className="ml-3 h-6 w-6 text-pink-500" />
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {photoGallery.map((photo) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="cursor-pointer group"
                onClick={() => setSelectedPhoto(photo.id)}
              >
                <div className="relative overflow-hidden rounded-xl shadow-md aspect-[4/3]">
                  <img 
                    src={photo.url} 
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <p className="text-white p-4 text-lg font-medium">{photo.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* 照片查看器模态框 */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="max-w-4xl max-h-[80vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <img 
                  src={photoGallery.find(p => p.id === selectedPhoto)?.url} 
                  alt="Selected photo"
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
                <p className="text-white text-center mt-4 text-lg">
                  {photoGallery.find(p => p.id === selectedPhoto)?.caption}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 情书区域 */}
      <section id="letter" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-pink-700 mb-16 flex items-center justify-center">
              <i className="fa-solid fa-heart mr-3 text-pink-500"></i>
              给我最爱的你
              <i className="fa-solid fa-heart ml-3 text-pink-500"></i>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-pink-100 relative overflow-hidden"
          >
            {/* 装饰元素 */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-100 rounded-full opacity-50"></div>
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-purple-100 rounded-full opacity-50"></div>
            
            <div className="relative z-10 font-serif text-gray-700 leading-relaxed space-y-4 text-lg">
              <p>我最亲爱的宝贝：</p>
              <p>今天是你30岁的生日，一个特别又值得庆祝的日子。提笔写下这封信，心中充满了对你的爱与感激。</p>
              <p>回首我们一起走过的这些年，有欢笑也有泪水，有成功也有挑战，但只要有你在我身边，一切都变得美好而有意义。你是我生命中的阳光，是我疲惫时的港湾，是我快乐的源泉。</p>
              <p>30岁是人生中一个美丽的里程碑。在这个特别的年纪，你依然保持着那份纯真与善良，同时又多了几分成熟与智慧。看着你不断成长，不断追求自己的梦想，我感到无比骄傲。</p>
              <p>未来的路还很长，我期待与你一起走过更多的春夏秋冬，创造更多美好的回忆。无论遇到什么困难，我都会永远在你身边支持你、爱护你。</p>
              <p>最后，再次祝你30岁生日快乐！愿你永远美丽、快乐、健康，愿我们的爱天长地久。</p>
              <p className="text-right mt-8 text-pink-700 font-bold">永远爱你的丈夫</p>
               <p className="text-right text-gray-500 italic">2025年10月</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 生日愿望区域 */}
      <section id="wishes" className="py-20 px-4 bg-gradient-to-b from-pink-50 to-white">
        <div className="container mx-auto max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-pink-700 mb-16 flex items-center justify-center">
              <Gift className="mr-3 h-6 w-6 text-pink-500" />
              生日祝福
              <Gift className="ml-3 h-6 w-6 text-pink-500" />
            </h2>
          </motion.div>
          
          {/* 生日蛋糕动画 */}
          <div className="mt-20 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 10 }}
              className="inline-block"
            >
              <div className="relative w-64 h-64 mx-auto">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Beautiful+30th+birthday+cake+with+candles%2C+decorations%2C+happy+mood%2C+photorealistic&sign=1db0cc3dcfabc6f7d82446d94dce4905" 
                  alt="30th Birthday Cake"
                  className="w-full h-full object-contain"
                />
                <motion.div 
                  animate={{ y: [-20, 0, -20] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-4xl text-pink-700 font-bold"
                >
                  🎉
                </motion.div>
              </div>
              <p className="mt-4 text-xl text-pink-700 font-bold">祝我最爱的人30岁生日快乐！</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-pink-800 text-white py-10 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center space-x-4 mb-6">
            <i className="fa-solid fa-heart text-pink-300 animate-pulse text-2xl"></i>
            <i className="fa-solid fa-heart text-pink-300 animate-pulse text-2xl" style={{ animationDelay: '0.2s' }}></i>
            <i className="fa-solid fa-heart text-pink-300 animate-pulse text-2xl" style={{ animationDelay: '0.4s' }}></i>
          </div>
           <p className="text-lg font-serif mb-2">永远爱你的丈夫</p>
           <p className="text-pink-200 text-sm">© {new Date().getFullYear()} 30岁生日纪念网站 | 用爱制作</p>
           <p className="text-pink-300 text-xs mt-2">当前日期: {new Date().toLocaleDateString()}</p>
        </div>
      </footer>
    </div>
  );
}
