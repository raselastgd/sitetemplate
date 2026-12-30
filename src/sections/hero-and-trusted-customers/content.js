import heroDesktop from './assets/hero-desktop.avif'
import heroMobile from './assets/hero-mobile.avif'
import wp from './assets/wp.svg'
import cognition from './assets/cognition.svg'
import cursor from './assets/cursor.svg'
import ollama from './assets/ollama.svg'
import decagon from './assets/decagon.svg'
import zoom from './assets/zoom.svg'
import datadog from './assets/datadog.svg'
import higgsfield from './assets/higgsfield.svg'
import greptile from './assets/greptile.svg'
import wonderful from './assets/wonderful.svg'
import adaptionLabs from './assets/adaption_labs.svg'
import elevenlabs from './assets/elevenlabs.svg'
import yCombinator from './assets/y-combinator.svg'
import skTelekom from './assets/sk-telekom.svg'
import mozilla from './assets/mozilla.svg'
import nous from './assets/nous.png'
import salesforce from './assets/salesforce.svg'
import deepmind from './assets/deepmind.svg'
import quora from './assets/quora.svg'

export const assets = [
  heroDesktop,
  heroMobile,
  wp,
  cognition,
  cursor,
  ollama,
  decagon,
  zoom,
  datadog,
  higgsfield,
  greptile,
  wonderful,
  adaptionLabs,
  elevenlabs,
  yCombinator,
  skTelekom,
  mozilla,
  nous,
  salesforce,
  deepmind,
  quora,
]
export const menus = [
  [
    {
      title: 'Serverless Inference',
      desc: 'High-performance inference as APIs',
      href: 'https://www.together.ai/serverless-inference',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180035)">\n<path d="M6.657 17.9999C4.085 17.9999 2 15.9929 2 13.5169C2 11.0419 4.085 9.03488 6.657 9.03488C7.05 7.27288 8.451 5.83488 10.332 5.26188C12.212 4.68988 14.288 5.06888 15.776 6.26188C17.264 7.45188 17.938 9.26888 17.546 11.0309H18.536C20.449 11.0309 22 12.5909 22 14.5169C22 16.4439 20.449 18.0039 18.535 18.0039H6.657" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180035">\n<rect width="24" height="24" fill="white"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Batch Inference',
      desc: 'Inference for batch workloads',
      href: 'https://www.together.ai/batch-inference',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180061)">\n<path d="M12 4L4 8L12 12L20 8L12 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M4 12L12 16L20 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M4 16L12 20L20 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180061">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Provisioned Throughput',
      desc: 'Token-based capacity with SLAs',
      href: 'https://www.together.ai/provisioned-throughput',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_12411_37339)">\n<path d="M4.22836 13.1481C4.0776 12.7841 4 12.394 4 12C4 11.606 4.0776 11.2159 4.22836 10.8519C4.37913 10.488 4.6001 10.1573 4.87868 9.87868C5.15726 9.6001 5.48797 9.37913 5.85195 9.22836C6.21593 9.0776 6.60603 9 7 9C7.39397 9 7.78407 9.0776 8.14805 9.22836C8.51203 9.37913 8.84274 9.6001 9.12132 9.87868C9.3999 10.1573 9.62087 10.488 9.77164 10.8519C9.9224 11.2159 10 11.606 10 12C10 12.394 9.9224 12.7841 9.77164 13.1481C9.62087 13.512 9.3999 13.8427 9.12132 14.1213C8.84274 14.3999 8.51203 14.6209 8.14805 14.7716C7.78407 14.9224 7.39397 15 7 15C6.60603 15 6.21593 14.9224 5.85195 14.7716C5.48797 14.6209 5.15726 14.3999 4.87868 14.1213C4.6001 13.8427 4.37913 13.512 4.22836 13.1481Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M7 3V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M7 15V21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M13 7H15.5L17 12L15.5 17H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M17 12H20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_12411_37339">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Dedicated Model Inference',
      desc: 'Inference on custom hardware',
      href: 'https://www.together.ai/dedicated-model-inference',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180037)">\n<path d="M6.657 15.9999C4.085 15.9999 2 13.9929 2 11.5169C2 9.04188 4.085 7.03488 6.657 7.03488C7.05 5.27288 8.451 3.83488 10.332 3.26188C12.212 2.68988 14.288 3.06888 15.776 4.26188C17.264 5.45188 17.938 7.26888 17.546 9.03088H18.536C20.449 9.03088 22 10.5909 22 12.5169C22 14.4439 20.449 16.0039 18.535 16.0039H6.657" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 16V21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M16 16V20C16 20.2652 16.1054 20.5196 16.2929 20.7071C16.4804 20.8946 16.7348 21 17 21H21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M8 16V20C8 20.2652 7.89464 20.5196 7.70711 20.7071C7.51957 20.8946 7.26522 21 7 21H3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180037">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Dedicated Container Inference',
      desc: 'Inference for custom models',
      href: 'https://www.together.ai/dedicated-container-inference',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180038)">\n<path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 12L20 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 12V21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 12L4 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180038">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Together Link',
      desc: 'Run open models in your harness',
      href: 'https://www.together.ai/link',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<path d="M7.73394 17.6668C8.58214 18.515 9.95731 18.515 10.8055 17.6668L17.6672 10.805C18.5154 9.95684 18.5154 8.58168 17.6672 7.73347M14.8655 4.93306C14.0173 4.08485 12.6422 4.08485 11.794 4.93306L4.93317 11.7948C4.08497 12.643 4.08497 14.0181 4.93317 14.8664M1.17432 21.4259L8.46061 14.1386M14.1387 8.46043L21.4259 1.17413" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</svg></div>',
    },
    {
      title: 'Polymorphic Inference',
      href: 'https://www.together.ai/polymorphic-inference',
    },
    {
      title: 'Chat',
      href: 'https://www.together.ai/models?0_category_equal=Chat',
    },
    {
      title: 'Image',
      href: 'https://www.together.ai/models?0_category_equal=Image',
    },
    {
      title: 'Code',
      href: 'https://www.together.ai/models?0_category_equal=Code',
    },
    {
      title: 'Vision',
      href: 'https://www.together.ai/models?0_category_equal=Vision',
    },
    {
      title: 'Video',
      href: 'https://www.together.ai/models?0_category_equal=Video',
    },
    { title: 'Show all', href: 'https://www.together.ai/models' },
  ],
  [
    {
      title: 'GPU Clusters',
      desc: 'Reliable GPU clusters at scale',
      href: 'https://www.together.ai/gpu-clusters',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_7040_158249)">\n<path d="M4 8.00195C4 7.2063 4.31607 6.44324 4.87868 5.88063C5.44129 5.31802 6.20435 5.00195 7 5.00195H17C17.7956 5.00195 18.5587 5.31802 19.1213 5.88063C19.6839 6.44324 20 7.2063 20 8.00195L21 15.9993V16.9993C21 17.795 20.6839 18.558 20.1213 19.1206C19.5587 19.6833 18.7956 19.9993 18 19.9993H6C5.20435 19.9993 4.44129 19.6833 3.87868 19.1206C3.31607 18.558 3 17.795 3 16.9993V15.9993L4 8.00195Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M4 12L20 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M7 16V16.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 17V15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M15 17V15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M18 17V15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_7040_158249">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'AI Factory',
      desc: 'Custom infrastructure at frontier scale',
      href: 'https://www.together.ai/ai-factory',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180039)">\n<path d="M3 17C3 16.4696 3.21071 15.9609 3.58579 15.5858C3.96086 15.2107 4.46957 15 5 15H7C7.53043 15 8.03914 15.2107 8.41421 15.5858C8.78929 15.9609 9 16.4696 9 17V19C9 19.5304 8.78929 20.0391 8.41421 20.4142C8.03914 20.7893 7.53043 21 7 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V17Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M15 17C15 16.4696 15.2107 15.9609 15.5858 15.5858C15.9609 15.2107 16.4696 15 17 15H19C19.5304 15 20.0391 15.2107 20.4142 15.5858C20.7893 15.9609 21 16.4696 21 17V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H17C16.4696 21 15.9609 20.7893 15.5858 20.4142C15.2107 20.0391 15 19.5304 15 19V17Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M9 5C9 4.46957 9.21071 3.96086 9.58579 3.58579C9.96086 3.21071 10.4696 3 11 3H13C13.5304 3 14.0391 3.21071 14.4142 3.58579C14.7893 3.96086 15 4.46957 15 5V7C15 7.53043 14.7893 8.03914 14.4142 8.41421C14.0391 8.78929 13.5304 9 13 9H11C10.4696 9 9.96086 8.78929 9.58579 8.41421C9.21071 8.03914 9 7.53043 9 7V5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M6 15V14C6 13.4696 6.21071 12.9609 6.58579 12.5858C6.96086 12.2107 7.46957 12 8 12H16C16.5304 12 17.0391 12.2107 17.4142 12.5858C17.7893 12.9609 18 13.4696 18 14V15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 9V12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180039">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Sandbox',
      desc: 'Build development environments for AI',
      href: 'https://www.together.ai/sandbox',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180041)">\n<path d="M20 7.5V16.5L16 18.75L12 21L8 18.75L4 16.5V7.5L8 5.25L12 3L16 5.25L20 7.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 12L16 9.75L20 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 12V21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 12L8 9.75L4 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M20 12L16 14V18.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M4 12L8 14V18.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M8 5.25L12 7.5L16 5.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180041">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Managed Storage',
      desc: 'Store model weights & data securely',
      href: 'https://www.together.ai/managed-storage',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180042)">\n<path d="M5 4H9L12 7H19C19.5304 7 20.0391 7.21071 20.4142 7.58579C20.7893 7.96086 21 8.46957 21 9V17C21 17.5304 20.7893 18.0391 20.4142 18.4142C20.0391 18.7893 19.5304 19 19 19H5C4.46957 19 3.96086 18.7893 3.58579 18.4142C3.21071 18.0391 3 17.5304 3 17V6C3 5.46957 3.21071 4.96086 3.58579 4.58579C3.96086 4.21071 4.46957 4 5 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180042">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    { title: 'GB300', href: 'https://www.together.ai/gpu/nvidia-gb300-nvl72' },
    { title: 'GB200', href: 'https://www.together.ai/gpu/nvidia-gb200-nvl72' },
    { title: 'B300', href: 'https://www.together.ai/gpu/nvidia-hgx-b300' },
    { title: 'B200', href: 'https://www.together.ai/gpu/nvidia-hgx-b200' },
    { title: 'H200', href: 'https://www.together.ai/gpu/nvidia-h200' },
    { title: 'H100', href: 'https://www.together.ai/gpu/nvidia-h100' },
  ],
  [
    {
      title: 'Post-Training',
      desc: 'Define your own RL and SFT loop',
      href: 'https://www.together.ai/post-training',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_1330_66666)">\n<path d="M2 12H6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M18 12H22" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M18 5V19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M14 9V15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M10 5V19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M6 9V15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_1330_66666">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Fine-Tuning',
      desc: 'Launch managed SFT and DPO jobs',
      href: 'https://www.together.ai/fine-tuning',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180043)">\n<path d="M4 10C4 10.5304 4.21071 11.0391 4.58579 11.4142C4.96086 11.7893 5.46957 12 6 12C6.53043 12 7.03914 11.7893 7.41421 11.4142C7.78929 11.0391 8 10.5304 8 10C8 9.46957 7.78929 8.96086 7.41421 8.58579C7.03914 8.21071 6.53043 8 6 8C5.46957 8 4.96086 8.21071 4.58579 8.58579C4.21071 8.96086 4 9.46957 4 10Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M6 4V8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M6 12V20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M10 16C10 16.5304 10.2107 17.0391 10.5858 17.4142C10.9609 17.7893 11.4696 18 12 18C12.5304 18 13.0391 17.7893 13.4142 17.4142C13.7893 17.0391 14 16.5304 14 16C14 15.4696 13.7893 14.9609 13.4142 14.5858C13.0391 14.2107 12.5304 14 12 14C11.4696 14 10.9609 14.2107 10.5858 14.5858C10.2107 14.9609 10 15.4696 10 16Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 4V14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 18V20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M16 7C16 7.53043 16.2107 8.03914 16.5858 8.41421C16.9609 8.78929 17.4696 9 18 9C18.5304 9 19.0391 8.78929 19.4142 8.41421C19.7893 8.03914 20 7.53043 20 7C20 6.46957 19.7893 5.96086 19.4142 5.58579C19.0391 5.21071 18.5304 5 18 5C17.4696 5 16.9609 5.21071 16.5858 5.58579C16.2107 5.96086 16 6.46957 16 7Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M18 4V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M18 9V20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180043">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Evaluations',
      desc: 'Measure model quality',
      href: 'https://www.together.ai/evaluations',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_7295_99968)">\n<path d="M3 13C3 12.7348 3.10536 12.4804 3.29289 12.2929C3.48043 12.1054 3.73478 12 4 12H8C8.26522 12 8.51957 12.1054 8.70711 12.2929C8.89464 12.4804 9 12.7348 9 13V19C9 19.2652 8.89464 19.5196 8.70711 19.7071C8.51957 19.8946 8.26522 20 8 20H4C3.73478 20 3.48043 19.8946 3.29289 19.7071C3.10536 19.5196 3 19.2652 3 19V13Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M9 9C9 8.73478 9.10536 8.48043 9.29289 8.29289C9.48043 8.10536 9.73478 8 10 8H14C14.2652 8 14.5196 8.10536 14.7071 8.29289C14.8946 8.48043 15 8.73478 15 9V19C15 19.2652 14.8946 19.5196 14.7071 19.7071C14.5196 19.8946 14.2652 20 14 20H10C9.73478 20 9.48043 19.8946 9.29289 19.7071C9.10536 19.5196 9 19.2652 9 19V9Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M15 5C15 4.73478 15.1054 4.48043 15.2929 4.29289C15.4804 4.10536 15.7348 4 16 4H20C20.2652 4 20.5196 4.10536 20.7071 4.29289C20.8946 4.48043 21 4.73478 21 5V19C21 19.2652 20.8946 19.5196 20.7071 19.7071C20.5196 19.8946 20.2652 20 20 20H16C15.7348 20 15.4804 19.8946 15.2929 19.7071C15.1054 19.5196 15 19.2652 15 19V5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M4 20H18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_7295_99968">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    { title: 'Model library', href: 'https://www.together.ai/models' },
  ],
  [
    {
      title: 'Research',
      desc: 'Systems research for production AI',
      href: 'https://www.together.ai/research',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n  <g clip-path="url(#clip0_6957_179598)">\n    <path d="M5 21H19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M6 18H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M7 18V21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M9 11L12 14L18 8L15 5L9 11Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M10.5 12.5L9 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M17 3L20 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M12 20.9991C13.247 20.9992 14.4631 20.6108 15.4791 19.8878C16.4952 19.1648 17.2607 18.1433 17.6693 16.9651C18.0779 15.7869 18.1093 14.5107 17.759 13.3139C17.4088 12.1171 16.6943 11.0591 15.715 10.2871" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n  </g>\n  <defs>\n    <clipPath id="clip0_6957_179598">\n      <rect width="24" height="24" fill="currentColor"></rect>\n    </clipPath>\n  </defs>\n</svg></div>',
    },
    {
      title: 'Research blog',
      desc: 'All our research publications',
      href: 'https://www.together.ai/research-blog',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n  <g clip-path="url(#clip0_6957_179599)">\n    <path d="M16 6H19C19.2652 6 19.5196 6.10536 19.7071 6.29289C19.8946 6.48043 20 6.73478 20 7V18C20 18.5304 19.7893 19.0391 19.4142 19.4142C19.0391 19.7893 18.5304 20 18 20M18 20C17.4696 20 16.9609 19.7893 16.5858 19.4142C16.2107 19.0391 16 18.5304 16 18V5C16 4.73478 15.8946 4.48043 15.7071 4.29289C15.5196 4.10536 15.2652 4 15 4H5C4.73478 4 4.48043 4.10536 4.29289 4.29289C4.10536 4.48043 4 4.73478 4 5V17C4 17.7956 4.31607 18.5587 4.87868 19.1213C5.44129 19.6839 6.20435 20 7 20H18Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M8 8H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M8 12H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n    <path d="M8 16H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n  </g>\n  <defs>\n    <clipPath id="clip0_6957_179599">\n      <rect width="24" height="24" fill="currentColor"></rect>\n    </clipPath>\n  </defs>\n</svg></div>',
    },
    {
      title: 'FlashAttention',
      href: 'https://www.together.ai/blog/flashattention-3',
    },
    {
      title: 'ATLAS',
      href: 'https://www.together.ai/blog/adaptive-learning-speculator-system-atlas',
    },
    {
      title: 'Kernel Collection',
      href: 'https://www.together.ai/blog/nvidia-hgx-b200-with-together-kernel-collection',
    },
    {
      title: 'ThunderKittens',
      href: 'https://www.together.ai/blog/thunderkittens',
    },
    { title: 'DSGym', href: 'https://www.together.ai/blog/dsgym' },
    { title: 'Show all', href: 'https://www.together.ai/research-blog' },
  ],
  [
    {
      title: 'Documentation',
      desc: 'Technical docs for Together AI',
      href: 'https://docs.together.ai/',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_179600)">\n<path d="M5 5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V19C19 19.5304 18.7893 20.0391 18.4142 20.4142C18.0391 20.7893 17.5304 21 17 21H7C6.46957 21 5.96086 20.7893 5.58579 20.4142C5.21071 20.0391 5 19.5304 5 19V5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M9 7H15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M9 11H15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M9 15H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_179600">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Blog',
      desc: 'Our latest news & blog posts',
      href: 'https://www.together.ai/blog',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_179599)">\n<path d="M16 6H19C19.2652 6 19.5196 6.10536 19.7071 6.29289C19.8946 6.48043 20 6.73478 20 7V18C20 18.5304 19.7893 19.0391 19.4142 19.4142C19.0391 19.7893 18.5304 20 18 20M18 20C17.4696 20 16.9609 19.7893 16.5858 19.4142C16.2107 19.0391 16 18.5304 16 18V5C16 4.73478 15.8946 4.48043 15.7071 4.29289C15.5196 4.10536 15.2652 4 15 4H5C4.73478 4 4.48043 4.10536 4.29289 4.29289C4.10536 4.48043 4 4.73478 4 5V17C4 17.7956 4.31607 18.5587 4.87868 19.1213C5.44129 19.6839 6.20435 20 7 20H18Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M8 8H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M8 12H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M8 16H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_179599">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Demos',
      desc: 'Our open-source demo apps',
      href: 'https://www.together.ai/demos',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_179601)">\n<path d="M4 5C4 4.73478 4.10536 4.48043 4.29289 4.29289C4.48043 4.10536 4.73478 4 5 4H9C9.26522 4 9.51957 4.10536 9.70711 4.29289C9.89464 4.48043 10 4.73478 10 5V9C10 9.26522 9.89464 9.51957 9.70711 9.70711C9.51957 9.89464 9.26522 10 9 10H5C4.73478 10 4.48043 9.89464 4.29289 9.70711C4.10536 9.51957 4 9.26522 4 9V5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M4 15C4 14.7348 4.10536 14.4804 4.29289 14.2929C4.48043 14.1054 4.73478 14 5 14H9C9.26522 14 9.51957 14.1054 9.70711 14.2929C9.89464 14.4804 10 14.7348 10 15V19C10 19.2652 9.89464 19.5196 9.70711 19.7071C9.51957 19.8946 9.26522 20 9 20H5C4.73478 20 4.48043 19.8946 4.29289 19.7071C4.10536 19.5196 4 19.2652 4 19V15Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M14 15C14 14.7348 14.1054 14.4804 14.2929 14.2929C14.4804 14.1054 14.7348 14 15 14H19C19.2652 14 19.5196 14.1054 19.7071 14.2929C19.8946 14.4804 20 14.7348 20 15V19C20 19.2652 19.8946 19.5196 19.7071 19.7071C19.5196 19.8946 19.2652 20 19 20H15C14.7348 20 14.4804 19.8946 14.2929 19.7071C14.1054 19.5196 14 19.2652 14 19V15Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M14 7H20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M17 4V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_179601">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Cookbooks',
      desc: 'Practical implementation guides',
      href: 'https://www.together.ai/cookbooks',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_179602)">\n<path d="M19 4V20H7C6.46957 20 5.96086 19.7893 5.58579 19.4142C5.21071 19.0391 5 18.5304 5 18V6C5 5.46957 5.21071 4.96086 5.58579 4.58579C5.96086 4.21071 6.46957 4 7 4H19Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M19 16H7C6.46957 16 5.96086 16.2107 5.58579 16.5858C5.21071 16.9609 5 17.4696 5 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M9 8H15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_179602">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Open-source AI',
      desc: 'Build better with open models',
      href: 'https://www.together.ai/switch-to-open-models',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_180037)">\n<path d="M6.657 15.9999C4.085 15.9999 2 13.9929 2 11.5169C2 9.04188 4.085 7.03488 6.657 7.03488C7.05 5.27288 8.451 3.83488 10.332 3.26188C12.212 2.68988 14.288 3.06888 15.776 4.26188C17.264 5.45188 17.938 7.26888 17.546 9.03088H18.536C20.449 9.03088 22 10.5909 22 12.5169C22 14.4439 20.449 16.0039 18.535 16.0039H6.657" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M12 16V21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M16 16V20C16 20.2652 16.1054 20.5196 16.2929 20.7071C16.4804 20.8946 16.7348 21 17 21H21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n<path d="M8 16V20C8 20.2652 7.89464 20.5196 7.70711 20.7071C7.51957 20.8946 7.26522 21 7 21H3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_180037">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    {
      title: 'Together Link',
      desc: 'Run open models in your harness',
      href: 'https://www.together.ai/link',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<path d="M7.73394 17.6668C8.58214 18.515 9.95731 18.515 10.8055 17.6668L17.6672 10.805C18.5154 9.95684 18.5154 8.58168 17.6672 7.73347M14.8655 4.93306C14.0173 4.08485 12.6422 4.08485 11.794 4.93306L4.93317 11.7948C4.08497 12.643 4.08497 14.0181 4.93317 14.8664M1.17432 21.4259L8.46061 14.1386M14.1387 8.46043L21.4259 1.17413" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</svg></div>',
    },
    {
      title: 'Events',
      desc: 'Explore our events calendar',
      href: 'https://www.together.ai/events',
      icon: '<div class="icon-24 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">\n<g clip-path="url(#clip0_6957_179721)">\n<path d="M16 3V7M8 3V7M4 11H20M4 7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5H18C18.5304 5 19.0391 5.21071 19.4142 5.58579C19.7893 5.96086 20 6.46957 20 7V19C20 19.5304 19.7893 20.0391 19.4142 20.4142C19.0391 20.7893 18.5304 21 18 21H6C5.46957 21 4.96086 20.7893 4.58579 20.4142C4.21071 20.0391 4 19.5304 4 19V7Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>\n</g>\n<defs>\n<clipPath id="clip0_6957_179721">\n<rect width="24" height="24" fill="currentColor"></rect>\n</clipPath>\n</defs>\n</svg></div>',
    },
    { title: 'Model Library', href: 'https://www.together.ai/models' },
    { title: 'Playground', href: 'https://api.together.ai/playground/' },
    { title: 'Together Chat', href: 'https://chat.together.ai/' },
    { title: 'Which LLM to use', href: 'https://whichllm.together.ai/' },
    {
      title: 'Open-source ROI calculator',
      href: 'https://www.together.ai/open-model-roi-calculator',
    },
  ],
]
