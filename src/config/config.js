export default {
	baseUrl: 'http://localhost:8080/springboot35x88v8i6/',
	name: '/springboot35x88v8i6',
	indexNav: [
		// yunlixinxi
		{
			name: '运力信息',
			url: '/index/yunlixinxi',
		},
		// yunshudingdan
		{
			name: '运输订单',
			url: '/index/yunshudingdan',
		},
		// forum
		{
			name: '留言板',
			url: '/index/forum',
		},
		// {
		// 	name: '留言板',
		// 	url: '/index/forum'
		// }, 
	],
	cateList: [
		{
			name: '运力信息',
			refTable: 'huowuleixing',
			refColumn: 'huowuleixing',
		},
		{
			name: '运输订单',
			refTable: 'quyu',
			refColumn: 'quyu',
		},
	],
	payList: [
	],
}
