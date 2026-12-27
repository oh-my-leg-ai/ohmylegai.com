export const EN = {
  title: 'Oh My Leg AI - Agentic workflows built around your company',
  skip:'Skip to content', n1:'What we do', n2:'How we build', n3:'Contact', n4:'Apps', soundOff:'Turn sound on', soundOn:'Turn sound off',
  lead:'<b class="big">We build agentic workflows that fit the way your company works.</b> Quote replies, month-end closing, onboarding: AI agents take on work that crosses departments. Each agent gets its own permissions and works accurately within the scope you set. Your team gets far more done, and what used to be impossible becomes real.',
  nameLabel:'Type your company name and we carve it into the stamp', namePh:'Company name', nameGo:'See it work', hint:'Click anywhere to leave a stamp',
  w1:'Work that crosses departments, carried through to the end', w2:'The agent reads the email, finds the files and drafts the paperwork. At an important decision it stops and waits for a person. Pick a job and hand it over.',
  approve:'Approved', stampBtn:'Stamp it',
  h1:'Every company works in its own order', h2:'Even a simple quote depends on whose files you check and who decides. So we do not hand you a finished product as it is. We study the order of your work, then build.',
  s1h:'We watch the work', s1p:'We follow the people who do the job, step by step. This is where we find the exceptions no manual mentions.',
  s2h:'We mark where to go and where to stop', s2p:'We agree on what the agent may see and do, and on the points where a person checks and decides.',
  s3h:'We connect the tools you use', s3p:'Agents plug into your current email, documents and internal systems. We start by running one small job.',
  s4h:'We review results and adjust', s4p:'We find and fix mistakes together with your team. When your work changes, the workflow changes too.',
  k1:'Which job goes first?', k2:'Get a free consultation on where to start.', k3:'Write to us. We will start by assessing how you work today, then design the agentic workflow that fits best.', a1:'Menu', a2:'Jobs to hand over', a3:'Cutaway of an office building. The agent moves from room to room and works', a4:'Pick the jobs to hand over', bad:'Please use Korean, English letters or numbers.', mail:'Write an email with this list', copy:'Copy address', copied:'Copied',
};
export const KO = { title:'뇌다리에이아이 - 회사에 맞춘 에이전틱 워크플로', soundOn:'소리 끄기', copied:'복사했습니다', bad:'한글·영문·숫자만 입력할 수 있습니다.' };

