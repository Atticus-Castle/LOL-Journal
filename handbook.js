const originalArticles=articles.map(a=>({...a}));
// Six reading guides share a section index for search, saved sections and legacy links.
const guideGroups=[
{chapter:'all',id:'wave',ids:['wave','recall','buy'],title:'兵线与回城：这波兵进塔了吗？',art:'forest-ocean-official.jpg',scene:'你有一笔金币可以购买装备，但兵线停在河道附近。继续留下，状态可能支撑不了下一次换血；立刻回城，又担心回来时损失一大波兵。判断的起点，是兵线接下来会往哪里走，而不是金币刚好够不够。',reason:'把回城想成一个完整过程：离开当前位置、回到泉水补充、再走到需要你的位置。真正的成本是这段时间地图发生的变化。兵线完整进塔，通常能迫使对手先处理；只推到塔前就离开，则可能给对手留下控制兵线的机会。判断时还要看双方兵线的数量和血量，不能仅凭“我方小兵更多”就认定一定会推进到塔下。',example:'假设你血量充足，敌方打野刚在远端露面，对手也无法阻止你清线，可以先完成送线，再回城兑现装备。把条件改成血量很低、敌方中野都消失，最优先的问题就变成能否活着离开。此时即使兵线不理想，也应比较漏兵与阵亡后连续损失的代价。',mistake:'“回城前必须推线”容易变成强迫自己冒险的口令。更好的规则是：安全地改善兵线，然后在窗口关闭前离开。回城后也别机械地回原路；看队友的分线与下一个目标，再决定去哪。',checks:['兵线未来会向哪一侧移动？','处理这波兵的时间和风险是否可接受？','回城后要接哪条线、参加哪一步行动？']},
{chapter:'all',id:'info',ids:['info'],title:'信息与风险：打野消失后，还能进河道吗？',art:'kindred-official.jpg',scene:'你正准备进河道。08:12，友方视野里出现了敌方打野；之后他消失在视野外。对着同一处地形，看清当前位置、最后露头的位置和只能推测的范围。',reason:'把信息分为三层：当前看见的位置、最后看见的位置、根据路线推测的可能范围。第一层能直接支持行动，后两层需要保留余量。推测不是没有价值，它可以帮助排优先级；问题在于把一种可能路线当作唯一事实。随着时间过去，敌人的可达范围越来越大，旧信息应逐渐降低权重。',example:'你想进入河道插眼，线上敌人突然消失，而队友还在塔下清兵。即便眼位就在几步之外，也可能没有人能接应。可以先等队友处理完兵线，从有信息的一侧一起进入。如果对方打野此时在另一边重新露面，风险结构发生变化，原先暂缓的行动就可以重新评估。',mistake:'复盘时不要用后来揭晓的位置责怪当时每一次谨慎。应问：当时能看到哪些证据？选择是否给错误推测留了退路？合理决策也可能遇上坏结果，信息不足却幸运逃走也不代表判断正确。',checks:['哪些是当前可见事实，哪些只是推测？','这条旧信息还限制得住敌人的位置吗？','如果猜错，撤退路线和队友接应在哪里？']},
{chapter:'all',id:'exchange',ids:['exchange','trade'],title:'资源交换：争不了这一边，下一步做什么',art:'dragon-infernal-official.jpg',scene:'己方两名队友刚回城，敌方多人已经进入河道。你看见中立目标即将被击杀，很容易选择往那里赶，却忽略了到场以后依然人数不足。',reason:'决定是否争夺，要一起看人数、状态、关键技能、进入路线和兵线。地图目标的价值很高，也不代表任何时刻都值得接战。若赶到时目标已经结束，迟到进入黑暗区域还会把单次损失变成连续阵亡。应先区分“还能组织争夺”和“只能接受损失”两种状态。',example:'确认对手多人集中在下半区后，上侧若有安全兵线或可推进的防御塔，可以取得明确收益；如果上侧同样没有安全信息，就优先清兵、保护入口并等待队友回场。交换不是必须偷到另一座塔，它也可能是保住发育和下一轮的完整阵容。不要把敌人短暂露面误解为整片野区都安全。',mistake:'另一边的资源不是自动属于你。开始交换时就要想好退出时间：对手完成目标后会往哪里走？自己再多停一会儿，会不会被包夹？如果这次目标直接威胁基地安全，守家或阻止推进可能比远端收益更紧迫。',checks:['我们能否按时、完整地进入争夺？','另一侧有哪些能确定拿走的收益？','对手结束行动后，我从哪里退出？']},
{chapter:'all',id:'win',ids:['win'],title:'胜利条件：为什么蓝方想抱团、红方想带线？',art:'lux-official.jpg',scene:'你是蓝方辅助。中路两边各有四人，你和打野手里都有控制，射手就在身后。再看上路，红方上单正带兵逼近蓝方上路外塔。你家上单守得住塔，走出去单挑却吃亏。蓝方队友点了集合，红方上单继续推线。两边都看见了同一波兵，各自在等什么？',reason:'蓝方想让前排和射手打到同一个人，打退守军后把兵送到中塔；红方想让上路的单挑优势逼来第二名防守者，给中路换出时间。上路最后露头的位置、中线能不能清掉，都会改变这轮抱团或带线的收益。',example:'蓝上清完兵，红上离开视野时，蓝方中路收住脚步，先照看射手侧面。换回起始局面，若红方关键清线技能已经用过，蓝方可以护兵进中塔，红上需要重新比较边线进度和回援时间。',mistake:'只数中路双方各有几人，容易漏看谁够得着目标，以及队友能把中线守到什么时候。',checks:['如果中路现在接战，谁先控，谁能跟上伤害，谁守住射手的侧面？','带线的人接下来能碰到塔吗？中路四人能把塔和兵线守到那一刻吗？','哪一个人消失、哪一个技能交掉，就该报信，让队友退一步或回来接线？']},
{chapter:'top',id:'solo',ids:['lead'],title:'单杀之后，为什么不一定要继续拆塔？',art:'fiora-official.jpg',scene:'你是蓝方上单，刚在红方上路外塔前完成单杀。最后一次追击用掉了位移，你只剩一小截血，身上的钱刚好够买计划中的装备。蓝方小兵还在塔外打红方小兵。击杀前，你在中路靠上河道的一侧见过敌方打野，之后就没再看到他。现在该往塔前再走一步吗？',reason:'先看蓝兵有没有进塔，再估计自己还要在线上停多久。把血量、用来撤退的位移和敌方打野最后露头的位置放在一起看，才能判断是收掉剩下的兵、直接回城，还是跟兵短暂点塔。',example:'兵已进塔、敌方打野在下路露头时，残血上单仍然需要安全的回城时间。如果赢下同一次交手时还留有血量和位移，才重新考虑磨塔。',mistake:'为了多点一下塔错过回城，对手可能先补过装备赶回来，把下一波兵推到你的塔下。',checks:['我走开之后，这波兵会进塔，还是会被红兵拦在塔外？','有人从侧面出现，我的血量够撑到退路吗？用来撤的技能还在吗？','敌方打野现在在哪里能看见？如果只有最后露头的位置，我还能在塔前站多久？']},
{chapter:'top',id:'split',ids:['split'],title:'单带还是集合：小龙团前，这波上路线还能带多久？',art:'camille-official.jpg',scene:'这条小龙你们想争。你在蓝方上路，正跟着一波蓝兵靠近红方上路外塔。四名队友在小龙坑外的己方一侧，对手还没开龙。他们能看见河口，也能沿身后的路退回来。你的传送可用，队友身后有一枚你此刻能选中的友方守卫，落点周围也安全。这时队友点了集合，你还来得及送完这波兵吗？',reason:'上路兵快到塔，对手才需要在守塔与争龙间做取舍。再看传送落点和队友退路，比较你到场需要的时间与队友还能等多久。',example:'上路兵还在己方半区时，先走往往能陪队友进河。兵已到塔也要看传送和河口。传送冷却就把步行路程算进去；队友的退路正在收窄，就要提前结束单带，判断现在落地能否接应。',mistake:'盯着龙的倒计时会漏掉更早发生的碰撞。队友发集合信号后，说明自己会从哪里来，和他们约定什么时候后撤。',checks:['我再留一波，红方能在兵碰塔前先打完小龙吗？','我从哪里走，或者传到哪里？落地后还要走多远才够得着队友？','河口谁还能退，谁会先被留住？出现什么信号，我就立刻离线？']},
{
 chapter:'jungle', id:'farm', ids:['farm','help'], art:'jarvaniv-official.jpg',
 title:'刷野还是抓人：到了三狼旁，这波上路要去吗？',
 scene:'你是蓝方打野，刚刷到上半区，站在己方三狼旁。三狼和魔沼蛙都在，你原打算先刷狼，再刷蛙。还没动手，上单就点了请求协助。红方上单跟着几只红兵越过了上河口，离自己的外塔有一段路。你要现在转上，还是先打眼前这组野？',
 reason:'从三狼切镜头到上路，看交兵点与红方外塔的距离，再看己方上单能否及时跟进。把自己赶到河口的时机和对手清完兵、开始后退的时机放在一起比较。',
 example:'蓝上状态好、控制技能可用，河口近路能走，就有机会现在转上。若近路刚被插眼，绕过去时这波兵可能早已清完；先收三狼，收完再看上路和魔沼蛙。',
 mistake:'为了已经走过的一段路继续蹲草，会让三狼和蛙再等一轮。队友跟不上、对手已经退开时，及时取消信号，回到能安全收掉的营地。',
 checks:['我从三狼走到上路时，红上还离塔多远？','我出手的那一刻，蓝上能碰到谁，手里还有什么技能？','这条路要推迟三狼和魔沼蛙多久？什么变化一发生，我就回头？']
},
{chapter:'mid',id:'clear',ids:['clear','missing'],title:'线权与游走：清完一波兵，如何使用行动窗口',art:'orianna-official.jpg',scene:'你清完中路兵线，河道暂时无人。你知道应该影响地图，却不确定是支援、做视野还是回城。下一次对手先消失，你又担心不跟过去就会让队友吃亏。',reason:'线权的价值是选择空间，不是强制游走。窗口内能完成的事情取决于剩余状态、移动距离和下一波兵。可以先向一侧靠近观察，但无需为了“做事”深入黑暗区域。回城兑现装备、与打野一起确保入口安全，也都是使用主动权的方式。',example:'对手先消失时，先向可能受影响的队友发信号，再判断路线。如果沿着同一条没有视野的小路追赶，可能被对手反蹲。己方兵线还在塔下时，先处理兵线、通过安全路线回应，通常比直接追踪更可控。若队友附近已经有明确交战且你能及时安全到达，支援价值又会提高。',mistake:'“对手消失就必须跟”忽略了到达顺序和英雄状态。也不要把推线惩罚说成必定等价：对手如果能立刻造成更大威胁，你需要重新组织支援。判断应持续更新，而不是决定一次之后直到行动结束都不再看小地图。',checks:['这个窗口够我完成什么，并安全回线？','对方消失的方向是看见的，还是猜测的？','我到达之后能提供有效人数或技能吗？']},
{chapter:'mid',id:'rotation',ids:['midlane','tower'],title:'中下路转线：外塔掉了，谁该去哪里接兵',art:'sivir-official.jpg',scene:'下路外塔被推掉后，双人组来到中路，中单也留在中路，三个人一起处理同一波兵。边路的兵线却持续进入己方区域，团队看起来抱团了，实际资源利用变差。',reason:'分线要解决两个问题：让更多兵线被安全接住，让需要协同的人靠近彼此。中路便于连接地图，但并不意味着所有人都应该长期站中。边线更长、更容易遇到侧面威胁，需要结合自保能力、敌方位置和支援条件安排，而不是只按开局分路分配。',example:'下路双人组转到中路后，中单可以评估是否去较安全的一侧接线。若敌方能快速抓边、自身缺少退出手段，就不要为了“分线正确”独自走过远。接近处兵线后退回可连接队友的位置也有价值。下一次目标靠近哪一侧，还会改变谁适合去更远的线路。',mistake:'转线不是外塔一掉就全员换位置的仪式。先沟通谁接哪波、谁需要回城，再移动，避免留下一个无人处理的空档。已经把线推到安全边界，就可以暂时从视野中消失给对手压力，不必每次都继续走到下一座塔前。',checks:['哪些线路现在没人接，谁能安全处理？','需要保护的输出能否靠近队友？','下一次目标前，谁必须提前离开边线？']},
{chapter:'bot',id:'cs',ids:['cs'],title:'双人对线：一只兵值不值得用血量去换',art:'nami-official.jpg',scene:'炮车即将残血，对面辅助向前走，你的搭档却刚后撤。你可以向前补到它，但接下来可能必须用技能或大量血量脱身。只盯着这一次补刀，就看不见后续的代价。',reason:'下路的距离是两个人共同决定的。你能接近敌人，不代表搭档也能跟上；搭档有控制，不代表你现在有技能或空间输出。每次向前之前，看双方站位能否形成配合。对方一人使用了关键技能，也要考虑另一个人的威胁，不能把局部技能窗口当成整个组合都失去反击能力。',example:'当己方搭档在附近、有可用技能且兵线允许，可以尝试在对手补刀时换血；当搭档离线、对手两人同步前压时，让出一只危险小兵可能保住下一整波的接近权。如果连续掉血迫使你在坏兵线上回城，损失通常不止刚才那次补刀。',mistake:'保守并不等于一直站在经验区外。先明确真正威胁来自哪个技能、哪个角度，站到能避开威胁但仍能获取资源的位置。对手把技能交空或两人脱节时，再重新争取空间。让步是对条件的回应，而不是永远放弃对线。',checks:['我前压时，搭档能同时参与吗？','补这只兵可能损失多少后续接线能力？','对方哪个威胁消失后，我可以重新向前？']},
{chapter:'bot',id:'fight',ids:['fight'],title:'团战输出：先找能站住的地方，再决定打谁',art:'vayne-official.jpg',scene:'团战开始时你看见敌方后排残血，向前追了几步，却被侧面出现的突进击杀。面板上你有领先装备，但没有足够存活时间把装备变成伤害。',reason:'进入团战前，给威胁排顺序：谁能越过前排、谁的控制会限制撤退、谁尚未露面。然后找一个既能攻击、又能退向队友的位置。安全位置是随技能使用和人员移动变化的区域，不是固定站在“坦克后面”就永远成立。',example:'如果敌方突进仍未露面，可以先在后侧等待，不必为了第一时间攻击牺牲退路。等对方关键进场手段交出，或者被队友限制住，再向前扩大输出范围。前排是当前唯一能安全攻击的目标时，持续攻击前排往往比绕过它追远处目标更可靠，但仍要避免为了追击走进新的控制范围。',mistake:'不要把“活下来”理解为完全不参与。判断标准是可接受风险下的持续贡献：有安全窗口时及时输出，窗口关闭时调整位置。复盘时找到导致自己无法输出的前一步站位，比单看总伤害排名更能帮助改进。',checks:['还有哪个未出现或未使用的技能能杀到我？','我后退的方向是否仍有队友和空间？','当前能安全攻击谁，什么时候可以前压？']},
{chapter:'support',id:'roam',ids:['roam'],title:'辅助游走：先安排搭档，再寻找地图机会',art:'janna-official.jpg',scene:'你看到中路对手压得很深，准备离开下路。但己方兵线正在往外推，搭档下一波想补刀就必须离开塔的保护。你的游走收益，需要把这段独处成本一起算进去。',reason:'出发前检查兵线方向、搭档状态、对方组合的进攻能力。可以沟通让搭档暂时后退，但沟通不会让危险自动消失。若对手能够直接威胁塔下，独处成本可能比几只小兵更高。离线更合适的窗口，通常来自搭档回城、兵线处理完成或对手暂时无法施压等具体条件。',example:'双方刚完成回城，搭档暂时没有危险兵线要接，你可以沿安全路线靠近中路观察。如果机会关闭，就及时返回，或在不延误回线的前提下支持一个有意义的视野。反过来，下路出现大波兵即将进塔而对手多人可能靠近时，保护搭档接线可能比远处不确定的抓人更重要。',mistake:'不要把游走距离、助攻数量当成唯一标准。有些离线只需要帮助队友安全通过入口，有些看起来成功的游走却让下路持续失去资源。给每次离线设置返回信号，例如兵线变化、对手回线或中路机会消失。',checks:['我离开后，搭档要独自应对什么？','这一趟能在有限时间内完成什么？','出现哪条信息时，我应该立即回去？']},
{chapter:'support',id:'vision',ids:['vision'],title:'视野规划：让眼位服务下一步行动',art:'jungle-ocean-official.png',scene:'目标快要出现，你带着眼位走进黑暗河道。地图上很快多出几个视野点，你却被埋伏击杀，团队随后因为少人无法争夺。眼放下去了，原本要支持的行动反而无法发生。',reason:'先确定团队下一步要从哪边进入、在哪个区域停留、需要防谁绕后，再选择能回答这些问题的视野。眼位价值与行动路径相关，不是越深越好。对方尚未出现时，先从可安全到达的位置逐步推进；有队友接应和兵线压力，才更容易扩大可控区域。',example:'队友仍在远处接线时，你可以先控制己方入口，等待协同；中野处理完兵线并向河道移动时，再一起进入，建立前方和侧翼信息。若视野发现敌方人数明显更多，应该据此调整路线或改为交换资源，而不是因为已经布置就坚持接战。',mistake:'视野不是辅助一个人的作业。队友是否让出行动时间、是否同行保护，会影响视野能否建立。旧眼位也不会永久支持当前计划；团队从下半区转向上半区时，检查的是新的行动路线是否清楚，而不是地图上还有几个眼。具体眼位与道具机制应以当前客户端为准。',checks:['这个眼位要回答哪一个行动问题？','进入区域和离开区域时，谁能接应？','看见什么情况后，我们要改变原计划？']},
{chapter:'support',id:'engage',ids:['engage'],title:'开团与保护：控制技能现在应该交给谁',art:'leona-official.jpg',scene:'敌方有人进入你的控制范围，你成功先手，却发现己方输出隔着一堵墙。控制结束后没有伤害跟进，你的位置反而变成对手最容易集火的目标。',reason:'开团需要把“命中”与“团队能跟进”拆开判断。距离、地形、队友当前动作、状态和技能，都决定这次控制能否转化为收益。先看队友，再看敌人。对方站位靠前也可能是在利用你们之间的距离诱导进场，不能只依据目标看起来容易抓就出手。',example:'如果己方主要输出正被侧翼突进威胁，你的控制留作保护，可能创造更长的输出时间。如果敌方突进已经交掉关键手段，而己方队友完成站位，则可以更积极地寻找先手。反手也能主动创造机会：让敌人先进入需要穿过的区域，再用控制切断他们的前后排。',mistake:'开团英雄不等于每一波都负责第一个进去。你的任务是让团队以有利方式交战。有时这需要站在前方威慑，有时需要退到后排附近等待。复盘一波团战时，问控制交出去之后谁获得了行动空间，而不是只数控住了几个人。',checks:['队友现在能否到达并完成跟进？','我离开保护位置后，谁会暴露？','等待对方先交关键技能，会不会更有利？']}
];
const guideAlias=Object.fromEntries(guideGroups.flatMap(g=>[g.id,...g.ids,...(g.id==='solo'?['solo']:[])].map(id=>[id,g.id])));
const chapterInfo=[['all','通用基础','先读懂地图如何运转，再思考自己的位置。','rift-official.jpg'],['top','上单','兵线是起点，优势最终要兑现到整张地图。','fiora-official.jpg'],['jungle','打野','把机会放进路线，把收益和代价放在一起。','jarvaniv-official.jpg'],['mid','中单','利用短暂的主动权，连接两侧战场。','orianna-official.jpg'],['bot','下路','在双人配合中获取资源，在团战中保持输出。','vayne-official.jpg'],['support','辅助','让队友安全行动，让信息改变下一步。','janna-official.jpg']];
// Keep position-specific examples within their own long-form guide.
const laneVariants=[
 {
   source:'wave', id:'top-recall', chapter:'top', ids:['recall'],
   title:'上路兵线与回城：这波可以直接回，还是值得再留一波？',
   scene:'你在蓝方上路，双方外塔都还在。刚换完一轮血，钱够买计划里的装备，状态还能再处理一波兵。先假设买完要从泉水走回上路。把镜头留在兵线上：你不再出手的话，下一波兵会在谁的塔前碰头？',
   reason:'先看两边还活着的小兵和下一波援兵，再看对手能否在红方塔外把蓝兵留下。把步行或传送回到交兵点的时间算进去，就能估计直接回城会错过什么。',
   example:'红兵慢慢推向蓝方，步行也可能接住下一波。蓝兵被拦在红塔外时，安全多留一波有机会解线；对手走远、蓝兵能自行进塔时，又可以提早回城。',
   mistake:'传送能缩短从泉水到上塔的时间。落地后走不进兵线，照样可能被对手控在经验区外。',
   checks:['我一停手，哪边的小兵会活下来？下一波援兵会在塔内还是塔外接上？','对手现在能不能把蓝兵留在红塔前？我有状态、有视野把整波送进去吗？','走回来能接到哪些兵？传到上塔再走到交兵点，来得及改变什么？']
 },
 {source:'exchange',id:'jungle-exchange',chapter:'jungle',ids:['trade'],title:'目标取舍与资源交换：争不了这一边，另一边做什么'},
 {source:'rotation',id:'bot-rotation',chapter:'bot',ids:['tower'],title:'推掉一塔后的转线：把发育与地图目标接起来'}
];
for(const v of laneVariants){const original=guideGroups.find(g=>g.id===v.source);guideGroups.push({...original,...v});original.ids=original.ids.filter(id=>!v.ids.includes(id));for(const old of v.ids)guideAlias[old]=v.id}
const exchangeStudy = guideGroups.find(group => group.id === 'exchange');
exchangeStudy.title = '地图资源交换：小龙争不了，另一边能换什么？';
exchangeStudy.scene = '你在蓝方。己方下路双人组刚刚回城，河道眼看见敌方打野正和下路双人组打小龙。己方中单正在接线，上单刚把一波兵送到敌方上路外塔，打野还在己方上半野区。敌方上单露在塔下，中单露在中路。如果你来给队友发下一条信号，会点在哪里？';
const docOrder={all:['wave','info','exchange','win'],top:['top-recall','solo','split'],jungle:['farm','jungle-exchange'],mid:['clear','rotation'],bot:['cs','bot-rotation','fight'],support:['roam','vision','engage']};
const readingDocs=chapterInfo.map(([id,name,desc,art])=>({id,role:id,title:id==='all'?'通用思路：从兵线到胜利条件':name+'通用思路：'+({top:'对线、优势与边路',jungle:'路线、支援与资源',mid:'线权、游走与转线',bot:'配合、发育与输出',support:'游走、视野与保护'})[id],desc,art,groups:docOrder[id].map(key=>guideGroups.find(g=>g.id===key))}));
function docLink(id,section=''){return (id==='all'?'#/guide/all':'#/role/'+id)+(section?'/'+section:'')}
function handLink(id){if(id==='intro'||id==='all')return docLink('all');if(id.startsWith('chapter-'))return docLink(id.slice(8));const g=guideGroups.find(g=>g.id===(guideAlias[id]||id));return g?docLink(g.chapter,g.id):docLink('all')}
function topicHTML(g) {
  const heading = `<div class="topic-heading"><h2>${g.title}</h2><button data-save-guide="${g.id}">${saved.includes(g.id)?'★ 已收藏':'☆ 收藏本节'}</button></div>`;
  if (g.id === 'wave') {
    return `<section class="guide-topic wave-topic" id="wave">${heading}${renderWaveStudy()}</section>`;
  }
  if (g.id === 'info') {
    return `<section class="guide-topic" id="info">${heading}${renderInfoStudy()}</section>`;
  }
  if (g.id === 'exchange') {
    return `<section class="guide-topic" id="exchange">${heading}${renderExchangeStudy(g.scene)}</section>`;
  }
  if (g.id === 'win') {
    return `<section class="guide-topic" id="win">${heading}${renderWinStudy(g.scene, g.checks)}</section>`;
  }
  if (g.id === 'farm') {
    return `<section class="guide-topic" id="farm">${heading}${renderFarmStudy(g.scene, g.checks)}</section>`;
  }
  if (g.id === 'top-recall') {
    return `<section class="guide-topic" id="top-recall">${heading}${renderTopRecallStudy(g.scene, g.checks)}</section>`;
  }
  if (g.id === 'solo') {
    return `<section class="guide-topic" id="solo">${heading}${renderSoloStudy(g.scene, g.checks)}</section>`;
  }
  if (g.id === 'split') {
    return `<section class="guide-topic" id="split">${heading}${renderSplitStudy(g.scene, g.checks)}</section>`;
  }
  return `<section class="guide-topic" id="${g.id}">${heading}<div class="scenario"><span>具体局面 · 教学情境</span><p>${g.scene}</p></div><h3>先建立判断：为什么这样考虑</h3><p>${g.reason}</p>${g.ids.map(old=>{const a=originalArticles.find(a=>a.id===old);return details[old]?`<div class="merged-note"><h3>${a.title}</h3>${details[old].map((p,i)=>`<p><strong>${a.sections[i]}。</strong>${p}</p>`).join('')}</div>`:''}).join('')}<h3>条件变了，选择如何变化</h3><p>${g.example}</p>${['vision','rotation'].includes(g.id)?`<figure class="book-art"><img src="assets/${g.art}" alt="Riot Games 官方专题美术" loading="lazy"><figcaption>官方美术 · 氛围配图，不表示案例中敌人的位置</figcaption></figure>`:''}<h3>常见误区与复盘方法</h3><p>${g.mistake}</p><div class="takeaway"><p class="eyebrow">下次遇到，先检查</p><ul>${g.checks.map(t=>`<li>${t}</li>`).join('')}</ul></div></section>`}
