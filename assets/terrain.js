/* Live terrain of Sylhet Division. Data: Copernicus DEM, Landsat 8, Meta/WRI canopy, Dynamic World, Sentinel-2. */
(()=>{
'use strict';
const AREAS=[{"n": "Fenchuganj", "c": "Rural", "d": "M885.3 464.9L868.0 505.4L892.0 523.3L897.2 540.4L898.0 519.1L909.2 518.6L931.2 512.6L953.9 526.1L948.5 518.7L949.6 515.0L939.6 488.1L931.4 483.7L904.2 487.4L889.8 473.0L885.3 464.9Z"}, {"n": "Chhatak", "c": "Peri-urban", "d": "M569.1 271.4L573.5 277.7L564.6 288.7L550.4 290.0L549.0 278.2L569.1 271.4ZM649.7 162.4L656.0 163.6L650.0 178.0L663.0 171.6L673.0 186.4L650.0 191.4L639.9 177.9L649.7 162.4ZM565.2 164.7L558.2 164.1L563.6 158.9L566.4 162.4L565.2 164.7Z"}, {"n": "Derai", "c": "Rural", "d": "M307.7 527.1L305.9 532.1L298.5 529.3L299.3 525.5L303.8 521.2L307.7 527.1ZM389.4 419.9L382.4 418.6L370.7 421.5L367.6 418.1L375.6 400.1L379.2 400.9L391.8 416.6L389.4 419.9ZM304.7 335.7L301.8 334.8L300.0 329.4L307.4 333.6L304.7 335.7ZM372.1 320.1L372.8 326.6L377.1 328.7L376.4 333.4L379.4 339.1L378.2 340.3L367.2 322.4L371.8 317.4L374.8 317.3L372.1 320.1ZM381.4 274.6L378.6 279.1L378.1 275.8L381.4 274.6Z"}, {"n": "Jagannathpur", "c": "Rural", "d": "M538.4 484.2L540.7 487.0L538.2 491.7L532.0 486.8L539.7 473.6L543.9 476.7L538.4 484.2ZM596.4 447.6L592.2 451.4L585.9 450.3L586.9 442.6L582.4 439.4L593.5 440.5L596.4 447.6ZM570.4 411.2L573.5 419.5L571.1 429.8L564.9 426.8L552.8 435.6L545.5 436.4L547.3 430.9L551.2 430.6L570.4 411.2ZM647.0 414.0L645.4 416.1L642.2 416.4L640.7 414.1L641.9 406.0L645.8 407.9L647.0 414.0ZM595.0 412.5L591.6 414.3L587.1 413.6L587.7 409.5L590.4 406.6L595.0 407.5L595.0 412.5Z"}, {"n": "Jainta", "c": "Peri-urban", "d": "M997.9 225.5L990.5 230.2L985.0 231.3L984.9 225.8L989.1 221.1L995.7 221.1L997.9 225.5ZM1023.8 183.3L1022.0 183.9L1021.0 181.6L1022.7 180.9L1023.8 183.3ZM1064.8 80.4L1068.6 77.3L1071.0 78.1L1074.9 84.6L1066.1 87.7L1060.9 86.6L1062.3 79.4L1064.1 78.8L1064.8 80.4ZM967.6 44.6L975.1 46.1L972.8 57.4L968.3 51.5L967.6 44.6Z"}, {"n": "Sunamganj", "c": "Rural", "d": "M410.8 180.3L461.0 183.2L489.7 141.2L477.0 142.5L470.2 138.4L446.4 129.5L434.8 133.9L430.5 138.5L423.8 137.2L408.6 140.5L413.2 158.6L410.8 180.3Z"}, {"n": "Ambarkhana", "c": "Urban", "d": "M838.4 291.7L835.7 299.5L828.3 302.0L824.7 307.5L818.9 305.5L812.5 306.3L815.2 315.7L819.6 318.7L838.5 321.2L841.1 318.3L837.8 313.9L839.0 308.6L837.0 306.4L843.6 303.8L838.4 291.7Z"}, {"n": "Uposhohor", "c": "Urban", "d": "M840.7 321.2L843.3 324.8L855.6 330.8L859.5 327.3L861.2 322.8L861.4 320.0L857.6 318.4L857.1 314.5L867.1 313.7L869.0 298.4L860.1 301.4L847.5 302.8L837.4 306.5L839.6 309.1L838.8 314.3L841.4 316.6L840.7 321.2Z"}, {"n": "Baraikandi", "c": "Urban", "d": "M787.9 302.3L781.1 319.1L778.6 333.7L844.0 339.6L853.6 334.8L853.0 331.8L837.8 322.6L829.9 323.3L812.0 321.0L809.9 319.2L812.3 312.0L808.4 306.9L800.9 303.7L787.9 302.3Z"}, {"n": "Khadimnagar", "c": "Peri-urban", "d": "M869.9 313.4L880.0 320.1L904.5 301.6L920.7 295.1L946.1 276.0L945.5 274.7L937.7 269.9L927.4 271.6L916.5 276.4L910.7 275.0L904.9 288.2L899.0 288.4L894.2 291.7L878.9 297.5L870.5 304.0L869.9 313.4Z"}, {"n": "Maulvibazar", "c": "Urban", "d": "M726.8 703.2L727.3 712.2L731.8 720.0L756.6 722.3L762.5 716.3L760.7 705.4L754.2 700.0L746.9 707.1L741.6 707.9L736.9 706.6L734.1 703.0L726.8 703.2Z"}, {"n": "Habiganj", "c": "Peri-urban", "d": "M429.2 825.4L429.9 819.2L433.3 818.8L430.5 808.7L439.7 796.6L426.7 794.8L423.2 816.3L425.3 822.8L429.2 825.4Z"}], RING=[[[0.5585,0.8086],[0.5544,0.8016],[0.5451,0.8022],[0.5157,0.7801],[0.5245,0.8644],[0.514,0.8652],[0.5109,0.8644],[0.5098,0.8612],[0.5044,0.8633],[0.4999,0.8556],[0.4903,0.8543],[0.4886,0.8468],[0.4848,0.8467],[0.4816,0.8499],[0.4766,0.8446],[0.4739,0.837],[0.4737,0.8226],[0.4657,0.8088],[0.4666,0.7923],[0.4647,0.7903],[0.4641,0.7939],[0.4605,0.7945],[0.4565,0.8014],[0.4535,0.8023],[0.4577,0.8152],[0.4565,0.8205],[0.4606,0.8209],[0.4612,0.8256],[0.4587,0.8364],[0.4526,0.8343],[0.451,0.8407],[0.4524,0.852],[0.4445,0.8668],[0.4486,0.8869],[0.446,0.8957],[0.4409,0.8962],[0.4381,0.9001],[0.4323,0.9009],[0.4294,0.9039],[0.4239,0.8999],[0.4188,0.8999],[0.4193,0.9025],[0.4166,0.9027],[0.4212,0.9096],[0.4183,0.9111],[0.4173,0.9167],[0.4132,0.9191],[0.4059,0.913],[0.4048,0.9172],[0.3949,0.9154],[0.3872,0.9175],[0.3639,0.9074],[0.3569,0.9066],[0.3536,0.9037],[0.3553,0.9],[0.3504,0.9001],[0.3414,0.8948],[0.3346,0.8992],[0.3297,0.8988],[0.3264,0.8948],[0.3222,0.8982],[0.3206,0.8939],[0.3144,0.8958],[0.3127,0.889],[0.2972,0.8883],[0.2958,0.8864],[0.2866,0.8897],[0.2786,0.8891],[0.28,0.9116],[0.2922,0.936],[0.2883,0.9552],[0.2769,0.9736],[0.2789,0.9785],[0.2774,0.9798],[0.2805,0.9829],[0.2786,0.9865],[0.2811,0.9899],[0.2796,0.9917],[0.2807,0.9956],[0.2769,0.9956],[0.2693,0.9867],[0.2636,0.9903],[0.2603,0.9882],[0.2563,0.9899],[0.2492,0.9814],[0.2451,0.9797],[0.2396,0.9829],[0.2326,0.9767],[0.2279,0.9766],[0.2271,0.9708],[0.2353,0.9616],[0.2357,0.9571],[0.2329,0.9543],[0.2383,0.9523],[0.2379,0.9433],[0.2328,0.9401],[0.2332,0.93],[0.2272,0.9264],[0.2205,0.9262],[0.2224,0.9217],[0.2202,0.9173],[0.2233,0.9127],[0.2239,0.9058],[0.226,0.9059],[0.2265,0.9],[0.2195,0.8998],[0.2177,0.9036],[0.215,0.8995],[0.2103,0.8996],[0.2125,0.8845],[0.221,0.8855],[0.2206,0.881],[0.2249,0.8827],[0.2263,0.8807],[0.2131,0.8755],[0.2133,0.8616],[0.2079,0.8621],[0.207,0.8572],[0.2112,0.8556],[0.2104,0.8478],[0.2157,0.8491],[0.2171,0.8291],[0.2215,0.8298],[0.2217,0.8256],[0.2304,0.8258],[0.2351,0.822],[0.2376,0.8222],[0.2401,0.828],[0.2399,0.8117],[0.2349,0.8123],[0.2351,0.8158],[0.2302,0.8117],[0.2298,0.8158],[0.2279,0.8146],[0.2225,0.818],[0.2173,0.8118],[0.2222,0.8061],[0.2216,0.8002],[0.2254,0.7993],[0.2269,0.8032],[0.2307,0.8034],[0.2311,0.7959],[0.2359,0.7981],[0.2376,0.7921],[0.2414,0.7927],[0.2413,0.7898],[0.2454,0.7893],[0.2474,0.7909],[0.2506,0.7749],[0.2486,0.7746],[0.2484,0.7661],[0.2396,0.7606],[0.2335,0.7611],[0.2278,0.7666],[0.2218,0.7782],[0.2199,0.7888],[0.2232,0.7898],[0.2231,0.7955],[0.2205,0.7926],[0.2149,0.7941],[0.2143,0.7917],[0.2131,0.7949],[0.2113,0.792],[0.2109,0.7954],[0.1979,0.7873],[0.1932,0.7886],[0.1909,0.7848],[0.1857,0.786],[0.1845,0.7837],[0.1814,0.7861],[0.1812,0.7831],[0.1778,0.7843],[0.1749,0.7818],[0.1719,0.784],[0.1703,0.7817],[0.1652,0.7814],[0.1543,0.7677],[0.1518,0.7609],[0.1644,0.7493],[0.1663,0.7386],[0.1592,0.7389],[0.1424,0.7466],[0.1432,0.7385],[0.1487,0.7242],[0.1542,0.716],[0.167,0.7155],[0.1871,0.7213],[0.1916,0.7203],[0.1929,0.7158],[0.1913,0.7073],[0.1776,0.6837],[0.1825,0.6797],[0.1891,0.6804],[0.1968,0.6696],[0.2025,0.6725],[0.2052,0.6699],[0.1965,0.6583],[0.1973,0.654],[0.1938,0.6476],[0.1875,0.6483],[0.1824,0.6453],[0.1811,0.6472],[0.1833,0.6512],[0.1787,0.6508],[0.1827,0.638],[0.1811,0.6268],[0.1869,0.6252],[0.1951,0.6322],[0.1969,0.6312],[0.194,0.6043],[0.1873,0.5866],[0.1804,0.5857],[0.1826,0.593],[0.1737,0.5879],[0.1704,0.5932],[0.1699,0.5992],[0.1646,0.5998],[0.1604,0.5952],[0.1629,0.5904],[0.1676,0.5899],[0.1662,0.5873],[0.15,0.5837],[0.1412,0.5909],[0.1388,0.588],[0.1513,0.5715],[0.1549,0.5716],[0.158,0.577],[0.1637,0.5731],[0.1794,0.5536],[0.1854,0.5395],[0.193,0.5171],[0.1875,0.5119],[0.1752,0.5103],[0.1761,0.5033],[0.1708,0.5031],[0.1695,0.5009],[0.1744,0.4967],[0.1716,0.4905],[0.1718,0.4844],[0.1585,0.4786],[0.1582,0.4674],[0.1684,0.471],[0.1705,0.4649],[0.1751,0.4663],[0.1784,0.4499],[0.1848,0.4493],[0.1887,0.4516],[0.1931,0.4392],[0.1866,0.4364],[0.1875,0.4317],[0.1936,0.4342],[0.1969,0.432],[0.1991,0.4281],[0.1985,0.4183],[0.1922,0.4176],[0.1851,0.4099],[0.1895,0.4065],[0.1914,0.3928],[0.1889,0.3897],[0.1868,0.3892],[0.1859,0.3952],[0.1806,0.4011],[0.1769,0.4005],[0.177,0.4044],[0.1728,0.4003],[0.1712,0.4027],[0.1603,0.392],[0.1531,0.3912],[0.1493,0.3978],[0.1468,0.3969],[0.1466,0.3912],[0.1356,0.3915],[0.1423,0.387],[0.1388,0.3772],[0.1396,0.3735],[0.1418,0.3734],[0.1448,0.3782],[0.1472,0.3725],[0.1457,0.3706],[0.1425,0.3732],[0.1406,0.3669],[0.1344,0.3675],[0.132,0.365],[0.1424,0.3578],[0.1467,0.3592],[0.1473,0.3544],[0.1514,0.3516],[0.152,0.3471],[0.1551,0.347],[0.1537,0.3378],[0.1484,0.3373],[0.1507,0.3294],[0.1559,0.3232],[0.1553,0.3096],[0.1512,0.3074],[0.1511,0.304],[0.1477,0.3043],[0.144,0.3006],[0.1374,0.3102],[0.1419,0.3149],[0.1437,0.3232],[0.1414,0.3235],[0.1371,0.3301],[0.1383,0.335],[0.1292,0.3362],[0.1291,0.3312],[0.1204,0.3251],[0.1182,0.3166],[0.1233,0.3005],[0.1298,0.2979],[0.1255,0.2913],[0.1238,0.2932],[0.1193,0.2921],[0.1164,0.2818],[0.1129,0.2791],[0.1132,0.2745],[0.115,0.276],[0.1164,0.2728],[0.1117,0.2622],[0.1096,0.262],[0.11,0.2582],[0.1038,0.2597],[0.1031,0.2556],[0.1009,0.2562],[0.0974,0.2496],[0.0903,0.2502],[0.09,0.2478],[0.0863,0.2468],[0.0818,0.2489],[0.0759,0.2427],[0.0723,0.245],[0.0727,0.249],[0.0673,0.2557],[0.0661,0.2627],[0.0636,0.2583],[0.0587,0.2608],[0.0574,0.2578],[0.0606,0.2566],[0.0579,0.2543],[0.0575,0.2501],[0.0463,0.2551],[0.0455,0.2419],[0.0433,0.2373],[0.035,0.2347],[0.0306,0.2356],[0.0301,0.2377],[0.0292,0.2347],[0.0254,0.2392],[0.0183,0.233],[0.0205,0.2276],[0.0197,0.2165],[0.0164,0.2188],[0.0158,0.2163],[0.0249,0.2147],[0.0296,0.2098],[0.0313,0.2015],[0.0231,0.1898],[0.0156,0.1909],[0.0154,0.1877],[0.0127,0.1871],[0.0137,0.1816],[0.0107,0.1789],[0.0124,0.1732],[0.015,0.1725],[0.0154,0.164],[0.0116,0.1641],[0.0084,0.1604],[0.0071,0.1516],[0.0097,0.1449],[0.0269,0.1393],[0.0179,0.1317],[0.0066,0.1315],[0.0042,0.1168],[0.0087,0.1148],[0.0038,0.1049],[0.0142,0.1022],[0.0219,0.1112],[0.0258,0.1093],[0.0303,0.1114],[0.0334,0.1084],[0.0294,0.0966],[0.0314,0.0913],[0.0242,0.0867],[0.0166,0.0763],[0.022,0.0718],[0.022,0.0632],[0.018,0.0574],[0.02,0.0479],[0.0237,0.0484],[0.0269,0.0437],[0.0293,0.0443],[0.0289,0.0412],[0.0315,0.0389],[0.0266,0.0334],[0.0282,0.0298],[0.0624,0.0207],[0.0626,0.0181],[0.0698,0.0197],[0.0855,0.0141],[0.0935,0.015],[0.0961,0.0136],[0.0947,0.0095],[0.1298,0.0136],[0.152,0.0109],[0.1549,0.0125],[0.1738,0.008],[0.2093,0.0135],[0.2098,0.0106],[0.215,0.0093],[0.2153,0.006],[0.2202,0.0044],[0.2253,0.011],[0.2354,0.0158],[0.2318,0.0221],[0.2515,0.0238],[0.2573,0.0299],[0.2607,0.029],[0.2637,0.0321],[0.2728,0.0304],[0.2741,0.0341],[0.2805,0.0287],[0.2835,0.0346],[0.2883,0.0369],[0.2935,0.0355],[0.3025,0.0399],[0.3076,0.0387],[0.3102,0.0407],[0.3126,0.0347],[0.3191,0.0461],[0.3241,0.0465],[0.3289,0.0522],[0.3346,0.0527],[0.3368,0.0499],[0.3394,0.0535],[0.3466,0.0507],[0.3455,0.0571],[0.3477,0.0604],[0.3437,0.0643],[0.3478,0.0653],[0.3525,0.0653],[0.3525,0.0631],[0.3552,0.0626],[0.3596,0.0643],[0.3613,0.0613],[0.3661,0.0641],[0.3671,0.058],[0.3725,0.0546],[0.3832,0.0571],[0.4027,0.0531],[0.4064,0.0443],[0.4148,0.045],[0.4118,0.0407],[0.4154,0.0353],[0.4333,0.0342],[0.4362,0.0316],[0.4395,0.0334],[0.4396,0.0375],[0.4324,0.0392],[0.4298,0.0455],[0.4321,0.046],[0.4294,0.0522],[0.4311,0.0594],[0.432,0.0611],[0.4367,0.0563],[0.4374,0.0606],[0.4394,0.0572],[0.4433,0.0587],[0.4442,0.0711],[0.4535,0.0756],[0.4623,0.0717],[0.4629,0.0687],[0.4668,0.0685],[0.4676,0.0721],[0.4707,0.071],[0.4701,0.0656],[0.4727,0.0636],[0.4807,0.0659],[0.4878,0.0641],[0.4894,0.0576],[0.4922,0.057],[0.4936,0.0535],[0.4951,0.0545],[0.4933,0.0491],[0.4954,0.0459],[0.4965,0.0484],[0.5022,0.048],[0.5034,0.0522],[0.5138,0.054],[0.513,0.0557],[0.5136,0.0559],[0.5154,0.0544],[0.5159,0.0595],[0.523,0.0622],[0.5198,0.0588],[0.5245,0.0469],[0.5213,0.0385],[0.5281,0.0323],[0.5272,0.0362],[0.5301,0.0396],[0.5402,0.0439],[0.5489,0.0405],[0.5604,0.04],[0.5589,0.0372],[0.5675,0.0377],[0.5736,0.0324],[0.5915,0.0369],[0.6044,0.033],[0.6073,0.0367],[0.6098,0.0334],[0.6163,0.0341],[0.6187,0.031],[0.6392,0.0304],[0.6413,0.0329],[0.6617,0.0344],[0.6705,0.0383],[0.6851,0.0268],[0.6936,0.0269],[0.6994,0.0325],[0.7006,0.029],[0.7075,0.03],[0.7085,0.0268],[0.7171,0.0268],[0.7179,0.0286],[0.722,0.0264],[0.7489,0.0365],[0.7594,0.0455],[0.7668,0.0483],[0.7667,0.0514],[0.7711,0.0528],[0.77,0.0551],[0.7676,0.0539],[0.7676,0.0622],[0.7741,0.0648],[0.7685,0.0655],[0.7758,0.0684],[0.778,0.066],[0.781,0.0701],[0.7875,0.068],[0.7831,0.0703],[0.7835,0.0727],[0.7869,0.0723],[0.7835,0.0754],[0.7907,0.0739],[0.7944,0.0777],[0.7958,0.0758],[0.7943,0.0785],[0.7989,0.0824],[0.8016,0.07],[0.8037,0.0686],[0.8056,0.0763],[0.8173,0.0802],[0.8214,0.0842],[0.8093,0.0809],[0.8066,0.0905],[0.8107,0.0918],[0.8134,0.09],[0.8228,0.0938],[0.8265,0.1022],[0.8287,0.0995],[0.8439,0.109],[0.8788,0.1223],[0.8811,0.1199],[0.8842,0.1216],[0.8862,0.115],[0.894,0.1148],[0.9029,0.1188],[0.9031,0.129],[0.8962,0.1365],[0.8989,0.1343],[0.8969,0.1374],[0.8983,0.1389],[0.9079,0.1398],[0.9088,0.1377],[0.9106,0.1404],[0.9119,0.1379],[0.9153,0.1408],[0.9161,0.1451],[0.9169,0.1437],[0.9194,0.143],[0.9247,0.1471],[0.9251,0.144],[0.9308,0.1461],[0.9367,0.1525],[0.9435,0.1551],[0.9513,0.1544],[0.9505,0.17],[0.9443,0.186],[0.9492,0.1875],[0.9474,0.2043],[0.9501,0.2064],[0.9654,0.2058],[0.9715,0.2019],[0.9781,0.2077],[0.977,0.2128],[0.9699,0.2148],[0.9665,0.2184],[0.9665,0.2276],[0.9833,0.2249],[0.9904,0.2208],[0.9882,0.2358],[0.9904,0.2421],[0.9949,0.246],[0.9938,0.2538],[0.9962,0.2571],[0.9926,0.2656],[0.9931,0.2765],[0.9905,0.2818],[0.9855,0.2807],[0.9831,0.2843],[0.9737,0.2794],[0.9635,0.2803],[0.9579,0.2931],[0.9506,0.2955],[0.9394,0.2906],[0.9349,0.299],[0.9259,0.296],[0.9193,0.279],[0.9115,0.2805],[0.9016,0.2637],[0.8998,0.2648],[0.8998,0.2738],[0.8966,0.2758],[0.8894,0.2665],[0.8883,0.2615],[0.8816,0.262],[0.8761,0.2568],[0.8758,0.2498],[0.872,0.2456],[0.864,0.248],[0.8608,0.2532],[0.8532,0.254],[0.8383,0.2504],[0.8289,0.2563],[0.8313,0.2643],[0.8386,0.2696],[0.8373,0.284],[0.8323,0.2834],[0.8301,0.2889],[0.8332,0.2919],[0.8342,0.3045],[0.8427,0.3074],[0.8398,0.3096],[0.839,0.3144],[0.8415,0.3125],[0.8542,0.3163],[0.8562,0.326],[0.8541,0.3382],[0.8578,0.3405],[0.8591,0.3459],[0.8638,0.3479],[0.8641,0.3509],[0.8614,0.3588],[0.8595,0.3582],[0.8585,0.3656],[0.864,0.3697],[0.8577,0.3821],[0.8684,0.3895],[0.8504,0.4233],[0.8452,0.4289],[0.8443,0.4351],[0.8418,0.4363],[0.8435,0.44],[0.837,0.455],[0.8388,0.4596],[0.8348,0.4861],[0.8294,0.501],[0.8264,0.5545],[0.8216,0.5654],[0.8193,0.5662],[0.8146,0.5763],[0.8075,0.5732],[0.7973,0.5606],[0.7913,0.5602],[0.7873,0.5535],[0.7824,0.5569],[0.7811,0.5554],[0.7803,0.5603],[0.778,0.5605],[0.7797,0.5614],[0.7783,0.5645],[0.78,0.5668],[0.777,0.5693],[0.7806,0.5732],[0.7762,0.5771],[0.775,0.5828],[0.7792,0.5999],[0.7773,0.6014],[0.7798,0.6034],[0.7781,0.6065],[0.7812,0.6086],[0.7797,0.6114],[0.7817,0.6122],[0.7806,0.6166],[0.7837,0.6235],[0.7825,0.6273],[0.7855,0.6316],[0.7846,0.6368],[0.7866,0.6371],[0.7836,0.6442],[0.7768,0.6388],[0.7729,0.6424],[0.766,0.6392],[0.7635,0.6477],[0.7648,0.6538],[0.7626,0.6539],[0.7545,0.6672],[0.7575,0.6716],[0.7564,0.6735],[0.749,0.6754],[0.7437,0.6729],[0.7425,0.6785],[0.7363,0.6818],[0.733,0.6786],[0.7102,0.6786],[0.7095,0.6769],[0.7068,0.679],[0.7016,0.6747],[0.6959,0.6751],[0.6916,0.6695],[0.6835,0.6736],[0.6767,0.6636],[0.6756,0.6681],[0.6737,0.6665],[0.6722,0.6664],[0.6738,0.6685],[0.6697,0.6771],[0.66,0.6709],[0.6579,0.6754],[0.6611,0.6749],[0.6597,0.679],[0.6622,0.6821],[0.6644,0.6803],[0.6649,0.6853],[0.6689,0.6899],[0.6648,0.6927],[0.6766,0.7094],[0.6759,0.7212],[0.6693,0.721],[0.6662,0.716],[0.664,0.7168],[0.6601,0.7042],[0.6569,0.7012],[0.6589,0.6985],[0.656,0.6983],[0.6511,0.6932],[0.6426,0.6993],[0.6413,0.7044],[0.6355,0.7054],[0.6315,0.7093],[0.6276,0.7084],[0.6405,0.7643],[0.6212,0.8444],[0.6237,0.8457],[0.6212,0.8477],[0.6232,0.8561],[0.6212,0.8561],[0.6204,0.862],[0.6177,0.8631],[0.6175,0.8681],[0.6112,0.8675],[0.6077,0.8698],[0.604,0.868],[0.5981,0.8547],[0.5995,0.8527],[0.5972,0.8482],[0.5989,0.8429],[0.5974,0.8391],[0.5924,0.8374],[0.5893,0.8324],[0.5874,0.8341],[0.581,0.8307],[0.5772,0.8173],[0.5818,0.8155],[0.5819,0.8117],[0.5837,0.8116],[0.5823,0.8082],[0.5857,0.808],[0.5797,0.8045],[0.582,0.8014],[0.578,0.8022],[0.5798,0.7984],[0.5742,0.7978],[0.5747,0.8033],[0.5705,0.8037],[0.5691,0.8078],[0.5637,0.8109],[0.5585,0.8086]]];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const story=$('#story'), stage=$('#stage'), cv=$('#gl'), tags=$('#tags'), tip=$('#tip'), split=$('#split'), chaps=$$('.chap');
const flat=()=>{story.classList.add('flat');for(const a of $$('a[href="#explore"]'))a.hidden=true};
let R;
try{ if(!window.THREE) throw 0; R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'}); if(!R.capabilities.isWebGL2) throw 0; }
catch(e){ flat(); return; }
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const small=()=>innerWidth<=820;
const W=700,H=605,SX=10,SZ=SX*H/W, KM=159.38, BASE=-.42;
const HUE={Urban:'#e0307a','Peri-urban':'#f2b705',Rural:'#19b9d2'};
const NAMES=['Water','Trees','Grass','Flooded vegetation','Crops','Shrub','Built area','Bare ground'];
R.setClearColor(0,0);
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,1,.1,80);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);

/* loading */
let done=0; const total=5, step=()=>{ $('#load').style.width=(++done/total*100)+'%' };
const bitmap=async n=>{ const r=await fetch('assets/'+n+'.webp'); if(!r.ok) throw Error(n); return createImageBitmap(await r.blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'}) };
const pixels=async n=>{ const b=await bitmap(n),c=document.createElement('canvas'); c.width=b.width;c.height=b.height; const x=c.getContext('2d',{willReadFrequently:true}); x.drawImage(b,0,0); step(); return x.getImageData(0,0,b.width,b.height).data };
const tex={};
const layer=n=>tex[n]||(tex[n]=bitmap('tex-'+n).then(b=>{ const t=new THREE.Texture(b); t.flipY=false; t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy()); t.generateMipmaps=true; t.minFilter=THREE.LinearMipmapLinearFilter; t.needsUpdate=true; R.initTexture(t); return t }));

const N=W*H, elev=new Float32Array(N), temp=new Float32Array(N), can=new Float32Array(N), cls=new Uint8Array(N), mask=new Uint8Array(N), F=new Float32Array(N*4);
const blur=(src,r)=>{ const a=new Float32Array(N),b=new Float32Array(N),k=2*r+1; for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let i=-r;i<=r;i++)s+=src[y*W+clamp(x+i,0,W-1)];a[y*W+x]=s/k} for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let i=-r;i<=r;i++)s+=a[clamp(y+i,0,H-1)*W+x];b[y*W+x]=s/k} return b };

