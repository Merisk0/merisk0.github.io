const labels:Record<string,string>={生活:'Life',加密:'Encrypted',测试:'Tests',文学:'Literature',游戏:'Games',更新日志:'Changelog',工具:'Tools',科技:'Technology'};
export function demoTag(tag:string,en:boolean){return en?(labels[tag]??tag):tag}
