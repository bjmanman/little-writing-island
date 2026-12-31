export type PostCategory = 'chinese' | 'english'

export interface Post {
  slug: string
  title: string
  excerpt: string
  date: string
  category: PostCategory
  topic: string
  content: string[]
}

export const categoryNames: Record<PostCategory, string> = {
  chinese: '中文习作',
  english: 'English Notes',
}

export const posts: Post[] = [
  {
    slug: 'little-things-in-my-week',
    title: 'The Little Things in My Week',
    excerpt: 'A week is made of small moments: a warm breakfast, a new word, and a walk with my family.',
    date: '2026-12-20',
    category: 'english',
    topic: 'My Week',
    content: [
      'This week, I noticed three little things that made me happy. They were not big events, but they made my week feel special.',
      'On Monday, I learned the word “glow.” Our teacher said that a candle can glow. That evening, I saw the sunset glow behind the buildings. I was happy because my new word appeared in real life.',
      'On Wednesday, I helped water a small plant. Two drops of water stayed on its leaves. They looked like tiny glass balls. I checked the plant again after dinner, and the drops were gone.',
      'On Saturday, I took a walk with my family. We did not go anywhere new, but I found a round stone near the path. I picked it up, looked at it carefully, and then left it there for someone else to find.',
      'I used to think a good week needed something exciting. Now I think I only need to slow down and look around. Little things are everywhere.',
    ],
  },
  {
    slug: 'after-the-rain',
    title: '雨停以后',
    excerpt: '雨把世界洗了一遍，也把平常的小路变成了新的观察场。',
    date: '2026-12-18',
    category: 'chinese',
    topic: '观察日记',
    content: [
      '下午，雨终于停了。我推开窗，先闻到了一股湿湿的泥土味。楼下的小路深一块、浅一块，像一张还没有干透的水彩画。',
      '我沿着路边慢慢走。一片叶子贴在水洼旁，边缘卷卷的，像一只绿色的小船。风一吹，水面晃起来，小船也跟着轻轻点头。',
      '墙角有一只蜗牛。它爬得很慢，身后却留下一条亮亮的线。我蹲下来看了一会儿，没有碰它。原来“慢”也有自己的节奏。',
      '走到树下时，一滴水落在我的鼻尖上。我抬头一看，树叶里还藏着许多小水珠。它们等风来，再一个一个跳下来。',
      '回家的路上，我觉得这条走过很多次的小路忽然变大了。不是因为路变了，而是因为我今天看得比以前仔细。',
    ],
  },
  {
    slug: 'my-small-garden',
    title: 'My Small Garden',
    excerpt: 'I do not have a big garden, but I have a pot, some soil, and something green to look after.',
    date: '2026-12-15',
    category: 'english',
    topic: 'Nature',
    content: [
      'My garden is very small. It is just one brown pot near the window. There are three green plants in it, and each one looks different.',
      'The tallest plant has thin leaves. The shortest one has round leaves. The last plant is only a little sprout, but it is my favorite because I saw it come out of the soil.',
      'Every morning, I check the soil with my finger. If it feels dry, I add a little water. If it is still wet, I wait. Looking after a plant means learning to wait.',
      'Sometimes I talk to the sprout when nobody is around. I tell it about my day. It never answers, but its new leaf feels like a quiet hello.',
      'My garden may be small, but it gives me a big job. It teaches me to notice, to care, and to be patient.',
    ],
  },
  {
    slug: 'small-experiment',
    title: '我给自己做了一次实验',
    excerpt: '如果读书时不同时看平板，我能记住更多内容吗？我认真地试了七天。',
    date: '2026-12-08',
    category: 'chinese',
    topic: '生活记录',
    content: [
      '前几天，我发现自己读书时总想看平板。书页翻了不少，故事却常常记不住。于是，我给自己做了一次小实验：连续七天，读书前把平板放到客厅。',
      '第一天最难。我读了不到十分钟，就想起了平板里的游戏。我把这个念头记在本子上，然后接着读。奇怪的是，写完以后，那个念头好像没有那么着急了。',
      '第三天，我能一口气读完一个章节。为了检查自己有没有读懂，我合上书，试着把故事讲给玩具熊听。讲到一半卡住了，我就知道那一页还要再读一次。',
      '第七天，我没有特意数读了多少页，而是记下了三个最喜欢的人物和两处不懂的地方。本子上第一次有了我自己的问题。',
      '这次实验没有让我突然变成“读书大王”，但它让我找到了一种更安静、更踏实的读法。下周，我还想继续试。',
    ],
  },
  {
    slug: 'a-walk-after-rain',
    title: 'A Walk After the Rain',
    excerpt: 'The same street looks different when the rain stops. I took a slow walk and found four tiny surprises.',
    date: '2026-12-03',
    category: 'english',
    topic: 'Observation',
    content: [
      'After the rain, the street looked darker and brighter at the same time. The road was dark with water, but the sky was bright again.',
      'My first surprise was a leaf floating in a puddle. It turned slowly whenever the wind blew. I imagined it was a little boat looking for a harbor.',
      'Then I heard drops falling from a tree. Plip, plop. One drop landed on my shoe. I looked up, but the tree did not say sorry.',
      'Near the wall, I found a snail drawing a silver line on the ground. I stood still and watched. It was slow, but it knew exactly where to go.',
      'When I got home, my shoes were a little wet and my notebook was full. It was only a short walk, but I brought many things back with me.',
    ],
  },
  {
    slug: 'grandmas-basket',
    title: '外婆的竹篮',
    excerpt: '竹篮装过蔬菜、毛线和野花，也装着许多看起来不起眼的日子。',
    date: '2026-11-26',
    category: 'chinese',
    topic: '人物与亲情',
    content: [
      '外婆家门后挂着一个竹篮。它的颜色已经变深，提手也被磨得发亮。篮底有一根竹条翘起来，外婆用细绳把它缠好了。',
      '小时候，我以为竹篮只是用来买菜的。外婆把它挎在手臂上，回来时，里面总有青菜、胡萝卜和一袋热乎乎的馒头。',
      '有一次下雨，我不能出去玩，外婆便把竹篮放到桌上。里面没有菜，只有几团毛线、两根棒针和一颗纽扣。她教我绕线，我绕得歪歪扭扭，她却说：“先做成一团，也不错。”',
      '后来我们去郊外，竹篮又装进了一把野花。回到家，外婆把花插进玻璃瓶，把篮子轻轻拍干净，挂回门后。',
      '现在我看到那个竹篮，就会想到菜叶上的水、毛线团的触感和野花淡淡的香。原来一个普通的东西，也能把许多日子装在一起。',
    ],
  },
  {
    slug: 'book-i-want-to-visit',
    title: 'The Book I Want to Visit',
    excerpt: 'If I could step into one book, I would choose a place with a forest, a small house, and a kind mystery.',
    date: '2026-11-20',
    category: 'english',
    topic: 'Reading',
    content: [
      'If I could visit a book, I would not need a plane or a train. I would just open the first page and step inside.',
      'I would choose a story with a quiet forest. There would be a narrow path under the trees and a small wooden house beside a stream. Smoke would rise from the chimney.',
      'Before entering the house, I would knock twice. I hope the person inside would be friendly and offer me warm soup. We could talk about the animals in the forest.',
      'Of course, every good story needs a problem. Mine would be a small one: a lost red scarf. I would follow clues, ask questions, and return it to its owner.',
      'At the end of the day, I would come back through the last page. The book would look the same on my desk, but I would know that I had been somewhere.',
    ],
  },
  {
    slug: 'if-i-were-a-seed',
    title: '假如我是一粒种子',
    excerpt: '我要做的第一件事不是开花，而是在看不见的地方，认真长出第一条根。',
    date: '2026-11-12',
    category: 'chinese',
    topic: '想象作文',
    content: [
      '假如我是一粒种子，我会住在一间泥土做成的小屋里。屋里很暗，也很安静，没有窗户，但我能听见雨水从远处走来。',
      '刚开始，我可能会着急。大家都盼望我发芽，可我还不知道天空是什么样子。于是我决定先做一件重要的事：长出一条根。',
      '根向下走，碰到小石子就绕一绕，遇到干土就再等一等。没有人给它鼓掌，它却一天比一天更稳。',
      '有一天，我的嫩芽终于顶开泥土。光一下子涌过来，我眯起眼睛，看见一只瓢虫正从旁边经过。原来世界比我想象的还要大。',
      '假如我是一粒种子，我不会一直问什么时候开花。我会先喝一口水，再长一片叶子。因为每一个看起来很慢的日子，都在帮我向上生长。',
    ],
  },
]

export const writingPrompts = [
  '写一写：今天有什么小东西，是你昨天没有注意到的？',
  '假如书包里多了一扇小门，门后会有什么？',
  '选一位家人，用一个物品写出你和TA的故事。',
  'Write about a small moment that made you smile this week.',
  'Look out of the window. Describe five things without using “beautiful”.',
  'If your favorite book had one more chapter, what would happen?',
]

export function formatDate(date: string) {
  return date.replaceAll('-', '.')
}

export function readingTime(post: Post) {
  const text = post.content.join('')
  const amount = post.category === 'chinese'
    ? Math.ceil(text.length / 400)
    : Math.ceil(text.split(/\s+/).length / 180)
  return Math.max(1, amount)
}