const U={uD:{value:null},uM:{value:null},uA:{value:null},uB:{value:null},uC:{value:null},uO:{value:null},uP:{value:1},uH:{value:new THREE.Vector3(1,0,0)},uRise:{value:still?1:0},uOver:{value:0},uSplit:{value:1e6},uCur:{value:new THREE.Vector2(-9,-9)},uCam:{value:cam.position},uWater:{value:1}};
const HG=`uniform sampler2D uD;uniform vec3 uH;uniform float uRise;const vec2 G=vec2(${W}.,${H}.);
float hgt(vec2 u){vec4 d=texture2D(uD,(floor(clamp(u,0.,.9999)*G)+.5)/G);float r=distance((u-vec2(.55,.45))*vec2(1.,.864),vec2(0.));return dot(d.xyz,uH)*smoothstep(0.,1.,uRise*2.2-r*1.5);}`;
const land=new THREE.ShaderMaterial({uniforms:U,vertexShader:HG+`
varying vec2 vU;varying vec3 vN,vW;
void main(){vU=uv;float h=hgt(uv);vec2 e=1.4/G;
float dx=hgt(uv+vec2(e.x,0.))-hgt(uv-vec2(e.x,0.)),dz=hgt(uv+vec2(0.,e.y))-hgt(uv-vec2(0.,e.y));
vN=normalize(vec3(-dx,2.8*${(SX/W).toFixed(6)},-dz));vec3 p=vec3(position.x,h,position.z);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:`precision highp float;
uniform sampler2D uD,uM,uA,uB,uC,uO;uniform float uP,uOver,uSplit,uWater;uniform vec2 uCur;uniform vec3 uCam;varying vec2 vU;varying vec3 vN,vW;
void main(){if(texture2D(uM,vU).r<.5)discard;
float f=vU.x*.82+vU.y*.18,front=uP*1.12-.06,k=smoothstep(front+.02,front-.02,f);
vec3 c=mix(texture2D(uA,vU).rgb,texture2D(uB,vU).rgb,k);
c+=vec3(1.,.75,.4)*exp(-pow((f-front)*90.,2.))*.6*step(uP,.999);
if(gl_FragCoord.x>uSplit)c=texture2D(uC,vU).rgb;
vec3 n=normalize(vN),L=normalize(vec3(-.62,.62,-.48)),V=normalize(uCam-vW);
float d=max(dot(n,L),0.),s=.5+.5*n.y;
vec3 col=c*(vec3(1.,.95,.86)*d*1.05+vec3(.62,.72,.8)*s*.42);
float w=texture2D(uD,vU).a*uWater;col+=w*vec3(.75,.85,.9)*pow(max(dot(normalize(L+V),n),0.),42.)*.5;
vec4 o=texture2D(uO,vU);col=mix(col,o.rgb/max(o.a,.001)*(.55+.55*d),o.a*uOver);
float r=distance(vU*vec2(1.,${(H/W).toFixed(4)}),uCur*vec2(1.,${(H/W).toFixed(4)}));col=mix(col,vec3(1.),smoothstep(.0016,.0006,abs(r-.008)));
gl_FragColor=vec4(col,1.);}`});
const side=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:HG+`
attribute float top;varying float vT;varying vec3 vN;void main(){vT=top;vN=normal;vec3 p=position;p.y=mix(${BASE.toFixed(2)},hgt(uv),top);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:`varying float vT;varying vec3 vN;void main(){float d=.45+.55*abs(dot(normalize(vN),normalize(vec3(-.5,0.,.86))));vec3 c=mix(vec3(.16,.13,.1),vec3(.5,.41,.31),pow(vT,1.5));float b=smoothstep(.02,.0,abs(fract(vT*5.)-.5)-.44);gl_FragColor=vec4(c*d*(1.-.12*b),1.);}`});

const build=()=>{
  const st=(small()||(navigator.hardwareConcurrency||4)<=4)?2:1, nx=Math.floor((W-1)/st)+1, nz=Math.floor((H-1)/st)+1;
  const P=new Float32Array(nx*nz*3),T=new Float32Array(nx*nz*2),I=[];
  for(let j=0,q=0;j<nz;j++)for(let i=0;i<nx;i++,q++){const u=(i*st+.5)/W,v=(j*st+.5)/H;P[q*3]=(u-.5)*SX;P[q*3+2]=(v-.5)*SZ;T[q*2]=u;T[q*2+1]=v}
  const m=(i,j)=>mask[Math.min(j*st,H-1)*W+Math.min(i*st,W-1)]>20;
  for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){if(!(m(i,j)||m(i+1,j)||m(i,j+1)||m(i+1,j+1)))continue;const a=j*nx+i;I.push(a,a+nx,a+1,a+1,a+nx,a+nx+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('uv',new THREE.BufferAttribute(T,2));g.setIndex(new THREE.BufferAttribute(new Uint32Array(I),1));
  const a=new THREE.Mesh(g,land);a.frustumCulled=false;scene.add(a);
  const p=[],t=[],k=[],n=[],x=[];
  for(const r of RING)for(let i=0;i<r.length-1;i++){const A=r[i],B=r[i+1],ax=(A[0]-.5)*SX,az=(A[1]-.5)*SZ,bx=(B[0]-.5)*SX,bz=(B[1]-.5)*SZ,l=Math.hypot(bx-ax,bz-az)||1,q=p.length/3;
    p.push(ax,0,az,bx,0,bz,ax,0,az,bx,0,bz);t.push(...A,...B,...A,...B);k.push(1,1,0,0);for(let z=0;z<4;z++)n.push((bz-az)/l,0,-(bx-ax)/l);x.push(q,q+2,q+1,q+1,q+2,q+3)}
  const s=new THREE.BufferGeometry();s.setAttribute('position',new THREE.Float32BufferAttribute(p,3));s.setAttribute('uv',new THREE.Float32BufferAttribute(t,2));s.setAttribute('top',new THREE.Float32BufferAttribute(k,1));s.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));s.setIndex(x);
  const b=new THREE.Mesh(s,side);b.frustumCulled=false;scene.add(b);
};

