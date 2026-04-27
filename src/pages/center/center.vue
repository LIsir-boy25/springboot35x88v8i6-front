<template>
	<div class="center-preview">
		<div class="center-title">{{ title }}</div>
		<div class="center-info">
			<div class="center-info-title">个人信息</div>

			<div class="img-box" v-if="userTableName=='huozhu'">
				<img :src="sessionForm.touxiang?baseUrl + sessionForm.touxiang:require('@/assets/avator.png')">
			</div>
			<div class="img-box" v-if="userTableName=='siji'">
				<img :src="sessionForm.touxiang?baseUrl + sessionForm.touxiang:require('@/assets/avator.png')">
			</div>
			<div class="img-box" v-if="userTableName=='diaoduyuan'">
				<img :src="sessionForm.touxiang?baseUrl + sessionForm.touxiang:require('@/assets/avator.png')">
			</div>
			<div class="info-item1" v-if="userTableName=='huozhu'">
				<span class="icon iconfont icon-geren14"></span>
				<div class="label">货主账号：</div>
				<div class="text">{{sessionForm.huozhuzhanghao}}</div>
			</div>
			<div class="info-item2" v-if="userTableName=='huozhu'">
				<span class="icon iconfont icon-fenxiang"></span>
				<div class="label">货主姓名：</div>
				<div class="text">{{sessionForm.huozhuxingming}}</div>
			</div>
			<div class="info-item3" v-if="userTableName=='huozhu'">
				<span class="icon iconfont icon-shijian16"></span>
				<div class="label">性别：</div>
				<div class="text">{{sessionForm.xingbie}}</div>
			</div>
			<div class="info-item4" v-if="userTableName=='huozhu'">
				<span class="icon iconfont icon-qianshuxieyi"></span>
				<div class="label">联系方式：</div>
				<div class="text">{{sessionForm.lianxifangshi}}</div>
			</div>
			<div class="info-item5" v-if="userTableName=='huozhu'">
				<span class="icon iconfont icon-touxiang05"></span>
				<div class="label">密保问题：</div>
				<div class="text">{{sessionForm.pquestion}}</div>
			</div>
			<div class="info-item6" v-if="userTableName=='huozhu'">
				<span class="icon iconfont icon-shijian21"></span>
				<div class="label">密保答案：</div>
				<div class="text">{{sessionForm.panswer}}</div>
			</div>
			<div class="info-item1" v-if="userTableName=='siji'">
				<span class="icon iconfont icon-geren14"></span>
				<div class="label">司机账号：</div>
				<div class="text">{{sessionForm.sijizhanghao}}</div>
			</div>
			<div class="info-item2" v-if="userTableName=='siji'">
				<span class="icon iconfont icon-fenxiang"></span>
				<div class="label">司机姓名：</div>
				<div class="text">{{sessionForm.sijixingming}}</div>
			</div>
			<div class="info-item3" v-if="userTableName=='siji'">
				<span class="icon iconfont icon-shijian16"></span>
				<div class="label">性别：</div>
				<div class="text">{{sessionForm.xingbie}}</div>
			</div>
			<div class="info-item4" v-if="userTableName=='siji'">
				<span class="icon iconfont icon-qianshuxieyi"></span>
				<div class="label">车牌：</div>
				<div class="text">{{sessionForm.chepai}}</div>
			</div>
			<div class="info-item5" v-if="userTableName=='siji'">
				<span class="icon iconfont icon-touxiang05"></span>
				<div class="label">车型：</div>
				<div class="text">{{sessionForm.chexing}}</div>
			</div>
			<div class="info-item6" v-if="userTableName=='siji'">
				<span class="icon iconfont icon-shijian21"></span>
				<div class="label">载重：</div>
				<div class="text">{{sessionForm.zaizhong}}</div>
			</div>
		
		</div>
	
		<div class="center-box">
			<div class="center-tab-view">
				<div class="center-tab" :class="activeName=='个人中心'?'is-active':''" @click="handleClick('个人中心')">个人中心</div>
				<div class="center-tab" :class="activeName=='修改密码'?'is-active':''" @click="handleClick('修改密码')">修改密码</div>
				<div class="center-tab" :class="activeName=='聊天记录'?'is-active':''" @click="handleClick('聊天记录')" v-if="changeHasChat()" style="position: relative">
					聊天记录
					<div v-if="redNum>0" style="background: red;color: #fff;border-radius: 50%;font-size: 12px;position: absolute; top: 0;right: 0;width: 20px;height: 20px;line-height: 20px;text-align: center;">{{redNum}}</div>
				</div>
				<div class="center-tab" v-if="hasBack(item.menu,item.child[0].tableName)" v-for="(item,index) in menuList" :key="index" @mouseenter="centerTabEnter(item.child[0].tableName)" @mouseleave="centerTabEnter('')" @click="menuClick(item.child[0],item.child.length)">
					<template v-if="item.child.length==1">
						{{item.child[0].menu}}
					</template>
					<template v-else>
						{{item.menu}}
						<transition name="el-fade-in-linear">
							<div class="center-second-tab-view" v-if="showActive=='show' + item.child[0].tableName">
								<div class="center-second-tab" v-for="(items,indexs) in item.child" :key="indexs" @click="menuClick(items)">
									{{items.menu}}
								</div>
							</div>
						</transition>
					</template>
				</div>
				<div class="center-tab" :class="activeName=='我的发布'?'is-active':''" @click="handleClick('我的发布')">我的发布</div>


			</div>
			<div class="center-content-box">
				<div class="center-content-view" v-show="activeName=='个人中心'">
					<el-form class="center-preview-pv" ref="sessionForm" :model="sessionForm" :rules="rules" label-width="180px">
						<el-form-item class="center-item" v-if="userTableName=='huozhu'" label="货主账号" prop="huozhuzhanghao">
							<el-input v-model="sessionForm.huozhuzhanghao" placeholder="货主账号" :disabled="ro.huozhuzhanghao"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='huozhu'" label="货主姓名" prop="huozhuxingming">
							<el-input v-model="sessionForm.huozhuxingming" placeholder="货主姓名" :disabled="ro.huozhuxingming"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='huozhu'" label="性别" prop="xingbie">
							<el-select filterable v-model="sessionForm.xingbie" placeholder="请选择性别" :disabled="ro.xingbie">
								<el-option v-for="(item, index) in dynamicProp.xingbie" :key="index" :label="item" :value="item"></el-option>
							</el-select>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='huozhu'" label="联系方式" prop="lianxifangshi">
							<el-input v-model="sessionForm.lianxifangshi" placeholder="联系方式" :disabled="ro.lianxifangshi"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='huozhu'" label="头像" prop="touxiang">
							<file-upload
								tip="点击上传头像"
								action="file/upload"
								:limit="1"
								:multiple="true"
								:fileUrls="sessionForm.touxiang?sessionForm.touxiang:''"
								@change="huozhutouxiangHandleAvatarSuccess"
								></file-upload>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='huozhu'" label="密保问题" prop="pquestion">
							<el-input v-model="sessionForm.pquestion" placeholder="密保问题" :disabled="ro.pquestion"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='huozhu'" label="密保答案" prop="panswer">
							<el-input v-model="sessionForm.panswer" placeholder="密保答案" :disabled="ro.panswer"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="司机账号" prop="sijizhanghao">
							<el-input v-model="sessionForm.sijizhanghao" placeholder="司机账号" :disabled="ro.sijizhanghao"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="司机姓名" prop="sijixingming">
							<el-input v-model="sessionForm.sijixingming" placeholder="司机姓名" :disabled="ro.sijixingming"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="性别" prop="xingbie">
							<el-select filterable v-model="sessionForm.xingbie" placeholder="请选择性别" :disabled="ro.xingbie">
								<el-option v-for="(item, index) in dynamicProp.xingbie" :key="index" :label="item" :value="item"></el-option>
							</el-select>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="驾驶证" prop="jiashizheng">
							<file-upload
								tip="点击上传驾驶证"
								action="file/upload"
								:limit="1"
								:type="3"
								:multiple="true"
								:fileUrls="sessionForm.jiashizheng?sessionForm.jiashizheng:''"
								@change="sijijiashizhengHandleAvatarSuccess"
								></file-upload>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="行驶证" prop="xingshizheng">
							<file-upload
								tip="点击上传行驶证"
								action="file/upload"
								:limit="1"
								:type="3"
								:multiple="true"
								:fileUrls="sessionForm.xingshizheng?sessionForm.xingshizheng:''"
								@change="sijixingshizhengHandleAvatarSuccess"
								></file-upload>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="车牌" prop="chepai">
							<el-input v-model="sessionForm.chepai" placeholder="车牌" :disabled="ro.chepai"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="车型" prop="chexing">
							<el-input v-model="sessionForm.chexing" placeholder="车型" :disabled="ro.chexing"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="载重" prop="zaizhong">
							<el-input v-model="sessionForm.zaizhong" placeholder="载重" :disabled="ro.zaizhong"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="车厢尺寸" prop="chexiangchicun">
							<el-input v-model="sessionForm.chexiangchicun" placeholder="车厢尺寸" :disabled="ro.chexiangchicun"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="手机号" prop="shoujihao">
							<el-input v-model="sessionForm.shoujihao" placeholder="手机号" :disabled="ro.shoujihao"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="头像" prop="touxiang">
							<file-upload
								tip="点击上传头像"
								action="file/upload"
								:limit="1"
								:multiple="true"
								:fileUrls="sessionForm.touxiang?sessionForm.touxiang:''"
								@change="sijitouxiangHandleAvatarSuccess"
								></file-upload>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="余额" prop="yue">
							<el-input v-model="sessionForm.yue" placeholder="余额" :disabled="ro.yue"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="密保问题" prop="pquestion">
							<el-input v-model="sessionForm.pquestion" placeholder="密保问题" :disabled="ro.pquestion"></el-input>
						</el-form-item>
						<el-form-item class="center-item" v-if="userTableName=='siji'" label="密保答案" prop="panswer">
							<el-input v-model="sessionForm.panswer" placeholder="密保答案" :disabled="ro.panswer"></el-input>
						</el-form-item>
						<el-form-item class="center-btn-item">
							<div class="updateBtn" type="primary" @click="onSubmit('sessionForm')">
								<span class="icon iconfont icon-xiugai13"></span>
								<span class="text">保存信息</span>
							</div>
							<div class="closeBtn" type="danger" @click="logout">
								<span class="icon iconfont icon-shanchu7"></span>
								<span class="text">退出登录</span>
							</div>
						</el-form-item>
					</el-form>
				</div>
				<div class="center-content-view" v-show="activeName=='修改密码'">
					<el-form v-if="psdType==1" class="center-preview-pv" ref="passwordForm" :model="passwordForm" :rules="passwordRules" label-width="180px">
						<el-form-item class="center-item" label="原密码" prop="password">
							<el-input type="password" v-model="passwordForm.password" placeholder="原密码"></el-input>
						</el-form-item>
						<el-form-item class="center-item" label="新密码" prop="newpassword">
							<el-input type="password" v-model="passwordForm.newpassword" placeholder="新密码"></el-input>
						</el-form-item>
						<el-form-item class="center-item" label="确认密码" prop="repassword">
							<el-input type="password" v-model="passwordForm.repassword" placeholder="确认密码"></el-input>
						</el-form-item>
						<el-form-item class="center-btn-item">
							<div class="updateBtn" type="primary" @click="updatePassword">
								<span class="icon iconfont icon-xiugai13"></span>
								<span class="text">修改密码</span>
							</div>
						</el-form-item>
					</el-form>
				</div>
				<div class="center-content-view" v-show="activeName=='聊天记录'">
					<div class="z-box">
						<div class="section-content" v-for="item in recordList" :key="item.id" @click.stop="chatClick(item)">
							<div class="chat-left">
								<img :src="item.picture?baseUrl + item.picture:require('@/assets/avator.png')">
								<div class="chat-info">
									<div class="chat-name">{{item.name}}</div>
									<div class="chat-text">
										<div class="chat-noread" v-if="item.notreadnum">{{item.notreadnum}}</div>
										{{item.content.split('/').length>1&&item.content.split('/')[0]=='upload'?'[图片]':item.content}}
									</div>
								</div>
							</div>
							<div class="chat-btn">
								<div class="friendBtn2" @click.stop="chatDel(item)">删除</div>
							</div>
						</div>
						<div class="noList" v-if="!recordList.length">
							暂无聊天记录
						</div>
					</div>
				</div>
			</div>
		</div>
		<el-dialog :visible.sync="chatVisible" @close="clearChat" :title="nowname">
			<div class="chat-content" id="chat-content">
				<div v-bind:key="item.id" v-for="item in chatList">
					<div v-if="item.addtime" class="addtime">{{timeFormat(item.addtime)}}</div>
					<div v-if="item.uid==sessionForm.id" class="right-content">
						<el-alert v-if="item.format==1" class="text-content" :title="item.content" :closable="false"
							type="warning"></el-alert>
						<el-image v-else-if="item.format==2" fit="cover" :src="item.content?baseUrl + item.content:''" style="width: 100px;height: 100px;" :preview-src-list="[item.content?baseUrl + item.content:'']"></el-image>
						<video v-else-if="item.format==3" :src="baseUrl + item.content" style="width: 280px;" controls></video>
						<el-button v-else-if="item.format==4" type="primary" size="mini" @click="chatDownload(item.content)">文件预览</el-button>
						<img :src="mypic?baseUrl + mypic:require('@/assets/avator.png')" alt="" style="width: 30px;border-radius: 50%;height: 30px;margin: 0 0 0 10px;" />
					</div>
					<div v-else class="left-content">
						<img :src="nowfpic?baseUrl + nowfpic:require('@/assets/avator.png')" alt="" style="width: 30px;border-radius: 50%;height: 30px;margin: 0 10px 0 0;" />
						<el-alert v-if="item.format==1" class="text-content" :title="item.content" :closable="false"
							type="success"></el-alert>
						<el-image v-else-if="item.format==2" fit="cover" :src="item.content?baseUrl + item.content:''" style="width: 100px;height: 100px;" :preview-src-list="[item.content?baseUrl + item.content:'']"></el-image>
						<video v-else-if="item.format==3" :src="baseUrl + item.content" style="width: 280px;" controls></video>
						<el-button v-else-if="item.format==4" type="primary" size="mini" @click="chatDownload(item.content)">文件预览</el-button>
					</div>
					<div class="clear-float"></div>
				</div>
			</div>
			<div slot="footer" class="dialog-footer">
				<div style="display: flex;align-items: center">
					<el-input size="small" @keydown.enter.native="addChat(null)" v-model="chatForm.content" placeholder="请输入内容" style="width: calc(100% - 180px);float: left;">
					</el-input>
					<el-button size="small" :disabled="chatForm.content?false:true" type="primary" @click="addChat(null)">发送</el-button>
					<el-upload accept=".jpg,.png" style="display: inline-block;margin: 0 0 0 6px;" class="upload-demo" :action="uploadUrl" :on-success="uploadSuccess"
						:show-file-list="false">
						<el-button size="small" type="success">上传图片</el-button>
					</el-upload>
					<el-upload class="upload-demo" style="display: inline-block;margin: 0 0 0 6px;" :action="uploadUrl" :on-success="uploadSuccess2" accept=".mp4"
						:show-file-list="false">
						<el-button size="small" type="success">上传视频</el-button>
					</el-upload>
					<el-upload class="upload-demo" style="display: inline-block;margin: 0 0 0 6px;" :action="uploadUrl" :on-success="uploadSuccess3"
						:show-file-list="false">
						<el-button size="small" type="success">上传文件</el-button>
					</el-upload>
				</div>
			</div>
		</el-dialog>
	</div>
