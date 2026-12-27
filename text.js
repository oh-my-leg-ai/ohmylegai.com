export const EN = {
  title: 'Oh My Leg AI - Agentic workflows built around your company',
  skip:'Skip to content', n1:'What we do', n2:'How we build', n3:'Contact', soundOff:'Turn sound on', soundOn:'Turn sound off',
  lead:'<b class="big">We build agentic workflows around the way your company works.</b> Quotes, month-end closing, onboarding: AI agents carry work that crosses departments, one step after another. People make the decisions.',
  nameLabel:'Type your company name and we carve it into the stamp', namePh:'Company name', nameGo:'See it work', hint:'Click anywhere to leave a stamp',
  w1:'Work that crosses departments, carried through to the end', w2:'The agent reads the email, finds the files and drafts the paperwork. At an important decision it stops and waits for a person. Pick a job and hand it over.',
  approve:'Approved', stampBtn:'Stamp it',
  h1:'Every company works in its own order', h2:'Even a simple quote depends on whose files you check and who decides. So we do not hand you a finished product as it is. We study the order of your work, then build.',
  s1h:'We watch the work', s1p:'We follow the people who do the job, step by step. This is where we find the exceptions no manual mentions.',
  s2h:'We mark where to go and where to stop', s2p:'We agree on what the agent may see and do, and on the points where a person checks and decides.',
  s3h:'We connect the tools you use', s3p:'Agents plug into your current email, documents and internal systems. We start by running one small job.',
  s4h:'We review results and adjust', s4p:'We find and fix mistakes together with your team. When your work changes, the workflow changes too.',
  c0:'Also from Oh My Leg AI', c1:'Play a movie and your other screens go dark', c2:'<strong>CineDim</strong> is a small app for movie nights. Play a video full screen and it covers your other monitors in black, then brings them back when you finish.',
  play:'Play the movie', stop:'Stop the movie',
  c3:'Windows and Mac versions are on the way. Dimming by hand is free. Automatic dimming is free for 14 days, then a one-time $1.99.',
  c4:'CineDim does not collect personal information. <a href="/cinedim/privacy/">Privacy policy</a>',
  k1:'Which job goes first?', k2:'Your picks go into the email. Each one also adds a pair of legs.', k3:'Write to us and we will start by asking how you work today.', a1:'Menu', a2:'Jobs to hand over', a3:'Cutaway of an office building. The agent moves from room to room and works', a4:'Pick the jobs to hand over', bad:'Please use Korean, English letters or numbers.', mail:'Write an email with this list', copy:'Copy address', copied:'Copied', priv:'CineDim privacy policy',
};
export const KO = { title:'뇌다리AI - 회사에 맞춘 에이전틱 워크플로', soundOn:'소리 끄기', stop:'영화 끄기', copied:'복사했습니다', bad:'한글, 영문, 숫자로 적어 주세요.' };

export const T = {
  ko: {
    h1: ['AI에 다리를 답니다'], h1m: ['AI에', '다리를', '답니다'], aria: 'AI에 다리를 답니다', def: '뇌다리에이아이',
    rooms: { mail:'메일함', sales:'영업', finance:'재무', hr:'인사', files:'자료실', system:'사내 시스템', boss:'결재', ship:'발송', meet:'회의실', tea:'탕비실' },
    jobs: [
      { t:'견적 문의에 답하기', doc:['견적서', [['품목','3개'],['합계','1,284,000원'],['단가 근거','이번 달 단가표']]], steps:[['mail','문의 메일에서 품목과 수량을 뽑았습니다.'],['files','단가표에서 맞는 단가를 찾았습니다.'],['sales','견적서 초안을 썼습니다.'],['boss','도장을 받았습니다.'],['ship','고객에게 견적서를 보냈습니다.']] },
      { t:'월말 마감하기', doc:['마감 보고서', [['전표','이번 달 전체'],['안 맞는 2건','이중 입력, 취소 제안'],['빠진 증빙','모두 첨부']]], steps:[['system','이번 달 전표를 모두 불러왔습니다.'],['finance','통장 내역과 맞춰 안 맞는 2건을 찾았습니다.'],['files','빠진 증빙을 찾아 붙였습니다.'],['boss','도장을 받았습니다.'],['meet','회의 자료로 올려 두었습니다.']] },
      { t:'새 직원 맞이하기', doc:['권한 신청서', [['계정','메일, 메신저'],['권한','소속 부서만'],['시작','입사 첫날']]], steps:[['hr','입사일과 부서를 확인했습니다.'],['system','계정과 권한 신청서를 만들었습니다.'],['meet','첫 주 일정을 잡았습니다.'],['boss','도장을 받았습니다.'],['mail','환영 메일과 안내문을 보냈습니다.']] },
    ],
    done: '방 다섯 곳을 다녀왔습니다. 사람은 도장을 한 번 찍었습니다.', wait: '서류를 들고 도장을 기다립니다.',
    tasks: ['견적서 쓰기','메일 분류와 답장','주문 입력','재고 확인','월말 마감','회의록 정리','계약서 검토','고객 문의 응대','보고서 쓰기','입사 준비'],
    subj: n => `${n ? n + ' - ' : ''}에이전틱 워크플로 문의`,
    body: (n, l) => `안녕하세요.\n\n회사: ${n}\n맡기고 싶은 일:\n${l.map(x => '- ' + x).join('\n') || '- '}\n\n지금 일하는 방식과 불편한 점:\n\n\n연락받을 분과 연락처:\n`,
  },
  en: {
    h1: ['WE GIVE AI LEGS'], h1m: ['WE GIVE', 'AI LEGS'], aria: 'We give AI legs', def: '뇌다리에이아이',
    rooms: { mail:'Inbox', sales:'Sales', finance:'Finance', hr:'People', files:'Files', system:'Systems', boss:'Approval', ship:'Dispatch', meet:'Meeting room', tea:'Pantry' },
    jobs: [
      { t:'Answer a quote request', doc:['Quote', [['Items','3'],['Total','$1,284'],['Prices from','This month\'s list']]], steps:[['mail','Pulled items and quantities from the email.'],['files','Found the right prices in the price list.'],['sales','Drafted the quote.'],['boss','Got the stamp.'],['ship','Sent the quote to the customer.']] },
      { t:'Close the month', doc:['Closing report', [['Entries','Whole month'],['2 mismatches','Entered twice, cancel?'],['Receipts','All attached']]], steps:[['system','Loaded every entry for the month.'],['finance','Matched the bank records and found 2 mismatches.'],['files','Found and attached the missing receipts.'],['boss','Got the stamp.'],['meet','Filed the report for the meeting.']] },
      { t:'Welcome a new hire', doc:['Access request', [['Accounts','Email, chat'],['Access','Own team only'],['Starts','Day one']]], steps:[['hr','Checked the start date and team.'],['system','Prepared accounts and an access request.'],['meet','Booked the first week.'],['boss','Got the stamp.'],['mail','Sent the welcome email and guide.']] },
    ],
    done: 'Five rooms visited. One stamp from a person.', wait: 'Waiting for your stamp.',
    tasks: ['Writing quotes','Sorting and answering email','Order entry','Stock checks','Month-end closing','Meeting notes','Contract review','Customer questions','Reports','Onboarding'],
    subj: n => `${n ? n + ' - ' : ''}Agentic workflow inquiry`,
    body: (n, l) => `Hello,\n\nCompany: ${n}\nJobs we want to hand over:\n${l.map(x => '- ' + x).join('\n') || '- '}\n\nHow we work today, and what gets in the way:\n\n\nContact person:\n`,
  },
};