/* study areas painted onto the land */
const oc=document.createElement('canvas');oc.width=2048;oc.height=Math.round(2048*H/W);const ox=oc.getContext('2d');
const shapes=AREAS.map(a=>new Path2D(a.d)), ot=new THREE.CanvasTexture(oc);ot.flipY=false;ot.premultiplyAlpha=true;ot.anisotropy=4;
const paint=sel=>{const k=2048/1400;ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,oc.width,oc.height);ox.setTransform(k,0,0,oc.height/1210,0,0);ox.lineJoin='round';
  AREAS.forEach((a,i)=>{const off=sel>=0&&sel!==i;ox.globalAlpha=off?.35:1;ox.strokeStyle='#fff';ox.lineWidth=6;ox.stroke(shapes[i]);ox.globalAlpha=off?.3:.82;ox.fillStyle=HUE[a.c];ox.fill(shapes[i]);});ot.needsUpdate=true};
const UPS=[.55,.62,.6,.55,.55,.6,.98,.98,.55,.3,.6,.6], LEAN={6:-100,7:0,8:-100,9:0};
const pos=AREAS.map((a,i)=>{const n=a.d.match(/-?[\d.]+/g).map(Number);let l=1e9,r=-1e9,t=1e9,b=-1e9;for(let q=0;q<n.length;q+=2){l=Math.min(l,n[q]);r=Math.max(r,n[q]);t=Math.min(t,n[q+1]);b=Math.max(b,n[q+1])}
  const s=document.createElement('span');s.textContent=a.n;s.style.borderColor=HUE[a.c];tags.append(s);const o=document.createElement('option');o.value=i;o.textContent=`${a.n} (${a.c.toLowerCase()})`;$('#fly').append(o);return{u:(l+r)/2/1400,v:(t+b)/2/1210,up:UPS[i],lean:LEAN[i]??-50,el:s}});
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos.length*6),3));
const poles=new THREE.LineSegments(pg,new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthTest:false}));poles.frustumCulled=false;scene.add(poles);