function bookToc(doc) {
  return doc.groups.map(group => `
    <a href="${docLink(doc.id, group.id)}" data-jump="${group.id}">${group.title.split('：')[0]}</a>
  `).join('');
}

const narrowReadingLayout = matchMedia('(max-width: 800px)');

function handbook(doc) {
  const isGeneral = doc.id === 'all';
  const laneName = isGeneral ? '通用基础' : roles.find(role => role.id === doc.id).name;
  const contents = bookToc(doc);
  const versionNote = {
    all: '兵线与回城、信息与风险、地图资源交换、胜利条件图文更新于 2026-12-02',
    top: '上路兵线与回城、单杀之后的拆塔判断、单带还是集合图文更新于 2026-12-02',
    jungle: '刷野还是抓人图文更新于 2026-12-02，目标取舍与资源交换整理于 2026-11-12'
  }[doc.id] || '内容整理于 2026-11-12';
  const positionLabel = isGeneral ? '选择位置' : '切换位置';
  return `
    <section id="intro" class="book-cover" style="--cover-art:url('assets/${doc.art}')">
      <div class="cover-line"><span>${isGeneral ? '通用篇' : laneName + '篇'}</span><button data-choose-role>${positionLabel}</button></div>
      <h1>${doc.title}</h1><p>${doc.desc}</p>
    </section>
    <nav id="reading-menu" class="floating-toc" aria-label="浮动文章目录" hidden>
      <div class="floating-heading"><strong>${laneName} · 本篇目录</strong><button data-close-toc>收起目录</button></div>
      <div class="floating-links">${contents}</div>
    </nav>
    <div class="book-layout" data-document="${doc.id}">
      <aside class="book-toc"><details ${narrowReadingLayout.matches ? '' : 'open'}>
        <summary>本篇目录 <span>· ${doc.groups.length} 节</span></summary>
        <div class="section-links">${contents}</div>
      </details></aside>
      <article class="book-body">
        ${doc.groups.map(topicHTML).join('')}
        <section class="sources"><h2>继续阅读</h2>
          ${isGeneral ? '<button data-choose-role>选择你的位置</button>' : `<p><a href="${docLink('all')}">读通用思路</a></p><button data-choose-role>阅读其他位置</button>`}
          <p class="source-note">基础规则参考 <a href="https://www.leagueoflegends.com/en-us/how-to-play/">Riot 官方入门说明</a>。<a href="assets/credits.html">美术来源与署名</a></p>
          <p class="version-note">适用于召唤师峡谷常规对局 · ${versionNote} · 最后专业审核尚未完成。</p>
          <details class="correction"><summary>记录内容纠错意见</summary><p>请写明小标题、问题与建议依据。记录将下载到本机。</p><textarea id="book-feedback" aria-label="内容纠错意见"></textarea><button id="book-download">下载纠错记录</button></details>
        </section>
      </article>
    </div>
    <button class="book-back-top" data-show-toc aria-controls="reading-menu" aria-expanded="false" hidden>☰ 目录</button>`;
}

