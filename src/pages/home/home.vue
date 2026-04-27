<template>
	<div class="home-preview">




		<!-- 商品推荐 -->
		<div id="animate_recommendyunlixinxi" class="recommend animate__animated">
			<div class="recommend_title_box">
				<span class="recommend_title">运力信息推荐</span>
				<span class="recommend_subhead">{{'yunlixinxi'.toUpperCase()}} RECOMMEND</span>
			</div>
			<div class="list list20 index-pv1">
				<div class="list-body">
					<div class="list-item" v-for="(item,index) in yunlixinxiRecommend" :key="index" @click="toDetail('yunlixinxiDetail', item)">
						<div class="img">
							<img v-if="preHttp(item.cheliangtupian)" :src="item.cheliangtupian.split(',')[0]" alt="" />
							<img v-else :src="baseUrl + (item.cheliangtupian?item.cheliangtupian.split(',')[0]:'')" alt="" />
						</div>
						<div class="infoBox">
							<div class="name">{{item.changpaoxianlu}}</div>
							<div class="name">{{item.sijixingming}}</div>
							<div class="time_item">
								<span class="icon iconfont icon-shijian21"></span>
								<span class="label">发布时间：</span>
								<span class="text">{{item.addtime.split(' ')[0]}}</span>
							</div>
							<div class="publisher_item">
								<span class="icon iconfont icon-geren16"></span>
								<span class="label">发布人：</span>
								<span class="text">{{item.sijizhanghao}}</span>
							</div>
							<div class="collect_item">
								<span class="icon iconfont icon-shoucang10"></span>
								<span class="label">收藏量：</span>
								<span class="text">{{item.storeupnum}}</span>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="moreBtn" @click="moreBtn('yunlixinxi')">
				<span class="text">查看更多</span>
				<i class="icon iconfont icon-gengduo1"></i>
			</div>
		</div>
		<!-- 商品推荐 -->
		<!-- 商品推荐 -->
		<div id="animate_recommendyunshudingdan" class="recommend animate__animated">
			<div class="recommend_title_box">
				<span class="recommend_title">运输订单推荐</span>
				<span class="recommend_subhead">{{'yunshudingdan'.toUpperCase()}} RECOMMEND</span>
			</div>
			<div class="list list20 index-pv1">
				<div class="list-body">
					<div class="list-item" v-for="(item,index) in yunshudingdanRecommend" :key="index" @click="toDetail('yunshudingdanDetail', item)">
						<div class="img">
							<img v-if="preHttp(item.huowutupian)" :src="item.huowutupian.split(',')[0]" alt="" />
							<img v-else :src="baseUrl + (item.huowutupian?item.huowutupian.split(',')[0]:'')" alt="" />
						</div>
						<div class="infoBox">
							<div class="name">{{item.dingdanbianhao}}</div>
							<div class="name">{{item.quyu}}</div>
							<div class="name">{{item.huowuleixing}}</div>
							<div class="name">{{item.zhongliang}}</div>
							<div class="name">{{item.tiji}}</div>
							<div class="name">订单状态:{{item.dingdanzhuangtai}}</div>
							<div class="time_item">
								<span class="icon iconfont icon-shijian21"></span>
								<span class="label">发布时间：</span>
								<span class="text">{{item.addtime.split(' ')[0]}}</span>
							</div>
							<div class="publisher_item">
								<span class="icon iconfont icon-geren16"></span>
								<span class="label">发布人：</span>
								<span class="text">{{item.huozhuzhanghao}}</span>
							</div>
							<div class="collect_item">
								<span class="icon iconfont icon-shoucang10"></span>
								<span class="label">收藏量：</span>
								<span class="text">{{item.storeupnum}}</span>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="moreBtn" @click="moreBtn('yunshudingdan')">
				<span class="text">查看更多</span>
				<i class="icon iconfont icon-gengduo1"></i>
			</div>
		</div>
		<!-- 商品推荐 -->
	</div>
</template>