/* height on the CPU, for labels and for reading values */
const hAt=(u,v)=>{const x=clamp(Math.floor(u*W),0,W-1),y=clamp(Math.floor(v*H),0,H-1),q=(y*W+x)*4;return F[q]*U.uH.value.x+F[q+1]*U.uH.value.y+F[q+2]*U.uH.value.z};
const ray=new THREE.Raycaster(), nd=new THREE.Vector2();
const pickAt=(cx,cy)=>{const b=cv.getBoundingClientRect();nd.set((cx-b.left)/b.width*2-1,1-(cy-b.top)/b.height*2);ray.setFromCamera(nd,cam);const o=ray.ray.origin,d=ray.ray.direction;if(d.y>-.01)return null;
  let t=(2.2-o.y)/d.y;const end=(BASE-o.y)/d.y,ds=(end-t)/260;for(;t<end;t+=ds){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t,u=x/SX+.5,v=z/SZ+.5;if(u<0||v<0||u>=1||v>=1)continue;const i=Math.floor(v*H)*W+Math.floor(u*W);if(mask[i]>127&&y<=hAt(u,v))return{u,v,i}}return null};

/* chapters: camera, layer and height for each */
const V=[ // az, polar, dist, target x, target z, layer, height, areas
  {a:-.42,p:.98,d:15.2,x:0,z:.1,l:'satellite',h:0,o:0},
  {a:.28,p:.74,d:15.2,x:0,z:.1,l:'landcover',h:0,o:0},
  {a:-.55,p:1.02,d:14.6,x:0,z:.1,l:'temperature',h:1,o:0},
  {a:.5,p:.98,d:14,x:.4,z:.4,l:'canopy',h:2,o:0},
  {a:.05,p:.62,d:14.6,x:0,z:0,l:'satellite',h:0,o:1},
  {a:-.5,p:.94,d:6.4,x:1,z:-1.9,l:'temperature',h:0,o:1},
  {a:-.25,p:.86,d:15.2,x:0,z:.1,l:'satellite',h:0,o:.0}];