let lastBookY = 0;
let bookScrollTimer;
let swipeStart = null;
let keepMenuDuringMomentum = false;
let readingSection = '';

function toggleFloatingToc(show) {
  const menu = document.getElementById('reading-menu');
  if (!menu) return;
  menu.hidden = !show;
  document.querySelector('[data-show-toc]').setAttribute('aria-expanded', String(show));
}

function markSection(key) {
  if (readingSection === key) return;
  readingSection = key;
  document.querySelectorAll('[data-jump]').forEach(link => {
    if (link.dataset.jump === key) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function updateReadingPosition(layout) {
  const sections = layout.querySelectorAll('.guide-topic');
  let current = sections[0].id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top > 150) break;
    current = section.id;
  }
  markSection(current);
  const pastContents = layout.getBoundingClientRect().top < -50;
  document.querySelector('[data-show-toc]').hidden = !pastContents;
  if (!pastContents) toggleFloatingToc(false);
  return pastContents;
}

function jumpToReading(doc, key) {
  const layout = document.querySelector('.book-layout');
  const section = doc.groups.find(group => group.id === key);
  keepMenuDuringMomentum = false;
  toggleFloatingToc(false);
  if (section) document.getElementById(key).scrollIntoView({behavior:'instant', block:'start'});
  else window.scrollTo({top:0, behavior:'instant'});
  lastBookY = window.scrollY;
  updateReadingPosition(layout);
  saveStore('rift-reading-location', {doc:doc.id, section:section?.id || 'intro'});
}

function downloadReadingFeedback(doc) {
  const feedback = document.querySelector('#book-feedback').value.trim();
  if (!feedback) return toast('请填写纠错意见');
  const url = URL.createObjectURL(new Blob([doc.title, '\n', feedback], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = '峡谷思路志-纠错.txt';
  link.click();
  URL.revokeObjectURL(url);
}

function renderReading(id = 'all', section = '') {
  const doc = readingDocs.find(item => item.id === id) || readingDocs[0];
  if (document.querySelector('.book-layout')?.dataset.document !== doc.id) {
    app.innerHTML = handbook(doc);
    if (doc.id === 'all') {
      bindInfoFigure();
      bindExchangeFigure();
      bindWinFigure();
    }
    if (doc.id === 'jungle') bindFarmFigure();
    if (doc.id === 'top') {
      bindTopRecallFigure();
      bindSoloFigure();
      bindSplitFigure();
    }
    readingSection = '';
  }
  document.title = `${doc.title} · 峡谷思路志`;
  document.querySelector('#saved-count').textContent = saved.length || '';
  document.querySelectorAll('[data-nav]').forEach(link => link.classList.toggle('current', link.dataset.nav === 'library' && doc.id === 'all'));
  requestAnimationFrame(() => {
    if (document.querySelector('.book-layout')?.dataset.document === doc.id) jumpToReading(doc, section);
  });
  document.querySelectorAll('[data-jump]').forEach(link => {
    link.onclick = event => {
      event.preventDefault();
      const key = link.dataset.jump;
      if (narrowReadingLayout.matches) document.querySelector('.book-toc details').open = false;
      history.replaceState(null, '', docLink(doc.id, key));
      jumpToReading(doc, key);
      const heading = document.querySelector(`#${key} h2`);
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    };
  });
  const menuButton = document.querySelector('[data-show-toc]');
  menuButton.onclick = () => {
    toggleFloatingToc(true);
    document.querySelector('.floating-links [aria-current]')?.focus({preventScroll:true});
  };
  document.querySelector('[data-close-toc]').onclick = () => {
    keepMenuDuringMomentum = false;
    toggleFloatingToc(false);
    menuButton.focus({preventScroll:true});
  };
  document.querySelectorAll('[data-save-guide]').forEach(button => {
    button.onclick = () => {
      const key = button.dataset.saveGuide;
      saved = saved.includes(key) ? saved.filter(item => item !== key) : [...saved, key];
      saveStore('rift-saved', saved);
      button.textContent = saved.includes(key) ? '★ 已收藏' : '☆ 收藏本节';
      document.querySelector('#saved-count').textContent = saved.length || '';
      toast(saved.includes(key) ? '已收藏本节' : '已取消收藏');
    };
  });
  document.querySelector('#book-download').onclick = () => downloadReadingFeedback(doc);
  bindRoleChooser();
}

function renderHandbook(target) {
  const key = guideAlias[target] || target;
  const group = guideGroups.find(item => item.id === key);
  const oldChapter = key?.startsWith('chapter-') ? key.slice(8) : 'all';
  renderReading(group?.chapter || oldChapter, group?.id);
}

narrowReadingLayout.addEventListener('change', event => {
  const details = document.querySelector('.book-toc details');
  if (details) details.open = !event.matches;
});
window.addEventListener('scroll', () => {
  const layout = document.querySelector('.book-layout');
  if (!layout) return;
  const pastContents = updateReadingPosition(layout);
  const delta = window.scrollY - lastBookY;
  if (Math.abs(delta) >= 24) {
    if (pastContents && !keepMenuDuringMomentum) toggleFloatingToc(delta < 0);
    lastBookY = window.scrollY;
  }
  clearTimeout(bookScrollTimer);
  bookScrollTimer = setTimeout(() => {
    saveStore('rift-reading-location', {doc:layout.dataset.document, section:window.scrollY ? readingSection : 'intro'});
  }, 220);
}, {passive:true});
window.addEventListener('touchstart', event => {
  swipeStart = event.touches[0]?.clientY;
  keepMenuDuringMomentum = false;
}, {passive:true});
window.addEventListener('touchend', event => {
  const layout = document.querySelector('.book-layout');
  if (!layout || swipeStart == null || layout.getBoundingClientRect().top >= -50) return;
  if (swipeStart - event.changedTouches[0].clientY > 36) {
    keepMenuDuringMomentum = true;
    toggleFloatingToc(true);
  }
  swipeStart = null;
}, {passive:true});
window.addEventListener('wheel', () => { keepMenuDuringMomentum = false; }, {passive:true});
articles.splice(0,articles.length,...guideGroups.map(g=>({id:g.id,role:g.chapter,also:[],title:g.title,topic:'长文小节',desc:g.scene.slice(0,65)+'…',sections:g.checks,time:Math.max(3,Math.ceil((g.scene+g.reason+g.example+g.mistake+g.ids.map(id=>(details[id]||[]).join('')).join('')).length/280)),art:g.art})));
