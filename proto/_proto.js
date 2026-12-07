w = _.Proto = (function () {
  var e = {};
  return (
    (e.AdNetworkList = (function () {
      function e(e) {
        if (((this.adNetworks = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.adNetworks = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.adNetworks && e.adNetworks.length)) for (var a = 0; a < e.adNetworks.length; ++a) _.Proto.AdNetwork.encode(e.adNetworks[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AdNetworkList();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.adNetworks && n.adNetworks.length) || (n.adNetworks = []), n.adNetworks.push(_.Proto.AdNetwork.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.AdRewardNetworkList = (function () {
      function e(e) {
        if (((this.adNetworks = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.adNetworks = y.emptyArray),
        (e.prototype.token = ""),
        (e.prototype.rewardViewCount = 0),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.adNetworks && e.adNetworks.length)) for (var a = 0; a < e.adNetworks.length; ++a) _.Proto.AdNetwork.encode(e.adNetworks[a], t.uint32(10).fork()).ldelim();
          return null != e.token && Object.hasOwnProperty.call(e, "token") && t.uint32(18).string(e.token), null != e.rewardViewCount && Object.hasOwnProperty.call(e, "rewardViewCount") && t.uint32(24).uint32(e.rewardViewCount), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AdRewardNetworkList();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.adNetworks && n.adNetworks.length) || (n.adNetworks = []), n.adNetworks.push(_.Proto.AdNetwork.decode(e, e.uint32()));
                break;
              case 2:
                n.token = e.string();
                break;
              case 3:
                n.rewardViewCount = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.AdNetwork = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      var t;
      return (
        (e.prototype.facebook = null),
        (e.prototype.admob = null),
        (e.prototype.mopub = null),
        (e.prototype.adsense = null),
        (e.prototype.applovin = null),
        (e.prototype.applovinmax = null),
        Object.defineProperty(e.prototype, "Network", { get: y.oneOfGetter((t = ["facebook", "admob", "mopub", "adsense", "applovin", "applovinmax"])), set: y.oneOfSetter(t) }),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.facebook && Object.hasOwnProperty.call(e, "facebook") && _.Proto.AdNetwork.Facebook.encode(e.facebook, t.uint32(10).fork()).ldelim(), null != e.admob && Object.hasOwnProperty.call(e, "admob") && _.Proto.AdNetwork.Admob.encode(e.admob, t.uint32(18).fork()).ldelim(), null != e.mopub && Object.hasOwnProperty.call(e, "mopub") && _.Proto.AdNetwork.Mopub.encode(e.mopub, t.uint32(26).fork()).ldelim(), null != e.adsense && Object.hasOwnProperty.call(e, "adsense") && _.Proto.AdNetwork.Adsense.encode(e.adsense, t.uint32(34).fork()).ldelim(), null != e.applovin && Object.hasOwnProperty.call(e, "applovin") && _.Proto.AdNetwork.Applovin.encode(e.applovin, t.uint32(42).fork()).ldelim(), null != e.applovinmax && Object.hasOwnProperty.call(e, "applovinmax") && _.Proto.AdNetwork.ApplovinMax.encode(e.applovinmax, t.uint32(50).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AdNetwork();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.facebook = _.Proto.AdNetwork.Facebook.decode(e, e.uint32());
                break;
              case 2:
                n.admob = _.Proto.AdNetwork.Admob.decode(e, e.uint32());
                break;
              case 3:
                n.mopub = _.Proto.AdNetwork.Mopub.decode(e, e.uint32());
                break;
              case 4:
                n.adsense = _.Proto.AdNetwork.Adsense.decode(e, e.uint32());
                break;
              case 5:
                n.applovin = _.Proto.AdNetwork.Applovin.decode(e, e.uint32());
                break;
              case 6:
                n.applovinmax = _.Proto.AdNetwork.ApplovinMax.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.Facebook = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.placementID = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.placementID && Object.hasOwnProperty.call(e, "placementID") && t.uint32(10).string(e.placementID), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.AdNetwork.Facebook();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.placementID = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.Admob = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.unitID = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.unitID && Object.hasOwnProperty.call(e, "unitID") && t.uint32(10).string(e.unitID), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.AdNetwork.Admob();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.unitID = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.Adsense = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.unitID = ""),
            (e.prototype.location = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.unitID && Object.hasOwnProperty.call(e, "unitID") && t.uint32(10).string(e.unitID), null != e.location && Object.hasOwnProperty.call(e, "location") && t.uint32(18).string(e.location), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.AdNetwork.Adsense();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.unitID = e.string();
                    break;
                  case 2:
                    n.location = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.Applovin = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.unitID = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.unitID && Object.hasOwnProperty.call(e, "unitID") && t.uint32(10).string(e.unitID), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.AdNetwork.Applovin();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.unitID = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.Mopub = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.unitID = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.unitID && Object.hasOwnProperty.call(e, "unitID") && t.uint32(10).string(e.unitID), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.AdNetwork.Mopub();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.unitID = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.ApplovinMax = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.unitID = ""),
            (e.prototype.type = 0),
            (e.prototype.amazonAppId = ""),
            (e.prototype.amazonAdUnitId = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.unitID && Object.hasOwnProperty.call(e, "unitID") && t.uint32(10).string(e.unitID), null != e.type && Object.hasOwnProperty.call(e, "type") && t.uint32(16).int32(e.type), null != e.amazonAppId && Object.hasOwnProperty.call(e, "amazonAppId") && t.uint32(26).string(e.amazonAppId), null != e.amazonAdUnitId && Object.hasOwnProperty.call(e, "amazonAdUnitId") && t.uint32(34).string(e.amazonAdUnitId), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.AdNetwork.ApplovinMax();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.unitID = e.string();
                    break;
                  case 2:
                    n.type = e.int32();
                    break;
                  case 3:
                    n.amazonAppId = e.string();
                    break;
                  case 4:
                    n.amazonAdUnitId = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.AdType = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "STILL_IMAGE")] = 0), (t[(e[1] = "MOVIE")] = 1), (t[(e[2] = "NATIVE_MANUAL")] = 2), (t[(e[3] = "NATIVE_MEDIUM")] = 3), (t[(e[4] = "MREC")] = 4), (t[(e[5] = "REWARD")] = 5), t;
        })()),
        e
      );
    })()),
    (e.Banner = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.imageUrl = ""),
        (e.prototype.action = null),
        (e.prototype.id = 0),
        (e.prototype.width = 0),
        (e.prototype.height = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.imageUrl && Object.hasOwnProperty.call(e, "imageUrl") && t.uint32(10).string(e.imageUrl), null != e.action && Object.hasOwnProperty.call(e, "action") && _.Proto.TransitionAction.encode(e.action, t.uint32(18).fork()).ldelim(), null != e.id && Object.hasOwnProperty.call(e, "id") && t.uint32(24).uint32(e.id), null != e.width && Object.hasOwnProperty.call(e, "width") && t.uint32(32).uint32(e.width), null != e.height && Object.hasOwnProperty.call(e, "height") && t.uint32(40).uint32(e.height), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Banner();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.imageUrl = e.string();
                break;
              case 2:
                n.action = _.Proto.TransitionAction.decode(e, e.uint32());
                break;
              case 3:
                n.id = e.uint32();
                break;
              case 4:
                n.width = e.uint32();
                break;
              case 5:
                n.height = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Chapter = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.titleId = 0),
        (e.prototype.chapterId = 0),
        (e.prototype.name = ""),
        (e.prototype.subTitle = ""),
        (e.prototype.thumbnailUrl = ""),
        (e.prototype.startTimeStamp = 0),
        (e.prototype.endTimeStamp = 0),
        (e.prototype.alreadyViewed = !1),
        (e.prototype.viewedForFree = !1),
        (e.prototype.isVerticalOnly = !1),
        (e.prototype.chapterTicketEndtime = 0),
        (e.prototype.isHorizontalOnly = !1),
        (e.prototype.viewCount = 0),
        (e.prototype.commentCount = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.titleId && Object.hasOwnProperty.call(e, "titleId") && t.uint32(8).uint32(e.titleId), null != e.chapterId && Object.hasOwnProperty.call(e, "chapterId") && t.uint32(16).uint32(e.chapterId), null != e.name && Object.hasOwnProperty.call(e, "name") && t.uint32(26).string(e.name), null != e.subTitle && Object.hasOwnProperty.call(e, "subTitle") && t.uint32(34).string(e.subTitle), null != e.thumbnailUrl && Object.hasOwnProperty.call(e, "thumbnailUrl") && t.uint32(42).string(e.thumbnailUrl), null != e.startTimeStamp && Object.hasOwnProperty.call(e, "startTimeStamp") && t.uint32(48).uint32(e.startTimeStamp), null != e.endTimeStamp && Object.hasOwnProperty.call(e, "endTimeStamp") && t.uint32(56).uint32(e.endTimeStamp), null != e.alreadyViewed && Object.hasOwnProperty.call(e, "alreadyViewed") && t.uint32(64).bool(e.alreadyViewed), null != e.isVerticalOnly && Object.hasOwnProperty.call(e, "isVerticalOnly") && t.uint32(72).bool(e.isVerticalOnly), null != e.chapterTicketEndtime && Object.hasOwnProperty.call(e, "chapterTicketEndtime") && t.uint32(80).uint32(e.chapterTicketEndtime), null != e.viewedForFree && Object.hasOwnProperty.call(e, "viewedForFree") && t.uint32(88).bool(e.viewedForFree), null != e.isHorizontalOnly && Object.hasOwnProperty.call(e, "isHorizontalOnly") && t.uint32(96).bool(e.isHorizontalOnly), null != e.viewCount && Object.hasOwnProperty.call(e, "viewCount") && t.uint32(104).uint32(e.viewCount), null != e.commentCount && Object.hasOwnProperty.call(e, "commentCount") && t.uint32(112).uint32(e.commentCount), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Chapter();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.titleId = e.uint32();
                break;
              case 2:
                n.chapterId = e.uint32();
                break;
              case 3:
                n.name = e.string();
                break;
              case 4:
                n.subTitle = e.string();
                break;
              case 5:
                n.thumbnailUrl = e.string();
                break;
              case 6:
                n.startTimeStamp = e.uint32();
                break;
              case 7:
                n.endTimeStamp = e.uint32();
                break;
              case 8:
                n.alreadyViewed = e.bool();
                break;
              case 11:
                n.viewedForFree = e.bool();
                break;
              case 9:
                n.isVerticalOnly = e.bool();
                break;
              case 10:
                n.chapterTicketEndtime = e.uint32();
                break;
              case 12:
                n.isHorizontalOnly = e.bool();
                break;
              case 13:
                n.viewCount = e.uint32();
                break;
              case 14:
                n.commentCount = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Comment = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.id = 0),
        (e.prototype.index = 0),
        (e.prototype.userName = ""),
        (e.prototype.iconUrl = ""),
        (e.prototype.isMyComment = !1),
        (e.prototype.alreadyLiked = !1),
        (e.prototype.numberOfLikes = 0),
        (e.prototype.body = ""),
        (e.prototype.created = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.id && Object.hasOwnProperty.call(e, "id") && t.uint32(8).uint32(e.id), null != e.index && Object.hasOwnProperty.call(e, "index") && t.uint32(16).uint32(e.index), null != e.userName && Object.hasOwnProperty.call(e, "userName") && t.uint32(26).string(e.userName), null != e.iconUrl && Object.hasOwnProperty.call(e, "iconUrl") && t.uint32(34).string(e.iconUrl), null != e.isMyComment && Object.hasOwnProperty.call(e, "isMyComment") && t.uint32(48).bool(e.isMyComment), null != e.alreadyLiked && Object.hasOwnProperty.call(e, "alreadyLiked") && t.uint32(56).bool(e.alreadyLiked), null != e.numberOfLikes && Object.hasOwnProperty.call(e, "numberOfLikes") && t.uint32(72).uint32(e.numberOfLikes), null != e.body && Object.hasOwnProperty.call(e, "body") && t.uint32(82).string(e.body), null != e.created && Object.hasOwnProperty.call(e, "created") && t.uint32(88).uint32(e.created), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Comment();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.id = e.uint32();
                break;
              case 2:
                n.index = e.uint32();
                break;
              case 3:
                n.userName = e.string();
                break;
              case 4:
                n.iconUrl = e.string();
                break;
              case 6:
                n.isMyComment = e.bool();
                break;
              case 7:
                n.alreadyLiked = e.bool();
                break;
              case 9:
                n.numberOfLikes = e.uint32();
                break;
              case 10:
                n.body = e.string();
                break;
              case 11:
                n.created = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.CommentIcon = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.id = 0),
        (e.prototype.imageUrl = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.id && Object.hasOwnProperty.call(e, "id") && t.uint32(8).uint32(e.id), null != e.imageUrl && Object.hasOwnProperty.call(e, "imageUrl") && t.uint32(18).string(e.imageUrl), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.CommentIcon();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.id = e.uint32();
                break;
              case 2:
                n.imageUrl = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.FreeViewDialogue = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.platform = 0),
        (e.prototype.dialogueUrl = ""),
        (e.prototype.publisherBanner = null),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.platform && Object.hasOwnProperty.call(e, "platform") && t.uint32(8).int32(e.platform), null != e.dialogueUrl && Object.hasOwnProperty.call(e, "dialogueUrl") && t.uint32(18).string(e.dialogueUrl), null != e.publisherBanner && Object.hasOwnProperty.call(e, "publisherBanner") && _.Proto.Banner.encode(e.publisherBanner, t.uint32(26).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.FreeViewDialogue();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.platform = e.int32();
                break;
              case 2:
                n.dialogueUrl = e.string();
                break;
              case 3:
                n.publisherBanner = _.Proto.Banner.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.FirstTimeFreePlatform = (function () {
      var e = {},
        t = Object.create(e);
      return (t[(e[0] = "DISABLED")] = 0), (t[(e[1] = "WEB")] = 1), (t[(e[2] = "APP")] = 2), t;
    })()),
    (e.Feedback = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.timeStamp = 0),
        (e.prototype.body = ""),
        (e.prototype.responseType = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.timeStamp && Object.hasOwnProperty.call(e, "timeStamp") && t.uint32(8).uint32(e.timeStamp), null != e.body && Object.hasOwnProperty.call(e, "body") && t.uint32(18).string(e.body), null != e.responseType && Object.hasOwnProperty.call(e, "responseType") && t.uint32(24).int32(e.responseType), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Feedback();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.timeStamp = e.uint32();
                break;
              case 2:
                n.body = e.string();
                break;
              case 3:
                n.responseType = e.int32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.ResponseType = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "QUESTION")] = 0), (t[(e[1] = "ANSWER")] = 1), t;
        })()),
        e
      );
    })()),
    (e.Label = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.label = 0),
        (e.prototype.description = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.label && Object.hasOwnProperty.call(e, "label") && t.uint32(8).int32(e.label), null != e.description && Object.hasOwnProperty.call(e, "description") && t.uint32(18).string(e.description), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Label();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.label = e.int32();
                break;
              case 2:
                n.description = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.LabelCodes = (function () {
      var e = {},
        t = Object.create(e);
      return (t[(e[0] = "WJ")] = 0), (t[(e[1] = "SQ")] = 1), (t[(e[2] = "VJ")] = 2), (t[(e[3] = "YJ")] = 3), (t[(e[4] = "J_PLUS")] = 4), (t[(e[5] = "REVIVAL")] = 5), (t[(e[6] = "CREATORS")] = 6), (t[(e[7] = "MEE")] = 7), (t[(e[8] = "TYJ")] = 8), (t[(e[9] = "OTHERS")] = 9), (t[(e[10] = "SKJ")] = 10), (t[(e[11] = "GIGA")] = 11), t;
    })()),
    (e.Languages = (function () {
      function e(e) {
        if (((this.availableLanguages = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.defaultUiLanguage = 0),
        (e.prototype.defaultContentLanguageOne = 0),
        (e.prototype.defaultContentLanguageTwo = 0),
        (e.prototype.defaultContentLanguageThree = 0),
        (e.prototype.availableLanguages = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.defaultUiLanguage && Object.hasOwnProperty.call(e, "defaultUiLanguage") && t.uint32(8).int32(e.defaultUiLanguage), null != e.defaultContentLanguageOne && Object.hasOwnProperty.call(e, "defaultContentLanguageOne") && t.uint32(16).int32(e.defaultContentLanguageOne), null != e.defaultContentLanguageTwo && Object.hasOwnProperty.call(e, "defaultContentLanguageTwo") && t.uint32(24).int32(e.defaultContentLanguageTwo), null != e.defaultContentLanguageThree && Object.hasOwnProperty.call(e, "defaultContentLanguageThree") && t.uint32(32).int32(e.defaultContentLanguageThree), null != e.availableLanguages && e.availableLanguages.length)) for (var a = 0; a < e.availableLanguages.length; ++a) _.Proto.AvailableLanguages.encode(e.availableLanguages[a], t.uint32(42).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Languages();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.defaultUiLanguage = e.int32();
                break;
              case 2:
                n.defaultContentLanguageOne = e.int32();
                break;
              case 3:
                n.defaultContentLanguageTwo = e.int32();
                break;
              case 4:
                n.defaultContentLanguageThree = e.int32();
                break;
              case 5:
                (n.availableLanguages && n.availableLanguages.length) || (n.availableLanguages = []), n.availableLanguages.push(_.Proto.AvailableLanguages.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.AvailableLanguages = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.language = 0),
        (e.prototype.titlesCount = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.language && Object.hasOwnProperty.call(e, "language") && t.uint32(8).int32(e.language), null != e.titlesCount && Object.hasOwnProperty.call(e, "titlesCount") && t.uint32(16).uint32(e.titlesCount), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AvailableLanguages();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.language = e.int32();
                break;
              case 2:
                n.titlesCount = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Language = (function () {
      var e = {},
        t = Object.create(e);
      return (t[(e[0] = "ENGLISH")] = 0), (t[(e[1] = "SPANISH")] = 1), (t[(e[2] = "FRENCH")] = 2), (t[(e[3] = "INDONESIAN")] = 3), (t[(e[4] = "PORTUGUESE_BR")] = 4), (t[(e[5] = "RUSSIAN")] = 5), (t[(e[6] = "THAI")] = 6), (t[(e[7] = "GERMAN")] = 7), (t[(e[8] = "ITALIAN")] = 8), (t[(e[9] = "VIETNAMESE")] = 9), t;
    })()),
    (e.MetaInfo = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.metaTitle = ""),
        (e.prototype.metaDescription = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.metaTitle && Object.hasOwnProperty.call(e, "metaTitle") && t.uint32(10).string(e.metaTitle), null != e.metaDescription && Object.hasOwnProperty.call(e, "metaDescription") && t.uint32(18).string(e.metaDescription), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.MetaInfo();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.metaTitle = e.string();
                break;
              case 2:
                n.metaDescription = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Page = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      var t;
      return (
        (e.prototype.mangaPage = null),
        (e.prototype.bannerList = null),
        (e.prototype.insertBannerList = null),
        (e.prototype.lastPage = null),
        (e.prototype.advertisement = null),
        Object.defineProperty(e.prototype, "data", { get: y.oneOfGetter((t = ["mangaPage", "bannerList", "insertBannerList", "lastPage", "advertisement"])), set: y.oneOfSetter(t) }),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.mangaPage && Object.hasOwnProperty.call(e, "mangaPage") && _.Proto.Page.MangaPage.encode(e.mangaPage, t.uint32(10).fork()).ldelim(), null != e.bannerList && Object.hasOwnProperty.call(e, "bannerList") && _.Proto.Page.BannerList.encode(e.bannerList, t.uint32(18).fork()).ldelim(), null != e.lastPage && Object.hasOwnProperty.call(e, "lastPage") && _.Proto.Page.LastPage.encode(e.lastPage, t.uint32(26).fork()).ldelim(), null != e.advertisement && Object.hasOwnProperty.call(e, "advertisement") && _.Proto.AdNetworkList.encode(e.advertisement, t.uint32(34).fork()).ldelim(), null != e.insertBannerList && Object.hasOwnProperty.call(e, "insertBannerList") && _.Proto.Page.BannerList.encode(e.insertBannerList, t.uint32(42).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Page();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.mangaPage = _.Proto.Page.MangaPage.decode(e, e.uint32());
                break;
              case 2:
                n.bannerList = _.Proto.Page.BannerList.decode(e, e.uint32());
                break;
              case 5:
                n.insertBannerList = _.Proto.Page.BannerList.decode(e, e.uint32());
                break;
              case 3:
                n.lastPage = _.Proto.Page.LastPage.decode(e, e.uint32());
                break;
              case 4:
                n.advertisement = _.Proto.AdNetworkList.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.MangaPage = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.imageUrl = ""),
            (e.prototype.width = 0),
            (e.prototype.height = 0),
            (e.prototype.type = 0),
            (e.prototype.encryptionKey = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.imageUrl && Object.hasOwnProperty.call(e, "imageUrl") && t.uint32(10).string(e.imageUrl), null != e.width && Object.hasOwnProperty.call(e, "width") && t.uint32(16).uint32(e.width), null != e.height && Object.hasOwnProperty.call(e, "height") && t.uint32(24).uint32(e.height), null != e.type && Object.hasOwnProperty.call(e, "type") && t.uint32(32).int32(e.type), null != e.encryptionKey && Object.hasOwnProperty.call(e, "encryptionKey") && t.uint32(42).string(e.encryptionKey), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.Page.MangaPage();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.imageUrl = e.string();
                    break;
                  case 2:
                    n.width = e.uint32();
                    break;
                  case 3:
                    n.height = e.uint32();
                    break;
                  case 4:
                    n.type = e.int32();
                    break;
                  case 5:
                    n.encryptionKey = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.LastPage = (function () {
          function e(e) {
            if (((this.topComments = []), (this.banners = []), (this.ticketTitleList = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.currentChapter = null),
            (e.prototype.nextChapter = null),
            (e.prototype.topComments = y.emptyArray),
            (e.prototype.isSubscribed = !1),
            (e.prototype.nextTimeStamp = 0),
            (e.prototype.chapterType = 0),
            (e.prototype.advertisement = null),
            (e.prototype.movieReward = null),
            (e.prototype.banners = y.emptyArray),
            (e.prototype.ticketTitleList = y.emptyArray),
            (e.prototype.publisherBanner = null),
            (e.prototype.userTickets = null),
            (e.prototype.isNextChapterReadByTicket = !1),
            (e.prototype.isNextChapterOneTimeFree = !1),
            (e.prototype.freeViewDialogue = null),
            (e.prototype.isNextChapterSubscription = !1),
            (e.prototype.advertisementReward = null),
            (e.encode = function (e, t) {
              if ((t || (t = v.create()), null != e.currentChapter && Object.hasOwnProperty.call(e, "currentChapter") && _.Proto.Chapter.encode(e.currentChapter, t.uint32(10).fork()).ldelim(), null != e.nextChapter && Object.hasOwnProperty.call(e, "nextChapter") && _.Proto.Chapter.encode(e.nextChapter, t.uint32(18).fork()).ldelim(), null != e.topComments && e.topComments.length)) for (var a = 0; a < e.topComments.length; ++a) _.Proto.Comment.encode(e.topComments[a], t.uint32(26).fork()).ldelim();
              if ((null != e.isSubscribed && Object.hasOwnProperty.call(e, "isSubscribed") && t.uint32(32).bool(e.isSubscribed), null != e.nextTimeStamp && Object.hasOwnProperty.call(e, "nextTimeStamp") && t.uint32(40).uint32(e.nextTimeStamp), null != e.chapterType && Object.hasOwnProperty.call(e, "chapterType") && t.uint32(48).int32(e.chapterType), null != e.advertisement && Object.hasOwnProperty.call(e, "advertisement") && _.Proto.AdNetworkList.encode(e.advertisement, t.uint32(58).fork()).ldelim(), null != e.movieReward && Object.hasOwnProperty.call(e, "movieReward") && _.Proto.Popup.encode(e.movieReward, t.uint32(66).fork()).ldelim(), null != e.banners && e.banners.length)) for (a = 0; a < e.banners.length; ++a) _.Proto.Banner.encode(e.banners[a], t.uint32(74).fork()).ldelim();
              if (null != e.ticketTitleList && e.ticketTitleList.length) for (a = 0; a < e.ticketTitleList.length; ++a) _.Proto.Title.encode(e.ticketTitleList[a], t.uint32(82).fork()).ldelim();
              return null != e.publisherBanner && Object.hasOwnProperty.call(e, "publisherBanner") && _.Proto.Banner.encode(e.publisherBanner, t.uint32(90).fork()).ldelim(), null != e.userTickets && Object.hasOwnProperty.call(e, "userTickets") && _.Proto.UserTickets.encode(e.userTickets, t.uint32(98).fork()).ldelim(), null != e.isNextChapterReadByTicket && Object.hasOwnProperty.call(e, "isNextChapterReadByTicket") && t.uint32(104).bool(e.isNextChapterReadByTicket), null != e.isNextChapterOneTimeFree && Object.hasOwnProperty.call(e, "isNextChapterOneTimeFree") && t.uint32(112).bool(e.isNextChapterOneTimeFree), null != e.freeViewDialogue && Object.hasOwnProperty.call(e, "freeViewDialogue") && _.Proto.FreeViewDialogue.encode(e.freeViewDialogue, t.uint32(122).fork()).ldelim(), null != e.isNextChapterSubscription && Object.hasOwnProperty.call(e, "isNextChapterSubscription") && t.uint32(128).bool(e.isNextChapterSubscription), null != e.advertisementReward && Object.hasOwnProperty.call(e, "advertisementReward") && _.Proto.AdRewardNetworkList.encode(e.advertisementReward, t.uint32(138).fork()).ldelim(), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.Page.LastPage();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.currentChapter = _.Proto.Chapter.decode(e, e.uint32());
                    break;
                  case 2:
                    n.nextChapter = _.Proto.Chapter.decode(e, e.uint32());
                    break;
                  case 3:
                    (n.topComments && n.topComments.length) || (n.topComments = []), n.topComments.push(_.Proto.Comment.decode(e, e.uint32()));
                    break;
                  case 4:
                    n.isSubscribed = e.bool();
                    break;
                  case 5:
                    n.nextTimeStamp = e.uint32();
                    break;
                  case 6:
                    n.chapterType = e.int32();
                    break;
                  case 7:
                    n.advertisement = _.Proto.AdNetworkList.decode(e, e.uint32());
                    break;
                  case 8:
                    n.movieReward = _.Proto.Popup.decode(e, e.uint32());
                    break;
                  case 9:
                    (n.banners && n.banners.length) || (n.banners = []), n.banners.push(_.Proto.Banner.decode(e, e.uint32()));
                    break;
                  case 10:
                    (n.ticketTitleList && n.ticketTitleList.length) || (n.ticketTitleList = []), n.ticketTitleList.push(_.Proto.Title.decode(e, e.uint32()));
                    break;
                  case 11:
                    n.publisherBanner = _.Proto.Banner.decode(e, e.uint32());
                    break;
                  case 12:
                    n.userTickets = _.Proto.UserTickets.decode(e, e.uint32());
                    break;
                  case 13:
                    n.isNextChapterReadByTicket = e.bool();
                    break;
                  case 14:
                    n.isNextChapterOneTimeFree = e.bool();
                    break;
                  case 15:
                    n.freeViewDialogue = _.Proto.FreeViewDialogue.decode(e, e.uint32());
                    break;
                  case 16:
                    n.isNextChapterSubscription = e.bool();
                    break;
                  case 17:
                    n.advertisementReward = _.Proto.AdRewardNetworkList.decode(e, e.uint32());
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.BannerList = (function () {
          function e(e) {
            if (((this.banners = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.bannerTitle = ""),
            (e.prototype.banners = y.emptyArray),
            (e.encode = function (e, t) {
              if ((t || (t = v.create()), null != e.bannerTitle && Object.hasOwnProperty.call(e, "bannerTitle") && t.uint32(10).string(e.bannerTitle), null != e.banners && e.banners.length)) for (var a = 0; a < e.banners.length; ++a) _.Proto.Banner.encode(e.banners[a], t.uint32(18).fork()).ldelim();
              return t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.Page.BannerList();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.bannerTitle = e.string();
                    break;
                  case 2:
                    (n.banners && n.banners.length) || (n.banners = []), n.banners.push(_.Proto.Banner.decode(e, e.uint32()));
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.ChapterType = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "LATEST")] = 0), (t[(e[1] = "SEQUENCE")] = 1), (t[(e[2] = "NOSEQUENCE")] = 2), t;
        })()),
        (e.PageType = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "SINGLE")] = 0), (t[(e[1] = "LEFT")] = 1), (t[(e[2] = "RIGHT")] = 2), (t[(e[3] = "DOUBLE")] = 3), t;
        })()),
        e
      );
    })()),
    (e.Popup = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      var t;
      return (
        (e.prototype.osDefault = null),
        (e.prototype.appDefault = null),
        (e.prototype.movieReward = null),
        (e.prototype.oneImage = null),
        (e.prototype.popupId = 0),
        Object.defineProperty(e.prototype, "popup", { get: y.oneOfGetter((t = ["osDefault", "appDefault", "movieReward", "oneImage"])), set: y.oneOfSetter(t) }),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.osDefault && Object.hasOwnProperty.call(e, "osDefault") && _.Proto.Popup.OSDefault.encode(e.osDefault, t.uint32(10).fork()).ldelim(), null != e.appDefault && Object.hasOwnProperty.call(e, "appDefault") && _.Proto.Popup.AppDefault.encode(e.appDefault, t.uint32(18).fork()).ldelim(), null != e.movieReward && Object.hasOwnProperty.call(e, "movieReward") && _.Proto.MovieReward.encode(e.movieReward, t.uint32(26).fork()).ldelim(), null != e.oneImage && Object.hasOwnProperty.call(e, "oneImage") && _.Proto.Popup.OneImage.encode(e.oneImage, t.uint32(34).fork()).ldelim(), null != e.popupId && Object.hasOwnProperty.call(e, "popupId") && t.uint32(40).uint32(e.popupId), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Popup();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.osDefault = _.Proto.Popup.OSDefault.decode(e, e.uint32());
                break;
              case 2:
                n.appDefault = _.Proto.Popup.AppDefault.decode(e, e.uint32());
                break;
              case 3:
                n.movieReward = _.Proto.MovieReward.decode(e, e.uint32());
                break;
              case 4:
                n.oneImage = _.Proto.Popup.OneImage.decode(e, e.uint32());
                break;
              case 5:
                n.popupId = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.OSDefault = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.subject = ""),
            (e.prototype.body = ""),
            (e.prototype.okButton = null),
            (e.prototype.neutralButton = null),
            (e.prototype.cancelButton = null),
            (e.prototype.language = 0),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.subject && Object.hasOwnProperty.call(e, "subject") && t.uint32(10).string(e.subject), null != e.body && Object.hasOwnProperty.call(e, "body") && t.uint32(18).string(e.body), null != e.okButton && Object.hasOwnProperty.call(e, "okButton") && _.Proto.Popup.Button.encode(e.okButton, t.uint32(26).fork()).ldelim(), null != e.neutralButton && Object.hasOwnProperty.call(e, "neutralButton") && _.Proto.Popup.Button.encode(e.neutralButton, t.uint32(34).fork()).ldelim(), null != e.cancelButton && Object.hasOwnProperty.call(e, "cancelButton") && _.Proto.Popup.Button.encode(e.cancelButton, t.uint32(42).fork()).ldelim(), null != e.language && Object.hasOwnProperty.call(e, "language") && t.uint32(48).int32(e.language), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.Popup.OSDefault();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.subject = e.string();
                    break;
                  case 2:
                    n.body = e.string();
                    break;
                  case 3:
                    n.okButton = _.Proto.Popup.Button.decode(e, e.uint32());
                    break;
                  case 4:
                    n.neutralButton = _.Proto.Popup.Button.decode(e, e.uint32());
                    break;
                  case 5:
                    n.cancelButton = _.Proto.Popup.Button.decode(e, e.uint32());
                    break;
                  case 6:
                    n.language = e.int32();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.AppDefault = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.subject = ""),
            (e.prototype.body = ""),
            (e.prototype.action = null),
            (e.prototype.imageUrl = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.subject && Object.hasOwnProperty.call(e, "subject") && t.uint32(10).string(e.subject), null != e.body && Object.hasOwnProperty.call(e, "body") && t.uint32(18).string(e.body), null != e.action && Object.hasOwnProperty.call(e, "action") && _.Proto.TransitionAction.encode(e.action, t.uint32(26).fork()).ldelim(), null != e.imageUrl && Object.hasOwnProperty.call(e, "imageUrl") && t.uint32(34).string(e.imageUrl), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.Popup.AppDefault();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.subject = e.string();
                    break;
                  case 2:
                    n.body = e.string();
                    break;
                  case 3:
                    n.action = _.Proto.TransitionAction.decode(e, e.uint32());
                    break;
                  case 4:
                    n.imageUrl = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.OneImage = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.action = null),
            (e.prototype.imageUrl = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.action && Object.hasOwnProperty.call(e, "action") && _.Proto.TransitionAction.encode(e.action, t.uint32(10).fork()).ldelim(), null != e.imageUrl && Object.hasOwnProperty.call(e, "imageUrl") && t.uint32(18).string(e.imageUrl), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.Popup.OneImage();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.action = _.Proto.TransitionAction.decode(e, e.uint32());
                    break;
                  case 2:
                    n.imageUrl = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.Button = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.text = ""),
            (e.prototype.action = null),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.text && Object.hasOwnProperty.call(e, "text") && t.uint32(10).string(e.text), null != e.action && Object.hasOwnProperty.call(e, "action") && _.Proto.TransitionAction.encode(e.action, t.uint32(18).fork()).ldelim(), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.Popup.Button();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.text = e.string();
                    break;
                  case 2:
                    n.action = _.Proto.TransitionAction.decode(e, e.uint32());
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        e
      );
    })()),
    (e.MovieReward = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.imageUrl = ""),
        (e.prototype.advertisement = null),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.imageUrl && Object.hasOwnProperty.call(e, "imageUrl") && t.uint32(10).string(e.imageUrl), null != e.advertisement && Object.hasOwnProperty.call(e, "advertisement") && _.Proto.AdNetworkList.encode(e.advertisement, t.uint32(18).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.MovieReward();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.imageUrl = e.string();
                break;
              case 2:
                n.advertisement = _.Proto.AdNetworkList.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.PublisherNews = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.id = 0),
        (e.prototype.publisherId = 0),
        (e.prototype.publisherName = ""),
        (e.prototype.subject = ""),
        (e.prototype.body = ""),
        (e.prototype.publishedTimeStamp = 0),
        (e.prototype.action = null),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.id && Object.hasOwnProperty.call(e, "id") && t.uint32(8).uint32(e.id), null != e.publisherId && Object.hasOwnProperty.call(e, "publisherId") && t.uint32(16).uint32(e.publisherId), null != e.publisherName && Object.hasOwnProperty.call(e, "publisherName") && t.uint32(26).string(e.publisherName), null != e.subject && Object.hasOwnProperty.call(e, "subject") && t.uint32(34).string(e.subject), null != e.body && Object.hasOwnProperty.call(e, "body") && t.uint32(42).string(e.body), null != e.publishedTimeStamp && Object.hasOwnProperty.call(e, "publishedTimeStamp") && t.uint32(48).uint32(e.publishedTimeStamp), null != e.action && Object.hasOwnProperty.call(e, "action") && _.Proto.TransitionAction.encode(e.action, t.uint32(58).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.PublisherNews();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.id = e.uint32();
                break;
              case 2:
                n.publisherId = e.uint32();
                break;
              case 3:
                n.publisherName = e.string();
                break;
              case 4:
                n.subject = e.string();
                break;
              case 5:
                n.body = e.string();
                break;
              case 6:
                n.publishedTimeStamp = e.uint32();
                break;
              case 7:
                n.action = _.Proto.TransitionAction.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Questionnaire = (function () {
      function e(e) {
        if (((this.selection = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.description = ""),
        (e.prototype.selection = y.emptyArray),
        (e.prototype.numberOfChoices = 0),
        (e.prototype.hideFreeform = !1),
        (e.prototype.freeForm = ""),
        (e.prototype.canSkip = !1),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.description && Object.hasOwnProperty.call(e, "description") && t.uint32(10).string(e.description), null != e.selection && e.selection.length)) for (var a = 0; a < e.selection.length; ++a) t.uint32(18).string(e.selection[a]);
          return null != e.numberOfChoices && Object.hasOwnProperty.call(e, "numberOfChoices") && t.uint32(24).uint32(e.numberOfChoices), null != e.hideFreeform && Object.hasOwnProperty.call(e, "hideFreeform") && t.uint32(32).bool(e.hideFreeform), null != e.freeForm && Object.hasOwnProperty.call(e, "freeForm") && t.uint32(42).string(e.freeForm), null != e.canSkip && Object.hasOwnProperty.call(e, "canSkip") && t.uint32(48).bool(e.canSkip), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Questionnaire();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.description = e.string();
                break;
              case 2:
                (n.selection && n.selection.length) || (n.selection = []), n.selection.push(e.string());
                break;
              case 3:
                n.numberOfChoices = e.uint32();
                break;
              case 4:
                n.hideFreeform = e.bool();
                break;
              case 5:
                n.freeForm = e.string();
                break;
              case 6:
                n.canSkip = e.bool();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.ServiceAnnouncement = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = ""),
        (e.prototype.body = ""),
        (e.prototype.date = 0),
        (e.prototype.id = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && t.uint32(10).string(e.title), null != e.body && Object.hasOwnProperty.call(e, "body") && t.uint32(18).string(e.body), null != e.date && Object.hasOwnProperty.call(e, "date") && t.uint32(24).int32(e.date), null != e.id && Object.hasOwnProperty.call(e, "id") && t.uint32(32).int32(e.id), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.ServiceAnnouncement();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = e.string();
                break;
              case 2:
                n.body = e.string();
                break;
              case 3:
                n.date = e.int32();
                break;
              case 4:
                n.id = e.int32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Sns = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.body = ""),
        (e.prototype.url = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.body && Object.hasOwnProperty.call(e, "body") && t.uint32(10).string(e.body), null != e.url && Object.hasOwnProperty.call(e, "url") && t.uint32(18).string(e.url), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Sns();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.body = e.string();
                break;
              case 2:
                n.url = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Subscription = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.planType = ""),
        (e.prototype.nextPaymentDate = 0),
        (e.prototype.isFreeTrial = !1),
        (e.prototype.isPendingDowngrade = !1),
        (e.prototype.isFirstTimeUser = !1),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.planType && Object.hasOwnProperty.call(e, "planType") && t.uint32(10).string(e.planType), null != e.nextPaymentDate && Object.hasOwnProperty.call(e, "nextPaymentDate") && t.uint32(16).uint32(e.nextPaymentDate), null != e.isFreeTrial && Object.hasOwnProperty.call(e, "isFreeTrial") && t.uint32(24).bool(e.isFreeTrial), null != e.isPendingDowngrade && Object.hasOwnProperty.call(e, "isPendingDowngrade") && t.uint32(32).bool(e.isPendingDowngrade), null != e.isFirstTimeUser && Object.hasOwnProperty.call(e, "isFirstTimeUser") && t.uint32(40).bool(e.isFirstTimeUser), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Subscription();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.planType = e.string();
                break;
              case 2:
                n.nextPaymentDate = e.uint32();
                break;
              case 3:
                n.isFreeTrial = e.bool();
                break;
              case 4:
                n.isPendingDowngrade = e.bool();
                break;
              case 5:
                n.isFirstTimeUser = e.bool();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.PlanType = (function () {
      function e(e) {
        if (((this.androidOfferTags = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.plan = ""),
        (e.prototype.description = ""),
        (e.prototype.productId = ""),
        (e.prototype.subscriptionOffer = null),
        (e.prototype.androidOfferTags = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.plan && Object.hasOwnProperty.call(e, "plan") && t.uint32(10).string(e.plan), null != e.description && Object.hasOwnProperty.call(e, "description") && t.uint32(18).string(e.description), null != e.productId && Object.hasOwnProperty.call(e, "productId") && t.uint32(26).string(e.productId), null != e.subscriptionOffer && Object.hasOwnProperty.call(e, "subscriptionOffer") && _.Proto.IosSubscriptionOffer.encode(e.subscriptionOffer, t.uint32(34).fork()).ldelim(), null != e.androidOfferTags && e.androidOfferTags.length)) for (var a = 0; a < e.androidOfferTags.length; ++a) _.Proto.AndroidSubscriptionOfferTags.encode(e.androidOfferTags[a], t.uint32(42).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.PlanType();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.plan = e.string();
                break;
              case 2:
                n.description = e.string();
                break;
              case 3:
                n.productId = e.string();
                break;
              case 4:
                n.subscriptionOffer = _.Proto.IosSubscriptionOffer.decode(e, e.uint32());
                break;
              case 5:
                (n.androidOfferTags && n.androidOfferTags.length) || (n.androidOfferTags = []), n.androidOfferTags.push(_.Proto.AndroidSubscriptionOfferTags.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.IosSubscriptionOffer = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.offerType = 0),
        (e.prototype.signature = ""),
        (e.prototype.appleKey = ""),
        (e.prototype.nonce = ""),
        (e.prototype.timestamp = ""),
        (e.prototype.identifier = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.offerType && Object.hasOwnProperty.call(e, "offerType") && t.uint32(8).int32(e.offerType), null != e.signature && Object.hasOwnProperty.call(e, "signature") && t.uint32(18).string(e.signature), null != e.appleKey && Object.hasOwnProperty.call(e, "appleKey") && t.uint32(26).string(e.appleKey), null != e.nonce && Object.hasOwnProperty.call(e, "nonce") && t.uint32(34).string(e.nonce), null != e.timestamp && Object.hasOwnProperty.call(e, "timestamp") && t.uint32(42).string(e.timestamp), null != e.identifier && Object.hasOwnProperty.call(e, "identifier") && t.uint32(50).string(e.identifier), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.IosSubscriptionOffer();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.offerType = e.int32();
                break;
              case 2:
                n.signature = e.string();
                break;
              case 3:
                n.appleKey = e.string();
                break;
              case 4:
                n.nonce = e.string();
                break;
              case 5:
                n.timestamp = e.string();
                break;
              case 6:
                n.identifier = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.OfferType = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "NO_OFFER")] = 0), (t[(e[1] = "INTRODUCTORY")] = 1), (t[(e[2] = "PROMOTIONAL")] = 2), t;
        })()),
        e
      );
    })()),
    (e.AndroidSubscriptionOfferTags = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.tag = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.tag && Object.hasOwnProperty.call(e, "tag") && t.uint32(10).string(e.tag), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AndroidSubscriptionOfferTags();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.tag = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Tag = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.tag = ""),
        (e.prototype.slug = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.tag && Object.hasOwnProperty.call(e, "tag") && t.uint32(10).string(e.tag), null != e.slug && Object.hasOwnProperty.call(e, "slug") && t.uint32(18).string(e.slug), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Tag();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.tag = e.string();
                break;
              case 2:
                n.slug = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.Title = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.titleId = 0),
        (e.prototype.name = ""),
        (e.prototype.author = ""),
        (e.prototype.portraitImageUrl = ""),
        (e.prototype.landscapeImageUrl = ""),
        (e.prototype.viewCount = 0),
        (e.prototype.language = 0),
        (e.prototype.titleUpdateStatus = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.titleId && Object.hasOwnProperty.call(e, "titleId") && t.uint32(8).uint32(e.titleId), null != e.name && Object.hasOwnProperty.call(e, "name") && t.uint32(18).string(e.name), null != e.author && Object.hasOwnProperty.call(e, "author") && t.uint32(26).string(e.author), null != e.portraitImageUrl && Object.hasOwnProperty.call(e, "portraitImageUrl") && t.uint32(34).string(e.portraitImageUrl), null != e.landscapeImageUrl && Object.hasOwnProperty.call(e, "landscapeImageUrl") && t.uint32(42).string(e.landscapeImageUrl), null != e.viewCount && Object.hasOwnProperty.call(e, "viewCount") && t.uint32(48).uint32(e.viewCount), null != e.language && Object.hasOwnProperty.call(e, "language") && t.uint32(56).int32(e.language), null != e.titleUpdateStatus && Object.hasOwnProperty.call(e, "titleUpdateStatus") && t.uint32(64).int32(e.titleUpdateStatus), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Title();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.titleId = e.uint32();
                break;
              case 2:
                n.name = e.string();
                break;
              case 3:
                n.author = e.string();
                break;
              case 4:
                n.portraitImageUrl = e.string();
                break;
              case 5:
                n.landscapeImageUrl = e.string();
                break;
              case 6:
                n.viewCount = e.uint32();
                break;
              case 7:
                n.language = e.int32();
                break;
              case 8:
                n.titleUpdateStatus = e.int32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleUpdateStatus = (function () {
      var e = {},
        t = Object.create(e);
      return (t[(e[0] = "NONE")] = 0), (t[(e[1] = "NEW")] = 1), (t[(e[2] = "UP")] = 2), (t[(e[3] = "REEDITION")] = 3), (t[(e[4] = "CREATORS_STATUS")] = 4), t;
    })()),
    (e.UpdatedTitle = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = null),
        (e.prototype.chapterId = 0),
        (e.prototype.chapterName = ""),
        (e.prototype.chapterSubTitle = ""),
        (e.prototype.isLatest = !1),
        (e.prototype.isVerticalOnly = !1),
        (e.prototype.isHorizontalOnly = !1),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(10).fork()).ldelim(), null != e.chapterId && Object.hasOwnProperty.call(e, "chapterId") && t.uint32(16).uint32(e.chapterId), null != e.chapterName && Object.hasOwnProperty.call(e, "chapterName") && t.uint32(26).string(e.chapterName), null != e.chapterSubTitle && Object.hasOwnProperty.call(e, "chapterSubTitle") && t.uint32(34).string(e.chapterSubTitle), null != e.isLatest && Object.hasOwnProperty.call(e, "isLatest") && t.uint32(40).bool(e.isLatest), null != e.isVerticalOnly && Object.hasOwnProperty.call(e, "isVerticalOnly") && t.uint32(48).bool(e.isVerticalOnly), null != e.isHorizontalOnly && Object.hasOwnProperty.call(e, "isHorizontalOnly") && t.uint32(56).bool(e.isHorizontalOnly), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.UpdatedTitle();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 2:
                n.chapterId = e.uint32();
                break;
              case 3:
                n.chapterName = e.string();
                break;
              case 4:
                n.chapterSubTitle = e.string();
                break;
              case 5:
                n.isLatest = e.bool();
                break;
              case 6:
                n.isVerticalOnly = e.bool();
                break;
              case 7:
                n.isHorizontalOnly = e.bool();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleUpdated = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = null),
        (e.prototype.updatedTitleTimestamp = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(10).fork()).ldelim(), null != e.updatedTitleTimestamp && Object.hasOwnProperty.call(e, "updatedTitleTimestamp") && t.uint32(18).string(e.updatedTitleTimestamp), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleUpdated();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 2:
                n.updatedTitleTimestamp = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.FreeTitle = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = null),
        (e.prototype.updatedTitleTimestamp = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(10).fork()).ldelim(), null != e.updatedTitleTimestamp && Object.hasOwnProperty.call(e, "updatedTitleTimestamp") && t.uint32(18).string(e.updatedTitleTimestamp), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.FreeTitle();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 2:
                n.updatedTitleTimestamp = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TicketTitles = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = null),
        (e.prototype.firstTicketChapter = 0),
        (e.prototype.lastTicketChapter = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(10).fork()).ldelim(), null != e.firstTicketChapter && Object.hasOwnProperty.call(e, "firstTicketChapter") && t.uint32(16).uint32(e.firstTicketChapter), null != e.lastTicketChapter && Object.hasOwnProperty.call(e, "lastTicketChapter") && t.uint32(24).uint32(e.lastTicketChapter), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TicketTitles();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 2:
                n.firstTicketChapter = e.uint32();
                break;
              case 3:
                n.lastTicketChapter = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.SubscribableTitle = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = null),
        (e.prototype.isLatest = !1),
        (e.prototype.isSubscribed = !1),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(10).fork()).ldelim(), null != e.isLatest && Object.hasOwnProperty.call(e, "isLatest") && t.uint32(16).bool(e.isLatest), null != e.isSubscribed && Object.hasOwnProperty.call(e, "isSubscribed") && t.uint32(24).bool(e.isSubscribed), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.SubscribableTitle();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 2:
                n.isLatest = e.bool();
                break;
              case 3:
                n.isSubscribed = e.bool();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.ComingSoonTitle = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = null),
        (e.prototype.nextChapterName = ""),
        (e.prototype.nextChapterStartTimestamp = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(10).fork()).ldelim(), null != e.nextChapterName && Object.hasOwnProperty.call(e, "nextChapterName") && t.uint32(18).string(e.nextChapterName), null != e.nextChapterStartTimestamp && Object.hasOwnProperty.call(e, "nextChapterStartTimestamp") && t.uint32(24).uint32(e.nextChapterStartTimestamp), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.ComingSoonTitle();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 2:
                n.nextChapterName = e.string();
                break;
              case 3:
                n.nextChapterStartTimestamp = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleHighlight = (function () {
      function e(e) {
        if (((this.pageUrlList = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = null),
        (e.prototype.chapterId = 0),
        (e.prototype.pageUrlList = y.emptyArray),
        (e.prototype.pageHight = 0),
        (e.prototype.pageWidth = 0),
        (e.prototype.isVerticalOnly = !1),
        (e.prototype.isHorizontalOnly = !1),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(10).fork()).ldelim(), null != e.chapterId && Object.hasOwnProperty.call(e, "chapterId") && t.uint32(16).uint32(e.chapterId), null != e.pageUrlList && e.pageUrlList.length)) for (var a = 0; a < e.pageUrlList.length; ++a) t.uint32(26).string(e.pageUrlList[a]);
          return null != e.pageHight && Object.hasOwnProperty.call(e, "pageHight") && t.uint32(32).uint32(e.pageHight), null != e.pageWidth && Object.hasOwnProperty.call(e, "pageWidth") && t.uint32(40).uint32(e.pageWidth), null != e.isVerticalOnly && Object.hasOwnProperty.call(e, "isVerticalOnly") && t.uint32(48).bool(e.isVerticalOnly), null != e.isHorizontalOnly && Object.hasOwnProperty.call(e, "isHorizontalOnly") && t.uint32(56).bool(e.isHorizontalOnly), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleHighlight();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 2:
                n.chapterId = e.uint32();
                break;
              case 3:
                (n.pageUrlList && n.pageUrlList.length) || (n.pageUrlList = []), n.pageUrlList.push(e.string());
                break;
              case 4:
                n.pageHight = e.uint32();
                break;
              case 5:
                n.pageWidth = e.uint32();
                break;
              case 6:
                n.isVerticalOnly = e.bool();
                break;
              case 7:
                n.isHorizontalOnly = e.bool();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleList = (function () {
      function e(e) {
        if (((this.featuredTitles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.listName = ""),
        (e.prototype.featuredTitles = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.listName && Object.hasOwnProperty.call(e, "listName") && t.uint32(10).string(e.listName), null != e.featuredTitles && e.featuredTitles.length)) for (var a = 0; a < e.featuredTitles.length; ++a) _.Proto.Title.encode(e.featuredTitles[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleList();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.listName = e.string();
                break;
              case 2:
                (n.featuredTitles && n.featuredTitles.length) || (n.featuredTitles = []), n.featuredTitles.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.AllTitlesGroup = (function () {
      function e(e) {
        if (((this.titles = []), (this.tags = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.theTitle = ""),
        (e.prototype.titles = y.emptyArray),
        (e.prototype.tags = y.emptyArray),
        (e.prototype.label = null),
        (e.prototype.nextChapterStartTimestamp = 0),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.theTitle && Object.hasOwnProperty.call(e, "theTitle") && t.uint32(10).string(e.theTitle), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.Title.encode(e.titles[a], t.uint32(18).fork()).ldelim();
          if (null != e.tags && e.tags.length) for (a = 0; a < e.tags.length; ++a) _.Proto.Tag.encode(e.tags[a], t.uint32(26).fork()).ldelim();
          return null != e.label && Object.hasOwnProperty.call(e, "label") && _.Proto.Label.encode(e.label, t.uint32(34).fork()).ldelim(), null != e.nextChapterStartTimestamp && Object.hasOwnProperty.call(e, "nextChapterStartTimestamp") && t.uint32(40).uint32(e.nextChapterStartTimestamp), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AllTitlesGroup();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.theTitle = e.string();
                break;
              case 2:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              case 3:
                (n.tags && n.tags.length) || (n.tags = []), n.tags.push(_.Proto.Tag.decode(e, e.uint32()));
                break;
              case 4:
                n.label = _.Proto.Label.decode(e, e.uint32());
                break;
              case 5:
                n.nextChapterStartTimestamp = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleRankingGroup = (function () {
      function e(e) {
        if (((this.titles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.originalTitleId = 0),
        (e.prototype.titles = y.emptyArray),
        (e.prototype.score = 0),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.originalTitleId && Object.hasOwnProperty.call(e, "originalTitleId") && t.uint32(8).uint32(e.originalTitleId), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.Title.encode(e.titles[a], t.uint32(18).fork()).ldelim();
          return null != e.score && Object.hasOwnProperty.call(e, "score") && t.uint32(24).uint32(e.score), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleRankingGroup();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.originalTitleId = e.uint32();
                break;
              case 2:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              case 3:
                n.score = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleUpdatedGroup = (function () {
      function e(e) {
        if (((this.latestTitle = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.updatedTitleTimestamp = 0),
        (e.prototype.latestTitle = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.updatedTitleTimestamp && Object.hasOwnProperty.call(e, "updatedTitleTimestamp") && t.uint32(8).uint32(e.updatedTitleTimestamp), null != e.latestTitle && e.latestTitle.length)) for (var a = 0; a < e.latestTitle.length; ++a) _.Proto.AllTitlesGroup.encode(e.latestTitle[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleUpdatedGroup();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.updatedTitleTimestamp = e.uint32();
                break;
              case 2:
                (n.latestTitle && n.latestTitle.length) || (n.latestTitle = []), n.latestTitle.push(_.Proto.AllTitlesGroup.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.LabeledTitlesGroup = (function () {
      function e(e) {
        if (((this.titles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.theTitle = ""),
        (e.prototype.titles = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.theTitle && Object.hasOwnProperty.call(e, "theTitle") && t.uint32(10).string(e.theTitle), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.Title.encode(e.titles[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.LabeledTitlesGroup();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.theTitle = e.string();
                break;
              case 2:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleSubscriptionGroup = (function () {
      function e(e) {
        if (((this.titles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.plan = ""),
        (e.prototype.titles = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.plan && Object.hasOwnProperty.call(e, "plan") && t.uint32(10).string(e.plan), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.Title.encode(e.titles[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleSubscriptionGroup();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.plan = e.string();
                break;
              case 2:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TransitionAction = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.method = 0),
        (e.prototype.url = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.method && Object.hasOwnProperty.call(e, "method") && t.uint32(8).int32(e.method), null != e.url && Object.hasOwnProperty.call(e, "url") && t.uint32(18).string(e.url), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TransitionAction();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.method = e.int32();
                break;
              case 2:
                n.url = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.PresentationMethod = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "PUSH")] = 0), (t[(e[1] = "MODAL")] = 1), (t[(e[2] = "EXTERNAL")] = 2), t;
        })()),
        e
      );
    })()),
    (e.UpdatedTitleGroup = (function () {
      function e(e) {
        if (((this.titles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.groupName = ""),
        (e.prototype.titles = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.groupName && Object.hasOwnProperty.call(e, "groupName") && t.uint32(10).string(e.groupName), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.UpdatedTitle.encode(e.titles[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.UpdatedTitleGroup();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.groupName = e.string();
                break;
              case 2:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.UpdatedTitle.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.UpdatedTitleV2Group = (function () {
      function e(e) {
        if (((this.titleGroups = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.groupName = ""),
        (e.prototype.groupNameDays = 0),
        (e.prototype.titleGroups = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.groupName && Object.hasOwnProperty.call(e, "groupName") && t.uint32(10).string(e.groupName), null != e.titleGroups && e.titleGroups.length)) for (var a = 0; a < e.titleGroups.length; ++a) _.Proto.OriginalTitleGroup.encode(e.titleGroups[a], t.uint32(18).fork()).ldelim();
          return null != e.groupNameDays && Object.hasOwnProperty.call(e, "groupNameDays") && t.uint32(24).uint32(e.groupNameDays), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.UpdatedTitleV2Group();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.groupName = e.string();
                break;
              case 3:
                n.groupNameDays = e.uint32();
                break;
              case 2:
                (n.titleGroups && n.titleGroups.length) || (n.titleGroups = []), n.titleGroups.push(_.Proto.OriginalTitleGroup.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.OriginalTitleGroup = (function () {
      function e(e) {
        if (((this.titles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.theTitle = ""),
        (e.prototype.chapterNumber = ""),
        (e.prototype.titles = y.emptyArray),
        (e.prototype.viewCount = 0),
        (e.prototype.titleUpdateStatus = 0),
        (e.prototype.chapterStartTime = 0),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.theTitle && Object.hasOwnProperty.call(e, "theTitle") && t.uint32(10).string(e.theTitle), null != e.chapterNumber && Object.hasOwnProperty.call(e, "chapterNumber") && t.uint32(18).string(e.chapterNumber), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.UpdatedTitle.encode(e.titles[a], t.uint32(26).fork()).ldelim();
          return null != e.viewCount && Object.hasOwnProperty.call(e, "viewCount") && t.uint32(32).uint32(e.viewCount), null != e.titleUpdateStatus && Object.hasOwnProperty.call(e, "titleUpdateStatus") && t.uint32(40).int32(e.titleUpdateStatus), null != e.chapterStartTime && Object.hasOwnProperty.call(e, "chapterStartTime") && t.uint32(48).uint32(e.chapterStartTime), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.OriginalTitleGroup();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.theTitle = e.string();
                break;
              case 2:
                n.chapterNumber = e.string();
                break;
              case 3:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.UpdatedTitle.decode(e, e.uint32()));
                break;
              case 4:
                n.viewCount = e.uint32();
                break;
              case 5:
                n.titleUpdateStatus = e.int32();
                break;
              case 6:
                n.chapterStartTime = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.UserTickets = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.currentTickets = 0),
        (e.prototype.nextTicketTimestamp = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.currentTickets && Object.hasOwnProperty.call(e, "currentTickets") && t.uint32(8).uint32(e.currentTickets), null != e.nextTicketTimestamp && Object.hasOwnProperty.call(e, "nextTicketTimestamp") && t.uint32(16).uint32(e.nextTicketTimestamp), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.UserTickets();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.currentTickets = e.uint32();
                break;
              case 2:
                n.nextTicketTimestamp = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.AllFreeTitlesView = (function () {
      function e(e) {
        if (((this.FreeTitles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.FreeTitles = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.FreeTitles && e.FreeTitles.length)) for (var a = 0; a < e.FreeTitles.length; ++a) _.Proto.FreeTitle.encode(e.FreeTitles[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AllFreeTitlesView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.FreeTitles && n.FreeTitles.length) || (n.FreeTitles = []), n.FreeTitles.push(_.Proto.FreeTitle.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.AllTicketTitlesView = (function () {
      function e(e) {
        if (((this.ticketTitle = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.ticketTitle = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.ticketTitle && e.ticketTitle.length)) for (var a = 0; a < e.ticketTitle.length; ++a) _.Proto.TicketTitles.encode(e.ticketTitle[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AllTicketTitlesView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.ticketTitle && n.ticketTitle.length) || (n.ticketTitle = []), n.ticketTitle.push(_.Proto.TicketTitles.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.AllTitlesView = (function () {
      function e(e) {
        if (((this.titles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.titles = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.Title.encode(e.titles[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AllTitlesView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.AllTitlesViewV2 = (function () {
      function e(e) {
        if (((this.AllTitlesGroup = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.AllTitlesGroup = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.AllTitlesGroup && e.AllTitlesGroup.length)) for (var a = 0; a < e.AllTitlesGroup.length; ++a) _.Proto.AllTitlesGroup.encode(e.AllTitlesGroup[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.AllTitlesViewV2();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.AllTitlesGroup && n.AllTitlesGroup.length) || (n.AllTitlesGroup = []), n.AllTitlesGroup.push(_.Proto.AllTitlesGroup.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.CommentListView = (function () {
      function e(e) {
        if (((this.comments = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.comments = y.emptyArray),
        (e.prototype.ifSetUserName = !1),
        (e.prototype.titleDetailComment = null),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.comments && e.comments.length)) for (var a = 0; a < e.comments.length; ++a) _.Proto.Comment.encode(e.comments[a], t.uint32(10).fork()).ldelim();
          return null != e.ifSetUserName && Object.hasOwnProperty.call(e, "ifSetUserName") && t.uint32(16).bool(e.ifSetUserName), null != e.titleDetailComment && Object.hasOwnProperty.call(e, "titleDetailComment") && _.Proto.CommentListView.TitleDetailComment.encode(e.titleDetailComment, t.uint32(26).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.CommentListView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.comments && n.comments.length) || (n.comments = []), n.comments.push(_.Proto.Comment.decode(e, e.uint32()));
                break;
              case 2:
                n.ifSetUserName = e.bool();
                break;
              case 3:
                n.titleDetailComment = _.Proto.CommentListView.TitleDetailComment.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.TitleDetailComment = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.titleId = 0),
            (e.prototype.titleName = ""),
            (e.prototype.chapterName = ""),
            (e.prototype.credit = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.titleId && Object.hasOwnProperty.call(e, "titleId") && t.uint32(8).uint32(e.titleId), null != e.titleName && Object.hasOwnProperty.call(e, "titleName") && t.uint32(18).string(e.titleName), null != e.chapterName && Object.hasOwnProperty.call(e, "chapterName") && t.uint32(26).string(e.chapterName), null != e.credit && Object.hasOwnProperty.call(e, "credit") && t.uint32(34).string(e.credit), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.CommentListView.TitleDetailComment();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.titleId = e.uint32();
                    break;
                  case 2:
                    n.titleName = e.string();
                    break;
                  case 3:
                    n.chapterName = e.string();
                    break;
                  case 4:
                    n.credit = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        e
      );
    })()),
    (e.FeaturedTitlesView = (function () {
      function e(e) {
        if (((this.contents = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.mainBanner = null),
        (e.prototype.subBanner_1 = null),
        (e.prototype.subBanner_2 = null),
        (e.prototype.contents = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.mainBanner && Object.hasOwnProperty.call(e, "mainBanner") && _.Proto.Banner.encode(e.mainBanner, t.uint32(10).fork()).ldelim(), null != e.subBanner_1 && Object.hasOwnProperty.call(e, "subBanner_1") && _.Proto.Banner.encode(e.subBanner_1, t.uint32(18).fork()).ldelim(), null != e.subBanner_2 && Object.hasOwnProperty.call(e, "subBanner_2") && _.Proto.Banner.encode(e.subBanner_2, t.uint32(26).fork()).ldelim(), null != e.contents && e.contents.length)) for (var a = 0; a < e.contents.length; ++a) _.Proto.FeaturedTitlesView.Contents.encode(e.contents[a], t.uint32(34).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.FeaturedTitlesView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.mainBanner = _.Proto.Banner.decode(e, e.uint32());
                break;
              case 2:
                n.subBanner_1 = _.Proto.Banner.decode(e, e.uint32());
                break;
              case 3:
                n.subBanner_2 = _.Proto.Banner.decode(e, e.uint32());
                break;
              case 4:
                (n.contents && n.contents.length) || (n.contents = []), n.contents.push(_.Proto.FeaturedTitlesView.Contents.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.Contents = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          var t;
          return (
            (e.prototype.banner = null),
            (e.prototype.titleList = null),
            Object.defineProperty(e.prototype, "data", { get: y.oneOfGetter((t = ["banner", "titleList"])), set: y.oneOfSetter(t) }),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.banner && Object.hasOwnProperty.call(e, "banner") && _.Proto.Banner.encode(e.banner, t.uint32(10).fork()).ldelim(), null != e.titleList && Object.hasOwnProperty.call(e, "titleList") && _.Proto.TitleList.encode(e.titleList, t.uint32(18).fork()).ldelim(), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.FeaturedTitlesView.Contents();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.banner = _.Proto.Banner.decode(e, e.uint32());
                    break;
                  case 2:
                    n.titleList = _.Proto.TitleList.decode(e, e.uint32());
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        e
      );
    })()),
    (e.FeaturedTitlesViewV2 = (function () {
      function e(e) {
        if (((this.topSearchBanners = []), (this.contents = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.topSearchBanners = y.emptyArray),
        (e.prototype.contents = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.topSearchBanners && e.topSearchBanners.length)) for (var a = 0; a < e.topSearchBanners.length; ++a) _.Proto.Banner.encode(e.topSearchBanners[a], t.uint32(10).fork()).ldelim();
          if (null != e.contents && e.contents.length) for (a = 0; a < e.contents.length; ++a) _.Proto.FeaturedTitlesViewV2.Contents.encode(e.contents[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.FeaturedTitlesViewV2();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.topSearchBanners && n.topSearchBanners.length) || (n.topSearchBanners = []), n.topSearchBanners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 2:
                (n.contents && n.contents.length) || (n.contents = []), n.contents.push(_.Proto.FeaturedTitlesViewV2.Contents.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.Contents = (function () {
          function e(e) {
            if (((this.rankedTitles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.banner = null),
            (e.prototype.titleList = null),
            (e.prototype.rankedTitles = y.emptyArray),
            (e.encode = function (e, t) {
              if ((t || (t = v.create()), null != e.banner && Object.hasOwnProperty.call(e, "banner") && _.Proto.Banner.encode(e.banner, t.uint32(10).fork()).ldelim(), null != e.titleList && Object.hasOwnProperty.call(e, "titleList") && _.Proto.TitleList.encode(e.titleList, t.uint32(18).fork()).ldelim(), null != e.rankedTitles && e.rankedTitles.length)) for (var a = 0; a < e.rankedTitles.length; ++a) _.Proto.TitleRankingGroup.encode(e.rankedTitles[a], t.uint32(26).fork()).ldelim();
              return t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.FeaturedTitlesViewV2.Contents();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.banner = _.Proto.Banner.decode(e, e.uint32());
                    break;
                  case 2:
                    n.titleList = _.Proto.TitleList.decode(e, e.uint32());
                    break;
                  case 3:
                    (n.rankedTitles && n.rankedTitles.length) || (n.rankedTitles = []), n.rankedTitles.push(_.Proto.TitleRankingGroup.decode(e, e.uint32()));
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        e
      );
    })()),
    (e.FeedbackView = (function () {
      function e(e) {
        if (((this.feedbackList = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.feedbackList = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.feedbackList && e.feedbackList.length)) for (var a = 0; a < e.feedbackList.length; ++a) _.Proto.Feedback.encode(e.feedbackList[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.FeedbackView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.feedbackList && n.feedbackList.length) || (n.feedbackList = []), n.feedbackList.push(_.Proto.Feedback.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.HistoryView = (function () {
      function e(e) {
        if (((this.historyBanners = []), (this.viewHistory = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.historyBanners = y.emptyArray),
        (e.prototype.viewHistory = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.historyBanners && e.historyBanners.length)) for (var a = 0; a < e.historyBanners.length; ++a) _.Proto.Banner.encode(e.historyBanners[a], t.uint32(10).fork()).ldelim();
          if (null != e.viewHistory && e.viewHistory.length) for (a = 0; a < e.viewHistory.length; ++a) _.Proto.Title.encode(e.viewHistory[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.HistoryView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.historyBanners && n.historyBanners.length) || (n.historyBanners = []), n.historyBanners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 2:
                (n.viewHistory && n.viewHistory.length) || (n.viewHistory = []), n.viewHistory.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.HomeViewV3 = (function () {
      function e(e) {
        if (((this.topBanners = []), (this.groups = []), (this.serviceAnnouncements = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.topBanners = y.emptyArray),
        (e.prototype.groups = y.emptyArray),
        (e.prototype.popup = null),
        (e.prototype.displayTrackingPopup = !1),
        (e.prototype.userSubscription = null),
        (e.prototype.serviceAnnouncements = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.topBanners && e.topBanners.length)) for (var a = 0; a < e.topBanners.length; ++a) _.Proto.Banner.encode(e.topBanners[a], t.uint32(10).fork()).ldelim();
          if (null != e.groups && e.groups.length) for (a = 0; a < e.groups.length; ++a) _.Proto.UpdatedTitleV2Group.encode(e.groups[a], t.uint32(18).fork()).ldelim();
          if ((null != e.popup && Object.hasOwnProperty.call(e, "popup") && _.Proto.Popup.encode(e.popup, t.uint32(74).fork()).ldelim(), null != e.displayTrackingPopup && Object.hasOwnProperty.call(e, "displayTrackingPopup") && t.uint32(80).bool(e.displayTrackingPopup), null != e.userSubscription && Object.hasOwnProperty.call(e, "userSubscription") && _.Proto.Subscription.encode(e.userSubscription, t.uint32(90).fork()).ldelim(), null != e.serviceAnnouncements && e.serviceAnnouncements.length)) for (a = 0; a < e.serviceAnnouncements.length; ++a) _.Proto.ServiceAnnouncement.encode(e.serviceAnnouncements[a], t.uint32(98).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.HomeViewV3();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.topBanners && n.topBanners.length) || (n.topBanners = []), n.topBanners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 2:
                (n.groups && n.groups.length) || (n.groups = []), n.groups.push(_.Proto.UpdatedTitleV2Group.decode(e, e.uint32()));
                break;
              case 9:
                n.popup = _.Proto.Popup.decode(e, e.uint32());
                break;
              case 10:
                n.displayTrackingPopup = e.bool();
                break;
              case 11:
                n.userSubscription = _.Proto.Subscription.decode(e, e.uint32());
                break;
              case 12:
                (n.serviceAnnouncements && n.serviceAnnouncements.length) || (n.serviceAnnouncements = []), n.serviceAnnouncements.push(_.Proto.ServiceAnnouncement.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.InitialViewV2 = (function () {
      function e(e) {
        if (((this.availableLanguages = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.gdprAgreementRequired = !1),
        (e.prototype.availableLanguages = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.gdprAgreementRequired && Object.hasOwnProperty.call(e, "gdprAgreementRequired") && t.uint32(8).bool(e.gdprAgreementRequired), null != e.availableLanguages && e.availableLanguages.length)) for (var a = 0; a < e.availableLanguages.length; ++a) _.Proto.AvailableLanguages.encode(e.availableLanguages[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.InitialViewV2();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.gdprAgreementRequired = e.bool();
                break;
              case 2:
                (n.availableLanguages && n.availableLanguages.length) || (n.availableLanguages = []), n.availableLanguages.push(_.Proto.AvailableLanguages.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.LabeledView = (function () {
      function e(e) {
        if (((this.LabeledTitlesGroup = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.Label = null),
        (e.prototype.LabeledTitlesGroup = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.Label && Object.hasOwnProperty.call(e, "Label") && _.Proto.Label.encode(e.Label, t.uint32(10).fork()).ldelim(), null != e.LabeledTitlesGroup && e.LabeledTitlesGroup.length)) for (var a = 0; a < e.LabeledTitlesGroup.length; ++a) _.Proto.LabeledTitlesGroup.encode(e.LabeledTitlesGroup[a], t.uint32(18).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.LabeledView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.Label = _.Proto.Label.decode(e, e.uint32());
                break;
              case 2:
                (n.LabeledTitlesGroup && n.LabeledTitlesGroup.length) || (n.LabeledTitlesGroup = []), n.LabeledTitlesGroup.push(_.Proto.LabeledTitlesGroup.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.MangaViewer = (function () {
      function e(e) {
        if (((this.pages = []), (this.chapters = []), (this.titleAvailableLanguages = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.pages = y.emptyArray),
        (e.prototype.chapterId = 0),
        (e.prototype.chapters = y.emptyArray),
        (e.prototype.sns = null),
        (e.prototype.titleName = ""),
        (e.prototype.chapterName = ""),
        (e.prototype.numberOfComments = 0),
        (e.prototype.isVerticalOnly = !1),
        (e.prototype.titleId = 0),
        (e.prototype.startFromRight = !1),
        (e.prototype.regionCode = ""),
        (e.prototype.isHorizontalOnly = !1),
        (e.prototype.userSubscription = null),
        (e.prototype.planType = ""),
        (e.prototype.titleLanguage = ""),
        (e.prototype.ratingPopup = null),
        (e.prototype.title = null),
        (e.prototype.titleAvailableLanguages = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.pages && e.pages.length)) for (var a = 0; a < e.pages.length; ++a) _.Proto.Page.encode(e.pages[a], t.uint32(10).fork()).ldelim();
          if ((null != e.chapterId && Object.hasOwnProperty.call(e, "chapterId") && t.uint32(16).uint32(e.chapterId), null != e.chapters && e.chapters.length)) for (a = 0; a < e.chapters.length; ++a) _.Proto.Chapter.encode(e.chapters[a], t.uint32(26).fork()).ldelim();
          if ((null != e.sns && Object.hasOwnProperty.call(e, "sns") && _.Proto.Sns.encode(e.sns, t.uint32(34).fork()).ldelim(), null != e.titleName && Object.hasOwnProperty.call(e, "titleName") && t.uint32(42).string(e.titleName), null != e.chapterName && Object.hasOwnProperty.call(e, "chapterName") && t.uint32(50).string(e.chapterName), null != e.numberOfComments && Object.hasOwnProperty.call(e, "numberOfComments") && t.uint32(56).uint32(e.numberOfComments), null != e.isVerticalOnly && Object.hasOwnProperty.call(e, "isVerticalOnly") && t.uint32(64).bool(e.isVerticalOnly), null != e.titleId && Object.hasOwnProperty.call(e, "titleId") && t.uint32(72).uint32(e.titleId), null != e.startFromRight && Object.hasOwnProperty.call(e, "startFromRight") && t.uint32(80).bool(e.startFromRight), null != e.regionCode && Object.hasOwnProperty.call(e, "regionCode") && t.uint32(90).string(e.regionCode), null != e.isHorizontalOnly && Object.hasOwnProperty.call(e, "isHorizontalOnly") && t.uint32(96).bool(e.isHorizontalOnly), null != e.userSubscription && Object.hasOwnProperty.call(e, "userSubscription") && _.Proto.Subscription.encode(e.userSubscription, t.uint32(106).fork()).ldelim(), null != e.planType && Object.hasOwnProperty.call(e, "planType") && t.uint32(114).string(e.planType), null != e.titleLanguage && Object.hasOwnProperty.call(e, "titleLanguage") && t.uint32(122).string(e.titleLanguage), null != e.ratingPopup && Object.hasOwnProperty.call(e, "ratingPopup") && _.Proto.Popup.encode(e.ratingPopup, t.uint32(130).fork()).ldelim(), null != e.titleAvailableLanguages && e.titleAvailableLanguages.length)) for (a = 0; a < e.titleAvailableLanguages.length; ++a) _.Proto.MangaViewer.TitleAvailableLanguages.encode(e.titleAvailableLanguages[a], t.uint32(138).fork()).ldelim();
          return null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(146).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.MangaViewer();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.pages && n.pages.length) || (n.pages = []), n.pages.push(_.Proto.Page.decode(e, e.uint32()));
                break;
              case 2:
                n.chapterId = e.uint32();
                break;
              case 3:
                (n.chapters && n.chapters.length) || (n.chapters = []), n.chapters.push(_.Proto.Chapter.decode(e, e.uint32()));
                break;
              case 4:
                n.sns = _.Proto.Sns.decode(e, e.uint32());
                break;
              case 5:
                n.titleName = e.string();
                break;
              case 6:
                n.chapterName = e.string();
                break;
              case 7:
                n.numberOfComments = e.uint32();
                break;
              case 8:
                n.isVerticalOnly = e.bool();
                break;
              case 9:
                n.titleId = e.uint32();
                break;
              case 10:
                n.startFromRight = e.bool();
                break;
              case 11:
                n.regionCode = e.string();
                break;
              case 12:
                n.isHorizontalOnly = e.bool();
                break;
              case 13:
                n.userSubscription = _.Proto.Subscription.decode(e, e.uint32());
                break;
              case 14:
                n.planType = e.string();
                break;
              case 15:
                n.titleLanguage = e.string();
                break;
              case 16:
                n.ratingPopup = _.Proto.Popup.decode(e, e.uint32());
                break;
              case 18:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 17:
                (n.titleAvailableLanguages && n.titleAvailableLanguages.length) || (n.titleAvailableLanguages = []), n.titleAvailableLanguages.push(_.Proto.MangaViewer.TitleAvailableLanguages.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.TitleAvailableLanguages = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.titleId = 0),
            (e.prototype.language = 0),
            (e.prototype.isNew = !1),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.titleId && Object.hasOwnProperty.call(e, "titleId") && t.uint32(8).uint32(e.titleId), null != e.language && Object.hasOwnProperty.call(e, "language") && t.uint32(16).int32(e.language), null != e.isNew && Object.hasOwnProperty.call(e, "isNew") && t.uint32(24).bool(e.isNew), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.MangaViewer.TitleAvailableLanguages();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.titleId = e.uint32();
                    break;
                  case 2:
                    n.language = e.int32();
                    break;
                  case 3:
                    n.isNew = e.bool();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        e
      );
    })()),
    (e.ProfileSettingsView = (function () {
      function e(e) {
        if (((this.iconList = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.iconList = y.emptyArray),
        (e.prototype.userName = ""),
        (e.prototype.myIcon = null),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.iconList && e.iconList.length)) for (var a = 0; a < e.iconList.length; ++a) _.Proto.CommentIcon.encode(e.iconList[a], t.uint32(10).fork()).ldelim();
          return null != e.userName && Object.hasOwnProperty.call(e, "userName") && t.uint32(18).string(e.userName), null != e.myIcon && Object.hasOwnProperty.call(e, "myIcon") && _.Proto.CommentIcon.encode(e.myIcon, t.uint32(26).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.ProfileSettingsView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.iconList && n.iconList.length) || (n.iconList = []), n.iconList.push(_.Proto.CommentIcon.decode(e, e.uint32()));
                break;
              case 2:
                n.userName = e.string();
                break;
              case 3:
                n.myIcon = _.Proto.CommentIcon.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.PublisherNewsListView = (function () {
      function e(e) {
        if (((this.newsList = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.publisherId = 0),
        (e.prototype.publisherName = ""),
        (e.prototype.banner = null),
        (e.prototype.newsList = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.publisherId && Object.hasOwnProperty.call(e, "publisherId") && t.uint32(8).uint32(e.publisherId), null != e.publisherName && Object.hasOwnProperty.call(e, "publisherName") && t.uint32(18).string(e.publisherName), null != e.banner && Object.hasOwnProperty.call(e, "banner") && _.Proto.Banner.encode(e.banner, t.uint32(26).fork()).ldelim(), null != e.newsList && e.newsList.length)) for (var a = 0; a < e.newsList.length; ++a) _.Proto.PublisherNews.encode(e.newsList[a], t.uint32(34).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.PublisherNewsListView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.publisherId = e.uint32();
                break;
              case 2:
                n.publisherName = e.string();
                break;
              case 3:
                n.banner = _.Proto.Banner.decode(e, e.uint32());
                break;
              case 4:
                (n.newsList && n.newsList.length) || (n.newsList = []), n.newsList.push(_.Proto.PublisherNews.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.PushTokenView = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.token = ""),
        (e.prototype.tokenTimeStamp = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.token && Object.hasOwnProperty.call(e, "token") && t.uint32(10).string(e.token), null != e.tokenTimeStamp && Object.hasOwnProperty.call(e, "tokenTimeStamp") && t.uint32(16).uint32(e.tokenTimeStamp), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.PushTokenView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.token = e.string();
                break;
              case 2:
                n.tokenTimeStamp = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.QuestionnaireView = (function () {
      function e(e) {
        if (((this.questions = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.isAnswered = !1),
        (e.prototype.subject = ""),
        (e.prototype.questions = y.emptyArray),
        (e.prototype.language = 0),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.isAnswered && Object.hasOwnProperty.call(e, "isAnswered") && t.uint32(8).bool(e.isAnswered), null != e.subject && Object.hasOwnProperty.call(e, "subject") && t.uint32(18).string(e.subject), null != e.questions && e.questions.length)) for (var a = 0; a < e.questions.length; ++a) _.Proto.Questionnaire.encode(e.questions[a], t.uint32(26).fork()).ldelim();
          return null != e.language && Object.hasOwnProperty.call(e, "language") && t.uint32(32).int32(e.language), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.QuestionnaireView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.isAnswered = e.bool();
                break;
              case 2:
                n.subject = e.string();
                break;
              case 3:
                (n.questions && n.questions.length) || (n.questions = []), n.questions.push(_.Proto.Questionnaire.decode(e, e.uint32()));
                break;
              case 4:
                n.language = e.int32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.RegistrationData = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.deviceSecret = ""),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.deviceSecret && Object.hasOwnProperty.call(e, "deviceSecret") && t.uint32(10).string(e.deviceSecret), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.RegistrationData();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.deviceSecret = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.SearchView = (function () {
      function e(e) {
        if (((this.topSearchBanners = []), (this.allTags = []), (this.allTitlesGroup = []), (this.contents = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.topSearchBanners = y.emptyArray),
        (e.prototype.allTags = y.emptyArray),
        (e.prototype.allTitlesGroup = y.emptyArray),
        (e.prototype.contents = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.topSearchBanners && e.topSearchBanners.length)) for (var a = 0; a < e.topSearchBanners.length; ++a) _.Proto.Banner.encode(e.topSearchBanners[a], t.uint32(10).fork()).ldelim();
          if (null != e.allTags && e.allTags.length) for (a = 0; a < e.allTags.length; ++a) _.Proto.Tag.encode(e.allTags[a], t.uint32(18).fork()).ldelim();
          if (null != e.allTitlesGroup && e.allTitlesGroup.length) for (a = 0; a < e.allTitlesGroup.length; ++a) _.Proto.AllTitlesGroup.encode(e.allTitlesGroup[a], t.uint32(26).fork()).ldelim();
          if (null != e.contents && e.contents.length) for (a = 0; a < e.contents.length; ++a) _.Proto.SearchView.Contents.encode(e.contents[a], t.uint32(42).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.SearchView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.topSearchBanners && n.topSearchBanners.length) || (n.topSearchBanners = []), n.topSearchBanners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 2:
                (n.allTags && n.allTags.length) || (n.allTags = []), n.allTags.push(_.Proto.Tag.decode(e, e.uint32()));
                break;
              case 3:
                (n.allTitlesGroup && n.allTitlesGroup.length) || (n.allTitlesGroup = []), n.allTitlesGroup.push(_.Proto.AllTitlesGroup.decode(e, e.uint32()));
                break;
              case 5:
                (n.contents && n.contents.length) || (n.contents = []), n.contents.push(_.Proto.SearchView.Contents.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.Contents = (function () {
          function e(e) {
            if (((this.rankedTitles = []), (this.allLabels = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.banner = null),
            (e.prototype.titleList = null),
            (e.prototype.rankedTitles = y.emptyArray),
            (e.prototype.allLabels = y.emptyArray),
            (e.encode = function (e, t) {
              if ((t || (t = v.create()), null != e.banner && Object.hasOwnProperty.call(e, "banner") && _.Proto.Banner.encode(e.banner, t.uint32(10).fork()).ldelim(), null != e.titleList && Object.hasOwnProperty.call(e, "titleList") && _.Proto.TitleList.encode(e.titleList, t.uint32(18).fork()).ldelim(), null != e.rankedTitles && e.rankedTitles.length)) for (var a = 0; a < e.rankedTitles.length; ++a) _.Proto.TitleRankingGroup.encode(e.rankedTitles[a], t.uint32(26).fork()).ldelim();
              if (null != e.allLabels && e.allLabels.length) for (a = 0; a < e.allLabels.length; ++a) _.Proto.Label.encode(e.allLabels[a], t.uint32(34).fork()).ldelim();
              return t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.SearchView.Contents();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.banner = _.Proto.Banner.decode(e, e.uint32());
                    break;
                  case 2:
                    n.titleList = _.Proto.TitleList.decode(e, e.uint32());
                    break;
                  case 3:
                    (n.rankedTitles && n.rankedTitles.length) || (n.rankedTitles = []), n.rankedTitles.push(_.Proto.TitleRankingGroup.decode(e, e.uint32()));
                    break;
                  case 4:
                    (n.allLabels && n.allLabels.length) || (n.allLabels = []), n.allLabels.push(_.Proto.Label.decode(e, e.uint32()));
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        e
      );
    })()),
    (e.ServiceAnnouncementsView = (function () {
      function e(e) {
        if (((this.serviceAnnouncements = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.serviceAnnouncements = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.serviceAnnouncements && e.serviceAnnouncements.length)) for (var a = 0; a < e.serviceAnnouncements.length; ++a) _.Proto.ServiceAnnouncement.encode(e.serviceAnnouncements[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.ServiceAnnouncementsView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.serviceAnnouncements && n.serviceAnnouncements.length) || (n.serviceAnnouncements = []), n.serviceAnnouncements.push(_.Proto.ServiceAnnouncement.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.SettingsView = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.myIcon = null),
        (e.prototype.userName = ""),
        (e.prototype.noticeOfNewsAndEvents = !1),
        (e.prototype.noticeOfUpdatesOfSubscribedTitles = !1),
        (e.prototype.englishTitlesCount = 0),
        (e.prototype.spanishTitlesCount = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.myIcon && Object.hasOwnProperty.call(e, "myIcon") && _.Proto.CommentIcon.encode(e.myIcon, t.uint32(10).fork()).ldelim(), null != e.userName && Object.hasOwnProperty.call(e, "userName") && t.uint32(18).string(e.userName), null != e.noticeOfNewsAndEvents && Object.hasOwnProperty.call(e, "noticeOfNewsAndEvents") && t.uint32(24).bool(e.noticeOfNewsAndEvents), null != e.noticeOfUpdatesOfSubscribedTitles && Object.hasOwnProperty.call(e, "noticeOfUpdatesOfSubscribedTitles") && t.uint32(32).bool(e.noticeOfUpdatesOfSubscribedTitles), null != e.englishTitlesCount && Object.hasOwnProperty.call(e, "englishTitlesCount") && t.uint32(40).uint32(e.englishTitlesCount), null != e.spanishTitlesCount && Object.hasOwnProperty.call(e, "spanishTitlesCount") && t.uint32(48).uint32(e.spanishTitlesCount), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.SettingsView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.myIcon = _.Proto.CommentIcon.decode(e, e.uint32());
                break;
              case 2:
                n.userName = e.string();
                break;
              case 3:
                n.noticeOfNewsAndEvents = e.bool();
                break;
              case 4:
                n.noticeOfUpdatesOfSubscribedTitles = e.bool();
                break;
              case 5:
                n.englishTitlesCount = e.uint32();
                break;
              case 6:
                n.spanishTitlesCount = e.uint32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.SettingsViewV2 = (function () {
      function e(e) {
        if (((this.availableLanguages = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.myIcon = null),
        (e.prototype.userName = ""),
        (e.prototype.noticeOfNewsAndEvents = !1),
        (e.prototype.noticeOfUpdatesOfSubscribedTitles = !1),
        (e.prototype.availableLanguages = y.emptyArray),
        (e.prototype.userSubscription = null),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.myIcon && Object.hasOwnProperty.call(e, "myIcon") && _.Proto.CommentIcon.encode(e.myIcon, t.uint32(10).fork()).ldelim(), null != e.userName && Object.hasOwnProperty.call(e, "userName") && t.uint32(18).string(e.userName), null != e.noticeOfNewsAndEvents && Object.hasOwnProperty.call(e, "noticeOfNewsAndEvents") && t.uint32(24).bool(e.noticeOfNewsAndEvents), null != e.noticeOfUpdatesOfSubscribedTitles && Object.hasOwnProperty.call(e, "noticeOfUpdatesOfSubscribedTitles") && t.uint32(32).bool(e.noticeOfUpdatesOfSubscribedTitles), null != e.availableLanguages && e.availableLanguages.length)) for (var a = 0; a < e.availableLanguages.length; ++a) _.Proto.AvailableLanguages.encode(e.availableLanguages[a], t.uint32(42).fork()).ldelim();
          return null != e.userSubscription && Object.hasOwnProperty.call(e, "userSubscription") && _.Proto.Subscription.encode(e.userSubscription, t.uint32(50).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.SettingsViewV2();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.myIcon = _.Proto.CommentIcon.decode(e, e.uint32());
                break;
              case 2:
                n.userName = e.string();
                break;
              case 3:
                n.noticeOfNewsAndEvents = e.bool();
                break;
              case 4:
                n.noticeOfUpdatesOfSubscribedTitles = e.bool();
                break;
              case 5:
                (n.availableLanguages && n.availableLanguages.length) || (n.availableLanguages = []), n.availableLanguages.push(_.Proto.AvailableLanguages.decode(e, e.uint32()));
                break;
              case 6:
                n.userSubscription = _.Proto.Subscription.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.SubscribedTitlesView = (function () {
      function e(e) {
        if (((this.titles = []), (this.historyBanners = []), (this.viewHistory = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.titles = y.emptyArray),
        (e.prototype.historyBanners = y.emptyArray),
        (e.prototype.viewHistory = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.Title.encode(e.titles[a], t.uint32(10).fork()).ldelim();
          if (null != e.historyBanners && e.historyBanners.length) for (a = 0; a < e.historyBanners.length; ++a) _.Proto.Banner.encode(e.historyBanners[a], t.uint32(18).fork()).ldelim();
          if (null != e.viewHistory && e.viewHistory.length) for (a = 0; a < e.viewHistory.length; ++a) _.Proto.Title.encode(e.viewHistory[a], t.uint32(26).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.SubscribedTitlesView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              case 2:
                (n.historyBanners && n.historyBanners.length) || (n.historyBanners = []), n.historyBanners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 3:
                (n.viewHistory && n.viewHistory.length) || (n.viewHistory = []), n.viewHistory.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.SubscriptionView = (function () {
      function e(e) {
        if (((this.planTypes = []), (this.subscriptionTitles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.userSubscription = null),
        (e.prototype.planTypes = y.emptyArray),
        (e.prototype.subscriptionTitles = y.emptyArray),
        (e.prototype.userHasUsedTrial = !1),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.userSubscription && Object.hasOwnProperty.call(e, "userSubscription") && _.Proto.Subscription.encode(e.userSubscription, t.uint32(10).fork()).ldelim(), null != e.planTypes && e.planTypes.length)) for (var a = 0; a < e.planTypes.length; ++a) _.Proto.PlanType.encode(e.planTypes[a], t.uint32(18).fork()).ldelim();
          if (null != e.subscriptionTitles && e.subscriptionTitles.length) for (a = 0; a < e.subscriptionTitles.length; ++a) _.Proto.TitleSubscriptionGroup.encode(e.subscriptionTitles[a], t.uint32(26).fork()).ldelim();
          return null != e.userHasUsedTrial && Object.hasOwnProperty.call(e, "userHasUsedTrial") && t.uint32(32).bool(e.userHasUsedTrial), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.SubscriptionView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.userSubscription = _.Proto.Subscription.decode(e, e.uint32());
                break;
              case 2:
                (n.planTypes && n.planTypes.length) || (n.planTypes = []), n.planTypes.push(_.Proto.PlanType.decode(e, e.uint32()));
                break;
              case 3:
                (n.subscriptionTitles && n.subscriptionTitles.length) || (n.subscriptionTitles = []), n.subscriptionTitles.push(_.Proto.TitleSubscriptionGroup.decode(e, e.uint32()));
                break;
              case 4:
                n.userHasUsedTrial = e.bool();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleDetailView = (function () {
      function e(e) {
        if (((this.firstChapterList = []), (this.lastChapterList = []), (this.chapterListGroup = []), (this.banners = []), (this.recommendedTitleList = []), (this.publisherItems = []), (this.titleBanners = []), (this.ticketChapterList = []), (this.ticketTitleList = []), (this.titleLanguages = []), (this.tags = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.title = null),
        (e.prototype.titleImageUrl = ""),
        (e.prototype.overview = ""),
        (e.prototype.backgroundImageUrl = ""),
        (e.prototype.nextTimeStamp = 0),
        (e.prototype.updateTiming = 0),
        (e.prototype.viewingPeriodDescription = ""),
        (e.prototype.nonAppearanceInfo = ""),
        (e.prototype.firstChapterList = y.emptyArray),
        (e.prototype.lastChapterList = y.emptyArray),
        (e.prototype.chapterListGroup = y.emptyArray),
        (e.prototype.banners = y.emptyArray),
        (e.prototype.recommendedTitleList = y.emptyArray),
        (e.prototype.sns = null),
        (e.prototype.isSimulReleased = !1),
        (e.prototype.isSubscribed = !1),
        (e.prototype.rating = 0),
        (e.prototype.chaptersDescending = !1),
        (e.prototype.numberOfViews = 0),
        (e.prototype.publisherItems = y.emptyArray),
        (e.prototype.titleBanners = y.emptyArray),
        (e.prototype.userTickets = null),
        (e.prototype.ticketChapterList = y.emptyArray),
        (e.prototype.ticketTitleList = y.emptyArray),
        (e.prototype.hasChaptersBetween = !1),
        (e.prototype.publisherBanner = null),
        (e.prototype.advertisement = null),
        (e.prototype.freeViewDialogue = null),
        (e.prototype.regionCode = ""),
        (e.prototype.titleLanguages = y.emptyArray),
        (e.prototype.tags = y.emptyArray),
        (e.prototype.titleLabels = null),
        (e.prototype.userSubscription = null),
        (e.prototype.label = null),
        (e.prototype.isFirstTimeFree = !1),
        (e.prototype.metaInfo = null),
        (e.prototype.ratingPopup = null),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.title && Object.hasOwnProperty.call(e, "title") && _.Proto.Title.encode(e.title, t.uint32(10).fork()).ldelim(), null != e.titleImageUrl && Object.hasOwnProperty.call(e, "titleImageUrl") && t.uint32(18).string(e.titleImageUrl), null != e.overview && Object.hasOwnProperty.call(e, "overview") && t.uint32(26).string(e.overview), null != e.backgroundImageUrl && Object.hasOwnProperty.call(e, "backgroundImageUrl") && t.uint32(34).string(e.backgroundImageUrl), null != e.nextTimeStamp && Object.hasOwnProperty.call(e, "nextTimeStamp") && t.uint32(40).uint32(e.nextTimeStamp), null != e.updateTiming && Object.hasOwnProperty.call(e, "updateTiming") && t.uint32(48).int32(e.updateTiming), null != e.viewingPeriodDescription && Object.hasOwnProperty.call(e, "viewingPeriodDescription") && t.uint32(58).string(e.viewingPeriodDescription), null != e.nonAppearanceInfo && Object.hasOwnProperty.call(e, "nonAppearanceInfo") && t.uint32(66).string(e.nonAppearanceInfo), null != e.firstChapterList && e.firstChapterList.length)) for (var a = 0; a < e.firstChapterList.length; ++a) _.Proto.Chapter.encode(e.firstChapterList[a], t.uint32(74).fork()).ldelim();
          if (null != e.lastChapterList && e.lastChapterList.length) for (a = 0; a < e.lastChapterList.length; ++a) _.Proto.Chapter.encode(e.lastChapterList[a], t.uint32(82).fork()).ldelim();
          if (null != e.banners && e.banners.length) for (a = 0; a < e.banners.length; ++a) _.Proto.Banner.encode(e.banners[a], t.uint32(90).fork()).ldelim();
          if (null != e.recommendedTitleList && e.recommendedTitleList.length) for (a = 0; a < e.recommendedTitleList.length; ++a) _.Proto.Title.encode(e.recommendedTitleList[a], t.uint32(98).fork()).ldelim();
          if ((null != e.sns && Object.hasOwnProperty.call(e, "sns") && _.Proto.Sns.encode(e.sns, t.uint32(106).fork()).ldelim(), null != e.isSimulReleased && Object.hasOwnProperty.call(e, "isSimulReleased") && t.uint32(112).bool(e.isSimulReleased), null != e.isSubscribed && Object.hasOwnProperty.call(e, "isSubscribed") && t.uint32(120).bool(e.isSubscribed), null != e.rating && Object.hasOwnProperty.call(e, "rating") && t.uint32(128).int32(e.rating), null != e.chaptersDescending && Object.hasOwnProperty.call(e, "chaptersDescending") && t.uint32(136).bool(e.chaptersDescending), null != e.numberOfViews && Object.hasOwnProperty.call(e, "numberOfViews") && t.uint32(144).uint32(e.numberOfViews), null != e.publisherItems && e.publisherItems.length)) for (a = 0; a < e.publisherItems.length; ++a) _.Proto.TitleDetailView.PublisherItem.encode(e.publisherItems[a], t.uint32(154).fork()).ldelim();
          if (null != e.titleBanners && e.titleBanners.length) for (a = 0; a < e.titleBanners.length; ++a) _.Proto.Banner.encode(e.titleBanners[a], t.uint32(162).fork()).ldelim();
          if ((null != e.userTickets && Object.hasOwnProperty.call(e, "userTickets") && _.Proto.UserTickets.encode(e.userTickets, t.uint32(170).fork()).ldelim(), null != e.ticketChapterList && e.ticketChapterList.length)) for (a = 0; a < e.ticketChapterList.length; ++a) _.Proto.Chapter.encode(e.ticketChapterList[a], t.uint32(178).fork()).ldelim();
          if (null != e.ticketTitleList && e.ticketTitleList.length) for (a = 0; a < e.ticketTitleList.length; ++a) _.Proto.Title.encode(e.ticketTitleList[a], t.uint32(186).fork()).ldelim();
          if ((null != e.hasChaptersBetween && Object.hasOwnProperty.call(e, "hasChaptersBetween") && t.uint32(192).bool(e.hasChaptersBetween), null != e.publisherBanner && Object.hasOwnProperty.call(e, "publisherBanner") && _.Proto.Banner.encode(e.publisherBanner, t.uint32(202).fork()).ldelim(), null != e.advertisement && Object.hasOwnProperty.call(e, "advertisement") && _.Proto.AdNetworkList.encode(e.advertisement, t.uint32(210).fork()).ldelim(), null != e.titleLanguages && e.titleLanguages.length)) for (a = 0; a < e.titleLanguages.length; ++a) _.Proto.TitleDetailView.TitleLanguages.encode(e.titleLanguages[a], t.uint32(218).fork()).ldelim();
          if (null != e.chapterListGroup && e.chapterListGroup.length) for (a = 0; a < e.chapterListGroup.length; ++a) _.Proto.TitleDetailView.ChapterGroup.encode(e.chapterListGroup[a], t.uint32(226).fork()).ldelim();
          if ((null != e.freeViewDialogue && Object.hasOwnProperty.call(e, "freeViewDialogue") && _.Proto.FreeViewDialogue.encode(e.freeViewDialogue, t.uint32(234).fork()).ldelim(), null != e.regionCode && Object.hasOwnProperty.call(e, "regionCode") && t.uint32(242).string(e.regionCode), null != e.tags && e.tags.length)) for (a = 0; a < e.tags.length; ++a) _.Proto.Tag.encode(e.tags[a], t.uint32(250).fork()).ldelim();
          return null != e.titleLabels && Object.hasOwnProperty.call(e, "titleLabels") && _.Proto.TitleDetailView.TitleLabels.encode(e.titleLabels, t.uint32(258).fork()).ldelim(), null != e.userSubscription && Object.hasOwnProperty.call(e, "userSubscription") && _.Proto.Subscription.encode(e.userSubscription, t.uint32(266).fork()).ldelim(), null != e.label && Object.hasOwnProperty.call(e, "label") && _.Proto.Label.encode(e.label, t.uint32(274).fork()).ldelim(), null != e.isFirstTimeFree && Object.hasOwnProperty.call(e, "isFirstTimeFree") && t.uint32(280).bool(e.isFirstTimeFree), null != e.metaInfo && Object.hasOwnProperty.call(e, "metaInfo") && _.Proto.MetaInfo.encode(e.metaInfo, t.uint32(290).fork()).ldelim(), null != e.ratingPopup && Object.hasOwnProperty.call(e, "ratingPopup") && _.Proto.Popup.encode(e.ratingPopup, t.uint32(298).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleDetailView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.title = _.Proto.Title.decode(e, e.uint32());
                break;
              case 2:
                n.titleImageUrl = e.string();
                break;
              case 3:
                n.overview = e.string();
                break;
              case 4:
                n.backgroundImageUrl = e.string();
                break;
              case 5:
                n.nextTimeStamp = e.uint32();
                break;
              case 6:
                n.updateTiming = e.int32();
                break;
              case 7:
                n.viewingPeriodDescription = e.string();
                break;
              case 8:
                n.nonAppearanceInfo = e.string();
                break;
              case 9:
                (n.firstChapterList && n.firstChapterList.length) || (n.firstChapterList = []), n.firstChapterList.push(_.Proto.Chapter.decode(e, e.uint32()));
                break;
              case 10:
                (n.lastChapterList && n.lastChapterList.length) || (n.lastChapterList = []), n.lastChapterList.push(_.Proto.Chapter.decode(e, e.uint32()));
                break;
              case 28:
                (n.chapterListGroup && n.chapterListGroup.length) || (n.chapterListGroup = []), n.chapterListGroup.push(_.Proto.TitleDetailView.ChapterGroup.decode(e, e.uint32()));
                break;
              case 11:
                (n.banners && n.banners.length) || (n.banners = []), n.banners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 12:
                (n.recommendedTitleList && n.recommendedTitleList.length) || (n.recommendedTitleList = []), n.recommendedTitleList.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              case 13:
                n.sns = _.Proto.Sns.decode(e, e.uint32());
                break;
              case 14:
                n.isSimulReleased = e.bool();
                break;
              case 15:
                n.isSubscribed = e.bool();
                break;
              case 16:
                n.rating = e.int32();
                break;
              case 17:
                n.chaptersDescending = e.bool();
                break;
              case 18:
                n.numberOfViews = e.uint32();
                break;
              case 19:
                (n.publisherItems && n.publisherItems.length) || (n.publisherItems = []), n.publisherItems.push(_.Proto.TitleDetailView.PublisherItem.decode(e, e.uint32()));
                break;
              case 20:
                (n.titleBanners && n.titleBanners.length) || (n.titleBanners = []), n.titleBanners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 21:
                n.userTickets = _.Proto.UserTickets.decode(e, e.uint32());
                break;
              case 22:
                (n.ticketChapterList && n.ticketChapterList.length) || (n.ticketChapterList = []), n.ticketChapterList.push(_.Proto.Chapter.decode(e, e.uint32()));
                break;
              case 23:
                (n.ticketTitleList && n.ticketTitleList.length) || (n.ticketTitleList = []), n.ticketTitleList.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              case 24:
                n.hasChaptersBetween = e.bool();
                break;
              case 25:
                n.publisherBanner = _.Proto.Banner.decode(e, e.uint32());
                break;
              case 26:
                n.advertisement = _.Proto.AdNetworkList.decode(e, e.uint32());
                break;
              case 29:
                n.freeViewDialogue = _.Proto.FreeViewDialogue.decode(e, e.uint32());
                break;
              case 30:
                n.regionCode = e.string();
                break;
              case 27:
                (n.titleLanguages && n.titleLanguages.length) || (n.titleLanguages = []), n.titleLanguages.push(_.Proto.TitleDetailView.TitleLanguages.decode(e, e.uint32()));
                break;
              case 31:
                (n.tags && n.tags.length) || (n.tags = []), n.tags.push(_.Proto.Tag.decode(e, e.uint32()));
                break;
              case 32:
                n.titleLabels = _.Proto.TitleDetailView.TitleLabels.decode(e, e.uint32());
                break;
              case 33:
                n.userSubscription = _.Proto.Subscription.decode(e, e.uint32());
                break;
              case 34:
                n.label = _.Proto.Label.decode(e, e.uint32());
                break;
              case 35:
                n.isFirstTimeFree = e.bool();
                break;
              case 36:
                n.metaInfo = _.Proto.MetaInfo.decode(e, e.uint32());
                break;
              case 37:
                n.ratingPopup = _.Proto.Popup.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.TitleLabels = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.releaseSchedule = 0),
            (e.prototype.isSimulpub = !1),
            (e.prototype.planType = ""),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.releaseSchedule && Object.hasOwnProperty.call(e, "releaseSchedule") && t.uint32(8).int32(e.releaseSchedule), null != e.isSimulpub && Object.hasOwnProperty.call(e, "isSimulpub") && t.uint32(16).bool(e.isSimulpub), null != e.planType && Object.hasOwnProperty.call(e, "planType") && t.uint32(26).string(e.planType), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.TitleDetailView.TitleLabels();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.releaseSchedule = e.int32();
                    break;
                  case 2:
                    n.isSimulpub = e.bool();
                    break;
                  case 3:
                    n.planType = e.string();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.ReleaseSchedule = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "DISABLED")] = 0), (t[(e[1] = "EVERYDAY")] = 1), (t[(e[2] = "WEEKLY")] = 2), (t[(e[3] = "BIWEEKLY")] = 3), (t[(e[4] = "MONTHLY")] = 4), (t[(e[5] = "BIMONTHLY")] = 5), (t[(e[6] = "TRIMONTHLY")] = 6), (t[(e[7] = "OTHER")] = 7), (t[(e[8] = "COMPLETED")] = 8), t;
        })()),
        (e.UpdateTiming = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "NOT_REGULARLY")] = 0), (t[(e[1] = "MONDAY")] = 1), (t[(e[2] = "TUESDAY")] = 2), (t[(e[3] = "WEDNESDAY")] = 3), (t[(e[4] = "THURSDAY")] = 4), (t[(e[5] = "FRIDAY")] = 5), (t[(e[6] = "SATURDAY")] = 6), (t[(e[7] = "SUNDAY")] = 7), (t[(e[8] = "DAY")] = 8), t;
        })()),
        (e.Rating = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "ALLAGE")] = 0), (t[(e[1] = "TEEN")] = 1), (t[(e[2] = "TEENPLUS")] = 2), (t[(e[3] = "MATURE")] = 3), t;
        })()),
        (e.PublisherItem = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.banner = null),
            (e.prototype.publisherNews = null),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.banner && Object.hasOwnProperty.call(e, "banner") && _.Proto.Banner.encode(e.banner, t.uint32(10).fork()).ldelim(), null != e.publisherNews && Object.hasOwnProperty.call(e, "publisherNews") && _.Proto.PublisherNews.encode(e.publisherNews, t.uint32(18).fork()).ldelim(), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.TitleDetailView.PublisherItem();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.banner = _.Proto.Banner.decode(e, e.uint32());
                    break;
                  case 2:
                    n.publisherNews = _.Proto.PublisherNews.decode(e, e.uint32());
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.TitleLanguages = (function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.titleId = 0),
            (e.prototype.language = 0),
            (e.encode = function (e, t) {
              return t || (t = v.create()), null != e.titleId && Object.hasOwnProperty.call(e, "titleId") && t.uint32(8).uint32(e.titleId), null != e.language && Object.hasOwnProperty.call(e, "language") && t.uint32(16).int32(e.language), t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.TitleDetailView.TitleLanguages();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.titleId = e.uint32();
                    break;
                  case 2:
                    n.language = e.int32();
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        (e.ChapterGroup = (function () {
          function e(e) {
            if (((this.firstChapterList = []), (this.midChapterList = []), (this.lastChapterList = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
          }
          return (
            (e.prototype.chapterNumbers = ""),
            (e.prototype.firstChapterList = y.emptyArray),
            (e.prototype.midChapterList = y.emptyArray),
            (e.prototype.lastChapterList = y.emptyArray),
            (e.encode = function (e, t) {
              if ((t || (t = v.create()), null != e.chapterNumbers && Object.hasOwnProperty.call(e, "chapterNumbers") && t.uint32(10).string(e.chapterNumbers), null != e.firstChapterList && e.firstChapterList.length)) for (var a = 0; a < e.firstChapterList.length; ++a) _.Proto.Chapter.encode(e.firstChapterList[a], t.uint32(18).fork()).ldelim();
              if (null != e.midChapterList && e.midChapterList.length) for (a = 0; a < e.midChapterList.length; ++a) _.Proto.Chapter.encode(e.midChapterList[a], t.uint32(26).fork()).ldelim();
              if (null != e.lastChapterList && e.lastChapterList.length) for (a = 0; a < e.lastChapterList.length; ++a) _.Proto.Chapter.encode(e.lastChapterList[a], t.uint32(34).fork()).ldelim();
              return t;
            }),
            (e.decode = function (e, t) {
              e instanceof f || (e = f.create(e));
              var a = void 0 === t ? e.len : e.pos + t,
                n = new _.Proto.TitleDetailView.ChapterGroup();
              while (e.pos < a) {
                var i = e.uint32();
                switch (i >>> 3) {
                  case 1:
                    n.chapterNumbers = e.string();
                    break;
                  case 2:
                    (n.firstChapterList && n.firstChapterList.length) || (n.firstChapterList = []), n.firstChapterList.push(_.Proto.Chapter.decode(e, e.uint32()));
                    break;
                  case 3:
                    (n.midChapterList && n.midChapterList.length) || (n.midChapterList = []), n.midChapterList.push(_.Proto.Chapter.decode(e, e.uint32()));
                    break;
                  case 4:
                    (n.lastChapterList && n.lastChapterList.length) || (n.lastChapterList = []), n.lastChapterList.push(_.Proto.Chapter.decode(e, e.uint32()));
                    break;
                  default:
                    e.skipType(7 & i);
                    break;
                }
              }
              return n;
            }),
            e
          );
        })()),
        e
      );
    })()),
    (e.TitleRankingView = (function () {
      function e(e) {
        if (((this.titles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.titles = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.titles && e.titles.length)) for (var a = 0; a < e.titles.length; ++a) _.Proto.Title.encode(e.titles[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleRankingView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.titles && n.titles.length) || (n.titles = []), n.titles.push(_.Proto.Title.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleRankingViewV2 = (function () {
      function e(e) {
        if (((this.rankingBanners = []), (this.rankedTitles = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.rankingBanners = y.emptyArray),
        (e.prototype.updatedTimeStamp = 0),
        (e.prototype.rankedTitles = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.rankingBanners && e.rankingBanners.length)) for (var a = 0; a < e.rankingBanners.length; ++a) _.Proto.Banner.encode(e.rankingBanners[a], t.uint32(10).fork()).ldelim();
          if ((null != e.updatedTimeStamp && Object.hasOwnProperty.call(e, "updatedTimeStamp") && t.uint32(16).uint32(e.updatedTimeStamp), null != e.rankedTitles && e.rankedTitles.length)) for (a = 0; a < e.rankedTitles.length; ++a) _.Proto.TitleRankingGroup.encode(e.rankedTitles[a], t.uint32(26).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleRankingViewV2();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.rankingBanners && n.rankingBanners.length) || (n.rankingBanners = []), n.rankingBanners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 2:
                n.updatedTimeStamp = e.uint32();
                break;
              case 3:
                (n.rankedTitles && n.rankedTitles.length) || (n.rankedTitles = []), n.rankedTitles.push(_.Proto.TitleRankingGroup.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleUpdatedView = (function () {
      function e(e) {
        if (((this.latestTitle = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.latestTitle = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.latestTitle && e.latestTitle.length)) for (var a = 0; a < e.latestTitle.length; ++a) _.Proto.TitleUpdated.encode(e.latestTitle[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleUpdatedView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.latestTitle && n.latestTitle.length) || (n.latestTitle = []), n.latestTitle.push(_.Proto.TitleUpdated.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.TitleUpdatedViewV2 = (function () {
      function e(e) {
        if (((this.TitleUpdatedGroup = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.TitleUpdatedGroup = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.TitleUpdatedGroup && e.TitleUpdatedGroup.length)) for (var a = 0; a < e.TitleUpdatedGroup.length; ++a) _.Proto.TitleUpdatedGroup.encode(e.TitleUpdatedGroup[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.TitleUpdatedViewV2();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.TitleUpdatedGroup && n.TitleUpdatedGroup.length) || (n.TitleUpdatedGroup = []), n.TitleUpdatedGroup.push(_.Proto.TitleUpdatedGroup.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.UpdateProfileResultView = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.result = 0),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.result && Object.hasOwnProperty.call(e, "result") && t.uint32(8).int32(e.result), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.UpdateProfileResultView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.result = e.int32();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.Result = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "SUCCESS")] = 0), (t[(e[1] = "DUPLICATED")] = 1), (t[(e[2] = "NG_WORD")] = 2), t;
        })()),
        e
      );
    })()),
    (e.UpdatedTitleListView = (function () {
      function e(e) {
        if (((this.groups = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.groups = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.groups && e.groups.length)) for (var a = 0; a < e.groups.length; ++a) _.Proto.UpdatedTitleGroup.encode(e.groups[a], t.uint32(10).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.UpdatedTitleListView();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.groups && n.groups.length) || (n.groups = []), n.groups.push(_.Proto.UpdatedTitleGroup.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.ErrorResult = (function () {
      function e(e) {
        if (((this.popups = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.action = 0),
        (e.prototype.englishPopup = null),
        (e.prototype.spanishPopup = null),
        (e.prototype.popups = y.emptyArray),
        (e.prototype.debugInfo = ""),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.action && Object.hasOwnProperty.call(e, "action") && t.uint32(8).int32(e.action), null != e.englishPopup && Object.hasOwnProperty.call(e, "englishPopup") && _.Proto.Popup.OSDefault.encode(e.englishPopup, t.uint32(18).fork()).ldelim(), null != e.spanishPopup && Object.hasOwnProperty.call(e, "spanishPopup") && _.Proto.Popup.OSDefault.encode(e.spanishPopup, t.uint32(26).fork()).ldelim(), null != e.debugInfo && Object.hasOwnProperty.call(e, "debugInfo") && t.uint32(34).string(e.debugInfo), null != e.popups && e.popups.length)) for (var a = 0; a < e.popups.length; ++a) _.Proto.Popup.OSDefault.encode(e.popups[a], t.uint32(42).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.ErrorResult();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.action = e.int32();
                break;
              case 2:
                n.englishPopup = _.Proto.Popup.OSDefault.decode(e, e.uint32());
                break;
              case 3:
                n.spanishPopup = _.Proto.Popup.OSDefault.decode(e, e.uint32());
                break;
              case 5:
                (n.popups && n.popups.length) || (n.popups = []), n.popups.push(_.Proto.Popup.OSDefault.decode(e, e.uint32()));
                break;
              case 4:
                n.debugInfo = e.string();
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        (e.Action = (function () {
          var e = {},
            t = Object.create(e);
          return (t[(e[0] = "DEFAULT")] = 0), (t[(e[1] = "UNAUTHORIZED")] = 1), (t[(e[2] = "MAINTENANCE")] = 2), (t[(e[3] = "GEOIP_BLOCKING")] = 3), t;
        })()),
        e
      );
    })()),
    (e.Response = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      var t;
      return (
        (e.prototype.success = null),
        (e.prototype.error = null),
        Object.defineProperty(e.prototype, "result", { get: y.oneOfGetter((t = ["success", "error"])), set: y.oneOfSetter(t) }),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.success && Object.hasOwnProperty.call(e, "success") && _.Proto.SuccessResult.encode(e.success, t.uint32(10).fork()).ldelim(), null != e.error && Object.hasOwnProperty.call(e, "error") && _.Proto.ErrorResult.encode(e.error, t.uint32(18).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.Response();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.success = _.Proto.SuccessResult.decode(e, e.uint32());
                break;
              case 2:
                n.error = _.Proto.ErrorResult.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.SuccessResult = (function () {
      function e(e) {
        if (e) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      var t;
      return (
        (e.prototype.isFeaturedUpdated = !1),
        (e.prototype.registerationData = null),
        (e.prototype.homeViewV3 = null),
        (e.prototype.updatedTitleListView = null),
        (e.prototype.featuredTitlesView = null),
        (e.prototype.featuredTitlesViewV2 = null),
        (e.prototype.allTitlesView = null),
        (e.prototype.allTitlesViewV2 = null),
        (e.prototype.titleRankingView = null),
        (e.prototype.subscribedTitlesView = null),
        (e.prototype.titleDetailView = null),
        (e.prototype.commentListView = null),
        (e.prototype.mangaViewer = null),
        (e.prototype.webHomeViewV4 = null),
        (e.prototype.settingsViewV2 = null),
        (e.prototype.profileSettingsView = null),
        (e.prototype.updateProfileResultView = null),
        (e.prototype.serviceAnnouncementsView = null),
        (e.prototype.initialViewV2 = null),
        (e.prototype.feedbackView = null),
        (e.prototype.publisherNewsListView = null),
        (e.prototype.questionnaireView = null),
        (e.prototype.titleUpdatedView = null),
        (e.prototype.titleListViewV2 = null),
        (e.prototype.allTicketTitlesView = null),
        (e.prototype.pushTokenView = null),
        (e.prototype.allFreeTitlesView = null),
        (e.prototype.labeledView = null),
        (e.prototype.searchView = null),
        (e.prototype.subscriptionView = null),
        (e.prototype.titleRankingViewV2 = null),
        (e.prototype.historyView = null),
        (e.prototype.languages = null),
        Object.defineProperty(e.prototype, "data", { get: y.oneOfGetter((t = ["registerationData", "homeViewV3", "updatedTitleListView", "featuredTitlesView", "featuredTitlesViewV2", "allTitlesView", "allTitlesViewV2", "titleRankingView", "subscribedTitlesView", "titleDetailView", "commentListView", "mangaViewer", "webHomeViewV4", "settingsViewV2", "profileSettingsView", "updateProfileResultView", "serviceAnnouncementsView", "initialViewV2", "feedbackView", "publisherNewsListView", "questionnaireView", "titleUpdatedView", "titleListViewV2", "allTicketTitlesView", "pushTokenView", "allFreeTitlesView", "labeledView", "searchView", "subscriptionView", "titleRankingViewV2", "historyView"])), set: y.oneOfSetter(t) }),
        (e.encode = function (e, t) {
          return t || (t = v.create()), null != e.isFeaturedUpdated && Object.hasOwnProperty.call(e, "isFeaturedUpdated") && t.uint32(8).bool(e.isFeaturedUpdated), null != e.registerationData && Object.hasOwnProperty.call(e, "registerationData") && _.Proto.RegistrationData.encode(e.registerationData, t.uint32(18).fork()).ldelim(), null != e.featuredTitlesView && Object.hasOwnProperty.call(e, "featuredTitlesView") && _.Proto.FeaturedTitlesView.encode(e.featuredTitlesView, t.uint32(34).fork()).ldelim(), null != e.allTitlesView && Object.hasOwnProperty.call(e, "allTitlesView") && _.Proto.AllTitlesView.encode(e.allTitlesView, t.uint32(42).fork()).ldelim(), null != e.titleRankingView && Object.hasOwnProperty.call(e, "titleRankingView") && _.Proto.TitleRankingView.encode(e.titleRankingView, t.uint32(50).fork()).ldelim(), null != e.subscribedTitlesView && Object.hasOwnProperty.call(e, "subscribedTitlesView") && _.Proto.SubscribedTitlesView.encode(e.subscribedTitlesView, t.uint32(58).fork()).ldelim(), null != e.titleDetailView && Object.hasOwnProperty.call(e, "titleDetailView") && _.Proto.TitleDetailView.encode(e.titleDetailView, t.uint32(66).fork()).ldelim(), null != e.commentListView && Object.hasOwnProperty.call(e, "commentListView") && _.Proto.CommentListView.encode(e.commentListView, t.uint32(74).fork()).ldelim(), null != e.mangaViewer && Object.hasOwnProperty.call(e, "mangaViewer") && _.Proto.MangaViewer.encode(e.mangaViewer, t.uint32(82).fork()).ldelim(), null != e.profileSettingsView && Object.hasOwnProperty.call(e, "profileSettingsView") && _.Proto.ProfileSettingsView.encode(e.profileSettingsView, t.uint32(106).fork()).ldelim(), null != e.updateProfileResultView && Object.hasOwnProperty.call(e, "updateProfileResultView") && _.Proto.UpdateProfileResultView.encode(e.updateProfileResultView, t.uint32(114).fork()).ldelim(), null != e.serviceAnnouncementsView && Object.hasOwnProperty.call(e, "serviceAnnouncementsView") && _.Proto.ServiceAnnouncementsView.encode(e.serviceAnnouncementsView, t.uint32(122).fork()).ldelim(), null != e.feedbackView && Object.hasOwnProperty.call(e, "feedbackView") && _.Proto.FeedbackView.encode(e.feedbackView, t.uint32(138).fork()).ldelim(), null != e.publisherNewsListView && Object.hasOwnProperty.call(e, "publisherNewsListView") && _.Proto.PublisherNewsListView.encode(e.publisherNewsListView, t.uint32(146).fork()).ldelim(), null != e.questionnaireView && Object.hasOwnProperty.call(e, "questionnaireView") && _.Proto.QuestionnaireView.encode(e.questionnaireView, t.uint32(154).fork()).ldelim(), null != e.titleUpdatedView && Object.hasOwnProperty.call(e, "titleUpdatedView") && _.Proto.TitleUpdatedView.encode(e.titleUpdatedView, t.uint32(162).fork()).ldelim(), null != e.updatedTitleListView && Object.hasOwnProperty.call(e, "updatedTitleListView") && _.Proto.UpdatedTitleListView.encode(e.updatedTitleListView, t.uint32(178).fork()).ldelim(), null != e.allTicketTitlesView && Object.hasOwnProperty.call(e, "allTicketTitlesView") && _.Proto.AllTicketTitlesView.encode(e.allTicketTitlesView, t.uint32(186).fork()).ldelim(), null != e.homeViewV3 && Object.hasOwnProperty.call(e, "homeViewV3") && _.Proto.HomeViewV3.encode(e.homeViewV3, t.uint32(194).fork()).ldelim(), null != e.allTitlesViewV2 && Object.hasOwnProperty.call(e, "allTitlesViewV2") && _.Proto.AllTitlesViewV2.encode(e.allTitlesViewV2, t.uint32(202).fork()).ldelim(), null != e.settingsViewV2 && Object.hasOwnProperty.call(e, "settingsViewV2") && _.Proto.SettingsViewV2.encode(e.settingsViewV2, t.uint32(210).fork()).ldelim(), null != e.titleListViewV2 && Object.hasOwnProperty.call(e, "titleListViewV2") && _.Proto.TitleUpdatedViewV2.encode(e.titleListViewV2, t.uint32(218).fork()).ldelim(), null != e.initialViewV2 && Object.hasOwnProperty.call(e, "initialViewV2") && _.Proto.InitialViewV2.encode(e.initialViewV2, t.uint32(226).fork()).ldelim(), null != e.languages && Object.hasOwnProperty.call(e, "languages") && _.Proto.Languages.encode(e.languages, t.uint32(234).fork()).ldelim(), null != e.pushTokenView && Object.hasOwnProperty.call(e, "pushTokenView") && _.Proto.PushTokenView.encode(e.pushTokenView, t.uint32(258).fork()).ldelim(), null != e.allFreeTitlesView && Object.hasOwnProperty.call(e, "allFreeTitlesView") && _.Proto.AllFreeTitlesView.encode(e.allFreeTitlesView, t.uint32(266).fork()).ldelim(), null != e.labeledView && Object.hasOwnProperty.call(e, "labeledView") && _.Proto.LabeledView.encode(e.labeledView, t.uint32(274).fork()).ldelim(), null != e.searchView && Object.hasOwnProperty.call(e, "searchView") && _.Proto.SearchView.encode(e.searchView, t.uint32(282).fork()).ldelim(), null != e.subscriptionView && Object.hasOwnProperty.call(e, "subscriptionView") && _.Proto.SubscriptionView.encode(e.subscriptionView, t.uint32(290).fork()).ldelim(), null != e.titleRankingViewV2 && Object.hasOwnProperty.call(e, "titleRankingViewV2") && _.Proto.TitleRankingViewV2.encode(e.titleRankingViewV2, t.uint32(298).fork()).ldelim(), null != e.webHomeViewV4 && Object.hasOwnProperty.call(e, "webHomeViewV4") && _.Proto.WebHomeViewV4.encode(e.webHomeViewV4, t.uint32(306).fork()).ldelim(), null != e.featuredTitlesViewV2 && Object.hasOwnProperty.call(e, "featuredTitlesViewV2") && _.Proto.FeaturedTitlesViewV2.encode(e.featuredTitlesViewV2, t.uint32(314).fork()).ldelim(), null != e.historyView && Object.hasOwnProperty.call(e, "historyView") && _.Proto.HistoryView.encode(e.historyView, t.uint32(322).fork()).ldelim(), t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.SuccessResult();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                n.isFeaturedUpdated = e.bool();
                break;
              case 2:
                n.registerationData = _.Proto.RegistrationData.decode(e, e.uint32());
                break;
              case 24:
                n.homeViewV3 = _.Proto.HomeViewV3.decode(e, e.uint32());
                break;
              case 22:
                n.updatedTitleListView = _.Proto.UpdatedTitleListView.decode(e, e.uint32());
                break;
              case 4:
                n.featuredTitlesView = _.Proto.FeaturedTitlesView.decode(e, e.uint32());
                break;
              case 39:
                n.featuredTitlesViewV2 = _.Proto.FeaturedTitlesViewV2.decode(e, e.uint32());
                break;
              case 5:
                n.allTitlesView = _.Proto.AllTitlesView.decode(e, e.uint32());
                break;
              case 25:
                n.allTitlesViewV2 = _.Proto.AllTitlesViewV2.decode(e, e.uint32());
                break;
              case 6:
                n.titleRankingView = _.Proto.TitleRankingView.decode(e, e.uint32());
                break;
              case 7:
                n.subscribedTitlesView = _.Proto.SubscribedTitlesView.decode(e, e.uint32());
                break;
              case 8:
                n.titleDetailView = _.Proto.TitleDetailView.decode(e, e.uint32());
                break;
              case 9:
                n.commentListView = _.Proto.CommentListView.decode(e, e.uint32());
                break;
              case 10:
                n.mangaViewer = _.Proto.MangaViewer.decode(e, e.uint32());
                break;
              case 38:
                n.webHomeViewV4 = _.Proto.WebHomeViewV4.decode(e, e.uint32());
                break;
              case 26:
                n.settingsViewV2 = _.Proto.SettingsViewV2.decode(e, e.uint32());
                break;
              case 13:
                n.profileSettingsView = _.Proto.ProfileSettingsView.decode(e, e.uint32());
                break;
              case 14:
                n.updateProfileResultView = _.Proto.UpdateProfileResultView.decode(e, e.uint32());
                break;
              case 15:
                n.serviceAnnouncementsView = _.Proto.ServiceAnnouncementsView.decode(e, e.uint32());
                break;
              case 28:
                n.initialViewV2 = _.Proto.InitialViewV2.decode(e, e.uint32());
                break;
              case 17:
                n.feedbackView = _.Proto.FeedbackView.decode(e, e.uint32());
                break;
              case 18:
                n.publisherNewsListView = _.Proto.PublisherNewsListView.decode(e, e.uint32());
                break;
              case 19:
                n.questionnaireView = _.Proto.QuestionnaireView.decode(e, e.uint32());
                break;
              case 20:
                n.titleUpdatedView = _.Proto.TitleUpdatedView.decode(e, e.uint32());
                break;
              case 27:
                n.titleListViewV2 = _.Proto.TitleUpdatedViewV2.decode(e, e.uint32());
                break;
              case 23:
                n.allTicketTitlesView = _.Proto.AllTicketTitlesView.decode(e, e.uint32());
                break;
              case 32:
                n.pushTokenView = _.Proto.PushTokenView.decode(e, e.uint32());
                break;
              case 33:
                n.allFreeTitlesView = _.Proto.AllFreeTitlesView.decode(e, e.uint32());
                break;
              case 34:
                n.labeledView = _.Proto.LabeledView.decode(e, e.uint32());
                break;
              case 35:
                n.searchView = _.Proto.SearchView.decode(e, e.uint32());
                break;
              case 36:
                n.subscriptionView = _.Proto.SubscriptionView.decode(e, e.uint32());
                break;
              case 37:
                n.titleRankingViewV2 = _.Proto.TitleRankingViewV2.decode(e, e.uint32());
                break;
              case 40:
                n.historyView = _.Proto.HistoryView.decode(e, e.uint32());
                break;
              case 29:
                n.languages = _.Proto.Languages.decode(e, e.uint32());
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    (e.WebHomeViewV4 = (function () {
      function e(e) {
        if (((this.topBanners = []), (this.groups = []), (this.rankedTitles = []), (this.featuredTitleLists = []), (this.serviceAnnouncements = []), e)) for (var t = Object.keys(e), a = 0; a < t.length; ++a) null != e[t[a]] && (this[t[a]] = e[t[a]]);
      }
      return (
        (e.prototype.topBanners = y.emptyArray),
        (e.prototype.groups = y.emptyArray),
        (e.prototype.rankedTitles = y.emptyArray),
        (e.prototype.popup = null),
        (e.prototype.featuredTitleLists = y.emptyArray),
        (e.prototype.serviceAnnouncements = y.emptyArray),
        (e.encode = function (e, t) {
          if ((t || (t = v.create()), null != e.topBanners && e.topBanners.length)) for (var a = 0; a < e.topBanners.length; ++a) _.Proto.Banner.encode(e.topBanners[a], t.uint32(10).fork()).ldelim();
          if (null != e.groups && e.groups.length) for (a = 0; a < e.groups.length; ++a) _.Proto.UpdatedTitleV2Group.encode(e.groups[a], t.uint32(18).fork()).ldelim();
          if (null != e.rankedTitles && e.rankedTitles.length) for (a = 0; a < e.rankedTitles.length; ++a) _.Proto.TitleRankingGroup.encode(e.rankedTitles[a], t.uint32(26).fork()).ldelim();
          if ((null != e.popup && Object.hasOwnProperty.call(e, "popup") && _.Proto.Popup.encode(e.popup, t.uint32(34).fork()).ldelim(), null != e.featuredTitleLists && e.featuredTitleLists.length)) for (a = 0; a < e.featuredTitleLists.length; ++a) _.Proto.TitleList.encode(e.featuredTitleLists[a], t.uint32(42).fork()).ldelim();
          if (null != e.serviceAnnouncements && e.serviceAnnouncements.length) for (a = 0; a < e.serviceAnnouncements.length; ++a) _.Proto.ServiceAnnouncement.encode(e.serviceAnnouncements[a], t.uint32(50).fork()).ldelim();
          return t;
        }),
        (e.decode = function (e, t) {
          e instanceof f || (e = f.create(e));
          var a = void 0 === t ? e.len : e.pos + t,
            n = new _.Proto.WebHomeViewV4();
          while (e.pos < a) {
            var i = e.uint32();
            switch (i >>> 3) {
              case 1:
                (n.topBanners && n.topBanners.length) || (n.topBanners = []), n.topBanners.push(_.Proto.Banner.decode(e, e.uint32()));
                break;
              case 2:
                (n.groups && n.groups.length) || (n.groups = []), n.groups.push(_.Proto.UpdatedTitleV2Group.decode(e, e.uint32()));
                break;
              case 3:
                (n.rankedTitles && n.rankedTitles.length) || (n.rankedTitles = []), n.rankedTitles.push(_.Proto.TitleRankingGroup.decode(e, e.uint32()));
                break;
              case 4:
                n.popup = _.Proto.Popup.decode(e, e.uint32());
                break;
              case 5:
                (n.featuredTitleLists && n.featuredTitleLists.length) || (n.featuredTitleLists = []), n.featuredTitleLists.push(_.Proto.TitleList.decode(e, e.uint32()));
                break;
              case 6:
                (n.serviceAnnouncements && n.serviceAnnouncements.length) || (n.serviceAnnouncements = []), n.serviceAnnouncements.push(_.Proto.ServiceAnnouncement.decode(e, e.uint32()));
                break;
              default:
                e.skipType(7 & i);
                break;
            }
          }
          return n;
        }),
        e
      );
    })()),
    e
  );
})();
