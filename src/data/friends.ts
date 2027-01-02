import type { LocalizedOverrides } from "../types/localizedContent.ts";
/**
 * 友情链接数据（WKSYweb 个人友链）+ 上游 localization 类型兼容。
 */
export interface FriendItem {
	i18n?: LocalizedOverrides;
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

import { localizeItems } from "../i18n/localized-content.ts";

export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "AZERL7 的博客",
		imgurl:
			"https://cravatar.cn/avatar/50ce448deff6186c5cef3edc6f63211056de2e313a2a7c2be1f8980155caf709?s=192&d=retro&r=g",
		desc: "a litle world for you",
		siteurl: "https://blog.azerl7.dpdns.org",
		tags: ["技术之最"],
	},
	{
		id: 2,
		title: "Norcleeh's Site",
		imgurl: "https://nocp.space/static/icon.png",
		desc: "由一条咸鱼搭建的网站",
		siteurl: "https://nocp.space/",
		tags: ["技术之最"],
	},
	{
		id: 3,
		title: "居正博客",
		imgurl: "https://blog.skyju.cc/img/avatar_hu_de1ebe2aa3f5e67d.jpg",
		desc: "大道至简",
		siteurl: "https://blog.skyju.cc/",
		tags: ["技术之最"],
	},
	{
		id: 4,
		title: "星河避难所",
		imgurl: "https://cdn.hejunjie.life/avatar.jpg",
		desc: "写代码，也写自己",
		siteurl: "https://hejunjie.life/",
		tags: ["技术之最"],
	},
	{
		id: 5,
		title: "冷汐的杂货铺",
		imgurl: "https://lengxiqwq.com/avatar-256.webp",
		desc: "你好谢谢小笼包再见",
		siteurl: "https://lengxiqwq.com",
		tags: ["新锐之火"],
	},
	{
		id: 6,
		title: "桜鵞のすみか",
		imgurl: "https://retmon.cc/pic/head.jpg",
		desc: "开源未来！",
		siteurl: "https://retmon.cc",
		tags: ["新锐之火"],
	},
	{
		id: 7,
		title: "热忠于的博客",
		imgurl: "https://zooyoo.top/img/l.webp",
		desc: "一隅书斋，半盏清欢",
		siteurl: "https://zooyoo.top/",
		tags: ["新锐之火"],
	},
	{
		id: 8,
		title: "HJZ的博客",
		imgurl:
			"https://blog.hjz0713.cn/wp-content/uploads/2026/08/1787393316-87_avatar_middle.jpg",
		desc: "HJZ的个人博客",
		siteurl: "https://blog.hjz0713.cn/",
		tags: ["新锐之火"],
	},
];

export function getFriendsList(locale?: string): FriendItem[] {
	return localizeItems(friendsData, locale);
}

export function getShuffledFriendsList(locale?: string): FriendItem[] {
	const shuffled = [...localizeItems(friendsData, locale)];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
