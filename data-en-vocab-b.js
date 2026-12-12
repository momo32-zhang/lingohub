// 英语 6.5–7.0 学术词库 N–Z + 主题词
(function () {
  function addDeck(title, text) {
    var items = [];
    text.trim().split("\n").forEach(function (line) {
      if (!line) return;
      var i = line.indexOf("|");
      if (i < 0) return;
      var w = line.slice(0, i).trim();
      var m = line.slice(i + 1).trim();
      if (w && m) items.push({ w: w, p: "", m: m });
    });
    VOCAB_BANK.en.push({ title: title, items: items });
  }

  addDeck("学术词族 2 (N–Z)", `
negative|负面的；否定的
neglect|忽视
network|网络
neutral|中立的
nevertheless|然而
norm|规范
normal|正常的
notion|概念；观念
notwithstanding|尽管
novel|新颖的；小说
objective|目标；客观的
obtain|获得
obvious|明显的
obviously|显然
occupy|占据
occupation|职业；占领
occur|发生
occurrence|发生；事件
odd|奇怪的；奇数的
offset|抵消
ongoing|持续的；进行中的
option|选项
orient|使适应；定位
orientation|方向；定位
outcome|结果
output|输出；产量
overall|总体的
overlap|重叠
overseas|海外的
panel|小组；面板
paradigm|范式
paragraph|段落
parallel|平行的；类似的
parameter|参数
participate|参与
participation|参与
partner|伙伴；合伙人
passive|被动的
perceive|感知；认为
perception|认知；看法
percent|百分比
period|时期；周期
persist|坚持；持续
persistent|持续的；执着的
perspective|视角；观点
phase|阶段
phenomenon|现象
philosophy|哲学
physical|身体的；物理的
plus|加上；另外
policy|政策
portion|部分
pose|构成（威胁）；摆姿势
positive|积极的；正面的
potential|潜在的；潜力
practitioner|从业者
precede|先于
preceding|之前的
precise|精确的
precision|精确
predict|预测
prediction|预测
predominant|主要的
preliminary|初步的
presume|假定
presumably|大概
previous|之前的
previously|先前
primary|主要的；初级的
prime|首要的；黄金时期
principal|主要的；校长
principle|原则
prior|在前的
priority|优先事项
proceed|继续；进行
process|过程；处理
professional|专业的；专业人士
prohibit|禁止
project|项目；投射
promote|促进；推广；晋升
promotion|促进；晋升
proportion|比例
prospect|前景
protocol|协议；规程
psychology|心理学
publication|出版物；发表
publish|出版；发表
purchase|购买
pursue|追求；从事
pursuit|追求
qualitative|定性的
quantitative|定量的
quote|引用；报价
radical|激进的；根本的
random|随机的
range|范围；排列
ratio|比率
rational|理性的
react|反应
reaction|反应
recover|恢复
recovery|恢复
refine|提炼；改进
regime|政权；体制
region|地区
regional|地区的
register|登记；注册
regulate|规范；调节
regulation|规章；调节
reinforce|加强
reject|拒绝
rejection|拒绝
relax|放松
release|释放；发布
relevant|相关的
relevance|相关性
reliable|可靠的
reliance|依赖
reluctant|不情愿的
require|要求
requirement|要求
research|研究
reside|居住；存在于
resident|居民
residential|居住的
resolve|解决
resolution|解决；决议
resource|资源
respond|回应
response|回应
restore|恢复；修复
restrain|限制；抑制
restrict|限制
restriction|限制
retain|保留
reveal|揭示
revenue|收入；税收
reverse|逆转；相反
revise|修改；复习
revision|修改；复习
revolution|革命
rigid|僵化的；严格的
role|角色；作用
route|路线
scenario|情景；方案
schedule|日程；安排
scheme|计划；方案
scope|范围
section|部分；章节
sector|部门；行业
secure|安全的；确保
security|安全
seek|寻求
select|选择
selection|选择
sequence|顺序；序列
series|系列
session|会议；一段时间
shift|转变；轮班
significant|显著的；重要的
significance|重要性
similar|相似的
similarity|相似性
simulate|模拟
simulation|模拟
site|地点；网站
so-called|所谓的
sole|唯一的
somewhat|有点
source|来源
specific|具体的；特定的
specify|明确说明
specification|规格
sphere|领域；球体
stable|稳定的
stability|稳定
statistic|统计数字
statistical|统计的
status|地位；状态
straightforward|直接的；简单的
strategy|策略
strategic|战略的
stress|压力；强调
structure|结构
structural|结构的
style|风格
submit|提交
submission|提交
subsequent|随后的
subsequently|随后
subsidy|补贴
substitute|替代
successor|继任者
sufficient|充足的
sufficiency|充足
sum|总和
summary|总结
summarize|总结
supplement|补充
survey|调查；概述
survive|幸存；存活
survival|生存
suspend|暂停；中止
sustain|维持；支撑
sustainable|可持续的
sustainability|可持续性
symbol|象征；符号
symbolic|象征的
target|目标；针对
task|任务
team|团队
technical|技术的
technique|技巧；技术
technology|技术
technological|技术的
temporary|临时的
tense|紧张的；时态
terminate|终止
text|文本
theme|主题
theory|理论
theoretical|理论的
thereby|由此
thesis|论点；论文
topic|话题
trace|追溯；痕迹
tradition|传统
traditional|传统的
transfer|转移；调动
transform|转变
transformation|转变
transit|运输；中转
transition|过渡
transmit|传输；传播
transmission|传输；传播
transport|运输
trend|趋势
trigger|触发
ultimate|最终的
ultimately|最终
undergo|经历
underline|强调；下划线
undertake|承担；着手
uniform|统一的；制服
unique|独特的
unity|统一；团结
universe|宇宙
unlike|与…不同
vary|变化；不同
variation|变化；变异
varied|多样的
variety|多样；种类
vehicle|车辆；工具
version|版本
via|经由；通过
violate|违反
violation|违反
virtual|虚拟的；实际上的
virtually|实际上；几乎
visible|可见的
visible to|对…可见
vision|愿景；视力
visual|视觉的
vital|至关重要的
volume|体积；卷；量
voluntary|自愿的
volunteer|志愿者；自愿
welfare|福利
whereas|然而；鉴于
widespread|广泛的
withdraw|撤回；提取
withdrawal|撤回；提款
worthwhile|值得的
`);

  addDeck("雅思话题：教育", `
curriculum|课程体系
syllabus|教学大纲
tuition|学费；教学
literacy|读写能力
numeracy|计算能力
pedagogy|教学法
vocational|职业的
apprenticeship|学徒制
scholarship|奖学金
graduate|毕业生；毕业
undergraduate|本科生
postgraduate|研究生
qualification|资格；学历
credential|资格证书
assessment|评估
exam-oriented|应试导向的
rote learning|死记硬背
critical thinking|批判性思维
self-directed learning|自主学习
lifelong learning|终身学习
tuition fees|学费
student loan|学生贷款
dropout|辍学；退学
enrolment|入学；注册
attendance|出勤
discipline|纪律；学科
extracurricular|课外的
curriculum design|课程设计
standardized test|标准化考试
educational equity|教育公平
academic performance|学业表现
literacy rate|识字率
boarding school|寄宿学校
compulsory education|义务教育
higher education|高等教育
tertiary education|高等教育
distance learning|远程学习
blended learning|混合式学习
mentor|导师；指导者
peer review|同行评议
thesis|论文
dissertation|学位论文
plagiarism|抄袭
academic integrity|学术诚信
`);

  addDeck("雅思话题：环境", `
climate change|气候变化
global warming|全球变暖
greenhouse gas|温室气体
carbon emission|碳排放
carbon footprint|碳足迹
fossil fuel|化石燃料
renewable energy|可再生能源
solar energy|太阳能
wind power|风能
hydropower|水电
biodiversity|生物多样性
ecosystem|生态系统
deforestation|森林砍伐
desertification|荒漠化
pollution|污染
contamination|污染
emission|排放
exhaust|废气
landfill|垃圾填埋场
recycling|回收
biodegradable|可生物降解的
sustainable development|可持续发展
conservation|保护；节约
endangered species|濒危物种
habitat|栖息地
extinction|灭绝
natural resources|自然资源
resource depletion|资源枯竭
overconsumption|过度消费
environmental degradation|环境退化
ecological balance|生态平衡
food chain|食物链
ozone layer|臭氧层
acid rain|酸雨
marine pollution|海洋污染
plastic waste|塑料垃圾
air quality|空气质量
water scarcity|水资源短缺
wildlife|野生动物
green energy|绿色能源
carbon neutral|碳中和
eco-friendly|环保的
`);

  addDeck("雅思话题：科技与社会", `
artificial intelligence|人工智能
automation|自动化
algorithm|算法
big data|大数据
data privacy|数据隐私
surveillance|监控
digital divide|数字鸿沟
social media|社交媒体
online platform|在线平台
cybersecurity|网络安全
innovation|创新
technological advancement|技术进步
disruptive technology|颠覆性技术
digital literacy|数字素养
e-commerce|电子商务
remote work|远程办公
telecommuting|远程办公
gig economy|零工经济
urbanization|城市化
ageing population|人口老龄化
birth rate|出生率
life expectancy|预期寿命
inequality|不平等
wealth gap|贫富差距
social mobility|社会流动性
gender equality|性别平等
diversity|多样性
inclusion|包容
cultural heritage|文化遗产
globalization|全球化
consumerism|消费主义
materialism|物质主义
well-being|幸福感；福祉
mental health|心理健康
public health|公共卫生
welfare system|福利制度
public transport|公共交通
infrastructure|基础设施
smart city|智慧城市
sustainable city|可持续城市
community|社区
civic engagement|公民参与
`);

  addDeck("雅思话题：句作与经济", `
employment|就业
unemployment|失业
workforce|劳动力
labour market|劳动力市场
productivity|生产力
efficiency|效率
innovation-driven|创新驱动的
entrepreneurship|创业
start-up|初创公司
small business|小企业
multinational|跨国公司
outsourcing|外包
offshoring|离岸外包
job security|工作保障
career prospect|职业前景
work-life balance|工作与生活平衡
burnout|过度疲劳；职业倦怠
inflation|通货膨胀
recession|经济衰退
economic growth|经济增长
GDP|国内生产总值
interest rate|利率
investment|投资
stock market|股市
consumer spending|消费支出
supply and demand|供需
minimum wage|最低工资
salary|薪水
wage|工资
income tax|所得税
fiscal policy|财政政策
monetary policy|货币政策
trade deficit|贸易逆差
tariff|关税
global trade|全球贸易
competitiveness|竞争力
monopoly|垄断
privatization|私有化
public sector|公共部门
private sector|私营部门
`);
})();