const X={l:'satellite',h:0,ex:1,cmp:false,c:'temperature',sel:-1,split:.62};
const me={a:0,p:0,z:1}, now={...V[0]}, wh=new THREE.Vector3(1,0,0);
let act=0,cur='satellite',want='satellite',busy=false,ready=false,dirty=true,shift=0,shiftY=0;
const sweep=async n=>{if(n===want)return;want=n;if(busy)return;busy=true;
  while(cur!==want){const g=want;const t=await layer(g).catch(()=>null);if(!t){want=cur;break}U.uA.value=U.uB.value;U.uB.value=t;U.uP.value=still?1:0;cur=g;dirty=true;await new Promise(r=>{const w=()=>U.uP.value>=.7||want!==cur?r():setTimeout(w,40);w()});if(want!==cur)U.uP.value=1}
  busy=false};
const view=()=>act===6;
const KEYS={satellite:'',temperature:'<i style="background:linear-gradient(90deg,#2b4c7e,#6f9bb8,#e9e2c8,#e39a4f,#b23a2a,#6d1420)"></i><div><span>28 °C</span><span>38 °C</span></div>',canopy:'<i style="background:linear-gradient(90deg,#ece7d3,#cfd9a8,#7fae6a,#2f7a46,#0f4a2c)"></i><div><span>No trees</span><span>Full canopy</span></div>',landcover:'<p>'+[['#3E86C4','Water'],['#B4A9DA','Flooded'],['#E6B866','Crops'],['#3F8C52','Trees'],['#A94B3C','Built'],['#D9D4B4','Grass']].map(([c,n])=>`<span><b style="background:${c}"></b>${n}</span>`).join('')+'</p>'};
const apply=()=>{$('#lkey').innerHTML=KEYS[X.l]+(X.cmp&&X.c!==X.l?KEYS[X.c]:'');hide();U.uCur.value.set(-9,-9);const s=view()?{l:X.l,h:X.h}:V[act];sweep(s.l);wh.set(0,0,0).setComponent(s.h,view()?X.ex:1);const c=view()&&X.cmp;story.classList.toggle('comparing',c);if(c)layer(X.c).then(t=>{U.uC.value=t;dirty=true});dirty=true};

