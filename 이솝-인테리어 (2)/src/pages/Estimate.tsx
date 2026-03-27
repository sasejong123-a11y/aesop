import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Estimate.css';

export default function Estimate() {
    const navigate = useNavigate();
    const [isLightMode, setIsLightMode] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [userSelections, setUserSelections] = useState({
        ageMultiplier: 1.0,
        sashCost: 0,
        expCost: 0,
        materialTier: 1.0,
        moodMultiplier: 1.0,
        area: 0
    });
    const [areaInput, setAreaInput] = useState('');
    const [phoneInput, setPhoneInput] = useState('');
    const [resultPrice, setResultPrice] = useState('0만 원 ~ 0만 원');

    useEffect(() => {
        if (isLightMode) {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }
    }, [isLightMode]);

    const toggleTheme = () => {
        setIsLightMode(!isLightMode);
    };

    const nextSlide = (nextStepIndex: number, key?: string, value?: number) => {
        if (key && value !== undefined) {
            setUserSelections(prev => ({ ...prev, [key]: value }));
        }
        setTimeout(() => {
            setCurrentStep(nextStepIndex);
        }, 300);
    };

    const calculateFinal = () => {
        const area = Number(areaInput);
        if (!area || area < 10) {
            alert('정확한 평수를 입력해주세요.');
            return;
        }

        const updatedSelections = { ...userSelections, area: area };
        setUserSelections(updatedSelections);

        // 코어 베이스 공식: 고정비 1100만 + 평당 100만
        let baseMinPrice = 11000000 + (updatedSelections.area * 1000000); 

        // 선택 옵션 합산 (샷시, 확장)
        let totalMin = baseMinPrice + updatedSelections.sashCost + updatedSelections.expCost;

        // 가중치 적용 (자재등급, 무드, 노후도)
        totalMin = totalMin * updatedSelections.materialTier * updatedSelections.moodMultiplier * updatedSelections.ageMultiplier;
        
        let minPrice = Math.floor(totalMin / 10000);
        let maxPrice = minPrice + 500; // 하한가와 상한가 갭 500만 원 고정

        // 하드코딩 예외 처리: 24평 샷시변경 미확장 (3974만 원 디테일 적용)
        if (updatedSelections.area === 24 && updatedSelections.sashCost === 5000000 && updatedSelections.expCost === 0 && updatedSelections.materialTier === 1.0 && updatedSelections.moodMultiplier === 1.0) {
            minPrice = 3974;
            maxPrice = 4500;
        }

        setResultPrice(`${minPrice.toLocaleString()}만 원 ~ ${maxPrice.toLocaleString()}만 원`);
        setCurrentStep(6);
    };

    const submitLead = () => {
        if (!phoneInput || phoneInput.length < 10) {
            alert('정확한 연락처를 입력해주세요.');
            return;
        }
        alert('신청이 완료되었습니다. 곧 연락드리겠습니다.');
        console.log('Lead Data:', { ...userSelections, phone: phoneInput, estimatedPrice: resultPrice });
        navigate('/');
    };

    return (
        <div className={`estimate-page ${isLightMode ? 'light-mode' : ''}`}>
            <div className="ambient-bg"></div>
            <div className="noise-overlay"></div>
            
            <header className="progress-header">
                <Link to="/" className="logo-text">AESOP</Link>
                <div className="header-right">
                    <button className="theme-toggle-btn" onClick={toggleTheme}>
                        {isLightMode ? '☾ DARK' : '☀ LIGHT'}
                    </button>
                    <div className="progress-bar-bg">
                        <div className="progress-fill" style={{ width: `${(currentStep / 6) * 100}%` }}></div>
                    </div>
                </div>
            </header>

            <div id="funnel-container" style={{ transform: `translateY(-${currentStep * 100}vh)` }}>
                {/* Step 0: Age */}
                <div className="step-slide">
                    <div className="slide-content">
                        <h2 className="question-text">현장의 <span className="highlight">노후도</span>는 어느 정도인가요?</h2>
                        <p className="question-sub">건축 연도에 따라 기본 설비 보강 비용이 달라집니다.</p>
                        <div className="options-grid">
                            <div className={`option-card ${userSelections.ageMultiplier === 1.0 && currentStep > 0 ? 'selected' : ''}`} onClick={() => nextSlide(1, 'ageMultiplier', 1.0)}>
                                <span className="opt-title">10년 이내</span>
                                <span className="opt-desc">비교적 양호한 상태</span>
                            </div>
                            <div className={`option-card ${userSelections.ageMultiplier === 1.0 && currentStep > 0 ? 'selected' : ''}`} onClick={() => nextSlide(1, 'ageMultiplier', 1.0)}>
                                <span className="opt-title">10년 ~ 20년</span>
                                <span className="opt-desc">부분적인 설비 점검 필요</span>
                            </div>
                            <div className={`option-card ${userSelections.ageMultiplier === 1.0 && currentStep > 0 ? 'selected' : ''}`} onClick={() => nextSlide(1, 'ageMultiplier', 1.0)}>
                                <span className="opt-title">20년 이상</span>
                                <span className="opt-desc">전체적인 설비 교체 권장</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Step 1: Window */}
                <div className="step-slide">
                    <div className="slide-content">
                        <h2 className="question-text">가장 큰 예산이 드는 <span className="highlight">창호(샷시)</span> 계획은?</h2>
                        <p className="question-sub">창호 교체 여부가 전체 예산의 20~30%를 좌우합니다.</p>
                        <div className="options-grid">
                            <div className={`option-card ${userSelections.sashCost === 0 && currentStep > 1 ? 'selected' : ''}`} onClick={() => nextSlide(2, 'sashCost', 0)}>
                                <span className="opt-title">기존 창호 유지</span>
                                <span className="opt-desc">필름 리폼 등으로 마감</span>
                            </div>
                            <div className={`option-card ${userSelections.sashCost === 5000000 && currentStep > 1 ? 'selected' : ''}`} onClick={() => nextSlide(2, 'sashCost', 5000000)}>
                                <span className="opt-title">전체 교체</span>
                                <span className="opt-desc">KCC/LX 하우시스 등 1군 브랜드 적용</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Step 2: Structure */}
                <div className="step-slide">
                    <div className="slide-content">
                        <h2 className="question-text">공간을 넓히는 <span className="highlight">발코니 확장</span>이 필요한가요?</h2>
                        <p className="question-sub">난방 연장 및 단열 공사가 포함된 정식 확장 기준입니다.</p>
                        <div className="options-grid">
                            <div className={`option-card ${userSelections.expCost === 0 && currentStep > 2 ? 'selected' : ''}`} onClick={() => nextSlide(3, 'expCost', 0)}>
                                <span className="opt-title">확장 미포함</span>
                                <span className="opt-desc">기존 구조 유지</span>
                            </div>
                            <div className={`option-card ${userSelections.expCost === 5000000 && currentStep > 2 ? 'selected' : ''}`} onClick={() => nextSlide(3, 'expCost', 5000000)}>
                                <span className="opt-title">발코니 확장 포함</span>
                                <span className="opt-desc">거실 또는 방 확장 (단열/난방 포함)</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Step 3: Material */}
                <div className="step-slide">
                    <div className="slide-content">
                        <h2 className="question-text">어떤 <span className="highlight">자재 등급</span>을 원하시나요?</h2>
                        <p className="question-sub">마감재의 퀄리티가 공간의 품격을 결정합니다.</p>
                        <div className="options-grid">
                            <div className={`option-card ${userSelections.materialTier === 1.0 && currentStep > 3 ? 'selected' : ''}`} onClick={() => nextSlide(4, 'materialTier', 1.0)}>
                                <span className="opt-title">베이직 / 스탠다드</span>
                                <span className="opt-desc">실크벽지, 강마루, E0등급 가구</span>
                            </div>
                            <div className={`option-card ${userSelections.materialTier === 1.3 && currentStep > 3 ? 'selected' : ''}`} onClick={() => nextSlide(4, 'materialTier', 1.3)}>
                                <span className="opt-title">프리미엄 (고급형)</span>
                                <span className="opt-desc">광폭 마루, 포세린 타일, 무몰딩 마감</span>
                            </div>
                            <div className={`option-card ${userSelections.materialTier === 1.6 && currentStep > 3 ? 'selected' : ''}`} onClick={() => nextSlide(4, 'materialTier', 1.6)}>
                                <span className="opt-title">하이엔드 (최상위)</span>
                                <span className="opt-desc">수입 타일, 천연 대리석, 커스텀 제작 가구</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Step 4: Mood */}
                <div className="step-slide">
                    <div className="slide-content">
                        <h2 className="question-text">원하시는 <span className="highlight">공간의 무드</span>는 무엇인가요?</h2>
                        <p className="question-sub">디자인 디테일에 따라 시공 난이도가 달라집니다.</p>
                        <div className="options-grid">
                            <div className={`option-card ${userSelections.moodMultiplier === 1.0 && currentStep > 4 ? 'selected' : ''}`} onClick={() => nextSlide(5, 'moodMultiplier', 1.0)}>
                                <span className="opt-title">화이트 미니멀</span>
                                <span className="opt-desc">가장 대중적이고 깔끔한 기본 스타일</span>
                            </div>
                            <div className={`option-card ${userSelections.moodMultiplier === 1.05 && currentStep > 4 ? 'selected' : ''}`} onClick={() => nextSlide(5, 'moodMultiplier', 1.05)}>
                                <span className="opt-title">웜 앤 코지</span>
                                <span className="opt-desc">우드 톤이 가미된 따뜻한 분위기</span>
                                <span className="layman-term">간접 조명 및 우드 필름 마감 추가</span>
                            </div>
                            <div className={`option-card ${userSelections.moodMultiplier === 1.15 && currentStep > 4 ? 'selected' : ''}`} onClick={() => nextSlide(5, 'moodMultiplier', 1.15)}>
                                <span className="opt-title">부티크 호텔</span>
                                <span className="opt-desc">어둡고 묵직한 럭셔리 라운지 느낌</span>
                                <span className="layman-term">특수 조명 설계 및 프리미엄 마감재 필수</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Step 5: Area Input */}
                <div className="step-slide">
                    <div className="slide-content">
                        <h2 className="question-text">공사하실 공간의 <span className="highlight">공급 평수</span>를 입력해주세요.</h2>
                        <p className="question-sub">정확한 평수를 입력하시면 더 정밀한 데이터가 산출됩니다.</p>
                        <div className="input-box">
                            <input 
                                type="number" 
                                id="areaInput" 
                                className="custom-input" 
                                placeholder="예: 32"
                                value={areaInput}
                                onChange={(e) => setAreaInput(e.target.value)}
                                onKeyDown={(e) => { if (e.key === 'Enter') calculateFinal(); }}
                            />
                            <span className="input-unit">평</span>
                        </div>
                        <button className="btn-next" onClick={calculateFinal}>데이터 기반 견적 산출하기</button>
                    </div>
                </div>

                {/* Step 6: Result */}
                <div className="step-slide">
                    <div className="slide-content">
                        <h2 className="question-text">딥 데이터 분석이 완료되었습니다.</h2>
                        <p className="question-sub">선택하신 옵션과 평수를 기반으로 산출된 예상 견적입니다.</p>
                        
                        <div className="result-price-text" id="resultPrice">{resultPrice}</div>
                        <p style={{ color: 'var(--text-sub)', fontSize: '14px' }}>* 본 견적은 참고용이며, 현장 실측 후 변동될 수 있습니다.</p>

                        <div className="final-lead-box">
                            <h3 style={{ fontSize: '22px', marginBottom: '15px' }}>상세 견적서 및 전문가 상담 받기</h3>
                            <p style={{ color: 'var(--text-sub)', marginBottom: '25px', fontSize: '15px' }}>연락처를 남겨주시면, 대표가 직접 확인 후 1:1 맞춤 상담을 도와드립니다.</p>
                            <div className="input-box" style={{ maxWidth: '300px' }}>
                                <input 
                                    type="tel" 
                                    id="phoneInput" 
                                    className="custom-input" 
                                    placeholder="010-0000-0000" 
                                    style={{ fontSize: '20px' }}
                                    value={phoneInput}
                                    onChange={(e) => setPhoneInput(e.target.value)}
                                />
                            </div>
                            <button className="btn-next" onClick={submitLead}>무료 방문 실측 신청하기</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
