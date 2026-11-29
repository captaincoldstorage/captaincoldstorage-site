const FILES = [
{
 n:"01", slug:"sandwich", title:"The Sandwich", tag:"MEV · DEFI",
 headline:"Robbed Without a Hack: How Bots Quietly Eat Your Swaps",
 dek:"You never gave anyone your keys. Your wallet was never touched. And still, a bot walked away with part of your trade. Welcome to the sandwich attack.",
 date:"Nov 10, 2026", read:6, img:"01", ig:"https://www.instagram.com/reel/DfkwXFuv4a3/",
 body:`
<p class="lead">A regular at the HODL Bar wanted to buy a new token on a decentralized exchange. He clicked swap, confirmed the transaction, and got less than he expected. Around fifty dollars less. No password was stolen. No fake website was involved. A bot simply saw his trade coming and stood in front of it.</p>
<p>This is called a <b>sandwich attack</b>, and it is one of the most common ways regular users lose money in DeFi without ever realizing it happened.</p>
<h3>The public waiting room</h3>
<p>When you send a swap on a blockchain like Ethereum, it is not confirmed instantly. First, it waits in a public area called the <b>mempool</b>, together with thousands of other pending transactions. Anyone can read what is in there: which token you are buying, how much you are spending, and how much price movement you said you will accept.</p>
<p>That last part is the key. It is called your <b>slippage tolerance</b>. If you set 5%, you are telling the network: "I accept paying up to 5% more than the current price." Bots read that as an invitation.</p>
<h3>How the sandwich is made</h3>
<p>Specialized programs, known as <b>MEV bots</b> (MEV means "maximal extractable value"), scan every pending swap and calculate how much they can squeeze out of it. When they find a juicy one, they build a sandwich in three steps:</p>
<ol>
<li><b>The front slice.</b> The bot buys the same token right before you, paying a higher fee so its transaction is processed first. This pushes the price up.</li>
<li><b>The filling: you.</b> Your swap goes through at the worse price, still inside your slippage limit, so nothing looks wrong.</li>
<li><b>The back slice.</b> The bot immediately sells right after you, at the higher price your own purchase helped create.</li>
</ol>
<p>All of this can happen inside a single block, in about 12 seconds. The difference between the bot's buy and its sell, minus fees, is its profit. That profit came from you.</p>
<blockquote class="pull">"Bots can only sandwich what they can see."</blockquote>
<h3>Why it keeps happening</h3>
<p>Sandwich attacks are not technically a hack. The bot follows the rules of the network. It just uses information that is public and pays to cut the line. That is why many users never notice: the swap succeeds, the wallet looks normal, and the loss is hidden inside a slightly worse price.</p>
<p>The damage is bigger on small, illiquid tokens, on large trades, and whenever slippage is set high. Meme coins with thin liquidity are a favorite target.</p>
<h3>How to protect yourself</h3>
<p>The good news: you can make yourself a much harder target.</p>
<ul>
<li><b>Hide your swap from the public mempool.</b> Tools such as Flashbots Protect or MEV Blocker send your transaction privately, so bots cannot see it coming.</li>
<li><b>Keep slippage tight.</b> Around 0.1% to 0.5% is usually enough on big, liquid pairs. Your swap may fail more often. That is fine. A failed swap costs a small fee; a sandwiched swap costs much more.</li>
<li><b>Split big trades.</b> Several smaller swaps are less attractive than one large one.</li>
<li><b>Be extra careful with tiny tokens.</b> Low liquidity means bigger price jumps and bigger sandwiches.</li>
</ul>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Your wallet can be perfectly safe and you can still lose money on the way in. Private transactions, tight slippage, and patience are your best shields.</div>
`},
{
 n:"02", slug:"rug-pull", title:"Rug Pull", tag:"SCAMS · MEMECOINS",
 headline:"The Next 100x That Vanished in One Transaction",
 dek:"$GIGAHAMHAM promised to make him a millionaire. Minutes later, the chart went to zero. This is the anatomy of a rug pull, and the three checks that could have saved him.",
 date:"Nov 11, 2026", read:5, img:"02", ig:"https://www.instagram.com/reel/DfmyGTGvIyy/",
 body:`
<p class="lead">It started with a post: "$GIGAHAMHAM, the next 100x. Last chance to get rich." The chart was green, up 900%. A regular at the bar put in a hundred dollars and briefly called himself a "gigahamillionaire." Then the price collapsed to almost nothing in seconds.</p>
<p>He did not just make a bad trade. He was <b>rugged</b>.</p>
<h3>What a rug pull is</h3>
<p>A rug pull happens when the creators of a token drain the money that makes trading possible, then disappear. On decentralized exchanges, every token trades against a <b>liquidity pool</b>: a pot that contains the token and a real asset like ETH, SOL, or USDT. When you buy, your money goes into that pot. When you sell, you take money out of it.</p>
<p>If the developers control that pot, they can remove the real money whenever they want. What is left is a token that nobody can sell for anything. The chart does not slowly fall. It drops off a cliff.</p>
<h3>The red flags he missed</h3>
<p>Looking back, the warning signs were all there:</p>
<ul>
<li><b>Anonymous developers.</b> No names, no faces, no history. Nothing to lose by running away.</li>
<li><b>Concentrated supply.</b> Three wallets held most of the tokens. When a few wallets own the majority, they decide the price.</li>
<li><b>Unlocked liquidity.</b> The pool was not locked, so the creators could pull it at any moment. And they did, in one transaction.</li>
<li><b>Pure hype.</b> "Last chance." "Next 100x." Urgency is a tool to stop you from thinking.</li>
</ul>
<blockquote class="pull">"They sold you a dream."</blockquote>
<h3>Three checks before you buy</h3>
<p>Most rug pulls can be spotted in a few minutes with free tools like token scanners and blockchain explorers:</p>
<ol>
<li><b>Is the liquidity locked or burned?</b> Locked liquidity cannot be removed for a set period. No lock means the exit door is wide open for the developers.</li>
<li><b>Who are the top holders?</b> If a handful of wallets own most of the supply, one sell can crush the price.</li>
<li><b>Can anyone mint more tokens?</b> If the contract allows the owner to create new tokens, they can print and dump whenever they want.</li>
</ol>
<p>None of these checks make a token a good investment. They only help you avoid the most obvious traps. A token can pass every check and still go to zero.</p>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>If it sounds like a dream, check the liquidity, the holders, and the mint function. And only gamble what you are ready to lose completely.</div>
`},
{
 n:"03", slug:"honeypot", title:"Honeypot", tag:"SCAMS · SMART CONTRACTS",
 headline:"Deal or No Sell: The Token You Can Buy but Never Leave",
 dek:"The bartender's coin was up 500%. There was just one problem: the sell button didn't work. Inside the honeypot, the crypto trap that only lets money in.",
 date:"Nov 12, 2026", read:5, img:"03", ig:"https://www.instagram.com/reel/Dfpd6m2PjxO/",
 body:`
<p class="lead">"Welcome back to Deal or No Sell!" Our contestant, the HODL Bar's own bartender, is up five hundred percent. The crowd screams: sell, sell it all! He presses the button. Nothing. Sell disabled. He is stuck inside a giant jar of honey, watching his "profits" with no way out.</p>
<p>That jar has a name: a <b>honeypot</b>.</p>
<h3>What a honeypot is</h3>
<p>A honeypot is a token whose smart contract is designed so that regular people can buy but cannot sell. Only the developer's wallet, or a small list of approved wallets, is allowed to sell. Everyone else is trapped.</p>
<p>The trick is hidden in the code. It might be a blacklist that blocks sellers, a huge hidden "tax" of 99% on every sale, or a rule that only allows transfers from specific addresses.</p>
<h3>Why the chart looks perfect</h3>
<p>Here is the clever and cruel part. Because nobody can sell, the price can only go up. Every new buyer pushes the chart higher. The token looks like the best performer on the market, which attracts even more buyers.</p>
<blockquote class="pull">"The chart only goes up, because nobody can get out."</blockquote>
<p>Meanwhile, the developer sells into all that buying pressure and takes the honey: the real money that victims put in.</p>
<h3>How to avoid getting stuck</h3>
<ul>
<li><b>Test a tiny sell before you buy big.</b> Buy a very small amount, then try to sell it right away. If it fails, or the sale comes back almost empty, walk away.</li>
<li><b>Use a honeypot checker.</b> Several free tools simulate a buy and a sell on a token contract and warn you about blocked sales or extreme taxes.</li>
<li><b>Look at the trades.</b> On a blockchain explorer, check whether anyone other than the developer has ever sold. Only buys? That is a giant red flag.</li>
<li><b>Be suspicious of perfect charts.</b> Real markets breathe. A chart that only goes up, with no red candles at all, is not strength. It is a trap.</li>
</ul>
<h3>Why this matters for beginners</h3>
<p>Honeypots target exactly the people who are new and excited: those who see a 500% chart and fear missing out. The scam works because it looks like success. The best defense is a simple habit: before you think about how much you can make, check whether you can leave.</p>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>No sells? No buy. If the chart only goes up, run.</div>
`},
{
 n:"04", slug:"drainer", title:"The Free Airdrop", tag:"SCAMS · WALLET SECURITY",
 headline:"5,000 Free Tokens, One Click, $6,000 Gone",
 dek:"A message said she was eligible for an airdrop. One signature later, the wallet was empty. How approval scams, wallet drainers, and fake support teams really work.",
 date:"Nov 14, 2026", read:6, img:"04", ig:"https://www.instagram.com/reel/Dfu6UgbvHT_/",
 body:`
<p class="lead">The notification arrived late at night: "You're eligible! 5,000 $HAMDROP. Claim before midnight." She connected her wallet, clicked claim, signed what looked like a normal request, and went to bed. In the morning, around $6,000 was gone.</p>
<p>No one stole her seed phrase. She gave the thieves permission herself, without knowing it.</p>
<h3>The claim button was an approval</h3>
<p>On many blockchains, tokens can be moved by smart contracts if you give them permission. This is called an <b>approval</b>, and it is a normal part of DeFi: exchanges need it to swap your tokens.</p>
<p>Scammers abuse this. Their fake "claim" page does not send you anything. Instead, it asks you to sign an approval that lets <i>their</i> contract spend <i>your</i> tokens. Some signatures do not even look like transactions. They look like harmless messages. But once signed, the scammer has a key to your vault.</p>
<h3>Then the drainer empties everything</h3>
<p>Professional scam groups use automated tools called <b>wallet drainers</b>. As soon as you approve, the drainer scans your wallet, finds the most valuable tokens and NFTs, and moves them out within seconds. Often it happens while you are still looking at a "claim pending" screen.</p>
<blockquote class="pull">"It lets the scammer spend your tokens."</blockquote>
<h3>Act two: fake support</h3>
<p>The scam often does not end there. Victims who complain publicly about being hacked suddenly receive messages from "support agents" who promise to recover the funds. They ask for one thing: the seed phrase, "to verify the wallet."</p>
<p>That is the second robbery. <b>Real support never messages you first</b>, and no legitimate company will ever ask for your seed phrase.</p>
<h3>How to protect yourself</h3>
<ul>
<li><b>Never click claim links from replies, DMs, or random notifications.</b> Go to official websites through bookmarks you saved yourself.</li>
<li><b>Use a burner wallet for claims and experiments.</b> A separate wallet with little money inside. If it gets drained, your savings are safe.</li>
<li><b>Read what you sign.</b> If your wallet shows words like "approve," "permit," or "set approval for all," stop and ask why.</li>
<li><b>Revoke old approvals.</b> Free tools let you see and cancel permissions you gave in the past.</li>
<li><b>Keep real savings in cold storage.</b> A hardware wallet that you only use to store, not to click around.</li>
</ul>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Free money is the oldest bait in the world. Burner wallet for claims, cold storage for savings, and nobody ever gets your seed phrase.</div>
`},
{
 n:"05", slug:"the-guru", title:"The Guru", tag:"SCAMS · TRADING",
 headline:"'I Quit My 9-to-5': Inside the Business Model of Crypto Trading Gurus",
 dek:"Rented cars, screenshots of profits, and a VIP group for $49 a month. If he really makes money trading, why is he selling you a course?",
 date:"Nov 17, 2026", read:6, img:"05", ig:"https://www.instagram.com/reel/Df2Xrz8vx45/",
 body:`
<p class="lead">"I quit my 9-to-5. Made $200,000 in ONE month. Join my VIP signals group!" The video shows a luxury car, a sea view, and a phone full of green numbers. Pete was ready to put his whole salary in.</p>
<p>The Captain asked one simple question: <b>if he makes so much money trading, why is he selling you a course?</b></p>
<h3>Follow the money</h3>
<p>For many online "gurus," trading is not the business. <b>You are the business.</b> The money comes from monthly subscriptions, paid groups, affiliate links to exchanges (which pay commission on your trading fees), and courses. These incomes are steady and do not depend on whether the market goes up or down.</p>
<p>The free group is the funnel. It builds trust and excitement so you upgrade to the paid one. And as the saying goes: when it's free, you are the product.</p>
<h3>The "call" and the exit</h3>
<p>The darkest version of this business is the <b>pump call</b>. The guru quietly buys a small token. Then he posts to thousands of followers: "100x gem, buy now!" Followers rush in, the price jumps, and the guru sells his bag into their buying.</p>
<blockquote class="pull">"That's called exit liquidity."</blockquote>
<p><b>Exit liquidity</b> means you are the person the guru sells to. Who bought before the call? He did. Who bought after? Everyone else, at the top.</p>
<h3>Red flags of a fake guru</h3>
<ul>
<li><b>Lifestyle over results.</b> Cars and holidays instead of a verifiable long-term track record.</li>
<li><b>Fake urgency.</b> "Only 3 spots left." "Price goes up tonight." It is designed so you don't think.</li>
<li><b>Guaranteed returns.</b> Nobody can guarantee profits in trading. Anyone who does is lying or gambling with your money.</li>
<li><b>Screenshots as proof.</b> Screenshots are easy to fake or cherry-pick. One winning trade says nothing about the hundred losing ones.</li>
</ul>
<h3>The Captain's money rules</h3>
<p>Instead of a VIP group, the Captain gave Pete two rules that cost nothing:</p>
<ol>
<li><b>Only trade what you can afford to lose.</b> Rent, food, and salary stay home.</li>
<li><b>Only 5–10% of your money for trading. Max.</b> The rest stays safe. And never trade with borrowed money: it makes you broke faster.</li>
</ol>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Real traders don't need your subscription. If someone is selling you a dream, ask who is selling to you at the top.</div>
`},
{
 n:"06", slug:"double-or-nothing", title:"Double or Nothing", tag:"SCAMS · AI DEEPFAKES",
 headline:"Half a Million Viewers, a Fake CEO, and a 'Send 1, Get 2 Back' Giveaway",
 dek:"A hijacked channel. An AI-generated face and voice. A countdown and a chat full of fake winners. Pete sent 0.2 Bitcoin and is still waiting for his double.",
 date:"Nov 18, 2026", read:6, img:"06", ig:"https://www.instagram.com/reel/Df5SjIWP_r_/",
 body:`
<p class="lead">BREAKING: a "flying car" reveal livestream was hijacked. Half a million people were watching. On screen, a famous CEO promised: send any crypto to this address, and I will send you double back. Pete was watching live. He sent 0.2 Bitcoin. He is still waiting.</p>
<h3>Step one: steal a big channel</h3>
<p>These scams usually start with a hacked video channel with a large audience. In the story, a gaming channel with 1.2 million subscribers was renamed and redesigned to look like an official company channel. A big subscriber count and a verified look make people trust it instantly.</p>
<h3>Step two: a fake face and a fake voice</h3>
<p>Next comes the star. Using AI, scammers can create a convincing video of a well-known business leader, with a face and voice that look and sound real. Often they loop old interview footage with a fake voice-over. The message is always the same: a limited "giveaway" where you send crypto and receive double.</p>
<blockquote class="pull">"Video is not proof anymore."</blockquote>
<h3>Step three: pressure and fake proof</h3>
<ul>
<li><b>A countdown timer,</b> so you act before you think.</li>
<li><b>A QR code</b> on screen, so sending takes five seconds.</li>
<li><b>A chat full of fake winners:</b> "I got 2 BTC back!!!", "it works!!!", "got mine in 2 min." These are bots or the scammers themselves.</li>
<li><b>A huge live audience,</b> which makes it feel real. Half a million people can't be wrong. Except they can.</li>
</ul>
<h3>Some people were saved</h3>
<p>There was good news in this story. An exchange's anti-scam system recognized the scam address and warned users before they sent their coins. According to the video's report, it blocked $4.7 million before it reached the scammers. Pete didn't wait for the warning.</p>
<h3>Why you can't get it back</h3>
<p>Crypto transactions are final. There is no bank to call and no "cancel" button. Once it's sent, it's gone. That is exactly why scammers love crypto giveaways.</p>
<h3>How to spot it</h3>
<ol>
<li><b>No billionaire is giving away Bitcoin.</b> "Send first, get double" is always a scam. Always.</li>
<li><b>Check the official account.</b> Is the giveaway announced on the company's or person's real, long-standing profiles? No post there? It's fake.</li>
<li><b>Faces and voices can be faked by AI.</b> A video is no longer proof that someone said something.</li>
</ol>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Send first, get double? Never. Crypto can't be cancelled.</div>
`},
{
 n:"07", slug:"the-crash", title:"The Crash", tag:"MARKETS · BITCOIN",
 headline:"Case File 07: Eight Suspects Behind Bitcoin's 30% Crash",
 dek:"Bitcoin fell from about $85,000 to under $59,000 in one month. Pete wanted to sell everything. The Captain opened an investigation instead.",
 date:"Nov 20, 2026", read:7, img:"07", ig:"https://www.instagram.com/reel/Df-zr1kPWbM/",
 body:`
<p class="lead">"Bitcoin just broke $59K! It's over! I'm selling everything!" Pete walked into the HODL Bar in full panic. Bitcoin had dropped from around $85,000 on October 21 to under $59,000 on November 20: about 30% in one month, its lowest level since July.</p>
<p>The Captain sat him down and pinned eight suspects to the board. A crash rarely has one cause. It is usually a pile of pressure that finally collapses.</p>
<h3>The suspects</h3>
<ol>
<li><b>AI stocks crashed.</b> About $2.5 trillion in value disappeared from the stock market in one day. When tech falls hard, crypto usually follows.</li>
<li><b>Nvidia's CEO suddenly resigned.</b> No warning. Markets hate surprises, especially from the most important company in the AI boom.</li>
<li><b>A major exchange hack.</b> Reports of the biggest crypto hack ever at Binance shook trust across the market.</li>
<li><b>Interest rates.</b> With prices still rising, the Fed raised rates. When borrowing gets expensive, investors pull back from risky assets.</li>
<li><b>Safe bonds look attractive.</b> US government bonds paying around 5% made people ask: why take risks?</li>
<li><b>ETF outflows.</b> Big investors pulled billions of dollars out of Bitcoin funds during the month.</li>
<li><b>Shrinking stablecoins.</b> Stablecoins are the cash waiting on the sidelines to buy crypto. Their supply shrank by about $14 billion.</li>
<li><b>Strategy under pressure.</b> A major index announced plans to remove Strategy, the biggest company holding Bitcoin.</li>
</ol>
<h3>Then the dominoes fell</h3>
<p>With all that pressure, the final push came from <b>leverage</b>. Traders who borrowed money to bet on higher prices were forced out as prices fell. About $1.5 billion in leveraged bets were wiped out in a single day. Each forced sale pushed the price lower, triggering the next one.</p>
<blockquote class="pull">"Panic selling locks in the loss."</blockquote>
<h3>So... is it over?</h3>
<p>Not necessarily. Bitcoin has crashed many times before and recovered over the years. A price drop only becomes a permanent loss when you sell. That doesn't mean prices can't keep falling. It means decisions made in panic are rarely good ones.</p>
<h3>The Captain's four rules</h3>
<ol>
<li><b>Zoom out.</b> Look at the long-term chart, not the last 24 hours.</li>
<li><b>DCA.</b> Small buys, big coins, on a schedule.</li>
<li><b>No leverage. Ever.</b> Leverage is what turns a dip into a disaster.</li>
<li><b>Cold money only.</b> Invest only money you won't need for years.</li>
</ol>
<p>By the end of the file, Pete had calmed down. "Okay... I'm holding."</p>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Crashes have causes, not curses. Understand them, stay calm, and never let leverage choose your exit for you.</div>
`},
{
 n:"08", slug:"4-year-cycle", title:"The 4-Year Cycle", tag:"MARKETS · HISTORY",
 headline:"Bitcoin Is Dead (Again): What Every Halving Cycle Has in Common",
 dek:"Minus 85%. Minus 84%. Minus 77%. And after every crash, a new all-time high. Why Bitcoin keeps repeating the same movie, and why history only rhymes.",
 date:"Nov 21, 2026", read:7, img:"08", ig:"https://www.instagram.com/reel/DgBO4TXPNau/",
 body:`
<p class="lead">November 21, 2022. The headline reads "Bitcoin is dead." The price has crashed to about $15,500 as panic spreads. Pete says he is selling everything. The Captain smiles: "You said the same thing at fifteen K."</p>
<h3>What the halving is</h3>
<p>Bitcoin has a built-in schedule. New bitcoins are created as rewards for <b>miners</b>, the computers that secure the network. Every four years or so, that reward is cut in half. This event is called the <b>halving</b>. It happened in 2012, 2016, 2020, and 2024. The next one is expected around 2028.</p>
<p>Fewer new coins means less new supply hitting the market. Historically, that squeeze has been followed by big rallies, then big crashes.</p>
<h3>Same movie, every time</h3>
<p>Each cycle has followed a similar script: a halving, a huge rally to a new all-time high, a brutal crash, a long bear market, and then a slow recovery.</p>
<ul>
<li>After the 2013 peak, Bitcoin fell about <b>85%</b>.</li>
<li>After the 2017 peak, about <b>84%</b>.</li>
<li>After the 2021 peak, about <b>77%</b>.</li>
</ul>
<p>And every time, a new all-time high came later. In this cycle, the top was about <b>$126,000 in October 2025</b>.</p>
<blockquote class="pull">"History rhymes. It doesn't repeat."</blockquote>
<h3>Why it might not repeat exactly</h3>
<p>The pattern is not a law of nature. Today, Bitcoin is traded by big funds, ETFs, and public companies. It reacts to interest rates and tech stocks more than before. Each crash has also been a little smaller than the last. Using the cycle as a calendar to predict exact tops and bottoms is dangerous. Using it to understand that crashes are part of the game is useful.</p>
<h3>Where patient money is made</h3>
<p>Bear markets feel terrible, but they are where long-term investors quietly build their positions. While everyone panics, they stack. Whoever bought near $15,000 in 2022 was up about 8x at the 2025 top.</p>
<p>Of course, nobody catches the exact bottom. That's why the Captain doesn't try.</p>
<h3>The Captain's approach</h3>
<ul>
<li><b>Small and steady.</b> Buy a little on a schedule instead of guessing the bottom.</li>
<li><b>No leverage.</b> Borrowed money can force you out right before the recovery.</li>
<li><b>Only money you won't need for years.</b> Cycles take time. Your rent can't wait.</li>
</ul>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Bitcoin has been declared dead many times. The cycle doesn't promise profits, but it teaches patience: bear markets are for building.</div>
`},
{
 n:"09", slug:"extreme-fear", title:"Extreme Fear", tag:"MARKETS · PSYCHOLOGY",
 headline:"Stuck at 11: What Crypto's Fear Index Is Really Telling You",
 dek:"Ten days in a row of Extreme Fear. Pete thinks it's the signal of the century. The Captain explains what the mood meter can and can't do.",
 date:"Nov 22, 2026", read:6, img:"09", ig:"https://www.instagram.com/reel/DgD-9zpvptI/",
 body:`
<p class="lead">"Captain! The fear index is stuck at eleven! Ten days straight in Extreme Fear!" Even with Bitcoin bouncing back above $60,000, the market's mood stayed terrified. Pete wanted to know: is this the bottom?</p>
<h3>Crypto's mood meter</h3>
<p>The <b>Fear and Greed Index</b> measures the emotions of the crypto market on a scale from 0 to 100. It combines data like price volatility, trading volume, social media activity, and Bitcoin's share of the market.</p>
<ul>
<li><b>0–24: Extreme Fear.</b> People are in full panic.</li>
<li><b>25–49: Fear.</b></li>
<li><b>50–74: Greed.</b></li>
<li><b>75–100: Extreme Greed.</b> People are drunk on optimism.</li>
</ul>
<h3>Fear is not the same as the bottom</h3>
<p>Here is what most beginners miss. In May 2022, the index dropped to 8 while Bitcoin traded near $30,000. Six months later, Bitcoin was down to about $15,000. Buying at "extreme fear" would have meant watching your investment fall by half.</p>
<blockquote class="pull">"Fear can stick around for a long time."</blockquote>
<p>The index tells you how people <i>feel</i>. It doesn't tell you what the price will do next.</p>
<h3>So what do you do?</h3>
<p>Nobody can call the bottom, so don't try. When fear takes over, patient investors build their positions gradually: a little each week, only in the strongest coins, as part of a long-term plan. That's called <b>dollar-cost averaging</b>, or DCA.</p>
<p>And when the index flips to Extreme Greed and everyone is celebrating record highs, patient investors do the opposite: they slow down, take some profits, and set some aside in stablecoins as a small reserve for the next dip.</p>
<h3>The Captain's three rules</h3>
<ol>
<li><b>Emotions are not a strategy.</b></li>
<li><b>Invest only what you can afford to keep for years.</b></li>
<li><b>When the crowd is terrified, stay calm. When the crowd is euphoric, stay careful.</b></li>
</ol>
<p>"So... an eleven means it's time to shop?" asked Pete. "It means it's time to think, Pete."</p>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>The fear index is a thermometer, not a crystal ball. Use it to check your emotions, not to time the market.</div>
`},
{
 n:"10", slug:"one-man-two-charts", title:"One Man, Two Charts", tag:"MARKETS · NVIDIA × BITCOIN",
 headline:"One CEO, Two Charts: How Nvidia's Drama Moved Bitcoin",
 dek:"Jensen Huang resigned, Bitcoin slid to $55,000. Eleven days later he was back, Nvidia jumped 30%, and Bitcoin climbed above $63,000. Coincidence? Not quite.",
 date:"Nov 23, 2026", read:7, img:"10", ig:"https://www.instagram.com/reel/DgGdcEzvRIE/",
 body:`
<p class="lead">"Captain! Nvidia just jumped 30% in one day, and Bitcoin's pumping too! Is the bear market over?" Before answering, the Captain told a story about one man and two charts.</p>
<h3>The story</h3>
<p>On November 12, Nvidia's CEO, Jensen Huang, resigned after a scandal. The most important company of the AI boom lost its leader without warning. Bitcoin slid together with Nvidia, falling from about $74,000 to $55,000 by Saturday, its lowest level since September 2024.</p>
<p>Then, on November 23, the board brought him back. The vote was unanimous, just 11 days later. Nvidia shot up more than 30%, and Bitcoin climbed back above $63,000.</p>
<h3>Why a chip company moves your Bitcoin</h3>
<p>Bitcoin and Nvidia have nothing to do with each other technically. But they share the same investors. Big funds treat Bitcoin like a tech stock: a high-risk, high-growth asset.</p>
<ul>
<li>When AI stocks panic, funds reduce risk everywhere and dump everything risky, including crypto.</li>
<li>When confidence returns, they buy it all back.</li>
</ul>
<blockquote class="pull">"Same boat, same waves."</blockquote>
<h3>What came first?</h3>
<p>Here's a detail most headlines missed: Bitcoin actually started bouncing on Saturday, before the Nvidia news. Part of the move came from a <b>short squeeze</b>.</p>
<p>Traders who bet on prices falling ("shorts") borrow assets and sell them, hoping to buy back cheaper. When the price rises instead, they are forced to buy back in to limit their losses. Those forced purchases push the price up even faster.</p>
<p>That day, the squeeze hit twice: about $12 billion lost by Nvidia short sellers, plus forced buybacks in crypto. Nvidia didn't start the fire. It poured fuel on it.</p>
<h3>So... do you buy now?</h3>
<p>The Captain's three rules:</p>
<ol>
<li><b>A bounce is not a recovery.</b> Even after the jump, Nvidia was still about 32% below its high.</li>
<li><b>Never chase a pump.</b> Buying after a huge green candle can mean buying someone else's exit.</li>
<li><b>Stick to your plan,</b> and keep stacking slowly.</li>
</ol>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Watch the Nasdaq, not just your chart. Bitcoin doesn't live alone.</div>
`},
{
 n:"11", slug:"solana-paradox", title:"The Solana Paradox", tag:"ALTCOINS · SOLANA",
 headline:"Price Down 76%, Network Busier Than Ever: The Solana Paradox",
 dek:"Solana's price crashed to around $71. Yet record amounts of real company stocks are trading on its network. How can a coin look dead and alive at the same time?",
 date:"Nov 24, 2026", read:8, img:"11", ig:"https://www.instagram.com/reel/DgJFfvXP4vX/",
 body:`
<p class="lead">"Captain, focus! Solana's dying!" The price was around $71, down 76% from its peak. Pete was ready to bury it. The Captain shrugged: "Pete... Solana has died before."</p>
<h3>A short history of a survivor</h3>
<p>Solana was built for speed and tiny fees: thousands of transactions per second for a fraction of a cent. It grew fast, until <b>FTX, its biggest backer, collapsed</b> in 2022. The price fell to around $8. Many people declared it finished.</p>
<p>Then the comeback began, powered by an unexpected engine: <b>memecoins</b>. Platforms like Pump.fun let anyone launch a token in minutes for a few dollars. Later, the TRUMP coin launched on Solana, with about $39 billion traded in one day. From around $8, Solana climbed to nearly $300.</p>
<h3>The paradox</h3>
<p>Now the price has crashed again. But the network tells a different story. In one recent week, a record <b>$1.8 billion in tokenized company stocks</b> traded on Solana: real shares, moving on the blockchain.</p>
<blockquote class="pull">"Usage is people on the network. Price is what scared traders pay today."</blockquote>
<p>Those are two different things. When Bitcoin falls, big altcoins like Solana usually fall even harder, no matter how busy their networks are.</p>
<h3>Memecoins: scam or gold?</h3>
<p>Both, depending on who you are. For buyers, most memecoins are a casino. Pump.fun has launched nearly 13 million tokens, and fewer than 1 in 100 ever reach a real exchange. Most buyers lose.</p>
<p>For the network, they're gold. Every launch and every trade pays Solana fees and brings users. The network wins even when most gamblers don't.</p>
<h3>The cycle factor</h3>
<p>Big coins tend to ride Bitcoin's 4-year cycle: huge rallies, deep crashes, and, for the ones that survive, recoveries. A coin that people still use has a reason to come back. A coin nobody uses does not.</p>
<h3>The Captain's three rules</h3>
<ol>
<li><b>Don't sell a crash if people still use it.</b> Check the network activity, not just the price.</li>
<li><b>Don't buy just for the tech.</b> Great technology doesn't protect you from a 76% drop.</li>
<li><b>Don't confuse the casino with the building.</b> The memecoins can go to zero while the network gets stronger.</li>
</ol>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Check the chart, and check the chain. A falling price and a busy network can both be true.</div>
`},
{
 n:"12", slug:"think-like-a-billionaire", title:"Think Like a Billionaire", tag:"WEALTH · STRATEGY",
 headline:"Why Billionaires Never Cash Out Everything, and Neither Should You",
 dek:"Pete made a big profit and wants to sell it all for USDT and a Lambo. The Captain shows him what the richest people on Earth actually hold.",
 date:"Nov 25, 2026", read:7, img:"12", ig:"https://www.instagram.com/reel/DgLmxDDP2M9/",
 body:`
<p class="lead">"Captain! I just made a huge profit! I'm cashing out everything to USDT and buying a Lambo tonight!" It's the dream of every crypto beginner. And it's exactly what the richest people in the world almost never do.</p>
<h3>What billionaires actually hold</h3>
<p>Elon Musk is estimated to be worth around $915 billion, and almost all of it is stock: shares of SpaceX and Tesla. He doesn't keep his fortune in a bank account.</p>
<p>Bill Gates sold a big part of his Microsoft shares over the years, and donated much of the rest to his foundation. But he didn't sit on the cash from what he sold. Through his investment company, Cascade, he moved it into other assets: stakes in big companies, hotels, farmland, and private businesses.</p>
<p>The lesson is simple: the very rich keep their money <b>working</b>. Cash buys things. Assets grow.</p>
<h3>The crypto rich do the same</h3>
<ul>
<li><b>Satoshi Nakamoto,</b> Bitcoin's anonymous creator, is believed to hold about 1.1 million bitcoin. Not one of those coins has moved since 2010.</li>
<li><b>Strategy,</b> Michael Saylor's company, holds more than 851,000 bitcoin. Even with Bitcoin trading below their average buy price, they kept buying this month.</li>
<li><b>CZ,</b> the founder of Binance, keeps most of his wealth in his exchange and in BNB, not in stablecoins.</li>
</ul>
<blockquote class="pull">"Cash buys you a Lambo once. Assets keep working for you."</blockquote>
<h3>So the rich never sell?</h3>
<p>They do. But slowly, and never everything at once. The Captain's rules for managing a winning portfolio:</p>
<ol>
<li><b>Never sell your whole bag.</b> Whether it's a strong coin or a token, take profits but always leave a bag in. If it keeps running, you're still on the ride.</li>
<li><b>Take profits a small piece at a time.</b> Selling gradually protects you from both regret and greed.</li>
<li><b>Keep a small stablecoin reserve for dips.</b> A reserve is smart. Your whole bag in stablecoins is not.</li>
</ol>
<h3>What about borrowing against your crypto?</h3>
<p>You may have heard of "buy, borrow, die": the rich borrow against their assets instead of selling them. Research suggests most wealthy people don't actually rely on heavy borrowing. And in crypto, it's especially dangerous: one big dip can trigger a liquidation and wipe out your position.</p>
<p>Hold assets, not debt.</p>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Take profits, always leave a bag in, keep a small reserve, and stay cold. The Lambo can wait. Your assets can't work if you sell them all.</div>
`},
{
 n:"13", slug:"half-of-bitcoin-underwater", title:"Half of Bitcoin Underwater", tag:"MARKETS · BEHAVIOR",
 headline:"Half of All Bitcoin Is Underwater. Here's Who's Selling, and Who's Quietly Buying",
 dek:"A record 11.6 million BTC are sitting at a loss. Small holders are panicking. Big holders are doing the opposite. And three friends show why behavior beats timing.",
 date:"Nov 26, 2026", read:7, img:"13", ig:"https://www.instagram.com/reel/DgONPsFvO4M/",
 body:`
<p class="lead">"Captain! Half of Bitcoin is underwater! Should I sell before it drowns?" Pete was in full panic. The Captain didn't even put his beer down: "Breathe, Pete. Your Bitcoin isn't drowning. It's holding its breath."</p>
<h3>A record nobody wanted</h3>
<p>Last weekend, Bitcoin slipped to around <b>$55,000</b>. At that price, a record <b>11.6 million bitcoin</b> were sitting at a loss, meaning their owners bought them at a higher price than today's. That's more than half of all the bitcoin in existence. It had never happened on this scale before.</p>
<h3>A loss on paper is not a real loss</h3>
<p>Here's the part most people forget: a paper loss only becomes real when you sell. If you bought at $70,000 and the price is $55,000, you're down on paper. You only lock in that loss the moment you hit sell.</p>
<blockquote class="pull">"Underwater isn't lost, unless you sell."</blockquote>
<h3>Who's selling, and who's buying?</h3>
<p>On-chain data shows two very different groups. <b>Small holders</b> are the ones selling, mostly out of fear. Meanwhile, <b>big holders</b>, wallets with between 100 and 10,000 bitcoin, are quietly <b>accumulating</b>. The coins are moving from nervous hands to patient ones.</p>
<h3>Why panic trading loses</h3>
<p>A study followed day traders who kept trading for more than 300 days. <b>97% of them lost money.</b> Only about 3 out of 100 didn't. Trading in panic, jumping in and out with every move, is how most people lose.</p>
<h3>Three friends, one coin</h3>
<p>Three friends each put <b>$1,400</b> into Bitcoin at the 2021 top, the worst possible moment.</p>
<ul>
<li><b>The all-in friend</b> bought everything at once and held.</li>
<li><b>The panic seller</b> got scared during the crash and sold at the bottom.</li>
<li><b>The DCA friend</b> bought $100 every month instead, no matter the price.</li>
</ul>
<p>By March 2024, the panic seller had <b>$389</b> left. The all-in buyer had <b>$1,433</b>. The DCA buyer had <b>$3,049</b>, more than double his money. Same coin, same crash, three very different endings. The difference wasn't luck or perfect timing. It was behavior.</p>
<h3>The Captain's three rules</h3>
<ol>
<li><b>Underwater isn't lost, unless you sell.</b></li>
<li><b>Buy a little, often.</b> Every dip lowers your average price.</li>
<li><b>No leverage. Ever.</b></li>
</ol>
<p>And remember: the past doesn't promise the future.</p>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Same coin, different behavior. Breathe, stay calm, stay cold.</div>
`},
{
 n:"14", slug:"ethereum-the-engine-of-crypto", title:"Ethereum: The Engine of Crypto", tag:"ETHEREUM · FUNDAMENTALS",
 headline:"Ethereum Is Down 65%. Is It Dead, or Still the Engine of Crypto?",
 dek:"Ether has fallen about 65% from its record, and the obituaries are back. Before you believe them, here is what Ethereum actually is, why most of crypto still runs on it, and what its history of crashes really tells us.",
 date:"Nov 27, 2026", read:9, img:"14", ig:"https://www.instagram.com/reel/DgQ7OK6PQB7/",
 body:`
<p class="lead">"Captain! Ethereum is down 65%! Is it dead? And what even IS Ethereum?" Pete asked the question many people are asking right now. Ether, the coin behind Ethereum, trades around <b>$1,700</b>, roughly 65% below its all-time high. Headlines are calling it finished. The Captain has heard this before.</p>
<h3>Bitcoin is money. Ethereum is a computer.</h3>
<p>To understand Ethereum, start with what came before it. Bitcoin, launched in 2009, does one thing extremely well: it lets people send value to each other without a bank. Its blockchain is a public record of who owns what.</p>
<p>In 2013, a 19-year-old programmer named <b>Vitalik Buterin</b> asked a bigger question: what if a blockchain could run <i>programs</i>, not just payments? He described the idea in a white paper, raised money in a public sale in 2014, and <b>Ethereum launched in July 2015</b>.</p>
<p>The key invention is the <b>smart contract</b>: a piece of code that lives on the blockchain and executes automatically when its conditions are met. No company runs it, no bank approves it, and no one can quietly change it. If a contract says "when Alice sends 1 ETH, give her 100 tokens," it simply happens.</p>
<h3>ETH is the fuel</h3>
<p>Running code on thousands of computers around the world is not free. Every action on Ethereum, from sending a token to trading on an exchange, costs a small fee called <b>gas</b>, and gas is paid in ETH. That is why ETH is often called the fuel of the network: the more people use Ethereum, the more ETH is needed to power it. Since 2021, part of every fee is also <b>burned</b>, permanently removed from supply.</p>
<blockquote class="pull">"Bitcoin is digital money. Ethereum is the engine that runs everything else."</blockquote>
<h3>Not Bitcoin's little brother</h3>
<p>Smart contracts made Ethereum the launchpad for most of what people now call "crypto":</p>
<ul>
<li><b>Tokens.</b> Anyone can create a new token in minutes using a standard template. That is why so many coins have an "Ethereum contract address."</li>
<li><b>ICOs.</b> In 2017, thousands of projects raised money by selling tokens on Ethereum, for better and often for worse.</li>
<li><b>DeFi.</b> Lending, borrowing and trading without a bank, run entirely by smart contracts.</li>
<li><b>NFTs.</b> Digital ownership certificates for art, collectibles and game items.</li>
<li><b>Stablecoins.</b> Digital dollars like USDT and USDC. Today, <b>more than half of all stablecoins still live on Ethereum.</b></li>
</ul>
<h3>Solana, BSC and Layer 2s: who is who?</h3>
<p>Pete's next question is a common confusion: are Solana and BSC "Ethereum too"? Not exactly.</p>
<ul>
<li><b>BNB Smart Chain (BSC)</b> copied Ethereum's engine, the Ethereum Virtual Machine, so the same apps and wallets work on it. It is a separate chain that is compatible with Ethereum.</li>
<li><b>Solana</b> built its own engine from scratch to compete directly with Ethereum on speed and cost.</li>
<li><b>Layer 2 networks</b>, like <b>Base</b> and <b>Arbitrum</b>, are different: they are express lanes built on top of Ethereum. They process transactions faster and cheaper, then settle the results back on Ethereum, so they inherit its security.</li>
</ul>
<h3>A history written in crashes</h3>
<p>Now to the scary part: the price. Ethereum has been declared dead many times. Here is the record:</p>
<ol>
<li>About <b>$0.31</b> per ETH in the 2014 sale.</li>
<li>Up to about <b>$1,450</b> in January 2018, then down to around <b>$83</b> by December 2018, a fall of more than 90%.</li>
<li>Up to about <b>$4,800</b> in 2021, then below <b>$900</b> in 2022.</li>
<li>A new record near <b>$4,953</b> in August 2025.</li>
<li>Today, around <b>$1,700</b>.</li>
</ol>
<p>Each of those crashes came with confident predictions that Ethereum was over. Each time, the network kept running, developers kept building, and usage kept growing.</p>
<h3>What the network says, not the price</h3>
<p>Price is the loudest signal, but not the only one. Since "The Merge" in 2022, Ethereum is secured by <b>staking</b> instead of mining: holders lock up ETH to help validate transactions and earn a reward. Today, <b>more than a third of all ETH</b> is staked. That means a large share of holders have chosen to lock their coins into the network rather than sell them, even during a deep drawdown.</p>
<p>None of this guarantees the price will recover. Ethereum faces real competition, fees and complexity remain challenges, and past cycles do not promise future ones. But "down 65%" and "dead" are not the same thing.</p>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Ethereum isn't Bitcoin's little brother. It's the engine most of crypto runs on. Learn what you hold, ignore the obituaries, and never invest more than you can leave alone through a crash. Stay cold. Stay liquid.</div>
`},
{
 n:"15", slug:"mining-how-bitcoin-is-born", title:"Mining: How Bitcoin Is Born", tag:"BITCOIN · MINING",
 headline:"Mining Explained: How New Bitcoin Is Born, and Why You Can't Do It From Home",
 dek:"Ads promise $50 a day from a $99 machine. Meanwhile, the world's biggest miners are struggling and turning their farms into AI data centers. Here is how Bitcoin mining really works, from Satoshi's first block to today's industrial gold rush.",
 date:"Nov 30, 2026", read:10, img:"15", ig:"", soon:true,
 body:`
<p class="lead">"Captain! A $99 machine that mines $50 a day! I'm quitting my job!" Pete had seen the ad, and he was ready to quit. The Captain put his beer down. "Before you quit anything, let me tell you how mining was born."</p>
<h3>January 3, 2009: the first block</h3>
<p>On January 3, 2009, a person or group using the name <b>Satoshi Nakamoto</b> ran the Bitcoin software on an ordinary computer and created the very first block, known as the <b>genesis block</b>. It came with a reward of <b>50 brand-new bitcoins</b>. In that moment, mining was born, and for the first months, Satoshi was almost the only miner on Earth.</p>
<h3>Think of gold</h3>
<p>The easiest way to understand mining is gold. Gold miners dig deep into the earth with heavy machines, fuel and hard work. Gold is precious for two reasons: there is only a limited amount of it, and every year it gets harder to find. Rarity plus effort creates value.</p>
<p>Bitcoin works the same way, except the mine is digital. Instead of shovels, miners use computers. Instead of rock, they process data. And instead of nuggets, they earn newly created bitcoin.</p>
<blockquote class="pull">"Mining is the only way new bitcoins are born. No bank. No printer."</blockquote>
<h3>The notebook, the fingerprint and the magic number</h3>
<p>Bitcoin keeps a giant public notebook, the blockchain. About <b>every 10 minutes</b>, a new page, called a <b>block</b>, is added. Each block contains the latest transactions and a link to the previous block, which is why it is called a chain.</p>
<p>Here is the clever part. Every block gets a digital fingerprint, called a <b>hash</b>, produced by a mathematical lock named <b>SHA-256</b>. Change a single letter in the block, and the fingerprint changes completely and unpredictably. Bitcoin only accepts a block whose fingerprint starts with a long row of zeros.</p>
<p>To get there, miners change one free number in the block, called the <b>nonce</b>, and try again. And again. There is no formula and no shortcut: it is pure trial and error, like rolling a giant dice. All miners together make more than <b>a billion trillion guesses every second</b>. The first one to find a winning number, the "magic number," adds the block to the chain and receives the reward.</p>
<h3>Why nobody can cheat, not even Satoshi</h3>
<p>A natural question: couldn't the creator simply know the answer in advance? No. SHA-256 was published in 2001 and is a <b>one-way function</b>: easy to compute forward, practically impossible to reverse. Every miner's block is also different, because it includes their own reward address and transactions, so each is solving a different puzzle.</p>
<p>After roughly 25 years of attacks by the world's best cryptographers, SHA-256 has never been broken. And in about 17 years, the Bitcoin network itself has never been hacked. Exchanges and personal wallets have been, but not the blockchain. This system is called <b>Proof of Work</b>: the zeros prove that real energy was spent.</p>
<h3>A mine that is running out</h3>
<p>Only <b>21 million bitcoins</b> will ever exist. About <b>20 million</b> have already been mined, roughly 95% of the total. Every four years, an event called the <b>halving</b> cuts the block reward in half:</p>
<ol>
<li>50 BTC per block in 2009</li>
<li>25 BTC in 2012</li>
<li>12.5 BTC in 2016</li>
<li>6.25 BTC in 2020</li>
<li><b>3.125 BTC</b> since 2024</li>
</ol>
<p>Like a gold mine where the last nuggets are the hardest to reach, the last bitcoins will trickle out more and more slowly, until around the year <b>2140</b>. When something is rare and more people want it, its value tends to grow over the years. Not every day, since the price can still fall sharply, but that is the logic behind the nickname <b>"digital gold."</b></p>
<h3>From laptops to industrial farms</h3>
<p>So why can't you mine from home today? Because everyone rushed to the mine:</p>
<ul>
<li><b>2009:</b> ordinary computer processors (CPUs) were enough.</li>
<li><b>2010:</b> gamers discovered that graphics cards (GPUs) mined far faster, and the network's power grew roughly 20,000 times in a single year.</li>
<li><b>2013:</b> specialized machines built only for Bitcoin, called <b>ASICs</b>, made everything else obsolete.</li>
<li><b>Today:</b> giant mining farms run hundreds of thousands of machines and consume about as much electricity as a medium-sized country.</li>
</ul>
<p>The network also adjusts the difficulty every 2,016 blocks, roughly every two weeks, to keep blocks arriving every 10 minutes. The more miners join, the harder it gets. Recently, difficulty dropped by more than 9%, a sign that some miners have switched off their machines. Against this industry, a home laptop is a spoon against a thousand excavators.</p>
<h3>What the "$99 miner" ads don't tell you</h3>
<p>Small hobby miners do exist, and some are real devices. But their computing power is tiny compared to the network. On average, a typical $60 to $150 mini-miner would find a block about once every <b>18,000 years</b>. It is a lottery ticket, not an income. The only person guaranteed to make money from that ad is the seller.</p>
<p>"Cloud mining" apps that promise a fixed daily profit are worse. Many mine nothing at all: they show growing numbers on your screen, sometimes pay early users with new users' deposits, and then disappear with the money. If an app guarantees mining profits, treat it as a red flag.</p>
<h3>So who still mines, and what?</h3>
<p>Mining today is dominated by large companies, mostly in the <b>United States, Russia and China</b>. What can be mined depends on the machine:</p>
<ul>
<li><b>Professional ASIC machines:</b> Bitcoin, Litecoin together with Dogecoin, and Zcash.</li>
<li><b>Gaming graphics cards:</b> coins such as Ethereum Classic and Ravencoin.</li>
<li><b>A normal computer:</b> Monero, earning only a few dollars a month.</li>
</ul>
<p>And some of the biggest names cannot be mined at all. <b>Ethereum</b> moved to staking in 2022, while <b>XRP</b> and <b>Solana</b> were never mineable.</p>
<h3>The real math</h3>
<p>A modern professional machine costs about <b>$2,300</b> and earns about <b>$7 of bitcoin per day</b> at current conditions. Electricity decides everything: at 5 cents per kilowatt-hour, it makes a small profit of roughly $2.90 a day. At 10 cents, it loses about $1.30 a day. Most homes pay far more than 10 cents.</p>
<p>Even the giants are feeling it. Large public miners now spend about <b>$75,000 to produce one bitcoin</b>, more than its current market price. That is why many are turning their farms into data centers for artificial intelligence, where companies pay more for the same electricity and buildings. Together, miners have signed more than <b>$70 billion</b> in AI hosting deals.</p>
<div class="box"><b>THE CAPTAIN'S TAKEAWAY</b><br>Mining isn't a side hustle anymore. It's a heavy industry, just like a real gold mine. Ignore the "$50 a day" ads, never pay for cloud-mining promises, and remember: for most people, buying a little bitcoin beats digging for it. Stay cold. Stay liquid.</div>
`}

];