const tgt={};
const aim=()=>{ // where the scroll position wants the camera
  const mid=innerHeight/2;let c=chaps.map(e=>{const b=e.getBoundingClientRect();return b.top+b.height/2-mid}),i=c.findIndex(y=>y>0);if(i<0)i=c.length-1;const j=Math.max(0,i-1),f=i===0?0:clamp(-c[j]/(c[i]-c[j]||1),0,1),k=c[c.length-1]<=0?1:ease(clamp((f-.2)/.6,0,1));
  for(const q of 'apdxz')tgt[q]=lerp(V[j][q],V[i][q],k);
  const n=i===0?0:(k<.5?j:i);if(n!==act){if(act===6)hide();act=n;stage.dataset.act=n;me.a=me.p=0;me.z=1;U.uCur.value.set(-9,-9);apply();mark()}
  if(view()&&X.sel>=0){const s=pos[X.sel];tgt.x=(s.u-.5)*SX;tgt.z=(s.v-.5)*SZ;tgt.d=3.6;tgt.p=.9}
  const nar=innerWidth/innerHeight<1.1;tgt.s=small()?0:(view()?.16:.205);tgt.y=small()?(act===0?.2:.24):0;tgt.d*=clamp((small()?1.25:1.78)/(innerWidth/innerHeight),1,nar?2.6:1.5)*(small()?.86:1);
};
const mark=()=>{const all=act===4,sel=view()?X.sel:-1;pos.forEach((s,i)=>s.el.classList.toggle('on',(all&&!small())||(act===5&&[6,7,8,9].includes(i)&&!small())||sel===i));dirty=true};
const hide=()=>{tip.classList.remove('on')};

