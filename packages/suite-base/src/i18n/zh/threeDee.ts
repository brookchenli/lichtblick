// SPDX-FileCopyrightText: Copyright (C) 2023-2026 Bayerische Motoren Werke Aktiengesellschaft (BMW AG)<lichtblick@bmwgroup.com>
// SPDX-License-Identifier: MPL-2.0

// This Source Code Form is subject to the terms of the Mozilla Public
// License, v2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/

export const threeDee = {
  // Common
  color: "颜色",
  colorMode: "颜色模式",
  frame: "坐标系",
  lineWidth: "线宽",
  position: "位置",
  reset: "重置",
  rotation: "旋转",
  scale: "缩放",
  gradient: "渐变",
  type: "类型",
  topic: "主题",

  // Frame
  age: "时效",
  axisScale: "坐标轴缩放",
  displayFrame: "显示坐标系",
  displayFrameHelp: "用于放置相机的坐标系。相机的位置和朝向将相对于该坐标系原点。",
  editable: "可编辑",
  enablePreloading: "启用预加载",
  enablePreloadingTooltip: "请注意，开启预加载可能会影响性能。",
  maxPreloadMessages: "最大预加载消息数",
  maxPreloadMessagesTooltip: "启用预加载时内存中保留的最大变换消息数量。值越高历史越多，但占用更多内存。",
  clearPreloadBuffer: "清空预加载缓冲区",
  fixed: "固定",
  followMode: "跟随模式",
  followModeHelp: "设置播放时相机是否跟随显示坐标系。",
  frameNotFound: "未找到坐标系 {{frameId}}",
  hideAll: "全部隐藏",
  historySize: "历史长度",
  labels: "标签",
  labelSize: "标签大小",
  lineColor: "线条颜色",
  noCoordinateFramesFound: "未找到坐标系",
  parent: "父级",
  pose: "位姿",
  rotationOffset: "旋转偏移",
  settings: "设置",
  showAll: "全部显示",
  transforms: "变换",
  translation: "平移",
  translationOffset: "平移偏移",

  // Scene
  background: "背景",
  debugPicking: "调试拾取",
  ignoreColladaUpAxis: "忽略 COLLADA <up_axis>",
  ignoreColladaUpAxisHelp: "忽略 COLLADA 文件中的 <up_axis> 标签，使行为与 rviz 一致",
  labelScale: "标签缩放",
  labelScaleHelp: "应用到所有标签的缩放系数",
  meshUpAxis: "网格上方向",
  meshUpAxisHelp: "加载无朝向信息的网格（STL/OBJ）时使用的“上”方向",
  renderStats: "渲染统计",
  scene: "场景",
  takeEffectAfterReboot: "该设置需重启后生效",
  YUp: "Y 轴向上",
  ZUp: "Z 轴向上",

  // Camera
  distance: "距离",
  far: "远裁剪面",
  fovy: "Y 轴视场角",
  near: "近裁剪面",
  perspective: "透视",
  phi: "Phi",
  planarProjectionFactor: "平面投影系数",
  syncCamera: "同步相机",
  syncCameraHelp: "与其他同样启用了该设置的面板同步相机。",
  target: "目标点",
  theta: "Theta",
  view: "视图",

  // Topics
  topics: "主题",

  // Custom layers
  addGrid: "添加网格",
  addURDF: "添加 URDF",
  customLayers: "自定义图层",
  delete: "删除",
  divisions: "分段数",
  grid: "网格",
  size: "尺寸",

  // Image annotations
  imageAnnotations: "图像标注",
  resetView: "重置视图",

  // Images
  cameraInfo: "相机信息",

  // Occupancy Grids
  colorModeCustom: "自定义",
  colorModeRaw: "原始",
  colorModeRvizCostmap: "代价地图",
  colorModeRvizMap: "地图",
  frameLock: "坐标系锁定",
  invalidColor: "无效颜色",
  maxColor: "最大值颜色",
  minColor: "最小值颜色",
  unknownColor: "未知值颜色",

  // Point Extension Utils
  decayTime: "衰减时间",
  decayTimeDefaultZeroSeconds: "0 秒",
  pointShape: "点形状",
  pointShapeCircle: "圆形",
  pointShapeSquare: "方形",
  pointSize: "点大小",

  // Color Mode
  colorBy: "按字段着色",
  colorModeBgraPacked: "BGRA（打包）",
  colorModeBgrPacked: "BGR（打包）",
  colorModeColorMap: "色图",
  colorModeFlat: "纯色",
  colorModeRgbaSeparateFields: "RGBA（独立字段）",
  ColorFieldComputedDistance: "距离（自动）",
  flatColor: "纯色",
  opacity: "透明度",
  valueMax: "最大值",
  valueMin: "最小值",

  // Markers
  selectionVariable: "选择变量",
  selectionVariableHelp: "选择 marker 时，该全局变量会被设置为 marker ID",
  showOutline: "显示轮廓",

  // Poses
  covariance: "协方差",
  covarianceColor: "协方差颜色",
  poseDisplayTypeArrow: "箭头",
  poseDisplayTypeAxis: "坐标轴",
  poseDisplayTypeLine: "线段",

  // Publish
  publish: "发布",
  publishTopicHelp: "用于发布的主题",
  publishTypeHelp: "在场景中点击时要发布的消息类型",
  publishTypePoint: "点 (geometry_msgs/Point)",
  publishTypePose: "位姿 (geometry_msgs/PoseStamped)",
  publishTypePoseEstimate: "位姿估计 (geometry_msgs/PoseWithCovarianceStamped)",
  thetaDeviation: "Theta 偏差",
  thetaDeviationHelp: "发布位姿估计时的 theta 标准差",
  xDeviation: "X 偏差",
  xDeviationHelp: "发布位姿估计时的 X 标准差",
  yDeviation: "Y 偏差",
  yDeviationHelp: "发布位姿估计时的 Y 标准差",

  // HUD Items and empty states
  noImageTopicsAvailable: "没有可用图像主题。",
  imageTopicDNE: "图像主题不存在。",
  calibrationTopicDNE: "标定主题不存在。",
  imageAndCalibrationDNE: "图像主题和标定主题都不存在。",
  waitingForCalibrationAndImages: "等待消息中…",
  waitingForCalibration: "等待标定消息中…",
  waitingForImages: "等待图像消息中…",
  waitingForSyncAnnotations: "等待同步标注中…",
};