export const T = {
  ko: {
    h1: ['AI에 다리를', '달아드립니다'], h1m: ['AI에', '다리를', '달아드립니다'], aria: 'AI에 다리를 달아드립니다', def: '뇌다리에이아이',
    floors: [['3층','경영'],['2층','부서'],['1층','지원'],['5층'],['4층'],['3층'],['2층'],['1층']],
    rooms: { mail:'접수처', sales:'영업팀', finance:'재무팀', hr:'인사팀', files:'자료실', system:'전산실', boss:'대표실', ship:'발송실', meet:'회의실', tea:'탕비실' },
    jobs: [
      { t:'견적 문의에 답하기', doc:['견적서', [['품목','3개'],['합계','1,284,000원'],['단가 기준','이번 달 단가표']]], steps:[['mail','문의 메일에서 품목과 수량을 추출했습니다.'],['sales','단가표를 확인해 견적서를 작성했습니다.'],['boss','결재를 받았습니다.'],['ship','고객에게 견적서를 보냈습니다.']] },
      { t:'월말 마감하기', doc:['마감 보고서', [['전표','이번 달 전체'],['불일치 2건','중복 입력, 취소 제안'],['빠진 증빙','모두 첨부']]], steps:[['system','이번 달 전표를 모두 불러왔습니다.'],['sales','매출 내역과 세금계산서를 맞춰 봤습니다.'],['finance','통장 내역과 대조해 차이가 나는 2건을 찾았습니다.'],['files','빠진 증빙을 찾아 첨부했습니다.'],['finance','마감 보고서를 작성했습니다.'],['boss','결재를 받았습니다.'],['meet','보고서를 회의 자료로 올렸습니다.']] },
      { t:'신규 직원 입사 준비', doc:['권한 신청서', [['계정','메일, 메신저'],['권한','소속 부서만'],['시작','입사 첫날']]], steps:[['hr','입사일과 부서를 확인하고 권한 신청서를 썼습니다.'],['boss','결재를 받았습니다.'],['system','승인된 계정과 권한을 만들었습니다.'],['meet','첫 주 교육에 쓸 회의실을 예약했습니다.'],['hr','환영 메일과 안내문을 보냈습니다.']] },
    ],
    done: '여러 팀/부서에서 업무를 마쳤습니다. 꼭 필요할 때 여러분이 검토하고, 도장을 한 번 찍어주세요.', wait: '서류를 들고 결재를 기다립니다.',
    tasks: ['견적서 작성','메일 분류와 답장','주문 입력','재고 확인','월말 마감','회의록 정리','계약서 검토','고객 문의 응대','보고서 작성','입사 준비'],
    subj: n => `${n ? n + ' - ' : ''}에이전틱 워크플로 문의`,
    body: (n, l) => `안녕하세요.\n\n회사: ${n}\n맡기고 싶은 일:\n${l.map(x => '- ' + x).join('\n') || '- '}\n\n지금 일하는 방식과 불편한 점:\n\n\n담당자 이름과 연락처:\n`,
  },
  en: {
    h1: ['WE GIVE AI LEGS'], h1m: ['WE GIVE', 'AI LEGS'], aria: 'We give AI legs', def: '뇌다리에이아이',
    floors: [['3F','Decide'],['2F','Teams'],['1F','In & out'],['5F'],['4F'],['3F'],['2F'],['1F']],
    rooms: { mail:'Front desk', sales:'Sales', finance:'Finance', hr:'HR', files:'Records', system:'Server room', boss:'CEO office', ship:'Dispatch', meet:'Meeting room', tea:'Pantry' },
    jobs: [
      { t:'Answer a quote request', doc:['Quote', [['Items','3'],['Total','$1,284'],['Prices from','This month\'s list']]], steps:[['mail','Pulled items and quantities from the email.'],['sales','Checked the price list and wrote the quote.'],['boss','Got the stamp.'],['ship','Sent the quote to the customer.']] },
      { t:'Close the month', doc:['Closing report', [['Entries','Whole month'],['2 mismatches','Entered twice, cancel?'],['Receipts','All attached']]], steps:[['system','Loaded every entry for the month.'],['sales','Matched sales against tax invoices.'],['finance','Checked the bank records and found 2 mismatches.'],['files','Found and attached the missing receipts.'],['finance','Wrote the closing report.'],['boss','Got the stamp.'],['meet','Filed the report for the meeting.']] },
      { t:'Welcome a new hire', doc:['Access request', [['Accounts','Email, chat'],['Access','Own team only'],['Starts','Day one']]], steps:[['hr','Checked the start date and team, then wrote the access request.'],['boss','Got the stamp.'],['system','Created the approved accounts and access.'],['meet','Booked a room for first-week training.'],['hr','Sent the welcome email and guide.']] },
    ],
    done: 'Done, across several teams. When it matters, you review the work and stamp it once.', wait: 'Waiting for your stamp.',
    tasks: ['Writing quotes','Sorting and answering email','Order entry','Stock checks','Month-end closing','Meeting notes','Contract review','Customer questions','Reports','Onboarding'],
    subj: n => `${n ? n + ' - ' : ''}Agentic workflow inquiry`,
    body: (n, l) => `Hello,\n\nCompany: ${n}\nJobs we want to hand over:\n${l.map(x => '- ' + x).join('\n') || '- '}\n\nHow we work today, and what gets in the way:\n\n\nContact person:\n`,
  },
};