const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,quality));R.setSize(w,h,false);cam.aspect=w/h;split.style.left=X.split*100+'%';dirty=true};
let quality=small()?1.5:1.75,slow=0,last=0,seen=true,t0=0;
const damp=(a,b,l,dt)=>Math.abs(a-b)<1e-4?b:lerp(b,a,Math.exp(-l*dt));
const v3=new THREE.Vector3();
const loop=t=>{requestAnimationFrame(loop);frame(t)};
const frame=t=>{if(!seen||document.hidden||!ready){last=t;return}
  const raw=(t-last)/1000,dt=Math.min(raw,.05);last=t;aim();if(!t0)t0=t;
  const before=[now.a,now.p,now.d,now.x,now.z,shift,shiftY,U.uOver.value,U.uP.value,U.uRise.value,U.uH.value.x,U.uH.value.y,U.uH.value.z].join();
  const L=still?60:3.6,drift=(still||small()&&act)?0:act===0?Math.sin((t-t0)/5200)*.22:0;
  now.a=damp(now.a,tgt.a+me.a+drift,L*1.3,dt);now.p=damp(now.p,clamp(tgt.p+me.p,.12,1.36),L*1.3,dt);now.d=damp(now.d,tgt.d*me.z,L,dt);now.x=damp(now.x,tgt.x,L,dt);now.z=damp(now.z,tgt.z,L,dt);
  shift=damp(shift,tgt.s,L,dt);shiftY=damp(shiftY,tgt.y,L,dt);
  const ov=view()?(X.sel>=0?1:0):V[act].o;U.uOver.value=damp(U.uOver.value,ov,L,dt);
  for(const q of 'xyz')U.uH.value[q]=damp(U.uH.value[q],wh[q],L*.8,dt);
  U.uP.value=Math.min(1,U.uP.value+dt/1.25);U.uRise.value=Math.min(1,U.uRise.value+dt/2.4);
  U.uWater.value=cur==='satellite'||cur==='landcover'?1:0;
  const w=stage.clientWidth,h=stage.clientHeight;U.uSplit.value=view()&&X.cmp?X.split*w*R.getPixelRatio():1e6;
  if(!dirty&&before===[now.a,now.p,now.d,now.x,now.z,shift,shiftY,U.uOver.value,U.uP.value,U.uRise.value,U.uH.value.x,U.uH.value.y,U.uH.value.z].join())return;
  dirty=false;
  cam.setViewOffset(w,h,-shift*w,shiftY*h,w,h);
  cam.position.set(now.x+now.d*Math.sin(now.p)*Math.sin(now.a),now.d*Math.cos(now.p),now.z+now.d*Math.sin(now.p)*Math.cos(now.a));cam.lookAt(now.x,0,now.z);cam.updateMatrixWorld();
  const on=pos.some(s=>s.el.classList.contains('on'));poles.material.opacity=on?.9:0;
  const P=pg.attributes.position.array,zoom=clamp(now.d/14,.25,1);
  pos.forEach((s,i)=>{const x=(s.u-.5)*SX,z=(s.v-.5)*SZ,y=hAt(s.u,s.v),show=s.el.classList.contains('on'),e=show?y+s.up*zoom:y;P.set([x,y,z,x,e,z],i*6);if(show){v3.set(x,e,z).project(cam);s.el.style.transform=`translate(${((v3.x+1)/2*w).toFixed(1)}px,${((1-v3.y)/2*h).toFixed(1)}px) translate(${s.lean}%,-100%)`}});
  pg.attributes.position.needsUpdate=true;R.render(scene,cam);
  if(raw<.2&&raw>.034){if(++slow>45&&quality>1){quality=Math.max(1,quality-.35);slow=0;size()}}else if(slow>0)slow--;
};