<script>
import 'animate.css'
import Swiper from "swiper";

	export default {
		//数据集合
		data() {
			return {
				baseUrl: '',
				newsList: [],
				yunlixinxiRecommend: [],
				yunshudingdanRecommend: [],





			}
		},
		created() {
			this.baseUrl = this.$config.baseUrl;
			this.getList();
		},
		mounted() {
			window.addEventListener('scroll', this.handleScroll)
			setTimeout(()=>{
				this.handleScroll()
			},100)
			
			this.swiperChanges()
		},
		beforeDestroy() {
			window.removeEventListener('scroll', this.handleScroll)
		},
		computed: {
			username() {
				return localStorage.getItem('username')
			}
		},
		//方法集合
		methods: {
			swiperChanges() {
				setTimeout(()=>{
				},750)
			},

			listIndexClick12(index, name) {
				this['listIndex12' + name] = index
				this.getList()
				
				document.querySelectorAll('.lists .list12' + name + ' .list .item').forEach(el => {
				  el.classList.remove("active")
				})
				setTimeout(() => {
				  document.querySelectorAll('.lists .list12' + name + ' .list .item').forEach(el => {
					el.classList.add("active")
				  })
				}, 1);
			},

			handleScroll() {
				let arr = [
					{id:'about',css:'animate__'},
					{id:'system',css:'animate__'},
					{id:'animate_recommendyunlixinxi',css:'animate__'},
					{id:'animate_recommendyunshudingdan',css:'animate__'},
				]
			
				for (let i in arr) {
					let doc = document.getElementById(arr[i].id)
					if (doc) {
						let top = doc.offsetTop
						let win_top = window.innerHeight + window.pageYOffset
						// console.log(top,win_top)
						if (win_top > top && doc.classList.value.indexOf(arr[i].css) < 0) {
							// console.log(doc)
							doc.classList.add(arr[i].css)
						}
					}
				}
			},
			preHttp(str) {
				return str && str.substr(0,4)=='http';
			},
			preHttp2(str) {
				return str && str.split(',w').length>1;
			},
			getList() {
				let autoSortUrl = "";
				let data = {}
				autoSortUrl = "yunlixinxi/autoSort";
				if(localStorage.getItem('frontToken')) {
					autoSortUrl = "yunlixinxi/autoSort2";
				}
				data = {
					page: 1,
					limit: 4,
				}
				this.$http.get(autoSortUrl, {params: data}).then(res => {
					if (res.data.code == 0) {
						this.yunlixinxiRecommend = res.data.data.list;
					}
				});
				autoSortUrl = "yunshudingdan/autoSort";
				if(localStorage.getItem('frontToken')) {
					autoSortUrl = "yunshudingdan/autoSort2";
				}
				data = {
					page: 1,
					limit: 4,
				}
				this.$http.get(autoSortUrl, {params: data}).then(res => {
					if (res.data.code == 0) {
						this.yunshudingdanRecommend = res.data.data.list;
					}
				});
			
			},
			toDetail(path, item) {
				this.$router.push({path: '/index/' + path, query: {id: item.id, storeupType: 1}});
			},
			moreBtn(path) {
				this.$router.push({path: '/index/' + path});
			}
		}
	}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.home-preview {
		margin: 0 auto;
		display: flex;
		width: 100%;
		justify-content: space-between;
		flex-wrap: wrap;
		.recommend {
			padding: 60px 7% 60px;
			margin: 0 auto 0;
			background: #f7f7f7;
			width: 100%;
			position: relative;
			order: 3;
			.recommend_title_box {
				margin: 0 0 20px;
				background: none;
				width: 100%;
				line-height: auto;
				.recommend_title {
					padding: 0 0 0 50px;
					color: #333;
					background: url(http://codegen.caihongy.cn/20250906/c5a5a3a3d34047389b89d5576c578a86.png)  no-repeat left center / 40px 100%;
					font-weight: 600;
					display: block;
					width: 100%;
					font-size: 32px;
					line-height: 40px;
					text-align: left;
				}
				.recommend_subhead {
					margin: 0;
					color: #eee;
					display: none;
					width: 100%;
					font-size: 30px;
					line-height: 36px;
				}
			}
			.index-pv1 .animation-box {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				z-index: initial;
			}
			
			.index-pv1 .animation-box:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, -4px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
				z-index: 1;
			}
			
			.index-pv1 .animation-box img {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			}
			
			.index-pv1 .animation-box img:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
			}
			.list20 {
				margin: 0px auto;
				overflow: hidden;
				color: #fff;
				background: none;
				width: 100%;
				clear: both;
				font-size: 14px;
				.list-body {
					margin: 10px auto 0;
					display: flex;
					width: 100%;
					justify-content: space-between;
					position: relative;
					flex-wrap: wrap;
					.list-item {
						border: 0px solid #fff;
						margin: 0 0 15px;
						z-index: 99;
						overflow: hidden;
						width: calc(25% - 10px);
						position: relative;
						height: 300px;
						.img {
							border: 0px solid #fff;
							width: 100%;
							height: 100%;
							img {
								object-fit: cover;
								width: 100%;
								height: 100%;
							}
						}
						.infoBox {
							padding: 12px 0;
							bottom: -250px;
							display: flex;
							transition: all 0.5s;
							flex-wrap: wrap;
							flex-direction: column;
							left: 0px;
							background: rgba(68, 166, 44, .7);
							width: 100%;
							justify-content: flex-start;
							align-items: center;
							position: absolute;
							text-align: center;
							height: 300px;
							.name {
								padding: 0px 10px;
								overflow: hidden;
								color: #fff;
								white-space: nowrap;
								display: block;
								width: 100%;
								font-size: 15px;
								line-height: 30px;
								text-overflow: ellipsis;
								height: 30px;
							}
							.price {
								padding: 0px 10px;
								color: #f00;
								font-size: 16px;
								line-height: 30px;
							}
							.time_item {
								padding: 0;
								.icon {
									margin: 0 2px 0 0;
									line-height: 30px;
								}
								.label {
									line-height: 30px;
								}
								.text {
									line-height: 30px;
								}
							}
							.publisher_item {
								padding: 0;
								.icon {
									margin: 0 2px 0 0;
									line-height: 30px;
								}
								.label {
									line-height: 30px;
								}
								.text {
									line-height: 30px;
								}
							}
							.like_item {
								padding: 0;
								.icon {
									margin: 0 2px 0 0;
									line-height: 30px;
								}
								.label {
									line-height: 30px;
								}
								.text {
									line-height: 30px;
								}
							}
							.collect_item {
								padding: 0;
								.icon {
									margin: 0 2px 0 0;
									line-height: 30px;
								}
								.label {
									line-height: 30px;
								}
								.text {
									line-height: 30px;
								}
							}
							.view_item {
								padding: 0;
								.icon {
									margin: 0 2px 0 0;
									line-height: 30px;
								}
								.label {
									line-height: 30px;
								}
								.text {
									line-height: 30px;
								}
							}
						}
					}
					.list-item:hover {
						border: 0px solid #339933;
						cursor: pointer;
						.img {
							border: 0px solid #68bf68;
							img {
								transform: scale(1.05);
								transition: all 0.5s ease-out;
							}
						}
						.infoBox {
							bottom: 0;
							background: rgba(68, 166, 44, .7);
							justify-content: center;
							height: 300px;
						}
					}
				}
			}
			.moreBtn {
				border: 0px solid #ddd;
				cursor: pointer;
				border-radius: 0px;
				margin: 56px auto 0;
				top: 0;
				background: #6aac5a;
				display: flex;
				width: 120px;
				line-height: 40px;
				justify-content: center;
				position: absolute;
				right: 7%;
				.text {
					margin: 0 5px 0 0;
					color: #fff;
					font-size: 16px;
					order: 2;
				}
				.icon {
					margin: 0 10px 0 0;
					color: #fff;
					display: none;
					width: auto;
					font-size: 18px;
					height: 7px;
				}
			}
		}
	}
</style>