</template>

<script>
	import config from '@/config/config';
	import menu from '@/config/menu';
	import Vue from 'vue';
	import timeMethod from '@/common/timeMethod'
	import {
		WebsocketMixin
	} from '@/mixins/WebsocketMixin'
	export default {
		mixins: [WebsocketMixin],
		//数据集合
		data() {
			return {
				title: '个人中心',
				showActive: '',
				activeName: '个人中心',
				baseUrl: config.baseUrl,
				sessionForm: {},
				ro: {},
				passwordForm: {},
				psdType: '1',
				passwordRules: {
					password: [
						{
							required: true,
							message: "密码不能为空",
							trigger: "blur"
						}
					],
					newpassword: [
						{
							required: true,
							message: "新密码不能为空",
							trigger: "blur"
						}
					],
					repassword: [
						{
							required: true,
							message: "确认密码不能为空",
							trigger: "blur"
						}
					]
				},
				rules: {},
				menuList: [],
				disabled: false,
				uploadUrl: config.baseUrl + 'file/upload',
				imageUrl: '',
				headers: {Token: localStorage.getItem('frontToken')},
				userTableName: localStorage.getItem('UserTableName'),
				dynamicProp: {},
				redNum: 0,
				recordList: [],
				chatVisible: false,
				nowfid: 0,
				nowfpic:'',
				nowname: '',
				mypic: localStorage.getItem('frontHeadportrait'),
				chatList: [],
				chatForm: {
					content: ''
				},
				hasChatList: [
					'huozhu',
					'siji',
				],
				sensitiveWordsArr: [],
			}
		},
		async created() {
			let menus = menu.list()
			for(let x in menus){
				if(menus[x].tableName == this.userTableName){
					for(let i in menus[x].backMenu){
						if(menus[x].backMenu[i].child&&menus[x].backMenu[i].child.length&&menus[x].backMenu[i].child[0].tableName.indexOf('exam')!=-1){
							menus[x].backMenu.splice(i,1)
						}
					}
					this.menuList = menus[x].backMenu
				}
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'huozhuzhanghao', null);
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'huozhuxingming', null);
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'mima', null);
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'xingbie', null);
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'lianxifangshi', null);
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'touxiang', null);
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'pquestion', null);
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'panswer', null);
			}
			if ('huozhu' == this.userTableName) {
				this.$set(this.sessionForm, 'status', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'sijizhanghao', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'sijixingming', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'mima', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'xingbie', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'jiashizheng', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'xingshizheng', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'chepai', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'chexing', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'zaizhong', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'chexiangchicun', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'shoujihao', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'touxiang', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'yue', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'sfsh', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'shhf', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'pquestion', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'panswer', null);
			}
			if ('siji' == this.userTableName) {
				this.$set(this.sessionForm, 'status', null);
			}

			if ('huozhu' == this.userTableName) {
				if (this.rules['huozhuzhanghao']){
					this.rules['huozhuzhanghao'].push({ required: true, message: '请输入货主账号', trigger: 'blur' })
				}else if(!this.rules['huozhuzhanghao']) {
					this.$set(this.rules, 'huozhuzhanghao', [{ required: true, message: '请输入货主账号', trigger: 'blur' }]);
				}
				if (this.rules['huozhuxingming']){
					this.rules['huozhuxingming'].push({ required: true, message: '请输入货主姓名', trigger: 'blur' })
				}else if(!this.rules['huozhuxingming']) {
					this.$set(this.rules, 'huozhuxingming', [{ required: true, message: '请输入货主姓名', trigger: 'blur' }]);
				}
				if (this.rules['mima']){
					this.rules['mima'].push({ required: true, message: '请输入密码', trigger: 'blur' })
				}else if(!this.rules['mima']) {
					this.$set(this.rules, 'mima', [{ required: true, message: '请输入密码', trigger: 'blur' }]);
				}
				this.$set(this.rules, 'lianxifangshi', [{ required: false, validator: this.$validate.isMobile, trigger: 'blur' }]);
				this.$set(this.rules, 'status', [{ required: false, validator: this.$validate.isIntNumer, trigger: 'blur' }]);
				this.ro = {
					huozhuzhanghao: true,
					huozhuxingming: false,
					mima: false,
					xingbie: false,
					lianxifangshi: false,
					touxiang: false,
					pquestion: false,
					panswer: false,
					status: false,
				}
			}
			if ('siji' == this.userTableName) {
				if (this.rules['sijizhanghao']){
					this.rules['sijizhanghao'].push({ required: true, message: '请输入司机账号', trigger: 'blur' })
				}else if(!this.rules['sijizhanghao']) {
					this.$set(this.rules, 'sijizhanghao', [{ required: true, message: '请输入司机账号', trigger: 'blur' }]);
				}
				if (this.rules['sijixingming']){
					this.rules['sijixingming'].push({ required: true, message: '请输入司机姓名', trigger: 'blur' })
				}else if(!this.rules['sijixingming']) {
					this.$set(this.rules, 'sijixingming', [{ required: true, message: '请输入司机姓名', trigger: 'blur' }]);
				}
				if (this.rules['mima']){
					this.rules['mima'].push({ required: true, message: '请输入密码', trigger: 'blur' })
				}else if(!this.rules['mima']) {
					this.$set(this.rules, 'mima', [{ required: true, message: '请输入密码', trigger: 'blur' }]);
				}
				this.$set(this.rules, 'shoujihao', [{ required: false, validator: this.$validate.isMobile, trigger: 'blur' }]);
				this.$set(this.rules, 'yue', [{ required: false, validator: this.$validate.isNumber, trigger: 'blur' }]);
				this.$set(this.rules, 'status', [{ required: false, validator: this.$validate.isIntNumer, trigger: 'blur' }]);
				this.ro = {
					sijizhanghao: true,
					sijixingming: false,
					mima: false,
					xingbie: false,
					jiashizheng: false,
					xingshizheng: false,
					chepai: false,
					chexing: false,
					zaizhong: false,
					chexiangchicun: false,
					shoujihao: false,
					touxiang: false,
					yue: true,
					sfsh: false,
					shhf: false,
					pquestion: false,
					panswer: false,
					status: false,
				}
			}

			this.init();
			await this.$http.get(`${localStorage.getItem('UserTableName')}/session`, {emulateJSON: true}).then(async res => {
				if (res.data.code == 0) {
					this.sessionForm = res.data.data
				}
			});
			if(this.changeHasChat()) {
				this.getRecordList2()
			}
		},
		//方法集合
		methods: {
			init() {
				if ('huozhu' == this.userTableName) {
					this.dynamicProp.xingbie = '男,女'.split(',');
				}
				if ('siji' == this.userTableName) {
					this.dynamicProp.xingbie = '男,女'.split(',');
				}
				this.getSensitiveWords()
			},
			getSensitiveWords(){
				this.$http.get('sensitivewords/detail/1').then(rs=>{
					this.sensitiveWordsArr = rs.data.data.content.split(',')
				})
			},
			setSession(){
				localStorage.setItem('sessionForm',JSON.stringify(this.sessionForm))
			},
			onSubmit(formName) {
				if(`huozhu` == this.userTableName && this.sessionForm.touxiang!=null){
					this.sessionForm.touxiang = this.sessionForm.touxiang.replace(new RegExp(this.$config.baseUrl,"g"),"");
				}
				if(`siji` == this.userTableName && this.sessionForm.jiashizheng!=null){
					this.sessionForm.jiashizheng = this.sessionForm.jiashizheng.replace(new RegExp(this.$config.baseUrl,"g"),"");
				}
				if(`siji` == this.userTableName && this.sessionForm.xingshizheng!=null){
					this.sessionForm.xingshizheng = this.sessionForm.xingshizheng.replace(new RegExp(this.$config.baseUrl,"g"),"");
				}
				if(`siji` == this.userTableName && this.sessionForm.touxiang!=null){
					this.sessionForm.touxiang = this.sessionForm.touxiang.replace(new RegExp(this.$config.baseUrl,"g"),"");
				}
				this.$refs[formName].validate((valid) => {
					if (valid) {
						this.$http.post(this.userTableName + '/update', this.sessionForm).then(res => {
							if (res.data.code == 0) {
								this.setSession()
								this.$message({
									message: '更新成功',
									type: 'success',
									duration: 1500
								});
							}
						});
					} else {
						return false;
					}
				});
			},
			huozhutouxiangHandleAvatarSuccess(fileUrls) {
				this.sessionForm.touxiang = fileUrls;
			},
			sijijiashizhengHandleAvatarSuccess(fileUrls) {
				this.sessionForm.jiashizheng = fileUrls;
			},
			sijixingshizhengHandleAvatarSuccess(fileUrls) {
				this.sessionForm.xingshizheng = fileUrls;
			},
			sijitouxiangHandleAvatarSuccess(fileUrls) {
				this.sessionForm.touxiang = fileUrls;
			},
			handleClick(name) {
				switch(name) {
					case '个人中心':
						this.activeName = name
						this.$router.push('/index/center');
						break;
					case '修改密码':
						this.activeName = name
						this.passwordForm = {
							password: '',
							newpassword: '',
							repassword: '',
						}
						this.psdType = '1'
						this.$forceUpdate()
						break;
					case '聊天记录':
						this.activeName = name
						this.getRecordList()
						break;
					case '我的发布':
						this.$router.push('/index/myForumList');
						break;
					case '我的点赞':
						localStorage.setItem('storeupType', 21);
						this.$router.push('/index/storeup');
						break;
					case '我的收藏':
						localStorage.setItem('storeupType', 1);
						this.$router.push('/index/storeup');
						break;
					case '我的评论':
						localStorage.setItem('storeupType', 81);
						this.$router.push('/index/storeup');
						break;
				}

				this.title = event.target.outerText;
			},
			changeHasChat(){
				let table = localStorage.getItem('frontSessionTable')
				for(let x in this.hasChatList){
					if(this.hasChatList[x]==table){
						return true
					}
				}
				return false
			},
			getRecordList() {
				this.$http.get('friend/page2', {
					params: {
						uid: Number(localStorage.getItem('frontUserid')),
						type: 2
					}
				}).then(res => {
					if (res.data && res.data.code == 0) {
						this.recordList = res.data.data.list
					}
				})
			},
			getRecordList2() {
				this.$http.get('friend/page2', {
					params: {
						uid: Number(localStorage.getItem('frontUserid')),
						type: 2
					}
				}).then(res => {
					if (res.data && res.data.code == 0) {
						let num = 0
						for(let x in res.data.data.list) {
							num += Number(res.data.data.list[x].notreadnum)
						}
						this.redNum = num
					}
				})
			},
			chatClick(row) {
				this.nowfid = row.fid
				this.nowfpic = row.picture
				this.nowname = row.name
				this.initWebSocket(this.nowfid)
				this.getChatList()
				this.chatVisible = true
			},
			chatDel(row){
				this.$confirm('是否删除聊天记录？').then(_ => {
					let arr = []
					let brr = []
					this.$http.get('chatmessage/list',{params: {
						page: 1,
						limit: 10000,
						uid: Number(localStorage.getItem('frontUserid')),
						fid: row.fid
					}}).then(rs=>{
						if(rs.data.data.list.length){
							for(let x in rs.data.data.list){
								arr.push(rs.data.data.list[x].id)
							}
						}
						this.$http.get('chatmessage/list',{params: {
							page: 1,
							limit: 10000,
							uid: row.fid,
							fid: Number(localStorage.getItem('frontUserid'))
						}}).then(rs2=>{
							if(rs2.data.data.list.length){
								for(let x in rs2.data.data.list){
									arr.push(rs2.data.data.list[x].id)
								}
							}
							if(arr.length){
								this.$http.post('chatmessage/delete',arr).then(()=>{})
							}
							this.$http.get('friend/list',{params: {
								page: 1,
								limit: 10000,
								uid: row.fid,
								fid: Number(localStorage.getItem('frontUserid')),
								type: 0
							}}).then(rs3=>{
								if(rs3.data.data.list.length){
									for(let x in rs3.data.data.list){
										brr.push(rs3.data.data.list[x].id)
									}
								}
								this.$http.get('friend/list',{params: {
									page: 1,
									limit: 10000,
									fid: row.fid,
									uid: Number(localStorage.getItem('frontUserid')),
									type: 0
								}}).then(rs4=>{
									if(rs4.data.data.list.length){
										for(let x in rs4.data.data.list){
											brr.push(rs4.data.data.list[x].id)
										}
									}
									this.$http.get('friend/list',{params: {
										page: 1,
										limit: 10000,
										fid: row.fid,
										uid: Number(localStorage.getItem('frontUserid')),
										type: 2
									}}).then(rs5=>{
										if(rs5.data.data.list.length){
											for(let x in rs5.data.data.list){
												brr.push(rs5.data.data.list[x].id)
											}
										}
										this.$http.get('friend/list',{params: {
											page: 1,
											limit: 10000,
											uid: row.fid,
											fid: Number(localStorage.getItem('frontUserid')),
											type: 2
										}}).then(rs6=>{
											if(rs6.data.data.list.length){
												for(let x in rs6.data.data.list){
													brr.push(rs6.data.data.list[x].id)
												}
											}
											this.$http.post('friend/delete',brr).then(()=>{
												this.$message.success('删除成功')
												this.getRecordList()
											})
										})
									})
								})
							})
						})
					})
				}).catch(_ => {});
			},
			websocketOnopen: function() {
				
			},
			websocketOnmessage:function(e) {
				this.getChatList()
			},
			getChatList() {
				this.$http.get('chatmessage/mlist', {
					params: {
						page: 1,
						limit: 1000,
						uid: Number(localStorage.getItem('frontUserid')),
						fid: this.nowfid
					}
				}).then(res => {
					if (res.data && res.data.code == 0) {
						this.chatList = this.formatMessages(res.data.data.list)
						let div = document.getElementsByClassName('chat-content')[0]
						setTimeout(() => {
							if (div)
								div.scrollTop = div.scrollHeight
						}, 0)
					}
				})
			},
			formatMessages(messages) {
				let lastTime = null;
				messages.forEach((message, index) => {
					const currentTime = new Date(message.addtime).getTime();
					if (lastTime !== null) {
						const timeDiff = (currentTime - lastTime) / 1000 / 60; // 转换为分钟
						if (timeDiff < 3) {
							message.addtime = ''; // 如果小于3分钟，不显示时间
						}
					}
					lastTime = currentTime;
				});
				return messages;
			},
			timeFormat(time) {
				const Time = timeMethod.getTime(time).split("T");
				//当前消息日期属于周
				const week = timeMethod.getDateToWeek(time);
				//当前日期0时
				const nti = timeMethod.setTimeZero(timeMethod.getNowTime());
				//消息日期当天0时
				const mnti = timeMethod.setTimeZero(timeMethod.getTime(time));
				//计算日期差值
				const diffDate = timeMethod.calculateTime(nti, mnti);
				//本周一日期0时 （后面+1是去除当天时间）
				const fwnti = timeMethod.setTimeZero(timeMethod.countDateStr(-timeMethod.getDateToWeek(timeMethod
					.getNowTime()).weekID + 1));
				//计算周日期差值
				const diffWeek = timeMethod.calculateTime(mnti, fwnti);

				if (diffDate === 0) { //消息发送日期减去当天日期如果等于0则是当天时间
					return Time[1].slice(0, 5);
				} else if (diffDate < 172800000) { //当前日期减去消息发送日期小于2天（172800000ms）则是昨天-  一天最大差值前天凌晨00:00:00到今天晚上23:59:59
					return "昨天 " + Time[1].slice(0, 5);
				} else if (diffWeek >= 0) { //消息日期减去本周一日期大于0则是本周
					return week.weekName;
				} else { //其他时间则是日期
					return Time[0].slice(5, 10);
				}
			},
			clearChat(){
				this.websocketOnclose();
				this.chatList = []
				this.getRecordList()
				this.getRecordList2()
			},
			uploadSuccess(res) {
				if (res.code == 0) {
					this.addChat('upload/' + res.file,2);
				}
			},
			uploadSuccess2(res) {
				if (res.code == 0) {
					this.addChat('upload/' + res.file,3);
				}
			},
			uploadSuccess3(res) {
				if (res.code == 0) {
					this.addChat('upload/' + res.file,4);
				}
			},
			addChat(ask=null) {
				if(!ask){
					for(var i=0; i<this.sensitiveWordsArr.length; i++){
						//全局替换
						var reg = new RegExp(this.sensitiveWordsArr[i],"g");
						//判断内容中是否包括敏感词
						if (this.chatForm.content.indexOf(this.sensitiveWordsArr[i]) > -1) {
							// 将敏感词替换为 **
							this.chatForm.content = this.chatForm.content.replace(reg,"**");
						}
					}
				}
				this.$http.post('chatmessage/add', {
					uid: Number(localStorage.getItem('frontUserid')),
					fid: this.nowfid,
					content: ask?ask:this.chatForm.content,
					format: ask?2:1
				}).then(res2 => {
					this.websocketSend(ask?ask:this.chatForm.content)
					this.chatForm = {
						content: ''
					}
					this.getChatList()
				})
			},
			chatDownload(url){
				if(!url){
					return false
				}
				window.open((location.href.split(this.$config.name).length>1 ? location.href.split(this.$config.name)[0] + this.$config.name + '/' + url :this.$config.baseUrl + url))
			},
			async updatePassword(){
				this.$refs["passwordForm"].validate(async valid => {
					if (valid) {
						var password = "";
						if (this.sessionForm.mima) {
							password = this.sessionForm.mima;
						} else if (this.sessionForm.password) {
							password = this.sessionForm.password;
						}
						if (this.userTableName == 'huozhu') {
						}
						if (this.userTableName == 'siji') {
						}
						var nowpassword = ''
						await this.$http.get('encrypt/md5?text=' + this.passwordForm.password,).then(res=>{
							if(res.data&&res.data.code==0){
								nowpassword = res.data.data
							}
						})
						if(nowpassword!=password){
							this.$message.error("原密码错误");
							return;
						}
						if (this.passwordForm.newpassword != this.passwordForm.repassword) {
							this.$message.error("两次密码输入不一致");
							return;
						}
						if (this.passwordForm.newpassword == this.passwordForm.password) {
							this.$message.error("新密码与原密码相同！");
							return;
						}
						this.sessionForm.password = this.passwordForm.newpassword;
						this.sessionForm.mima = this.passwordForm.newpassword;
						this.$http.post(`${this.userTableName}/update`,this.sessionForm).then(({data})=>{
							if (data && data.code === 0) {
								this.$message({
									message: "修改密码成功,下次登录系统生效",
									type: "success",
									duration: 1500,
									onClose: () => {
									}
								});
								this.setSession()
							} else {
								this.$message.error(data.msg);
							}
						});
					}
				})
			},
			logout() {
				localStorage.clear();
				Vue.http.headers.common['Token'] = "";
				this.$router.push('/index/home');
				this.activeIndex = '0'
				localStorage.setItem('keyPath', this.activeIndex)
				this.$forceUpdate()
				this.$message({
					message: '登出成功',
					type: 'success',
					duration: 1500,
				});
			},
			hasBack(name,tablename){
				if(name.indexOf('章节')!=-1&&tablename.substring(0,7)=='chapter') {
					return false
				}
				return true
			},
			menuClick(row,length=1) {
				if(length==1) {
					if(row.tableName=='storeup') {
						localStorage.setItem('storeupType', row.menuJump);
						this.$router.push('/index/storeup');
						return false
					}
					this.$router.push(`/index/${row.tableName}?centerType=1`);
				}
			},
			centerTabEnter(name){
				this.showActive = name?('show' + name):''
			},
		}
	}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.center-preview {
		padding: 0 7%;
		margin: 10px auto 30px;
		background: none;
		display: flex;
		width: 100%;
		justify-content: flex-start;
		align-items: flex-start;
		position: relative;
		flex-wrap: wrap;
		.center-title {
			padding: 0 0 0 50px;
			margin: 10px auto;
			color: #333;
			font-weight: 600;
			display: block;
			font-size: 32px;
			border-color: #e61f4d;
			line-height: 40px;
			background: url(http://codegen.caihongy.cn/20250906/f30f666cf13e4b9eba21c610c210dcd4.png) no-repeat left center / 40px 100%;
			width: 100%;
			border-width: 0 0 0px;
			border-style: solid;
			text-align: left;
		}
		.center-info {
			border: 2px dashed #eee;
			border-radius: 0px;
			padding: 10px 10px 30px;
			box-shadow: none;
			margin: 20px 0 0 50px;
			color: #555;
			background: #ffffff;
			width: 300px;
			font-size: 16px;
			float: right;
			height: auto;
			order: 3;
			.center-info-title {
				color: #333;
				font-weight: 500;
				width: 100%;
				font-size: 22px;
				border-color: #efefef;
				border-width: 0px 0;
				line-height: 40px;
				border-style: solid;
				text-align: center;
				height: 40px;
			}
			.img-box {
				width: 100%;
				font-size: 0;
				border-color: #efefef;
				border-width: 0 0 0px 0;
				border-style: solid;
				height: auto;
				img {
					border-radius: 0;
					margin: 10px auto;
					object-fit: contain;
					display: block;
					width: 100%;
					border-color: #efefef;
					border-width: 0 0 0px 0;
					border-style: solid;
					height: 150px;
				}
			}
			.info-item1 {
				padding: 0 0px;
				display: inline-block;
				width: 100%;
				border-color: #efefef;
				border-width: 0 0 1px 0;
				line-height: 40px;
				border-style: solid;
				height: auto;
				.icon {
					padding: 0 5px;
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.label {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.text {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
			}
			.info-item2 {
				padding: 0 0px;
				display: inline-block;
				width: 100%;
				border-color: #efefef;
				border-width: 0 0 1px 0;
				line-height: 40px;
				border-style: solid;
				height: auto;
				.icon {
					padding: 0 5px;
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.label {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.text {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
			}
			.info-item3 {
				padding: 0 0px;
				display: inline-block;
				width: 100%;
				border-color: #efefef;
				border-width: 0 0 1px 0;
				line-height: 40px;
				border-style: solid;
				height: auto;
				.icon {
					padding: 0 5px;
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.label {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.text {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
			}
			.info-item4 {
				padding: 0 0px;
				display: inline-block;
				width: 100%;
				border-color: #efefef;
				border-width: 0 0 1px 0;
				line-height: 40px;
				border-style: solid;
				height: auto;
				.icon {
					padding: 0 5px;
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.label {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.text {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
			}
			.info-item5 {
				padding: 0 0px;
				display: inline-block;
				width: 100%;
				border-color: #efefef;
				border-width: 0 0 1px 0;
				line-height: 40px;
				border-style: solid;
				height: auto;
				.icon {
					padding: 0 5px;
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.label {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.text {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
			}
			.info-item6 {
				padding: 0 0px;
				display: inline-block;
				width: 100%;
				border-color: #efefef;
				border-width: 0 0 1px 0;
				line-height: 40px;
				border-style: solid;
				height: auto;
				.icon {
					padding: 0 5px;
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.label {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
				.text {
					color: inherit;
					display: inline-block;
					font-size: inherit;
				}
			}
		}
		.center-box {
			border-radius: 10px;
			padding: 0;
			margin: 20px 0 0;
			background: none;
			flex: 1;
			width: calc(100% - 350px);
			.center-tab-view {
				padding: 10px 20px;
				background: rgba(255,255,255,.1);
				display: flex;
				width: 100%;
				min-height: 66px;
				border-color: #e6e6e6;
				border-width: 2px;
				line-height: 1.5;
				border-style: dashed;
				flex-wrap: wrap;
				text-align: center;
			}
			.center-tab-view .center-tab {
				border: 0;
				padding: 0 0px;
				margin: 0 10px 0 0;
				color: #333;
				font-weight: 500;
				display: inline-block;
				font-size: 16px;
				line-height: 40px;
				background: none;
				position: relative;
				list-style: none;
				min-width: 100px;
				height: 40px;
				.center-second-tab-view {
					padding: 0 10px;
					z-index: 999;
					background: #fff;
					width: 100%;
					position: relative;
					.center-second-tab {
						color: #666;
						width: 100%;
						font-size: 15px;
						border-color: #eee;
						border-width: 0 0 1px;
						border-style: solid;
					}
					.center-second-tab:hover {
						cursor: pointer;
						color: #009899;
					}
				}
			}
			.center-tab-view .center-tab:hover {
				cursor: pointer;
				padding: 0 0px;
				color: #fff;
				background: #6aac5a;
				font-weight: 500;
				font-size: 16px;
				line-height: 40px;
				position: relative;
				text-align: center;
				height: 40px;
			}
			.center-tab-view .center-tab.is-active {
				cursor: pointer;
				padding: 0 0px;
				margin: 0 10px 0 0;
				color: #fff;
				background: #6aac5a;
				font-weight: 500;
				font-size: 16px;
				line-height: 40px;
				position: relative;
				text-align: center;
				min-width: 100px;
				height: 40px;
			}
			.center-content-box {
				padding: 30px 15% 30px 3%;
				overflow: hidden;
				background: #fff;
				width: 100%;
				clear: both;
			}
			.center-content-view {
				width: 100%;
			}
			.center-preview-pv {
				.center-item.el-form-item {
					padding: 0px;
					margin: 0 0 24px;
					background: none;
					::v-deep .el-form-item__label {
						padding: 0 10px 0 0;
						color: #666;
						white-space: nowrap;
						font-weight: 500;
						width: 180px;
						font-size: 16px;
						line-height: 40px;
						text-align: right;
					}
					.el-form-item__content {
						margin-left: 180px;
					}
					.el-input {
						width: 100%;
					}
					.el-input ::v-deep .el-input__inner {
						border: 0px dashed #ddd;
						border-radius: 0px;
						padding: 0 12px;
						box-shadow: none;
						outline: none;
						color: #333;
						width: 100%;
						font-size: 16px;
						border-width: 0 0 1px;
						height: 40px;
					}
					.el-input ::v-deep .el-input__inner[readonly="readonly"] {
						border: 0px solid #ddd;
						cursor: not-allowed;
						border-radius: 4px;
						padding: 0 12px;
						box-shadow: none;
						outline: none;
						color: rgba(85, 85, 127, 1.0);
						width: 100%;
						font-size: 16px;
						height: 40px;
					}
					.el-select {
						width: 100%;
					}
					.el-select ::v-deep .el-input__inner {
						border: 0px dashed #ddd;
						border-radius: 0px;
						padding: 0 10px;
						box-shadow: none;
						outline: none;
						color: #333;
						width: 100%;
						font-size: 16px;
						border-width: 0 0 1px;
						height: 40px;
					}
					.el-select ::v-deep .is-disabled .el-input__inner {
						border: 0px solid #ddd;
						cursor: not-allowed;
						border-radius: 4px;
						padding: 0 10px;
						box-shadow: none;
						outline: none;
						color: #333;
						background: #eee;
						width: 100%;
						font-size: 16px;
						height: 40px;
					}
					.el-date-editor {
						width: 100%;
					}
					.el-date-editor ::v-deep .el-input__inner {
						border: 0px dashed #ddd;
						border-radius: 0px;
						padding: 0 10px 0 30px;
						box-shadow: none;
						outline: none;
						color: #333;
						width: 100%;
						font-size: 16px;
						border-width: 0 0 1px;
						height: 40px;
					}
					.el-date-editor ::v-deep .el-input__inner[readonly="readonly"] {
						border: 0;
						cursor: not-allowed;
						border-radius: 4px;
						padding: 0 10px 0 30px;
						box-shadow: none;
						outline: none;
						color: #333;
						background: #eee;
						width: 100%;
						font-size: 16px;
						height: 40px;
					}
					::v-deep .el-upload--picture-card {
						background: transparent;
						border: 0;
						border-radius: 0;
						width: auto;
						height: auto;
						line-height: initial;
						vertical-align: middle;
					}
					::v-deep .upload .upload-img {
						border: 1px dashed #ddd;
						cursor: pointer;
						border-radius: 0px;
						color: #999;
						width: 80px;
						font-size: 26px;
						line-height: 80px;
						text-align: center;
						height: 80px;
					}
					::v-deep .el-upload-list .el-upload-list__item {
						border: 1px dashed #ddd;
						cursor: pointer;
						border-radius: 0px;
						color: #999;
						width: 80px;
						font-size: 26px;
						line-height: 80px;
						text-align: center;
						height: 80px;
						font-size: 14px;
						line-height: 1.8;
					}
					::v-deep .el-upload .el-icon-plus {
						border: 1px dashed #ddd;
						cursor: pointer;
						border-radius: 0px;
						color: #999;
						width: 80px;
						font-size: 26px;
						line-height: 80px;
						text-align: center;
						height: 80px;
					}
					::v-deep .el-upload__tip {
						color: #666;
						font-size: 15px;
					}
					::v-deep .el-input__inner::placeholder {
						color: #123;
						font-size: 16px;
					}
					.editor {
						border: 0px solid #ddd;
						border-radius: 4px;
						box-shadow: none;
						outline: none;
						color: #333;
						width: 100%;
						font-size: 14px;
						line-height: 32px;
					}
					.editor ::v-deep.ql-toolbar {
						border: 0px dashed #ddd;
						background: none;
						border-width: 1px 1px 0;
					}
					.editor ::v-deep.ql-container {
						border: 1px dashed #ddd;
						background: none;
						min-height: 180px;
					}
					.editor ::v-deep.ql-container .ql-blank::before {
						color: #000;
					}
				}
				.center-btn-item {
					padding: 0;
					margin: 40px auto 0;
					background: none;
					width: 100%;
					.updateBtn {
						border: 0;
						cursor: pointer;
						border-radius: 0px;
						padding: 0 15px;
						margin: 0 20px 0 0;
						outline: none;
						background: #6aac5a;
						display: inline-block;
						width: auto;
						font-size: 16px;
						line-height: 40px;
						height: 40px;
						.icon {
							color: rgba(255, 255, 255, 1);
						}
						.text {
							color: rgba(255, 255, 255, 1);
						}
					}
					.updateBtn:hover {
						opacity: 0.7;
						.icon {
							color: #fff;
						}
						.text {
							color: #fff;
						}
					}
					.closeBtn {
						border: 0;
						cursor: pointer;
						border-radius: 0px;
						padding: 0 15px;
						margin: 0 20px 0 0;
						outline: none;
						background: #ddd;
						display: inline-block;
						width: auto;
						font-size: 16px;
						line-height: 40px;
						height: 40px;
						.icon {
							color: #333;
						}
						.text {
							color: #333;
						}
					}
					.closeBtn:hover {
						opacity: 0.7;
						.icon {
						}
						.text {
						}
					}
				}
				.el-date-editor.el-input {
					width: auto;
				}
			}
		}
	}
	.z-box {
		padding: 0;
		margin: 0 auto;
		background: none;
		width: 100%;
		.section-content {
			cursor: pointer;
			padding: 20px;
			margin: 0 0 20px;
			color: #333;
			display: flex;
			border-color: #eee;
			box-shadow: none;
			background: #fff;
			width: 100%;
			justify-content: space-between;
			border-width: 0 0 1px;
			align-items: center;
			position: relative;
			border-style: solid;
			.chat-left {
				display: flex;
				align-items: center;
				img {
					border-radius: 5px;
					width: 60px;
					transition: all .4s;
					height: 60px;
				}
				.chat-info {
					margin: 0 0 0 10px;
					flex-direction: column;
					display: flex;
					align-items: flex-start;
					.chat-name {
						color: #888;
						flex: 1;
						font-weight: bold;
						font-size: 14px;
						transition: all .4s;
					}
					.chat-text {
						color: #888;
						flex: 1;
						display: flex;
						font-size: 12px;
						line-height: 1.5;
						align-items: center;
						transition: all .4s;
						.chat-noread {
							border-radius: 50%;
							padding: 0 5px;
							margin: 0 2px 0 0;
							color: #fff;
							background: #f00;
							width: auto;
							font-size: 12px;
							line-height: 16px;
							text-align: center;
							height: 16px;
						}
					}
				}
			}
			.chat-btn {
				flex-direction: column;
				display: flex;
				.friendBtn1 {
					padding: 0px 10px;
					margin: 0px;
					color: #fff;
					background: rgba(75, 223, 201,1);
					text-decoration: none;
					width: 80px;
					font-size: 12px;
					line-height: 30px;
					text-align: center;
					height: 30px;
				}
				.friendBtn1:hover {
					background: rgba(75, 223, 201,.5);
				}
				.friendBtn2 {
					padding: 0px 10px;
					margin: 0px;
					color: #fff;
					background: rgba(255, 85, 0, 1.0);
					text-decoration: none;
					width: 80px;
					font-size: 12px;
					line-height: 30px;
					text-align: center;
					height: 30px;
				}
				.friendBtn2:hover {
					background: rgba(255, 85, 0, 0.5);
				}
			}
		}
		.section-content:hover {
			color: #fff;
			background: #DF847F10;
			.chat-left {
				img {
					border-radius: 5px;
				}
				.chat-info {
					.chat-name {
						color: #000;
					}
					.chat-text {
						color: #000;
						font-size: 13px;
					}
				}
			}
		}
	}
	.chat-content {
		padding-bottom: 20px;
		width: 100%;
		margin-bottom: 10px;
		max-height: 300px;
		height: 300px;
		overflow-y: scroll;
		border: 1px solid #eeeeee;
		background: #fff;
	
		.addtime {
			width: 100%;
			text-align: center;
			font-size: 12px;
		}
	
		.left-content {
			float: left;
			margin-bottom: 10px;
			padding: 10px;
			max-width: 80%;
			display: flex;
			align-items: center;
		}
	
		.right-content {
			float: right;
			margin-bottom: 10px;
			padding: 10px;
			max-width: 80%;
			display: flex;
			align-items: center;
		}
	}
	
	.clear-float {
		clear: both;
	}
	.noList {
		color: #9e9e9e;
		width: 100%;
		text-align: center;
		padding: 60px 0;
	}
</style>