/* pointer, touch and keys */
let drag=null,hov=0;
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a:me.a,p:me.p,m:0,t:e.pointerType};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));me.a=drag.a-dx*.0055;if(drag.t==='mouse')me.p=clamp(drag.p-dy*.004,.12-tgt.p,1.36-tgt.p);hide();U.uCur.value.set(-9,-9);dirty=true}else if(e.pointerType==='mouse'&&!hov)hov=requestAnimationFrame(()=>{hov=0;read(e.clientX,e.clientY)})});
const end=e=>{if(drag&&drag.m<6)read(e.clientX,e.clientY);drag=null};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',()=>drag=null);cv.addEventListener('pointerleave',()=>{if(!drag){hide();U.uCur.value.set(-9,-9);dirty=true}});
const read=(x,y)=>{if(!ready)return;const r=pickAt(x,y);if(!r){hide();U.uCur.value.set(-9,-9);dirty=true;return}
  U.uCur.value.set(r.u,r.v);dirty=true;const i=r.i;tip.replaceChildren();const b=document.createElement('b');b.textContent='Mapped as '+(NAMES[cls[i]]||'land').toLowerCase();tip.append(b);
  for(const[k,v]of[['Surface',temp[i].toFixed(1)+' °C'],['Tree canopy',Math.round(can[i])+'%'],['Elevation',Math.max(0,Math.round(elev[i]))+' m']]){const d=document.createElement('div'),s=document.createElement('span'),q=document.createElement('span');s.textContent=k;q.textContent=v;d.append(s,q);tip.append(d)}
  const q=stage.getBoundingClientRect(),w=q.width,X0=x-q.left,Y0=y-q.top;tip.style.transform=`translate(${X0+214>w?X0-206:X0+16}px,${clamp(Y0+16,70,q.height-120)}px)`;tip.classList.add('on')};
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[e.key];if(k){me.a+=k[0];me.p=clamp(me.p+k[1],.12-tgt.p,1.36-tgt.p);dirty=true;e.preventDefault()}else if(e.key==='+'||e.key==='=')zoom(.8);else if(e.key==='-')zoom(1.25)});
const zoom=f=>{me.z=clamp(me.z*f,.22,1.6);dirty=true};

/* explorer panel */
$('#panel').addEventListener('submit',e=>e.preventDefault());
for(const r of $$('[name=lay]'))r.addEventListener('change',()=>{X.l=r.value;apply()});
for(const r of $$('[name=hgt]'))r.addEventListener('change',()=>{X.h=+r.value;apply()});
$('#exag').addEventListener('input',e=>{X.ex=+e.target.value;apply()});
$('#cmp').addEventListener('change',e=>{X.cmp=e.target.checked;$('#cmpBox').hidden=!X.cmp;apply()});
$('#cmpLay').addEventListener('change',e=>{X.c=e.target.value;apply()});
const fly=i=>{hide();U.uCur.value.set(-9,-9);X.sel=i;me.a=me.p=0;me.z=1;paint(i);mark()};
$('#fly').addEventListener('change',e=>fly(e.target.value===''?-1:+e.target.value));
$('#zin').onclick=()=>zoom(.78);$('#zout').onclick=()=>zoom(1.28);
$('#rst').onclick=()=>{$('#panel').reset();Object.assign(X,{l:'satellite',h:0,ex:1,cmp:false,c:'temperature',split:.62});$('#cmpBox').hidden=true;fly(-1);apply();size()};
const move=x=>{X.split=clamp(x,.04,.96);split.style.left=X.split*100+'%';dirty=true};
split.addEventListener('pointerdown',e=>split.setPointerCapture(e.pointerId));
split.addEventListener('pointermove',e=>{if(split.hasPointerCapture(e.pointerId))move((e.clientX-stage.getBoundingClientRect().left)/stage.clientWidth)});
split.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(X.split-.03);if(e.key==='ArrowRight')move(X.split+.03)});

(async()=>{try{
  const [a,b,first]=await Promise.all([pixels('data-terrain'),pixels('data-surface'),layer('satellite').then(t=>(step(),t))]);
  const wat=new Float32Array(N),M=new Uint8Array(N);
  for(let i=0,q=0;i<N;i++,q+=4){elev[i]=(a[q]*256+a[q+1])/20;cls[i]=a[q+2];temp[i]=24+b[q]/255*20;can[i]=b[q+1]/2.55;mask[i]=M[i]=b[q+2];wat[i]=cls[i]===0?1:0}
  const ts=blur(blur(temp,4),4),cs=blur(blur(can,2),2),ws=blur(wat,1),es=blur(elev,1);
  for(let i=0,q=0;i<N;i++,q+=4){F[q]=es[i]*.0021;F[q+1]=clamp((ts[i]-28.5)/8,0,1.1)*.95;F[q+2]=cs[i]/100*.55;F[q+3]=ws[i]}
  const D=new THREE.DataTexture(F,W,H,THREE.RGBAFormat,THREE.FloatType);D.minFilter=D.magFilter=THREE.NearestFilter;D.needsUpdate=true;
  const K=new THREE.DataTexture(M,W,H,THREE.RedFormat,THREE.UnsignedByteType);K.minFilter=K.magFilter=THREE.LinearFilter;K.unpackAlignment=1;K.needsUpdate=true;
  U.uD.value=D;U.uM.value=K;U.uO.value=ot;U.uA.value=U.uB.value=U.uC.value=first;paint(-1);step();build();step();
  const sh=new THREE.Texture(await bitmap('shadow'));sh.flipY=false;sh.needsUpdate=true;
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(SX*820/700,SZ*725/605).rotateX(-Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{s:{value:sh}},vertexShader:'varying vec2 u;void main(){u=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D s;varying vec2 u;void main(){gl_FragColor=vec4(0.,0.,0.,texture2D(s,u).r*.62);}'}));pl.position.set(.22,BASE-.02,.2);scene.add(pl);
  aim();Object.assign(now,{a:tgt.a+(still?0:.7),p:tgt.p,d:tgt.d*(still?1:1.12),x:tgt.x,z:tgt.z});shift=tgt.s;shiftY=tgt.y;size();apply();mark();
  ready=true;story.classList.add('ready');requestAnimationFrame(t=>{last=t;loop(t)});
  setTimeout(()=>['landcover','temperature','canopy'].forEach(n=>layer(n).catch(()=>{})),900);
}catch(e){console.error(e);flat()}})();
addEventListener('resize',size);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;dirty=true}).observe(story);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;story.classList.remove('ready');flat()});
})();
