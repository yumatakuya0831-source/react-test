// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './module.css'

function Test() {
  // const [count, setCount] = useState(0)

  return (
     <> 
        <div class="app">
         
      

        <div class="header"><i class="fa-solid fa-car"></i>車両管理</div>

        <div class="button blue">＋車を追加</div>

        <div class="card">
            <p>佐藤カー 8 / 8</p>
            <p>山田 太郎</p>
            <p>木下 太郎</p>
            
        </div>

        <div class="card">
            <p>田中カー 4 / 7</p>
            <p>小出 太郎</p>
        </div>

        <div class="button green">次へ</div>

    </div>

    <div class="app">
      

        <div class="header"><i class="fa-solid fa-gear"></i>3/11練習試合-配車編集</div>

        <div class="member-box">
    <p>メンバー（ドラッグ）</p>
    <div class="row">
        <div class="item">山田 太郎</div>
        <div class="item">佐藤 翼</div>
    </div>

    <div class="row">
        <div class="item">鈴木 恒一</div>
        <div class="item">高田 健</div>
    </div>

    <p>車<i class="fa-solid fa-car-side"></i></p>
</div>

        <div class="card">
            <p>佐藤カー 8 / 8</p>
            <p>山田 太郎</p>
            <p>木下 太郎</p>
            
        </div>

        <div class="card">
            <p>田中カー 4 / 7</p>
            <p>小出 太郎</p>
        </div>

        <div class="button red">次へ</div>

    </div>


<div class="app">
      

        <div class="header">🥎南町ファイターズ<h5>配車管理</h5></div>


        <div class="card">
            <p>3/10練習試合</p>
            <p>市宮グラウンド</p>
            <p style="color: red;">参加18名</p>
            
        </div>
        <div class="bar">
  <div class="bar-fill"></div>
</div>

        <div class="card">
            <p>田中カー 4 / 7</p>
            <p>小出 太郎</p>
        </div>

        <div class="button green">次へ</div>

    </div>

     </>
  )
}

export default Test