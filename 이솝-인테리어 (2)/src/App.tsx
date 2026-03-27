import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import 'swiper/css';
import { AesopLogo } from './components/AesopLogo';
import './App.css';

// Gemini API 초기화 (Vite 환경 변수 사용)
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export default function App() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
  };

  // AI 견적 가이드 요청 함수
  const handleEstimateRequest = async () => {
    setIsAiLoading(true);
    setIsModalOpen(true);
    setAiResponse('전문가 가이드를 생성 중입니다. 잠시만 기다려 주세요...');

    try {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: "당신은 '이솦 인테리어'의 대표이자, 10년 차 하이엔드 통합 시공 전문가 김달욱입니다. 고객에게 품격 있고 신뢰감 있는 전문적인 인테리어 견적 가이드를 제공해야 합니다. 문체는 정중하면서도 자신감 넘치는 전문가의 어조를 사용하세요. (예: '~입니다', '~해 보시기 바랍니다'). 단순히 가격을 말하는 것이 아니라, 공간의 가치, 자재의 퀄리티, 시공 디테일의 중요성을 강조하며 하이엔드 인테리어의 본질을 설명해 주세요. 마지막에는 꼭 '이솦과 함께라면 당신의 일상이 예술이 됩니다'라는 문구를 포함해 주세요.",
      });

      const prompt = "고객이 하이엔드 인테리어 무료 견적 가이드를 요청했습니다. 실패 없는 인테리어를 위해 가장 먼저 체크해야 할 핵심 포인트 3가지와 이솦만의 차별화된 시공 철학을 담은 프리미엄 안내문을 작성해 주세요.";
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      setAiResponse(text);
    } catch (error) {
      console.error("AI 응답 생성 실패:", error);
      setAiResponse("죄송합니다. 가이드를 생성하는 도중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const featuredWorkItems = [
    {
      type: 'large',
      imgSrc: 'https://postfiles.pstatic.net/MjAyNjAzMjRfMTUw/MDAxNzc0MzM1NzA3NzE1.9tRHK6mwzbvLMHoiJDOBojwUhDX9_mrt7LFGiMmygzIg.PhywfMfOsVAnbYNI1SZbP10Ahxr5JfYrWkFpaLYnQgYg.JPEG/KakaoTalk_20260324_134554815_05.jpg?type=w966',
      alt: '거실 와이드 컷',
      tags: '38PY · 거실 확장',
      title: '개방감을 극대화한 구조 변경',
      desc: '광폭 원목 마루 시공 / 단열재 보강'
    },
    {
      type: 'standard',
      imgSrc: 'https://postfiles.pstatic.net/MjAyNjAzMjRfNTcg/MDAxNzc0MzM1NzI3MDAx._THgTEXyPrqCZ5gZgSaPLO9NDO-LVW_rQnZqcmF7NGsg.CGR7obWYoA5uriIiwp7DDNpy2jzyAQ6NS0iW4gZcNikg.JPEG/KakaoTalk_20260324_134503749_17.jpg?type=w966',
      alt: '마감 디테일',
      tags: 'CRAFTSMANSHIP',
      title: '오차 없는 마감 디테일',
      desc: '보이지 않는 곳까지 신경 쓴 하이엔드 시공'
    },
    {
      type: 'tall',
      imgSrc: 'https://postfiles.pstatic.net/MjAyNjAzMjRfMTg0/MDAxNzc0MzM1Nzg1NTU0.EaI6z1iQY6X1Y_f5u9w8T8t5s6Dk5a5M0Wk_m_6u_t8g.u1m1w9J8d-z_k_q_m_v_u_7_o_v_k_m_a_z_x_u_c_g.JPEG/KakaoTalk_20260324_134254879_14.jpg?type=w966',
      alt: '공간 조화',
      tags: 'HARMONY',
      title: '구조적 안정감과 미학',
      desc: '비례와 균형이 돋보이는 공간 기획'
    },
    {
      type: 'standard',
      imgSrc: 'https://postfiles.pstatic.net/MjAyNjAzMjRfNyAg/MDAxNzc0MzM1ODAzNzg2.s0gPq9oq8EocRxPvZHeRU4E1O8dEGmgdH-xavkJQdFIg.kUCm6gQFnmgKWeQDOWkAta34CZMFx_IA_BqNS-p27zMg.JPEG/KakaoTalk_20260324_134254879_17.jpg?type=w966',
      alt: '스타일링',
      tags: 'STYLING',
      title: '감각적인 오브제 매칭',
      desc: '공간의 완성도를 높이는 스타일링'
    },
    {
      type: 'wide',
      imgSrc: 'https://postfiles.pstatic.net/MjAyNTAyMTdfMTYw/MDAxNzM5NzY2Njg2MTAx.q2-y-D3wgcvoTSgwDbAJT7Gl5_VoYLPDHjCEWTUwMlUg.8PHBX-KWy8pwhmWoNulg8kjajGBSbLHGi_Ub3fNNXGkg.JPEG/SE-7f31d66e-b7e6-4d1c-8982-ed6b0b0fce41.jpg?type=w3840',
      alt: '브랜드 아이덴티티',
      tags: 'DESIGN IDENTITY',
      title: '이솦만의 톤앤매너',
      desc: '시간이 지나도 변치 않는 클래식한 가치'
    }
  ];

  const portfolioItems = [
    { 
      category: "RECEPTION", 
      title: "SIGNATURE LOUNGE", 
      desc: "브랜드의 품격을 담아낸 하이엔드 리셉션 라운지", 
      imgSrc: "https://postfiles.pstatic.net/MjAyNTA4MTRfOCAg/MDAxNzU1MTUzNjM2NDQ4.eue-h4QojVPzSlm5aHombwVd4WfgUQkD_QciPecbR1Ug.NcPMRR721VayKqHZfT_jeQ2C-yVK4KAUMB1GHT-IX14g.JPEG/%EB%A6%AC%EC%85%89%EC%85%98.jpg?type=w3840",
      link: "https://blog.naver.com/guseo109/223954040028?trackingCode=blog_bloghome_searchlist"
    },
    { 
      category: "RESIDENTIAL", 
      title: "MODERN APARTMENT", 
      desc: "무뎌진 일상의 불편함을 걷어내고 진정한 휴식을 채우는 주거 공간", 
      imgSrc: "https://postfiles.pstatic.net/MjAyNTEyMzBfMjkx/MDAxNzY3MDkwNDA3MjQ2.hy0XAxEfVhRFw8Vaa9-H3esCOyCJGxHZB7NEZAYvQaMg.RkZJ5lLoMoXQ3QOac7J_z0vBsWaXxeMgHaH4SIb3Fkkg.JPEG/KakaoTalk_20251230_120246565.jpg?type=w3840",
      link: "https://blog.naver.com/PostView.naver?blogId=guseo109&logNo=224128205634&categoryNo=8&parentCategoryNo=&from=thumbnailList"
    },
    { 
      category: "POOL VILLA", 
      title: "OCEAN VIEW STAY", 
      desc: "진정한 휴식을 위한 감성 숙소, 독채 오션뷰 풀빌라 인테리어", 
      imgSrc: "https://postfiles.pstatic.net/MjAyNDA4MjFfMTEg/MDAxNzI0MjQ5Mzc5MTAw.8P_1AzzbuTt8jsDOwWHPwBscjVHb-a5lm0pS7a8FTJgg.HwCRlHCPcEK_MXItiNuSl4IAnQnuI0AqDRvfPIrkb-kg.PNG/SE-fa173893-19e8-4abe-8d48-0bf9a79a63c8.png?type=w3840",
      link: "https://blog.naver.com/guseo109/223556166088?trackingCode=blog_bloghome_searchlist"
    },
    { 
      category: "REMODELING", 
      title: "WHITE MINIMAL", 
      desc: "화이트톤으로 밝고 넓어진 신축 스타일 아파트 리모델링", 
      imgSrc: "https://postfiles.pstatic.net/MjAyNTA1MjJfMTM1/MDAxNzQ3ODg5MTEwODE4.QzAnE0EvHQPIm9RRldALtE9YQ3J7_m-bXSHXH7RQvbgg.bVKzA6GbGfI9dO8kn-x5nbaF9uhtaCu08l_1djvRBuEg.JPEG/SE-afccab87-9ddd-4d5c-8513-45b58d95964b.jpg?type=w3840",
      link: "https://blog.naver.com/PostView.naver?blogId=guseo109&logNo=223874095768&categoryNo=8&parentCategoryNo=&from=thumbnailList"
    },
    { 
      category: "NEWLYWED HOME", 
      title: "SIMPLE & MODERN", 
      desc: "신혼부부를 위한 심플하고 모던한 구축 빌라 스타일링", 
      imgSrc: "https://postfiles.pstatic.net/MjAyNTAyMTdfMTYw/MDAxNzM5NzY2Njg2MTAx.q2-y-D3wgcvoTSgwDbAJT7Gl5_VoYLPDHjCEWTUwMlUg.8PHBX-KWy8pwhmWoNulg8kjajGBSbLHGi_Ub3fNNXGkg.JPEG/SE-7f31d66e-b7e6-4d1c-8982-ed6b0b0fce41.jpg?type=w3840",
      link: "https://blog.naver.com/PostView.naver?blogId=guseo109&logNo=223763450031&categoryNo=8&parentCategoryNo=&from=thumbnailList&photoView=6"
    },
    { 
      category: "RESTAURANT", 
      title: "COMMERCIAL DINING", 
      desc: "고객의 발길을 이끄는 매력적인 식당 인테리어", 
      imgSrc: "https://postfiles.pstatic.net/MjAyNTA4MjFfOCAg/MDAxNzU1NzQ3ODAyODQ2.rcimeM2Pi1lhR7El8sIE1AYvo5w54b5iXlr6-WmuiE4g.nz2uyCPVUbeITB1Q_JUr4eiGfGBjqPIEA8C71mfZUuUg.JPEG/KakaoTalk_20250820_101214826_01.jpg?type=w3840",
      link: "https://blog.naver.com/PostView.naver?blogId=guseo109&logNo=223978459265&categoryNo=11&parentCategoryNo=&from=thumbnailList"
    },
    { 
      category: "SPORTS STUDIO", 
      title: "ACTIVE SPACE", 
      desc: "운동의 몰입도를 높여주는 전문 스포츠 스튜디오 인테리어", 
      imgSrc: "https://postfiles.pstatic.net/MjAyNTAzMDdfMTQ3/MDAxNzQxMzMxMTc3NDgy.nwQ3egzMbse6CdLK1c7enXyvhVsPucLcpE_aj8KNVrEg.EzQDDz7F_NH4nodw3VPmDKjyFCmsWH3lByD3g-rJt3gg.JPEG/SE-4ffc71a8-c57e-420e-ba8f-8a65a008e16f.jpg?type=w3840",
      link: "https://blog.naver.com/PostView.naver?blogId=guseo109&logNo=223787584662&categoryNo=11&parentCategoryNo=&from=thumbnailList"
    },
    { 
      category: "STUDY CAFE", 
      title: "PREMIUM STUDY SPACE", 
      desc: "집중력을 극대화하는 프리미엄 스터디카페 인테리어", 
      imgSrc: "https://postfiles.pstatic.net/MjAyNDA5MjZfMTE1/MDAxNzI3MzIwNjAxMTA0.dWwfxDfzjU8BOSNgWL3jzGsrSu2_MolKhcvZOwxiYUIg.5v-N8z5WQWhKNa2hqPRWxCewBr8FLMRHljpOdN_NFjkg.JPEG/SE-d1b5e460-ec69-408d-a3f5-64c5d8f0926d.jpg?type=w3840",
      link: "https://blog.naver.com/PostView.naver?blogId=guseo109&logNo=223597081121&categoryNo=11&parentCategoryNo=&from=thumbnailList&photoView=27"
    }
  ];

  const expertiseItems = [
    {
      imgSrc: "https://postfiles.pstatic.net/MjAyNTAyMTdfMTYw/MDAxNzM5NzY2Njg2MTAx.q2-y-D3wgcvoTSgwDbAJT7Gl5_VoYLPDHjCEWTUwMlUg.8PHBX-KWy8pwhmWoNulg8kjajGBSbLHGi_Ub3fNNXGkg.JPEG/SE-7f31d66e-b7e6-4d1c-8982-ed6b0b0fce41.jpg?type=w3840",
      title: "울산 인테리어, 실패 없는 업체 선정의 3가지 비밀",
      date: "2025. 12. 10.",
      comments: 12,
      link: "https://blog.naver.com/guseo109/223694028194"
    },
    {
      imgSrc: "https://postfiles.pstatic.net/MjAyNTA4MTRfOCAg/MDAxNzU1MTUzNjM2NDQ4.eue-h4QojVPzSlm5aHombwVd4WfgUQkD_QciPecbR1Ug.NcPMRR721VayKqHZfT_jeQ2C-yVK4KAUMB1GHT-IX14g.JPEG/%EB%A6%AC%EC%85%89%EC%85%98.jpg?type=w3840",
      title: "하이엔드 마감의 차이, 보이지 않는 1%의 디테일",
      date: "2025. 11. 22.",
      comments: 8,
      link: "https://blog.naver.com/guseo109/223654182930"
    },
    {
      imgSrc: "https://postfiles.pstatic.net/MjAyNTEyMzBfMjkx/MDAxNzY3MDkwNDA3MjQ2.hy0XAxEfVhRFw8Vaa9-H3esCOyCJGxHZB7NEZAYvQaMg.RkZJ5lLoMoXQ3QOac7J_z0vBsWaXxeMgHaH4SIb3Fkkg.JPEG/KakaoTalk_20251230_120246565.jpg?type=w3840",
      title: "2026 주거 공간 트렌드: 미니멀리즘과 웜톤의 조화",
      date: "2025. 10. 05.",
      comments: 24,
      link: "https://blog.naver.com/guseo109/223601928374"
    }
  ];

  return (
    <div className={`app-container ${isLightMode ? 'light-mode' : ''}`}>
      
      <header className="app-header">
        <Link to="/" className="app-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>AESOP INTERIOR</Link>
        <nav className="app-nav">
          <ul>
            <li><a href="#about">ABOUT</a></li>
            <li><a href="#portfolio">PORTFOLIO</a></li>
            <li><a href="#process">PROCESS</a></li>
          </ul>
        </nav>
        <div className="header-btns">
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {isLightMode ? 'DARK MODE' : 'LIGHT MODE'}
          </button>
          {/* 무료 견적받기 버튼을 AI 함수와 연결 */}
          <button onClick={handleEstimateRequest} className="consult-btn">무료 견적받기</button>
        </div>
      </header>

      {/* AI 견적 가이드 모달 */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#111] border border-[var(--accent)]/30 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8 md:p-12 relative">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[var(--accent)] flex items-center justify-center text-black font-bold">A</div>
                  <div>
                    <h3 className="text-xl font-bold text-white">이솦 프리미엄 AI 가이드</h3>
                    <p className="text-xs text-[var(--accent)]">통합 시공 전문가 김달욱 대표 페르소나</p>
                  </div>
                </div>

                <div className="prose prose-invert max-w-none">
                  {isAiLoading ? (
                    <div className="flex flex-col items-center py-12">
                      <div className="w-12 h-12 border-4 border-[var(--accent)]/20 border-t-[var(--accent)] rounded-full animate-spin mb-4"></div>
                      <p className="text-gray-400">당신만의 특별한 공간을 위한 제안서를 작성 중입니다...</p>
                    </div>
                  ) : (
                    <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-lg">
                      {aiResponse}
                    </div>
                  )}
                </div>

                {!isAiLoading && (
                  <div className="mt-10 pt-8 border-t border-white/10 flex justify-between items-center">
                    <p className="text-xs text-gray-500">※ 본 가이드는 AI가 생성한 전문 조언입니다.</p>
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="bg-[var(--accent)] text-black font-bold py-3 px-8 rounded-full hover:scale-105 transition-transform"
                    >
                      확인하였습니다
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="hero">
        <div className="video-background">
          <video autoPlay loop muted playsInline id="hero-bg-video">
            <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
            브라우저가 비디오 태그를 지원하지 않습니다.
          </video>
        </div>
        <div className="video-overlay"></div>

        <div className="hero-text">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            이커머스의 안목으로 설계하고,<br/>전문가의 손길로 완성합니다.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            외주 하청 없이 대표가 직접 총괄하는 하이엔드 통합 시공 시스템. 데이터 기반의 투명한 예산으로 당신만의 공간을 만듭니다.
          </motion.p>
        </div>
      </section>

      <section id="about" className="about-section">
        <h2 className="section-title">WHY ESOP?</h2>
        <div className="knowhow">
          <div className="knowhow-item">
            <h3>01. 딥 데이터 견적</h3>
            <p>수천 건의 시공 데이터를 바탕으로 자재비, 인건비, 숨은 비용까지 정확하게 예측합니다. 미끼 견적 없이 처음부터 투명한 진짜 예산을 확인하세요.</p>
          </div>
          <div className="knowhow-item">
            <h3>02. 하이엔드 마감</h3>
            <p>보이지 않는 곳의 디테일이 공간의 품격을 결정합니다. 이솦은 타협 없는 시공 기준과 엄격한 감리로 완벽한 마감 퀄리티를 보장합니다.</p>
          </div>
          <div className="knowhow-item">
            <h3>03. 라이프스타일 설계</h3>
            <p>단순히 예쁜 집이 아닌, 당신의 삶이 녹아드는 공간을 만듭니다. 동선, 조도, 수납까지 철저하게 계산된 맞춤형 디자인을 경험하세요.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--bg-main)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl mb-4">WEEKLY BEST</h2>
          <p className="text-[var(--text-sub)] text-lg">이솦 인테리어가 완성한 이주의 베스트 프로젝트</p>
        </div>
        <div className="pl-6 lg:pl-8">
          <Swiper
            spaceBetween={24}
            slidesPerView={1.2}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4.2 },
            }}
            className="w-full"
          >
            {portfolioItems.map((item, index) => (
              <SwiperSlide key={index}>
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)]">
                    <img 
                      src={item.imgSrc} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-[var(--accent)] text-xs font-bold tracking-wider mb-2">{item.category}</p>
                      <h3 className="text-white text-xl font-bold mb-2 line-clamp-1">{item.title}</h3>
                      <p className="text-gray-300 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{item.desc}</p>
                      <div className="mt-4 flex items-center text-[var(--accent)] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                        <span>Read More</span>
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                      </div>
                    </div>
                  </div>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="py-24 bg-[var(--bg-section)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl mb-4">EXPERTISE</h2>
            <p className="text-[var(--text-sub)] text-lg max-w-2xl mx-auto">
              인테리어의 본질을 탐구하고, 더 나은 공간을 위한 이솦의 깊이 있는 인사이트
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertiseItems.map((item, index) => (
              <a key={index} href={item.link} target="_blank" rel="noopener noreferrer" className="group block bg-[var(--card-bg)] rounded-2xl overflow-hidden border border-[var(--card-border)] hover:border-[var(--accent)] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={item.imgSrc} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-xs text-[var(--text-sub)] mb-3">
                    <span>{item.date}</span>
                    <span className="mx-2">•</span>
                    <span>댓글 {item.comments}</span>
                  </div>
                  <h3 className="text-lg font-bold leading-tight mb-3 group-hover:text-[var(--accent)] transition-colors line-clamp-2">{item.title}</h3>
                  <div className="text-[var(--accent)] text-sm font-semibold flex items-center">
                    자세히 보기 <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 bg-[#0a1410] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop" alt="Texture" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              THE ART OF<br/><span className="text-[var(--accent)]">DEEP GREEN</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              자연의 깊이를 담은 이솦만의 시그니처 컬러, 딥 그린.<br/>
              시간이 지나도 질리지 않는 우아함과 안정감을 공간에 부여합니다.<br/>
              빛의 각도에 따라 다르게 표현되는 오묘한 색채의 마법을 경험해보세요.
            </p>
            <a href="#portfolio" className="inline-block border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black font-bold py-3 px-8 rounded-full transition-all duration-300">
              시그니처 포트폴리오 보기
            </a>
          </div>
          <div className="md:w-1/2 w-full">
            <div className="aspect-square rounded-full overflow-hidden border-8 border-[#152a22] shadow-2xl shadow-black/50">
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop" alt="Deep Green Interior" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="portfolio-section">
        <h2 className="section-title" style={{ textAlign: 'center' }}>FEATURED WORK</h2>
        <div className="bento-grid">
          {featuredWorkItems.map((item, index) => (
            <div key={index} className={`bento-item item-${item.type}`}>
              <img src={item.imgSrc} alt={item.alt} referrerPolicy="no-referrer" />
              <div className="bento-overlay">
                <div className="overlay-tags">{item.tags}</div>
                <h3 className="overlay-title">{item.title}</h3>
                <p className="overlay-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-[var(--bg-main)] border-t border-[var(--card-border)]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-block bg-[var(--accent)] text-black font-bold px-4 py-1 rounded-full text-sm mb-6">SPECIAL LECTURE</div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            인테리어, 더 이상 속지 마세요.<br/>
            <span className="text-[var(--accent)]">실패 없는 반셀프 인테리어 클래스</span>
          </h2>
          <p className="text-[var(--text-sub)] text-lg mb-10 max-w-2xl mx-auto">
            업체 선정부터 견적서 보는 법, 감리 포인트까지.<br/>
            10년 차 현장 소장이 직접 알려주는 실전 인테리어 노하우.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-12">
            <div className="bg-[var(--card-bg)] p-6 rounded-2xl border border-[var(--card-border)]">
              <h4 className="text-[var(--accent)] font-bold mb-2">강의 대상</h4>
              <ul className="text-[var(--text-main)] space-y-2">
                <li>• 첫 인테리어를 앞두고 막막하신 분</li>
                <li>• 반셀프 인테리어를 계획 중이신 분</li>
                <li>• 견적서의 숨은 비용을 찾아내고 싶으신 분</li>
              </ul>
            </div>
            <div className="bg-[var(--card-bg)] p-6 rounded-2xl border border-[var(--card-border)]">
              <h4 className="text-[var(--accent)] font-bold mb-2">강의 정보</h4>
              <ul className="text-[var(--text-main)] space-y-2">
                <li>• 강사 : 이솦 인테리어 김달욱 대표</li>
                <li>• 소요 시간 : 120분 (Q&A 포함)</li>
                <li>• 장소 : 울산 이솦 인테리어 쇼룸</li>
              </ul>
            </div>
          </div>

          <a href="https://blog.naver.com/guseo109/223787584662" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-black hover:bg-gray-200 font-extrabold text-lg py-4 px-12 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:-translate-y-1">
            클래스 커리큘럼 확인 및 신청하기
          </a>
        </div>
      </section>

      <footer className="app-footer">
        <Link to="/" className="footer-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ textDecoration: 'none', color: 'inherit' }}>AESOP INTERIOR</Link>
        <div className="footer-info">
          상호 : 울산 이솝디자인_인테리어 | 대표 : 김달욱 | 사업자등록번호 : 747-63-00521<br />
          울산 동구 등대5길 34 1층 | T. 010.2562.7168 | E. guseo109@naver.com
        </div>
        <div className="footer-links">
          <a href="https://blog.naver.com/guseo109" target="_blank" rel="noopener noreferrer">NAVER BLOG</a>
          <a href="#">INSTAGRAM</a>
          <a href="#">KAKAOTALK</a>
        </div>
      </footer>
    </div>
  );
}
