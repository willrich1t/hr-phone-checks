'use strict';
const FILES={board:'../effects/media/board.jpg',result:'../effects/media/result.jpg'};
for(const name of ['fx','rays','sun',...Array.from({length:49},(_,i)=>'turn'+i)])FILES[name]='../effects/media/'+name+'.webp';
const MEDIA={}, PICTURES=['','','','','../effects/media/t4.webp'];
