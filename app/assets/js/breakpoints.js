const rootFontSize = 16;

/*
	Note that we purposefully exclude teh 1440
	breakpoint per default. A lot of screens are
	this exact size, and having a lit of things
	change exactly on that breakpoint can make
	for some confusion. If you do need it for
	something, you are of course free to un-
	comment it.
*/
module.exports = [375, 656, 920, 1080, 1280, 1440, 1660, 1920].reduce(
  (acc, value) => ({
    ...acc,

    [`${value}`]: {
      px: value,
      em: value / rootFontSize,
    },
  }),
  {}
);
