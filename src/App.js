import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="naver-main">
      
      <div className="naver-header">
        
        <h1 className="naver-header__contents">
          <div className="naver-header__contents__news">
            <a className="to-home">
              N
            </a>
            뉴스
          </div>
          <div className="naver-header__contents__other">
            <a> / 엔터</a>
          </div>
          <div className="naver-header__contents__other">
            <a> / 스포츠</a>
          </div>
          <div className="naver-header__contents__other">
            <a> / 날씨</a>
          </div>
          <div className="naver-header__contents__other">
            <a> / 프리미엄</a>
          </div>
          <div className="login-bt">
            <button type="button">
              로그인
            </button>
          </div>
          <div className="service-bt">
            <button type="button"></button>
          </div>
          <div className="search-bt">
            <button type="button"></button>
          </div>
        </h1>

        <div className="naver-header__categories">
          <div className="categories-component"><a>언론사별</a></div>
          <div className="categories-component"><a>정치</a></div>
          <div className="categories-component"><a>경제</a></div>
          <div className="categories-component"><a>사회</a></div>
          <div className="categories-component"><a>생활/문화</a></div>
          <div className="categories-component"><a>IT/과학</a></div>
          <div className="categories-component"><a>세계</a></div>
          <div className="categories-component"><a>랭킹</a></div>
          <div className="categories-component"><a>신문보기</a></div>
          <div className="categories-component"><a>오피니언</a></div>
          <div className="categories-component"><a>TV</a></div>
          <div className="categories-component"><a>팩트체크</a></div>
          <div className="categories-component"><a>알고리즘 안내</a></div>
          <div className="categories-component"><a>정정보도 모음</a></div>
        </div>
      
      </div>

      <div className="naver-container">
        
        <div className="container-second__contents">
          <span className="news-date"><span className="news-date__data">8.10(일)</span></span>
          <div className="naver-container__contents__list">
            <span className="naver-container__contents__comp"><a>전체 언론사 /</a></span>
            <span className="naver-container__contents__comp"><a>뉴스스탠드 /</a></span>
            <span className="naver-container__contents__comp"><a>라이브러리</a></span>
          </div>
        </div>
        <hr className="area-divide"></hr>

      <div className="naver-container__main">
        <div className="naver-container__main__news">

          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__first">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__first">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__first" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__first">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__first">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__first">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__first">abcdefghijk</span></span>
            </div>
          </div>

          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__second">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__second">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__second" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__second">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__second">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__second">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__second">abcdefghijk</span></span>
            </div>
          </div>

          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__third">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__thrid">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__thrid" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__third">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__third">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__third">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__third">abcdefghijk</span></span>
            </div>
          </div>

          <div className="naver-container__main__sideBar">
            <div className="sideBar-header">
              <span className="another-news">다른 언론사 보기</span>
              <span className="re-bt"><button type="button">@</button></span>
            </div>
            <div className="sideBar-container">
              <ul className="sideBar-list">
                <li className="another-brand"><a>머니투데이</a></li>
                <li className="another-brand"><a>한국경제TV</a></li>
                <li className="another-brand"><a>부산일보</a></li>
                <li className="another-brand"><a>코리아중앙데일리</a></li>
                <li className="another-brand"><a>이코노미스트</a></li>
                <li className="another-brand"><a>주간경향</a></li>
                <li className="another-brand"><a>디지털타임스</a></li>
                <li className="another-brand"><a>대전일보</a></li>
              </ul>
              <hr sideBar-divide></hr>
              <span className="sub-set"><a>구독 설정 -</a></span>
            </div>
          </div>
          
          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__fourth">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__fourth">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__fourth" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__fourth">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__fourth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__fourth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__fourth">abcdefghijk</span></span>
            </div>
          </div>

          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__fifth">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__fifth">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__fifth" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__fifth">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__fifth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__fifth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__fifth">abcdefghijk</span></span>
            </div>
          </div>          

          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__sixth">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__sixth">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__sixth" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__sixth">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__sixth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__sixth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__sixth">abcdefghijk</span></span>
            </div>
          </div>

          <div className="second-sideBar">
            <div className="second-sideBar__header">
              <span className="reco-channel">다른 언론사 보기</span>
              <span className="re-bt"><button type="button">@</button></span>
            </div>
            <div className="second-sideBar__container">
              <ul className="channel-list">
                <li className="another-channel">다시. 학교공부</li>
                <li className="another-channel">급등주 준석TV</li>
                <li className="another-channel">주독 투자 인사이트</li>
              </ul>
            </div>
          </div>        

          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__seventh">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__seventh">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__seventh" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__seventh">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__seventh">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__seventh">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__seventh">abcdefghijk</span></span>
            </div>
          </div>
        
          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__eighth">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__eighth">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__eighth" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__eighth">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__eighth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__eighth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__eighth">abcdefghijk</span></span>
            </div>
          </div>
        
          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__ninth">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__ninth">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__ninth" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__ninth">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__ninth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__ninth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__ninth">abcdefghijk</span></span>
            </div>
          </div>
        
          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__tenth">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__tenth">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__tenth" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__tenth">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__tenth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__tenth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__tenth">abcdefghijk</span></span>
            </div>
          </div>
        
          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__eleventh">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__eleventh">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__eleventh" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__eleventh">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__eleventh">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__eleventh">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__eleventh">abcdefghijk</span></span>
            </div>
          </div>
        
          <div className="news-brand__area">
            <div className="news-brand__area__header">
              <span className="news-brand__name"><span className="news-brand__name__twelfth">news-brand</span></span>
              <span className="news-brand__date"><span className="news-brand__date__twelfth">xx월 xx일 xx:xx </span></span>
              <span className="news-brand__sub"><button type="button">+구독</button></span>              
            </div>
            <div className="news-brand__area__headerMain">
              <span className="news-screen"><img className="news-screen__twelfth" src="news-screen.png"/></span>
              <span className="news-title"><span className="news-title__twelfth">[속보] 가나다라<br/>바사아자차카타</span></span>
            </div>
            <div className="news-brand__area__container">
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__twelfth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__twelfth">abcdefghijk</span></span>
              <hr></hr>
              <span className="news-title__other"><span className="news-title__other__twelfth">abcdefghijk</span></span>
            </div>
          </div>
        
        </div>
      
      <hr className="footer-divide"></hr>

      <div className="naver-footer">
          <div className="naver-footer__contents">
            <div className="naver-footer__contents">
              <a>로그인</a>
            </div>
            <div className="naver-footer__contents">
              <a> / 전체서비스</a>
            </div>
            <div className="naver-footer__contents">
              <a> / 서비스안내</a>
            </div>
            <div className="naver-footer__contents">
              <a> / 오류신고</a>
            </div>
            <div className="naver-footer__contents">
              <a> / 고객센터</a>
            </div>
            <div className="naver-footer__contents__lee">
              <span> / 청소년 보호 책임자: 이정규</span>
            </div>
          </div>
        <p className="copyright-txt">
          각 언론사가 직접 콘텐츠를 편집합니다 <br/>
          이 콘텐츠의 저작권은 저작권자 또는 제공처에 있으며, 이를 무단 이용하는 경우 저작권법 등에 따라 법적 책임을 질 수 있습니다.
        </p>
        <img src="naver-txt.png" className="naver-txt"/>
      </div>

    </div>

    
  </div>
    
</div>
  );
}

export default App;
