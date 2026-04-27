import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import payList from '../pages/pay'

import huozhuList from '../pages/huozhu/list'
import huozhuDetail from '../pages/huozhu/detail'
import huozhuAdd from '../pages/huozhu/add'
import sijiList from '../pages/siji/list'
import sijiDetail from '../pages/siji/detail'
import sijiAdd from '../pages/siji/add'
import diaoduyuanList from '../pages/diaoduyuan/list'
import diaoduyuanDetail from '../pages/diaoduyuan/detail'
import diaoduyuanAdd from '../pages/diaoduyuan/add'
import huowuleixingList from '../pages/huowuleixing/list'
import huowuleixingDetail from '../pages/huowuleixing/detail'
import huowuleixingAdd from '../pages/huowuleixing/add'
import quyuList from '../pages/quyu/list'
import quyuDetail from '../pages/quyu/detail'
import quyuAdd from '../pages/quyu/add'
import chexingList from '../pages/chexing/list'
import chexingDetail from '../pages/chexing/detail'
import chexingAdd from '../pages/chexing/add'
import yunlixinxiList from '../pages/yunlixinxi/list'
import yunlixinxiDetail from '../pages/yunlixinxi/detail'
import yunlixinxiAdd from '../pages/yunlixinxi/add'
import yunshudingdanList from '../pages/yunshudingdan/list'
import yunshudingdanDetail from '../pages/yunshudingdan/detail'
import yunshudingdanAdd from '../pages/yunshudingdan/add'
import quxiaodingdanList from '../pages/quxiaodingdan/list'
import quxiaodingdanDetail from '../pages/quxiaodingdan/detail'
import quxiaodingdanAdd from '../pages/quxiaodingdan/add'
import jiedanxinxiList from '../pages/jiedanxinxi/list'
import jiedanxinxiDetail from '../pages/jiedanxinxi/detail'
import jiedanxinxiAdd from '../pages/jiedanxinxi/add'
import chufaxinxiList from '../pages/chufaxinxi/list'
import chufaxinxiDetail from '../pages/chufaxinxi/detail'
import chufaxinxiAdd from '../pages/chufaxinxi/add'
import daodazhuanghuodiList from '../pages/daodazhuanghuodi/list'
import daodazhuanghuodiDetail from '../pages/daodazhuanghuodi/detail'
import daodazhuanghuodiAdd from '../pages/daodazhuanghuodi/add'
import zhuanghuoxinxiList from '../pages/zhuanghuoxinxi/list'
import zhuanghuoxinxiDetail from '../pages/zhuanghuoxinxi/detail'
import zhuanghuoxinxiAdd from '../pages/zhuanghuoxinxi/add'
import yichangfankuiList from '../pages/yichangfankui/list'
import yichangfankuiDetail from '../pages/yichangfankui/detail'
import yichangfankuiAdd from '../pages/yichangfankui/add'
import yichangshangbaoList from '../pages/yichangshangbao/list'
import yichangshangbaoDetail from '../pages/yichangshangbao/detail'
import yichangshangbaoAdd from '../pages/yichangshangbao/add'
import yichangchuliList from '../pages/yichangchuli/list'
import yichangchuliDetail from '../pages/yichangchuli/detail'
import yichangchuliAdd from '../pages/yichangchuli/add'
import xiehuoxinxiList from '../pages/xiehuoxinxi/list'
import xiehuoxinxiDetail from '../pages/xiehuoxinxi/detail'
import xiehuoxinxiAdd from '../pages/xiehuoxinxi/add'
import shouhuoxinxiList from '../pages/shouhuoxinxi/list'
import shouhuoxinxiDetail from '../pages/shouhuoxinxi/detail'
import shouhuoxinxiAdd from '../pages/shouhuoxinxi/add'
import fuwupingjiaList from '../pages/fuwupingjia/list'
import fuwupingjiaDetail from '../pages/fuwupingjia/detail'
import fuwupingjiaAdd from '../pages/fuwupingjia/add'
import tixianjiluList from '../pages/tixianjilu/list'
import tixianjiluDetail from '../pages/tixianjilu/detail'
import tixianjiluAdd from '../pages/tixianjilu/add'
import Forum from '../pages/forum/list'
import ForumAdd from '../pages/forum/add'
import ForumDetail from '../pages/forum/detail'
import MyForumList from '../pages/forum/myForumList'
import chatmessageList from '../pages/chatmessage/list'
import chatmessageDetail from '../pages/chatmessage/detail'
import chatmessageAdd from '../pages/chatmessage/add'
import friendList from '../pages/friend/list'
import friendDetail from '../pages/friend/detail'
import friendAdd from '../pages/friend/add'
import sensitivewordsList from '../pages/sensitivewords/list'
import sensitivewordsDetail from '../pages/sensitivewords/detail'
import sensitivewordsAdd from '../pages/sensitivewords/add'
import discussyunlixinxiList from '../pages/discussyunlixinxi/list'
import discussyunlixinxiDetail from '../pages/discussyunlixinxi/detail'
import discussyunlixinxiAdd from '../pages/discussyunlixinxi/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'huozhu',
					component: huozhuList
				},
				{
					path: 'huozhuDetail',
					component: huozhuDetail
				},
				{
					path: 'huozhuAdd',
					component: huozhuAdd
				},
				{
					path: 'siji',
					component: sijiList
				},
				{
					path: 'sijiDetail',
					component: sijiDetail
				},
				{
					path: 'sijiAdd',
					component: sijiAdd
				},
				{
					path: 'diaoduyuan',
					component: diaoduyuanList
				},
				{
					path: 'diaoduyuanDetail',
					component: diaoduyuanDetail
				},
				{
					path: 'diaoduyuanAdd',
					component: diaoduyuanAdd
				},
				{
					path: 'huowuleixing',
					component: huowuleixingList
				},
				{
					path: 'huowuleixingDetail',
					component: huowuleixingDetail
				},
				{
					path: 'huowuleixingAdd',
					component: huowuleixingAdd
				},
				{
					path: 'quyu',
					component: quyuList
				},
				{
					path: 'quyuDetail',
					component: quyuDetail
				},
				{
					path: 'quyuAdd',
					component: quyuAdd
				},
				{
					path: 'chexing',
					component: chexingList
				},
				{
					path: 'chexingDetail',
					component: chexingDetail
				},
				{
					path: 'chexingAdd',
					component: chexingAdd
				},
				{
					path: 'yunlixinxi',
					component: yunlixinxiList
				},
				{
					path: 'yunlixinxiDetail',
					component: yunlixinxiDetail
				},
				{
					path: 'yunlixinxiAdd',
					component: yunlixinxiAdd
				},
				{
					path: 'yunshudingdan',
					component: yunshudingdanList
				},
				{
					path: 'yunshudingdanDetail',
					component: yunshudingdanDetail
				},
				{
					path: 'yunshudingdanAdd',
					component: yunshudingdanAdd
				},
				{
					path: 'quxiaodingdan',
					component: quxiaodingdanList
				},
				{
					path: 'quxiaodingdanDetail',
					component: quxiaodingdanDetail
				},
				{
					path: 'quxiaodingdanAdd',
					component: quxiaodingdanAdd
				},
				{
					path: 'jiedanxinxi',
					component: jiedanxinxiList
				},
				{
					path: 'jiedanxinxiDetail',
					component: jiedanxinxiDetail
				},
				{
					path: 'jiedanxinxiAdd',
					component: jiedanxinxiAdd
				},
				{
					path: 'chufaxinxi',
					component: chufaxinxiList
				},
				{
					path: 'chufaxinxiDetail',
					component: chufaxinxiDetail
				},
				{
					path: 'chufaxinxiAdd',
					component: chufaxinxiAdd
				},
				{
					path: 'daodazhuanghuodi',
					component: daodazhuanghuodiList
				},
				{
					path: 'daodazhuanghuodiDetail',
					component: daodazhuanghuodiDetail
				},
				{
					path: 'daodazhuanghuodiAdd',
					component: daodazhuanghuodiAdd
				},
				{
					path: 'zhuanghuoxinxi',
					component: zhuanghuoxinxiList
				},
				{
					path: 'zhuanghuoxinxiDetail',
					component: zhuanghuoxinxiDetail
				},
				{
					path: 'zhuanghuoxinxiAdd',
					component: zhuanghuoxinxiAdd
				},
				{
					path: 'yichangfankui',
					component: yichangfankuiList
				},
				{
					path: 'yichangfankuiDetail',
					component: yichangfankuiDetail
				},
				{
					path: 'yichangfankuiAdd',
					component: yichangfankuiAdd
				},
				{
					path: 'yichangshangbao',
					component: yichangshangbaoList
				},
				{
					path: 'yichangshangbaoDetail',
					component: yichangshangbaoDetail
				},
				{
					path: 'yichangshangbaoAdd',
					component: yichangshangbaoAdd
				},
				{
					path: 'yichangchuli',
					component: yichangchuliList
				},
				{
					path: 'yichangchuliDetail',
					component: yichangchuliDetail
				},
				{
					path: 'yichangchuliAdd',
					component: yichangchuliAdd
				},
				{
					path: 'xiehuoxinxi',
					component: xiehuoxinxiList
				},
				{
					path: 'xiehuoxinxiDetail',
					component: xiehuoxinxiDetail
				},
				{
					path: 'xiehuoxinxiAdd',
					component: xiehuoxinxiAdd
				},
				{
					path: 'shouhuoxinxi',
					component: shouhuoxinxiList
				},
				{
					path: 'shouhuoxinxiDetail',
					component: shouhuoxinxiDetail
				},
				{
					path: 'shouhuoxinxiAdd',
					component: shouhuoxinxiAdd
				},
				{
					path: 'fuwupingjia',
					component: fuwupingjiaList
				},
				{
					path: 'fuwupingjiaDetail',
					component: fuwupingjiaDetail
				},
				{
					path: 'fuwupingjiaAdd',
					component: fuwupingjiaAdd
				},
				{
					path: 'tixianjilu',
					component: tixianjiluList
				},
				{
					path: 'tixianjiluDetail',
					component: tixianjiluDetail
				},
				{
					path: 'tixianjiluAdd',
					component: tixianjiluAdd
				},
				{
					path: 'forum',
					component: Forum
				},
				{
					path: 'forumAdd',
					component: ForumAdd
				},
				{
					path: 'forumDetail',
					component: ForumDetail
				},
				{
					path: 'myForumList',
					component: MyForumList
				},
				{
					path: 'chatmessage',
					component: chatmessageList
				},
				{
					path: 'chatmessageDetail',
					component: chatmessageDetail
				},
				{
					path: 'chatmessageAdd',
					component: chatmessageAdd
				},
				{
					path: 'friend',
					component: friendList
				},
				{
					path: 'friendDetail',
					component: friendDetail
				},
				{
					path: 'friendAdd',
					component: friendAdd
				},
				{
					path: 'sensitivewords',
					component: sensitivewordsList
				},
				{
					path: 'sensitivewordsDetail',
					component: sensitivewordsDetail
				},
				{
					path: 'sensitivewordsAdd',
					component: sensitivewordsAdd
				},
				{
					path: 'discussyunlixinxi',
					component: discussyunlixinxiList
				},
				{
					path: 'discussyunlixinxiDetail',
					component: discussyunlixinxiDetail
				},
				{
					path: 'discussyunlixinxiAdd',
					component: discussyunlixinxiAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
