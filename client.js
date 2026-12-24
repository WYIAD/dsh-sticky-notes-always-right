window.__ModuleLoader__.load({
  id: '@wyiad/dsh-sticky-notes-always-right',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement
    const { useCallback, useEffect, useMemo, useRef, useState } = React
    const ID = '@wyiad/dsh-sticky-notes-always-right'
    const NS = 'sticky-notes'
    const KIND = 'sticky-notes'
    const POLL_MS = 2000
    const MAX_NOTES = 100
    const MAX_CONTENT = 6000
    const MAX_TITLE = 120
    const MAX_PALETTE = 24
    const MAX_CATEGORY_NAME = 40
    const SUGGESTED_COLORS = [
      '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#8b5cf6',
      '#eab308', '#14b8a6', '#f43f5e', '#0ea5e9', '#a855f7',
    ]
    const NOTE_COUNT_FORMS = {
      'zh-CN': { other: '张便签' },
      'en-US': { one: 'note', other: 'notes' },
      'ja-JP': { other: '件のメモ' },
      'es-ES': { one: 'nota', other: 'notas' },
      'fr-FR': { one: 'note', other: 'notes' },
      'de-DE': { one: 'Notiz', other: 'Notizen' },
      'ru-RU': { one: 'заметка', few: 'заметки', many: 'заметок', other: 'заметки' },
      'pt-BR': { one: 'nota', other: 'notas' },
    }

    const zh = {
      title: '便签',
      guideTitle: '便签',
      guideDescription: '用彩色便签栈记录重点、待办和 DSH 的提醒',
      subtitle: '把重点贴在右侧，随手添一张、换下一页。',
      newNote: '新建',
      newNoteTitle: '写一张新便签',
      editNote: '编辑便签',
      categories: '分类',
      categoriesTitle: '分类与颜色',
      categoriesHint: '给每种颜色一个含义：可以是优先级、状态、主题，或任何你的习惯。点击色块换颜色，改名后按回车或移开焦点保存。',
      addCategory: '添加分类',
      newCategoryPlaceholder: '例如：本周重点、等回复、灵感',
      categoryName: '分类名称',
      pickColor: '选择颜色',
      colorMeaning: '分类颜色',
      deleteCategory: '删除分类',
      deleteCategoryConfirm: '确认删除',
      deleteCategoryCancel: '取消',
      categoryInUse: '还有便签在用这个分类，先换掉它们再删除',
      categoryMin: '至少保留一个分类',
      categoryLimitReached: '分类已达上限（24 个）',
      deckLabel: '便签栈',
      prev: '上一张',
      next: '下一张',
      goToNote: '查看第 {number} 张便签',
      emptyTitle: '这里还没有便签',
      emptyHint: '点「新建」亲手写一张，或者直接告诉 DSH：「把这件事记在右侧便签上」。',
      emptyAction: '写第一张便签',
      byUser: '我',
      byDsh: 'DSH',
      pin: '置顶',
      pinTitle: '移到栈顶',
      unpin: '取消置顶',
      edit: '编辑',
      delete: '删除',
      deleteConfirm: '移到回收站？',
      cancel: '取消',
      confirmDelete: '移到回收站',
      titleLabel: '标题（可选）',
      titlePlaceholder: '给便签起个短标题',
      contentLabel: '内容',
      contentPlaceholder: '写点什么吧…… 支持多行',
      saveChanges: '保存修改',
      stickIt: '贴上去',
      saving: '保存中…',
      backToNotes: '返回便签',
      timeJustNow: '刚刚',
      timeMinutes: '分钟前',
      timeHours: '小时前',
      timeDays: '天前',
      dateLocale: 'zh-CN',
      noteCount: '张便签',
      localOnly: '数据仅保存在本机',
      dshHint: '直接对 DSH 说「记在便签里」，也能写入这里',
      share: '发给对话',
      shareTitle: '把便签发到其他对话',
      shareHint: '发送后会放进目标对话的输入框，作为还没发送的草稿；草稿末尾会附上便签 ID 和本地索引路径，方便目标对话回查。',
      shareSearch: '搜索对话…',
      shareEmpty: '没有找到其他对话',
      shareUntitled: '未命名对话',
      shareBlank: '空白对话',
      shareSending: '正在放入…',
      shareSentPrefix: '已发到「',
      shareSentSuffix: '」，内容已在输入框中，尚未发送',
      shareFailed: '没能发到目标对话，请稍后再试',
      shareBlocked: '目标对话暂时无法写入草稿，请稍后再试',
      shareTargetChanged: '这个对话刚刚已归档或移出当前工作区，请重新选择。',
      shareNavFailed: '草稿已放进目标对话，但自动跳转失败，请从侧边栏手动打开该对话。',
      shareBadge: '便签',
      shareSourceLabel: 'DSH 便签来源',
      shareIndexLabel: '索引',
      shareFootHint: '只写入草稿，不会自动发送',
      openSidebar: '在侧栏查看',
      details: '详情',
      inlineEmpty: '还没有便签',
      inlineEmptyHint: '写一张便签，或到侧栏查看全部。',
      inlineLoading: '正在加载便签…',
      syncIssue: '同步暂时中断，正在重试…',
      retry: '重试',
      loading: '正在加载便签…',
      loadFailed: '加载便签失败，请稍后重试',
      saveFailed: '操作没有成功，请稍后再试',
      networkError: '无法连接便签服务',
      errEmpty: '便签内容不能为空',
      errContentLong: '内容太长了（最多 6000 字）',
      errTitleLong: '标题太长了（最多 120 字）',
      errColorNotFound: '这个分类已不存在，请重新选择',
      errNoteNotFound: '这张便签已不存在，可能已被删除',
      errCategoryInUse: '还有便签正在使用这个分类（包括回收站里的便签），请先改分类或彻底删除。',
      errCategoryMin: '至少保留一个分类',
      errCategoryLimit: '分类已达上限（24 个）',
      errNoteLimit: '便签已达上限（100 张）',
      errCategoryNameEmpty: '分类名称不能为空',
      errCategoryNameLong: '分类名称太长了（最多 40 字）',
      errInvalidColor: '颜色格式不正确',
      errNothing: '没有需要修改的内容',
      errForbidden: '没有权限访问便签服务',
      errAuth: '便签服务尚未就绪，请稍后重试',
      errGeneric: '操作没有成功，请稍后再试',
      defaultUrgent: '紧急 · P0',
      defaultImportant: '重要 · 待处理',
      defaultProgress: '进行中 · 信息',
      defaultDone: '已完成 · 确认',
      defaultIdea: '灵感 · 稍后',
      defaultNote: '普通 · 备注',
      searchPlaceholder: '搜索便签…',
      searchClear: '清除搜索',
      searchEmptyTitle: '没有找到匹配的便签',
      searchEmptyHint: '换个关键词试试，或清空搜索回到全部便签。',
      sortLabel: '排序方式',
      sortUpdatedDesc: '最近更新',
      sortUpdatedAsc: '最早更新',
      sortCreatedDesc: '最新创建',
      sortCreatedAsc: '最早创建',
      sortTitleAsc: '标题 A–Z',
      sortDueAsc: '到期最近',
      dueInputLabel: '提醒时间（可选）',
      dueClear: '清除提醒时间',
      dueBadge: '到期：{when}',
      overdueBadge: '已过期：{when}',
      trash: '回收站',
      trashEmptyTitle: '回收站是空的',
      trashEmptyHint: '删除的便签会先放在这里，可以恢复或彻底删除。',
      restore: '恢复',
      deletedAt: '删除于 {when}',
      deleteForever: '彻底删除',
      deleteForeverConfirm: '彻底删除这张便签？此操作无法撤销。',
      emptyTrash: '清空回收站',
      emptyTrashConfirm: '清空回收站里的所有便签？此操作无法撤销。',
      errTrashLimit: '回收站已满（最多 100 张），请先彻底删除一些便签。',
      errTrashNoteNotFound: '回收站里找不到这张便签，可能已被恢复或彻底删除。',
      errInvalidDue: '提醒时间无效，请重新选择。',
    }

    const en = {
      title: 'Sticky notes',
      guideTitle: 'Sticky notes',
      guideDescription: 'Keep key points, to-dos and DSH reminders as a colorful sticky-note stack',
      subtitle: 'Pin what matters beside the conversation. Add a note or flip to the next.',
      newNote: 'New note',
      newNoteTitle: 'Write a new note',
      editNote: 'Edit note',
      categories: 'Categories',
      categoriesTitle: 'Categories & colors',
      categoriesHint: 'Give every color a meaning — priority, status, topic, or anything that fits your workflow. Click a swatch to change its color; rename and press Enter or leave the field to save.',
      addCategory: 'Add category',
      newCategoryPlaceholder: 'e.g. This week, Waiting, Ideas',
      categoryName: 'Category name',
      pickColor: 'Pick color',
      colorMeaning: 'Category color',
      deleteCategory: 'Delete category',
      deleteCategoryConfirm: 'Confirm delete',
      deleteCategoryCancel: 'Cancel',
      categoryInUse: 'Notes still use this category — reassign them first',
      categoryMin: 'Keep at least one category',
      categoryLimitReached: 'Category limit reached (24)',
      deckLabel: 'Sticky note stack',
      prev: 'Previous note',
      next: 'Next note',
      goToNote: 'Go to note {number}',
      emptyTitle: 'No sticky notes yet',
      emptyHint: 'Tap “New note” to write one, or tell DSH: “Put this on my sticky notes.”',
      emptyAction: 'Write the first note',
      byUser: 'Me',
      byDsh: 'DSH',
      pin: 'Pin',
      pinTitle: 'Move to top',
      unpin: 'Unpin',
      edit: 'Edit',
      delete: 'Delete',
      deleteConfirm: 'Move this note to Trash?',
      cancel: 'Cancel',
      confirmDelete: 'Move to Trash',
      titleLabel: 'Title (optional)',
      titlePlaceholder: 'Give this note a short title',
      contentLabel: 'Content',
      contentPlaceholder: 'Write something… multi-line supported',
      saveChanges: 'Save changes',
      stickIt: 'Stick it',
      saving: 'Saving…',
      backToNotes: 'Back to notes',
      timeJustNow: 'just now',
      timeMinutes: 'min ago',
      timeHours: 'h ago',
      timeDays: 'd ago',
      dateLocale: 'en-US',
      noteCount: 'notes',
      localOnly: 'Stored only on this device',
      dshHint: 'You can also tell DSH: “Add this to my sticky notes.”',
      share: 'Send to chat',
      shareTitle: 'Send this note to another chat',
      shareHint: 'It will be placed in the target chat’s input box as an unsent draft. The draft ends with the note ID and a local index path so the receiving chat can look up its source.',
      shareSearch: 'Search chats…',
      shareEmpty: 'No other chats found',
      shareUntitled: 'Untitled chat',
      shareBlank: 'Blank chat',
      shareSending: 'Placing…',
      shareSentPrefix: 'Sent to “',
      shareSentSuffix: '”. It is in the input box as an unsent draft.',
      shareFailed: 'Could not send the note to that chat. Please try again.',
      shareBlocked: 'That chat cannot accept a draft right now. Please try again.',
      shareTargetChanged: 'That chat was archived or left this workspace. Please choose another chat.',
      shareNavFailed: 'The draft was added, but automatic navigation failed. Open that chat from the sidebar.',
      shareBadge: 'Sticky note',
      shareSourceLabel: 'DSH sticky note source',
      shareIndexLabel: 'Index',
      shareFootHint: 'Writes a draft only — it is never sent automatically',
      openSidebar: 'Open in sidebar',
      details: 'Details',
      inlineEmpty: 'No sticky notes yet',
      inlineEmptyHint: 'Write a note here, or open the sidebar for everything.',
      inlineLoading: 'Loading sticky notes…',
      syncIssue: 'Sync interrupted — retrying…',
      retry: 'Retry',
      loading: 'Loading sticky notes…',
      loadFailed: 'Could not load sticky notes. Please retry.',
      saveFailed: 'That did not work. Please try again.',
      networkError: 'Cannot reach the sticky-notes service',
      errEmpty: 'A sticky note cannot be empty',
      errContentLong: 'That content is too long (max 6000 characters)',
      errTitleLong: 'That title is too long (max 120 characters)',
      errColorNotFound: 'That category no longer exists. Choose another one.',
      errNoteNotFound: 'That sticky note no longer exists. It may have been deleted.',
      errCategoryInUse: 'Notes still use this category (including notes in Trash). Reassign or permanently delete them first.',
      errCategoryMin: 'At least one category must remain',
      errCategoryLimit: 'Category limit reached (24)',
      errNoteLimit: 'Sticky notes are full (100)',
      errCategoryNameEmpty: 'Category name cannot be empty',
      errCategoryNameLong: 'Category name is too long (max 40 characters)',
      errInvalidColor: 'Color format is invalid',
      errNothing: 'Nothing to update',
      errForbidden: 'Not allowed to use the sticky-notes service',
      errAuth: 'Sticky-notes service is not ready. Retry shortly.',
      errGeneric: 'That did not work. Please try again.',
      defaultUrgent: 'Urgent · P0',
      defaultImportant: 'Important · To do',
      defaultProgress: 'In progress · Info',
      defaultDone: 'Done · Confirmed',
      defaultIdea: 'Idea · Later',
      defaultNote: 'Normal · Note',
      searchPlaceholder: 'Search notes…',
      searchClear: 'Clear search',
      searchEmptyTitle: 'No matching notes',
      searchEmptyHint: 'Try another keyword, or clear the search to see every note.',
      sortLabel: 'Sort by',
      sortUpdatedDesc: 'Recently updated',
      sortUpdatedAsc: 'Least recently updated',
      sortCreatedDesc: 'Newest created',
      sortCreatedAsc: 'Oldest created',
      sortTitleAsc: 'Title A–Z',
      sortDueAsc: 'Due soonest',
      dueInputLabel: 'Reminder time (optional)',
      dueClear: 'Clear reminder time',
      dueBadge: 'Due {when}',
      overdueBadge: 'Overdue · {when}',
      trash: 'Trash',
      trashEmptyTitle: 'Trash is empty',
      trashEmptyHint: 'Deleted notes land here first. You can restore them or delete them permanently.',
      restore: 'Restore',
      deletedAt: 'Deleted {when}',
      deleteForever: 'Delete permanently',
      deleteForeverConfirm: 'Delete this note permanently? This cannot be undone.',
      emptyTrash: 'Empty trash',
      emptyTrashConfirm: 'Empty all notes in the trash? This cannot be undone.',
      errTrashLimit: 'Trash is full (max 100). Permanently delete some notes first.',
      errTrashNoteNotFound: 'That deleted note could not be found. It may have been restored or permanently deleted.',
      errInvalidDue: 'That reminder time is invalid. Please choose it again.',
    }

    const ja = {
      "title": "付箋",
      "guideTitle": "付箋",
      "guideDescription": "重要なポイントや ToDo、DSH からのリマインダーをカラフルな付箋スタックにまとめます",
      "subtitle": "大事なことを会話の横に貼っておけます。付箋を追加したり、次へめくったりできます。",
      "newNote": "新規",
      "newNoteTitle": "新しい付箋を書く",
      "editNote": "付箋を編集",
      "categories": "カテゴリ",
      "categoriesTitle": "カテゴリと色",
      "categoriesHint": "色ごとに意味を持たせられます。優先度、状態、トピックなど、使い方は自由です。色見本をクリックすると色を変更でき、名前を変えて Enter を押すか、入力欄から離れると保存されます。",
      "addCategory": "カテゴリを追加",
      "newCategoryPlaceholder": "例：今週の重点、返信待ち、アイデア",
      "categoryName": "カテゴリ名",
      "pickColor": "色を選択",
      "colorMeaning": "カテゴリの色",
      "deleteCategory": "カテゴリを削除",
      "deleteCategoryConfirm": "削除を確認",
      "deleteCategoryCancel": "キャンセル",
      "categoryInUse": "このカテゴリはまだ付箋で使われています。先に別のカテゴリへ移してください",
      "categoryMin": "カテゴリは最低 1 つ残してください",
      "categoryLimitReached": "カテゴリの上限（24 件）に達しました",
      "deckLabel": "付箋スタック",
      "prev": "前の付箋",
      "next": "次の付箋",
      "goToNote": "付箋 {number} に移動",
      "emptyTitle": "まだ付箋がありません",
      "emptyHint": "「新規」を押して書くか、DSH に「これを付箋に書いておいて」と伝えてください。",
      "emptyAction": "最初の付箋を書く",
      "byUser": "自分",
      "byDsh": "DSH",
      "pin": "ピン留め",
      "pinTitle": "一番上に移動",
      "unpin": "ピン留めを解除",
      "edit": "編集",
      "delete": "削除",
      "deleteConfirm": "この付箋をゴミ箱へ移動しますか？",
      "cancel": "キャンセル",
      "confirmDelete": "ゴミ箱へ移動",
      "titleLabel": "タイトル（任意）",
      "titlePlaceholder": "付箋に短いタイトルを付ける",
      "contentLabel": "内容",
      "contentPlaceholder": "ここに書いてください… 複数行対応",
      "saveChanges": "変更を保存",
      "stickIt": "貼り付ける",
      "saving": "保存中…",
      "backToNotes": "付箋に戻る",
      "timeJustNow": "たった今",
      "timeMinutes": "分前",
      "timeHours": "時間前",
      "timeDays": "日前",
      "dateLocale": "ja-JP",
      "noteCount": "件の付箋",
      "localOnly": "データはこの端末にのみ保存されます",
      "dshHint": "DSH に「付箋に書いておいて」と伝えることでも書き込めます",
      "share": "チャットへ送る",
      "shareTitle": "この付箋を別のチャットへ送る",
      "shareHint": "送信先チャットの入力欄に、まだ送信されていない下書きとして入ります。下書きの末尾には付箋 ID とローカルの索引パスが付き、送信先のチャットから元の付箋をたどれます。",
      "shareSearch": "チャットを検索…",
      "shareEmpty": "ほかのチャットが見つかりません",
      "shareUntitled": "無題のチャット",
      "shareBlank": "空のチャット",
      "shareSending": "入れています…",
      "shareSentPrefix": "「",
      "shareSentSuffix": "」に送りました。入力欄に未送信の下書きとして入っています。",
      "shareFailed": "このチャットへの送信に失敗しました。もう一度お試しください。",
      "shareBlocked": "このチャットは現在下書きを受け付けられません。しばらくしてからお試しください。",
      "shareTargetChanged": "このチャットはアーカイブされたか、現在のワークスペースから移動しました。別のチャットを選んでください。",
      "shareNavFailed": "下書きは追加されましたが、自動で移動できませんでした。サイドバーからそのチャットを開いてください。",
      "shareBadge": "付箋",
      "shareSourceLabel": "DSH 付箋の出典",
      "shareIndexLabel": "索引",
      "shareFootHint": "下書きに入るだけで、自動送信はされません",
      "openSidebar": "サイドバーで開く",
      "details": "詳細",
      "inlineEmpty": "まだ付箋がありません",
      "inlineEmptyHint": "ここに付箋を書くか、サイドバーで全体を見てください。",
      "inlineLoading": "付箋を読み込み中…",
      "syncIssue": "同期が一時的に途切れています。再試行中…",
      "retry": "再試行",
      "loading": "付箋を読み込み中…",
      "loadFailed": "付箋を読み込めませんでした。もう一度お試しください。",
      "saveFailed": "操作に失敗しました。もう一度お試しください。",
      "networkError": "付箋サービスに接続できません",
      "errEmpty": "付箋の内容を入力してください",
      "errContentLong": "内容が長すぎます（最大 6000 文字）",
      "errTitleLong": "タイトルが長すぎます（最大 120 文字）",
      "errColorNotFound": "このカテゴリはもうありません。選び直してください",
      "errNoteNotFound": "この付箋はもうありません。削除された可能性があります",
      "errCategoryInUse": "このカテゴリは付箋で使用中です（ゴミ箱内を含む）。先に付け替えるか完全に削除してください。",
      "errCategoryMin": "カテゴリは最低 1 つ必要です",
      "errCategoryLimit": "カテゴリの上限（24 件）に達しました",
      "errNoteLimit": "付箋がいっぱいです（最大 100 件）",
      "errCategoryNameEmpty": "カテゴリ名を入力してください",
      "errCategoryNameLong": "カテゴリ名が長すぎます（最大 40 文字）",
      "errInvalidColor": "色の形式が正しくありません",
      "errNothing": "変更する内容がありません",
      "errForbidden": "付箋サービスへのアクセス権がありません",
      "errAuth": "付箋サービスの準備ができていません。しばらくしてからお試しください",
      "errGeneric": "操作に失敗しました。もう一度お試しください。",
      "defaultUrgent": "緊急 · P0",
      "defaultImportant": "重要 · 対応待ち",
      "defaultProgress": "進行中 · 情報",
      "defaultDone": "完了 · 確認済み",
      "defaultIdea": "アイデア · あとで",
      "defaultNote": "通常 · メモ",
      "searchPlaceholder": "付箋を検索…",
      "searchClear": "検索をクリア",
      "searchEmptyTitle": "一致する付箋はありません",
      "searchEmptyHint": "別のキーワードを試すか、検索をクリアしてすべての付箋を表示してください。",
      "sortLabel": "並び替え",
      "sortUpdatedDesc": "最近更新した順",
      "sortUpdatedAsc": "更新が古い順",
      "sortCreatedDesc": "新規作成順",
      "sortCreatedAsc": "作成が古い順",
      "sortTitleAsc": "タイトル A–Z",
      "sortDueAsc": "期限が近い順",
      "dueInputLabel": "リマインダー日時（任意）",
      "dueClear": "リマインダーをクリア",
      "dueBadge": "期限：{when}",
      "overdueBadge": "期限切れ：{when}",
      "trash": "ゴミ箱",
      "trashEmptyTitle": "ゴミ箱は空です",
      "trashEmptyHint": "削除した付箋はまずここに入ります。復元するか完全に削除できます。",
      "restore": "復元",
      "deletedAt": "{when} に削除",
      "deleteForever": "完全に削除",
      "deleteForeverConfirm": "この付箋を完全に削除しますか？この操作は元に戻せません。",
      "emptyTrash": "ゴミ箱を空にする",
      "emptyTrashConfirm": "ゴミ箱内のすべての付箋を削除しますか？この操作は元に戻せません。",
      "errTrashLimit": "ゴミ箱がいっぱいです（最大 100 件）。先にいくつか完全に削除してください。",
      "errTrashNoteNotFound": "削除済みの付箋が見つかりません。復元または完全削除された可能性があります。",
      "errInvalidDue": "リマインダー日時が正しくありません。選び直してください。",
    }

    const es = {
      "title": "Notas",
      "guideTitle": "Notas adhesivas",
      "guideDescription": "Guarda ideas clave, tareas pendientes y recordatorios de DSH en una colorida pila de notas adhesivas",
      "subtitle": "Fija lo importante junto a la conversación. Añade una nota o pasa a la siguiente.",
      "newNote": "Nueva nota",
      "newNoteTitle": "Escribir una nota nueva",
      "editNote": "Editar nota",
      "categories": "Categorías",
      "categoriesTitle": "Categorías y colores",
      "categoriesHint": "Dale un significado a cada color: prioridad, estado, tema o lo que mejor se adapte a tu flujo. Haz clic en una muestra para cambiar su color; escribe un nombre nuevo y pulsa Intro o sal del campo para guardarlo.",
      "addCategory": "Añadir categoría",
      "newCategoryPlaceholder": "p. ej., Esta semana, Esperando respuesta, Ideas",
      "categoryName": "Nombre de la categoría",
      "pickColor": "Elegir color",
      "colorMeaning": "Color de la categoría",
      "deleteCategory": "Eliminar categoría",
      "deleteCategoryConfirm": "Confirmar eliminación",
      "deleteCategoryCancel": "Cancelar",
      "categoryInUse": "Aún hay notas que usan esta categoría. Reasígnalas primero.",
      "categoryMin": "Conserva al menos una categoría",
      "categoryLimitReached": "Límite de categorías alcanzado (24)",
      "deckLabel": "Pila de notas adhesivas",
      "prev": "Nota anterior",
      "next": "Nota siguiente",
      "goToNote": "Ir a la nota {number}",
      "emptyTitle": "Aún no hay notas adhesivas",
      "emptyHint": "Pulsa «Nueva nota» para escribir una, o dile a DSH: «Pon esto en mis notas adhesivas».",
      "emptyAction": "Escribir la primera nota",
      "byUser": "Yo",
      "byDsh": "DSH",
      "pin": "Fijar",
      "pinTitle": "Mover arriba",
      "unpin": "Desfijar",
      "edit": "Editar",
      "delete": "Eliminar",
      "deleteConfirm": "¿Mover esta nota a la papelera?",
      "cancel": "Cancelar",
      "confirmDelete": "Mover a papelera",
      "titleLabel": "Título (opcional)",
      "titlePlaceholder": "Pon un título breve a esta nota",
      "contentLabel": "Contenido",
      "contentPlaceholder": "Escribe algo… puedes usar varias líneas",
      "saveChanges": "Guardar cambios",
      "stickIt": "Pegar nota",
      "saving": "Guardando…",
      "backToNotes": "Volver a las notas",
      "timeJustNow": "ahora mismo",
      "timeMinutes": "min. atrás",
      "timeHours": "h atrás",
      "timeDays": "d atrás",
      "dateLocale": "es-ES",
      "noteCount": "notas",
      "localOnly": "Datos guardados solo en este dispositivo",
      "dshHint": "También puedes decirle a DSH: «Añade esto a mis notas adhesivas».",
      "share": "Enviar a un chat",
      "shareTitle": "Enviar esta nota a otro chat",
      "shareHint": "Se colocará en el cuadro de entrada del chat de destino como borrador sin enviar. El borrador termina con el ID de la nota y la ruta del índice local para que el chat receptor pueda consultar su origen.",
      "shareSearch": "Buscar chats…",
      "shareEmpty": "No se encontraron otros chats",
      "shareUntitled": "Chat sin título",
      "shareBlank": "Chat vacío",
      "shareSending": "Colocando…",
      "shareSentPrefix": "Enviado a «",
      "shareSentSuffix": "». Está en el cuadro de entrada como borrador sin enviar.",
      "shareFailed": "No se pudo enviar la nota a ese chat. Inténtalo de nuevo.",
      "shareBlocked": "Ese chat no puede aceptar un borrador ahora mismo. Inténtalo de nuevo.",
      "shareTargetChanged": "Ese chat se archivó o salió de este espacio de trabajo. Elige otro chat.",
      "shareNavFailed": "El borrador se añadió, pero la navegación automática falló. Abre ese chat desde la barra lateral.",
      "shareBadge": "Nota adhesiva",
      "shareSourceLabel": "Origen de la nota adhesiva de DSH",
      "shareIndexLabel": "Índice",
      "shareFootHint": "Solo escribe un borrador; nunca se envía automáticamente",
      "openSidebar": "Abrir en la barra lateral",
      "details": "Detalles",
      "inlineEmpty": "Aún no hay notas adhesivas",
      "inlineEmptyHint": "Escribe una nota aquí o abre la barra lateral para verlas todas.",
      "inlineLoading": "Cargando notas adhesivas…",
      "syncIssue": "Sincronización interrumpida; reintentando…",
      "retry": "Reintentar",
      "loading": "Cargando notas adhesivas…",
      "loadFailed": "No se pudieron cargar las notas adhesivas. Inténtalo de nuevo.",
      "saveFailed": "No se pudo completar la acción. Inténtalo de nuevo.",
      "networkError": "No se puede conectar con el servicio de notas adhesivas",
      "errEmpty": "Una nota adhesiva no puede estar vacía",
      "errContentLong": "El contenido es demasiado largo (máximo 6000 caracteres)",
      "errTitleLong": "El título es demasiado largo (máximo 120 caracteres)",
      "errColorNotFound": "Esa categoría ya no existe. Elige otra.",
      "errNoteNotFound": "Esa nota adhesiva ya no existe. Puede que se haya eliminado.",
      "errCategoryInUse": "Algunas notas siguen usando esta categoría (también en la papelera). Cámbialas o bórralas definitivamente primero.",
      "errCategoryMin": "Debe quedar al menos una categoría",
      "errCategoryLimit": "Límite de categorías alcanzado (24)",
      "errNoteLimit": "Las notas adhesivas están llenas (100)",
      "errCategoryNameEmpty": "El nombre de la categoría no puede estar vacío",
      "errCategoryNameLong": "El nombre de la categoría es demasiado largo (máximo 40 caracteres)",
      "errInvalidColor": "El formato del color no es válido",
      "errNothing": "No hay nada que actualizar",
      "errForbidden": "No tienes permiso para usar el servicio de notas adhesivas",
      "errAuth": "El servicio de notas adhesivas aún no está listo. Inténtalo en breve.",
      "errGeneric": "No se pudo completar la acción. Inténtalo de nuevo.",
      "defaultUrgent": "Urgente · P0",
      "defaultImportant": "Importante · Pendiente",
      "defaultProgress": "En curso · Info",
      "defaultDone": "Hecho · Confirmado",
      "defaultIdea": "Idea · Más tarde",
      "defaultNote": "Normal · Nota",
      "searchPlaceholder": "Buscar notas…",
      "searchClear": "Borrar búsqueda",
      "searchEmptyTitle": "No hay notas que coincidan",
      "searchEmptyHint": "Prueba con otra palabra o borra la búsqueda para ver todas las notas.",
      "sortLabel": "Ordenar por",
      "sortUpdatedDesc": "Actualizadas recientemente",
      "sortUpdatedAsc": "Actualizadas hace más tiempo",
      "sortCreatedDesc": "Creadas más recientes",
      "sortCreatedAsc": "Creadas primero",
      "sortTitleAsc": "Título A–Z",
      "sortDueAsc": "Vencimiento más próximo",
      "dueInputLabel": "Recordatorio (opcional)",
      "dueClear": "Quitar recordatorio",
      "dueBadge": "Vence: {when}",
      "overdueBadge": "Vencida: {when}",
      "trash": "Papelera",
      "trashEmptyTitle": "La papelera está vacía",
      "trashEmptyHint": "Las notas eliminadas llegan aquí primero. Puedes restaurarlas o borrarlas definitivamente.",
      "restore": "Restaurar",
      "deletedAt": "Eliminada el {when}",
      "deleteForever": "Borrar definitivamente",
      "deleteForeverConfirm": "¿Borrar esta nota definitivamente? No se puede deshacer.",
      "emptyTrash": "Vaciar papelera",
      "emptyTrashConfirm": "¿Vaciar todas las notas de la papelera? No se puede deshacer.",
      "errTrashLimit": "La papelera está llena (máx. 100). Borra definitivamente algunas notas primero.",
      "errTrashNoteNotFound": "No se encontró esa nota eliminada. Puede que se haya restaurado o borrado definitivamente.",
      "errInvalidDue": "La fecha de recordatorio no es válida. Vuelve a elegirla.",
    }

    const fr = {
      "title": "Pense-bêtes",
      "guideTitle": "Pense-bêtes",
      "guideDescription": "Conservez les points clés, les tâches et les rappels DSH dans une pile colorée de pense-bêtes",
      "subtitle": "Épinglez ce qui compte à côté de la conversation. Ajoutez une note ou passez à la suivante.",
      "newNote": "Nouvelle note",
      "newNoteTitle": "Écrire une nouvelle note",
      "editNote": "Modifier la note",
      "categories": "Catégories",
      "categoriesTitle": "Catégories et couleurs",
      "categoriesHint": "Donnez un sens à chaque couleur : priorité, statut, thème ou ce qui convient à votre organisation. Cliquez sur une pastille pour changer sa couleur ; renommez puis appuyez sur Entrée ou quittez le champ pour enregistrer.",
      "addCategory": "Ajouter une catégorie",
      "newCategoryPlaceholder": "ex. Cette semaine, En attente, Idées",
      "categoryName": "Nom de la catégorie",
      "pickColor": "Choisir la couleur",
      "colorMeaning": "Couleur de la catégorie",
      "deleteCategory": "Supprimer la catégorie",
      "deleteCategoryConfirm": "Confirmer la suppression",
      "deleteCategoryCancel": "Annuler",
      "categoryInUse": "Des notes utilisent encore cette catégorie — réaffectez-les d’abord",
      "categoryMin": "Conservez au moins une catégorie",
      "categoryLimitReached": "Limite de catégories atteinte (24)",
      "deckLabel": "Pile de pense-bêtes",
      "prev": "Note précédente",
      "next": "Note suivante",
      "goToNote": "Aller à la note {number}",
      "emptyTitle": "Aucun pense-bête pour le moment",
      "emptyHint": "Appuyez sur « Nouvelle note » pour en écrire une, ou dites à DSH : « Mets ça dans mes pense-bêtes. »",
      "emptyAction": "Écrire la première note",
      "byUser": "Moi",
      "byDsh": "DSH",
      "pin": "Épingler",
      "pinTitle": "Placer en haut",
      "unpin": "Désépingler",
      "edit": "Modifier",
      "delete": "Supprimer",
      "deleteConfirm": "Mettre cette note à la corbeille ?",
      "cancel": "Annuler",
      "confirmDelete": "Mettre à la corbeille",
      "titleLabel": "Titre (facultatif)",
      "titlePlaceholder": "Donnez un titre court à cette note",
      "contentLabel": "Contenu",
      "contentPlaceholder": "Écrivez quelque chose… plusieurs lignes possibles",
      "saveChanges": "Enregistrer les modifications",
      "stickIt": "Coller la note",
      "saving": "Enregistrement…",
      "backToNotes": "Retour aux notes",
      "timeJustNow": "à l’instant",
      "timeMinutes": "min",
      "timeHours": "h",
      "timeDays": "j",
      "dateLocale": "fr-FR",
      "noteCount": "notes",
      "localOnly": "Données enregistrées uniquement sur cet appareil",
      "dshHint": "Vous pouvez aussi dire à DSH : « Ajoute ça à mes pense-bêtes. »",
      "share": "Envoyer vers une discussion",
      "shareTitle": "Envoyer cette note vers une autre discussion",
      "shareHint": "Elle sera placée dans la zone de saisie de la discussion cible comme brouillon non envoyé. Le brouillon se termine par l’ID de la note et le chemin de l’index local pour que la discussion destinataire puisse retrouver sa source.",
      "shareSearch": "Rechercher des discussions…",
      "shareEmpty": "Aucune autre discussion trouvée",
      "shareUntitled": "Discussion sans titre",
      "shareBlank": "Discussion vide",
      "shareSending": "Placement…",
      "shareSentPrefix": "Envoyé vers « ",
      "shareSentSuffix": " » — le contenu est dans la zone de saisie, en brouillon non envoyé.",
      "shareFailed": "Impossible d’envoyer la note vers cette discussion. Réessayez.",
      "shareBlocked": "Cette discussion ne peut pas accepter de brouillon pour le moment. Réessayez.",
      "shareTargetChanged": "Cette discussion a été archivée ou a quitté cet espace de travail. Choisissez-en une autre.",
      "shareNavFailed": "Le brouillon a été ajouté, mais la navigation automatique a échoué. Ouvrez cette discussion depuis la barre latérale.",
      "shareBadge": "Pense-bête",
      "shareSourceLabel": "Source du pense-bête DSH",
      "shareIndexLabel": "Index",
      "shareFootHint": "Écrit seulement un brouillon — jamais envoyé automatiquement",
      "openSidebar": "Ouvrir dans la barre latérale",
      "details": "Détails",
      "inlineEmpty": "Aucun pense-bête pour le moment",
      "inlineEmptyHint": "Écrivez une note ici ou ouvrez la barre latérale pour tout voir.",
      "inlineLoading": "Chargement des pense-bêtes…",
      "syncIssue": "Synchronisation interrompue — nouvelle tentative…",
      "retry": "Réessayer",
      "loading": "Chargement des pense-bêtes…",
      "loadFailed": "Impossible de charger les pense-bêtes. Réessayez.",
      "saveFailed": "L’action n’a pas abouti. Réessayez.",
      "networkError": "Impossible de joindre le service de pense-bêtes",
      "errEmpty": "Un pense-bête ne peut pas être vide",
      "errContentLong": "Le contenu est trop long (6000 caractères maximum)",
      "errTitleLong": "Le titre est trop long (120 caractères maximum)",
      "errColorNotFound": "Cette catégorie n’existe plus. Choisissez-en une autre.",
      "errNoteNotFound": "Ce pense-bête n’existe plus. Il a peut-être été supprimé.",
      "errCategoryInUse": "Des notes utilisent encore cette catégorie (y compris dans la corbeille). Changez-les de catégorie ou supprimez-les définitivement d’abord.",
      "errCategoryMin": "Au moins une catégorie doit rester",
      "errCategoryLimit": "Limite de catégories atteinte (24)",
      "errNoteLimit": "Les pense-bêtes sont pleins (100)",
      "errCategoryNameEmpty": "Le nom de la catégorie ne peut pas être vide",
      "errCategoryNameLong": "Le nom de la catégorie est trop long (40 caractères maximum)",
      "errInvalidColor": "Le format de la couleur est invalide",
      "errNothing": "Rien à mettre à jour",
      "errForbidden": "Accès au service de pense-bêtes non autorisé",
      "errAuth": "Le service de pense-bêtes n’est pas encore prêt. Réessayez dans un instant.",
      "errGeneric": "L’action n’a pas abouti. Réessayez.",
      "defaultUrgent": "Urgent · P0",
      "defaultImportant": "Important · À faire",
      "defaultProgress": "En cours · Info",
      "defaultDone": "Terminé · Confirmé",
      "defaultIdea": "Idée · Plus tard",
      "defaultNote": "Normal · Remarque",
      "searchPlaceholder": "Rechercher des notes…",
      "searchClear": "Effacer la recherche",
      "searchEmptyTitle": "Aucune note correspondante",
      "searchEmptyHint": "Essayez un autre mot-clé ou effacez la recherche pour afficher toutes les notes.",
      "sortLabel": "Trier par",
      "sortUpdatedDesc": "Modifiées récemment",
      "sortUpdatedAsc": "Modifiées il y a longtemps",
      "sortCreatedDesc": "Créées récemment",
      "sortCreatedAsc": "Créées en premier",
      "sortTitleAsc": "Titre A–Z",
      "sortDueAsc": "Échéance la plus proche",
      "dueInputLabel": "Rappel (facultatif)",
      "dueClear": "Effacer le rappel",
      "dueBadge": "Échéance : {when}",
      "overdueBadge": "En retard : {when}",
      "trash": "Corbeille",
      "trashEmptyTitle": "La corbeille est vide",
      "trashEmptyHint": "Les notes supprimées arrivent d’abord ici. Vous pouvez les restaurer ou les supprimer définitivement.",
      "restore": "Restaurer",
      "deletedAt": "Supprimée le {when}",
      "deleteForever": "Supprimer définitivement",
      "deleteForeverConfirm": "Supprimer définitivement cette note ? Cette action est irréversible.",
      "emptyTrash": "Vider la corbeille",
      "emptyTrashConfirm": "Vider toutes les notes de la corbeille ? Cette action est irréversible.",
      "errTrashLimit": "La corbeille est pleine (max 100). Supprimez définitivement quelques notes d’abord.",
      "errTrashNoteNotFound": "Cette note supprimée est introuvable. Elle a peut-être été restaurée ou supprimée définitivement.",
      "errInvalidDue": "La date du rappel est invalide. Veuillez la choisir à nouveau.",
    }

    const de = {
      "title": "Haftnotizen",
      "guideTitle": "Haftnotizen",
      "guideDescription": "Wichtige Punkte, To-dos und DSH-Erinnerungen als farbige Haftnotizen sammeln",
      "subtitle": "Wichtiges direkt neben dem Gespräch notieren. Neue Notiz anlegen oder weiterblättern.",
      "newNote": "Neue Notiz",
      "newNoteTitle": "Neue Notiz schreiben",
      "editNote": "Notiz bearbeiten",
      "categories": "Kategorien",
      "categoriesTitle": "Kategorien & Farben",
      "categoriesHint": "Gib jeder Farbe eine Bedeutung – Priorität, Status, Thema oder was zu deinem Arbeitsablauf passt. Klicke auf ein Farbfeld, um die Farbe zu ändern; Namen bearbeiten und mit der Eingabetaste oder beim Verlassen des Felds speichern.",
      "addCategory": "Kategorie hinzufügen",
      "newCategoryPlaceholder": "z. B. Diese Woche, Wartet auf Antwort, Ideen",
      "categoryName": "Kategoriename",
      "pickColor": "Farbe wählen",
      "colorMeaning": "Kategoriefarbe",
      "deleteCategory": "Kategorie löschen",
      "deleteCategoryConfirm": "Löschen bestätigen",
      "deleteCategoryCancel": "Abbrechen",
      "categoryInUse": "Notizen verwenden diese Kategorie noch – ordne sie zuerst neu zu",
      "categoryMin": "Mindestens eine Kategorie muss bleiben",
      "categoryLimitReached": "Kategorienlimit erreicht (24)",
      "deckLabel": "Stapel Haftnotizen",
      "prev": "Vorherige Notiz",
      "next": "Nächste Notiz",
      "goToNote": "Zu Notiz {number} springen",
      "emptyTitle": "Noch keine Haftnotizen",
      "emptyHint": "Klicke auf „Neue Notiz“, um eine zu schreiben, oder sag DSH: „Schreib das auf meine Haftnotizen.“",
      "emptyAction": "Erste Notiz schreiben",
      "byUser": "Ich",
      "byDsh": "DSH",
      "pin": "Anheften",
      "pinTitle": "Nach oben verschieben",
      "unpin": "Anheftung lösen",
      "edit": "Bearbeiten",
      "delete": "Löschen",
      "deleteConfirm": "Diese Notiz in den Papierkorb verschieben?",
      "cancel": "Abbrechen",
      "confirmDelete": "In Papierkorb",
      "titleLabel": "Titel (optional)",
      "titlePlaceholder": "Kurzer Titel für diese Notiz",
      "contentLabel": "Inhalt",
      "contentPlaceholder": "Schreib etwas … mehrere Zeilen möglich",
      "saveChanges": "Änderungen speichern",
      "stickIt": "Anhängen",
      "saving": "Wird gespeichert…",
      "backToNotes": "Zurück zu den Notizen",
      "timeJustNow": "gerade eben",
      "timeMinutes": "Min.",
      "timeHours": "Std.",
      "timeDays": "Tage",
      "dateLocale": "de-DE",
      "noteCount": "Notizen",
      "localOnly": "Nur auf diesem Gerät gespeichert",
      "dshHint": "Du kannst DSH auch sagen: „Füge das meinen Haftnotizen hinzu.“",
      "share": "An Chat senden",
      "shareTitle": "Diese Notiz an einen anderen Chat senden",
      "shareHint": "Sie wird als ungesendeter Entwurf in das Eingabefeld des Ziel-Chats eingefügt. Am Ende stehen die Notiz-ID und der lokale Indexpfad, damit der Empfänger-Chat die Quelle nachschlagen kann.",
      "shareSearch": "Chats durchsuchen…",
      "shareEmpty": "Keine weiteren Chats gefunden",
      "shareUntitled": "Unbenannter Chat",
      "shareBlank": "Leerer Chat",
      "shareSending": "Wird eingefügt…",
      "shareSentPrefix": "An „",
      "shareSentSuffix": "“ gesendet. Der Inhalt steht als ungesendeter Entwurf im Eingabefeld.",
      "shareFailed": "Die Notiz konnte nicht an diesen Chat gesendet werden. Bitte versuche es erneut.",
      "shareBlocked": "Dieser Chat kann gerade keinen Entwurf aufnehmen. Bitte versuche es erneut.",
      "shareTargetChanged": "Dieser Chat wurde archiviert oder hat diesen Arbeitsbereich verlassen. Bitte wähle einen anderen Chat.",
      "shareNavFailed": "Der Entwurf wurde eingefügt, aber die automatische Navigation ist fehlgeschlagen. Öffne diesen Chat über die Seitenleiste.",
      "shareBadge": "Haftnotiz",
      "shareSourceLabel": "DSH-Haftnotizquelle",
      "shareIndexLabel": "Index",
      "shareFootHint": "Nur ein Entwurf – wird nie automatisch gesendet",
      "openSidebar": "In Seitenleiste öffnen",
      "details": "Details",
      "inlineEmpty": "Noch keine Haftnotizen",
      "inlineEmptyHint": "Schreib hier eine Notiz oder öffne die Seitenleiste für alle Notizen.",
      "inlineLoading": "Haftnotizen werden geladen…",
      "syncIssue": "Synchronisierung unterbrochen – neuer Versuch…",
      "retry": "Erneut versuchen",
      "loading": "Haftnotizen werden geladen…",
      "loadFailed": "Haftnotizen konnten nicht geladen werden. Bitte erneut versuchen.",
      "saveFailed": "Das hat nicht geklappt. Bitte versuche es erneut.",
      "networkError": "Der Haftnotizendienst ist nicht erreichbar",
      "errEmpty": "Eine Haftnotiz darf nicht leer sein",
      "errContentLong": "Der Inhalt ist zu lang (max. 6000 Zeichen)",
      "errTitleLong": "Der Titel ist zu lang (max. 120 Zeichen)",
      "errColorNotFound": "Diese Kategorie existiert nicht mehr. Wähle eine andere.",
      "errNoteNotFound": "Diese Haftnotiz existiert nicht mehr. Sie wurde möglicherweise gelöscht.",
      "errCategoryInUse": "Einige Notizen nutzen diese Kategorie noch (auch im Papierkorb). Ändere sie oder lösche sie zuerst endgültig.",
      "errCategoryMin": "Mindestens eine Kategorie muss bleiben",
      "errCategoryLimit": "Kategorienlimit erreicht (24)",
      "errNoteLimit": "Die Haftnotizen sind voll (100)",
      "errCategoryNameEmpty": "Der Kategoriename darf nicht leer sein",
      "errCategoryNameLong": "Der Kategoriename ist zu lang (max. 40 Zeichen)",
      "errInvalidColor": "Ungültiges Farbformat",
      "errNothing": "Es gibt nichts zu aktualisieren",
      "errForbidden": "Keine Berechtigung für den Haftnotizendienst",
      "errAuth": "Der Haftnotizendienst ist noch nicht bereit. Bitte gleich erneut versuchen.",
      "errGeneric": "Das hat nicht geklappt. Bitte versuche es erneut.",
      "defaultUrgent": "Dringend · P0",
      "defaultImportant": "Wichtig · Offen",
      "defaultProgress": "In Arbeit · Info",
      "defaultDone": "Erledigt · Bestätigt",
      "defaultIdea": "Idee · Später",
      "defaultNote": "Normal · Notiz",
      "searchPlaceholder": "Notizen durchsuchen…",
      "searchClear": "Suche löschen",
      "searchEmptyTitle": "Keine passenden Notizen",
      "searchEmptyHint": "Versuche es mit einem anderen Suchbegriff oder lösche die Suche, um alle Notizen zu sehen.",
      "sortLabel": "Sortieren nach",
      "sortUpdatedDesc": "Zuletzt bearbeitet",
      "sortUpdatedAsc": "Am längsten nicht bearbeitet",
      "sortCreatedDesc": "Neueste zuerst",
      "sortCreatedAsc": "Älteste zuerst",
      "sortTitleAsc": "Titel A–Z",
      "sortDueAsc": "Nächste Fälligkeit",
      "dueInputLabel": "Erinnerungszeit (optional)",
      "dueClear": "Erinnerungszeit löschen",
      "dueBadge": "Fällig: {when}",
      "overdueBadge": "Überfällig: {when}",
      "trash": "Papierkorb",
      "trashEmptyTitle": "Der Papierkorb ist leer",
      "trashEmptyHint": "Gelöschte Notizen landen zuerst hier. Du kannst sie wiederherstellen oder endgültig löschen.",
      "restore": "Wiederherstellen",
      "deletedAt": "Gelöscht: {when}",
      "deleteForever": "Endgültig löschen",
      "deleteForeverConfirm": "Diese Notiz endgültig löschen? Das kann nicht rückgängig gemacht werden.",
      "emptyTrash": "Papierkorb leeren",
      "emptyTrashConfirm": "Alle Notizen im Papierkorb endgültig löschen? Das kann nicht rückgängig gemacht werden.",
      "errTrashLimit": "Der Papierkorb ist voll (max. 100). Lösche zuerst einige Notizen endgültig.",
      "errTrashNoteNotFound": "Diese gelöschte Notiz wurde nicht gefunden. Sie wurde möglicherweise wiederhergestellt oder endgültig gelöscht.",
      "errInvalidDue": "Die Erinnerungszeit ist ungültig. Bitte wähle sie erneut.",
    }

    const ru = {
      "title": "Стикеры",
      "guideTitle": "Стикеры",
      "guideDescription": "Сохраняйте ключевые мысли, задачи и напоминания DSH в виде красочной стопки стикеров",
      "subtitle": "Закрепляйте важное рядом с перепиской. Добавьте заметку или перелистните к следующей.",
      "newNote": "Новый стикер",
      "newNoteTitle": "Написать новый стикер",
      "editNote": "Редактировать стикер",
      "categories": "Категории",
      "categoriesTitle": "Категории и цвета",
      "categoriesHint": "Задайте каждому цвету значение: приоритет, статус, тему или что удобно. Нажмите на образец, чтобы сменить цвет; переименуйте и нажмите Enter или просто уйдите из поля, чтобы сохранить.",
      "addCategory": "Добавить категорию",
      "newCategoryPlaceholder": "например: На этой неделе, Ждём ответа, Идеи",
      "categoryName": "Название категории",
      "pickColor": "Выбрать цвет",
      "colorMeaning": "Цвет категории",
      "deleteCategory": "Удалить категорию",
      "deleteCategoryConfirm": "Подтвердить удаление",
      "deleteCategoryCancel": "Отмена",
      "categoryInUse": "В этой категории ещё есть стикеры — сначала перенесите их в другие",
      "categoryMin": "Должна остаться хотя бы одна категория",
      "categoryLimitReached": "Достигнут лимит категорий (24)",
      "deckLabel": "Стопка стикеров",
      "prev": "Предыдущий стикер",
      "next": "Следующий стикер",
      "goToNote": "Перейти к стикеру {number}",
      "emptyTitle": "Стикеров пока нет",
      "emptyHint": "Нажмите «Новый стикер», чтобы написать его, или скажите DSH: «Добавь это в мои стикеры».",
      "emptyAction": "Написать первый стикер",
      "byUser": "Я",
      "byDsh": "DSH",
      "pin": "Закрепить",
      "pinTitle": "Переместить наверх",
      "unpin": "Открепить",
      "edit": "Изменить",
      "delete": "Удалить",
      "deleteConfirm": "Переместить заметку в корзину?",
      "cancel": "Отмена",
      "confirmDelete": "В корзину",
      "titleLabel": "Заголовок (необязательно)",
      "titlePlaceholder": "Дайте стикеру короткий заголовок",
      "contentLabel": "Текст",
      "contentPlaceholder": "Напишите что-нибудь… можно несколько строк",
      "saveChanges": "Сохранить изменения",
      "stickIt": "Прикрепить",
      "saving": "Сохранение…",
      "backToNotes": "Назад к стикерам",
      "timeJustNow": "только что",
      "timeMinutes": "мин назад",
      "timeHours": "ч назад",
      "timeDays": "дн назад",
      "dateLocale": "ru-RU",
      "noteCount": "стикеров",
      "localOnly": "Данные хранятся только на этом устройстве",
      "dshHint": "Также можно сказать DSH: «Добавь это в мои стикеры».",
      "share": "Отправить в чат",
      "shareTitle": "Отправить стикер в другой чат",
      "shareHint": "Он будет помещён в поле ввода выбранного чата как неотправленный черновик. В конце будут ID стикера и путь к локальному индексу, чтобы чат-получатель мог найти источник.",
      "shareSearch": "Поиск чатов…",
      "shareEmpty": "Других чатов не найдено",
      "shareUntitled": "Чат без названия",
      "shareBlank": "Пустой чат",
      "shareSending": "Размещение…",
      "shareSentPrefix": "Отправлено в «",
      "shareSentSuffix": "». Содержимое находится в поле ввода как неотправленный черновик.",
      "shareFailed": "Не удалось отправить стикер в этот чат. Попробуйте ещё раз.",
      "shareBlocked": "Этот чат сейчас не может принять черновик. Попробуйте позже.",
      "shareTargetChanged": "Этот чат был архивирован или перенесён из рабочего пространства. Выберите другой чат.",
      "shareNavFailed": "Черновик добавлен, но автоматический переход не удался. Откройте этот чат в боковой панели.",
      "shareBadge": "Стикер",
      "shareSourceLabel": "Источник стикера DSH",
      "shareIndexLabel": "Индекс",
      "shareFootHint": "Только черновик — автоматически не отправляется",
      "openSidebar": "Открыть в боковой панели",
      "details": "Подробнее",
      "inlineEmpty": "Стикеров пока нет",
      "inlineEmptyHint": "Напишите стикер здесь или откройте боковую панель, чтобы увидеть все.",
      "inlineLoading": "Загрузка стикеров…",
      "syncIssue": "Синхронизация прервана — повторная попытка…",
      "retry": "Повторить",
      "loading": "Загрузка стикеров…",
      "loadFailed": "Не удалось загрузить стикеры. Попробуйте ещё раз.",
      "saveFailed": "Не получилось. Попробуйте ещё раз.",
      "networkError": "Не удаётся подключиться к сервису стикеров",
      "errEmpty": "Стикер не может быть пустым",
      "errContentLong": "Слишком длинный текст (не более 6000 символов)",
      "errTitleLong": "Слишком длинный заголовок (не более 120 символов)",
      "errColorNotFound": "Этой категории больше нет. Выберите другую.",
      "errNoteNotFound": "Этого стикера больше нет. Возможно, он был удалён.",
      "errCategoryInUse": "Эта категория всё ещё используется заметками (в том числе в корзине). Сначала переназначьте или удалите их навсегда.",
      "errCategoryMin": "Должна остаться хотя бы одна категория",
      "errCategoryLimit": "Достигнут лимит категорий (24)",
      "errNoteLimit": "Стикеры заполнены (100)",
      "errCategoryNameEmpty": "Название категории не может быть пустым",
      "errCategoryNameLong": "Слишком длинное название категории (не более 40 символов)",
      "errInvalidColor": "Неверный формат цвета",
      "errNothing": "Нечего обновлять",
      "errForbidden": "Нет доступа к сервису стикеров",
      "errAuth": "Сервис стикеров ещё не готов. Повторите чуть позже.",
      "errGeneric": "Не получилось. Попробуйте ещё раз.",
      "defaultUrgent": "Срочно · P0",
      "defaultImportant": "Важно · Сделать",
      "defaultProgress": "В работе · Инфо",
      "defaultDone": "Готово · Подтверждено",
      "defaultIdea": "Идея · Позже",
      "defaultNote": "Обычная · Заметка",
      "searchPlaceholder": "Поиск заметок…",
      "searchClear": "Очистить поиск",
      "searchEmptyTitle": "Подходящих заметок нет",
      "searchEmptyHint": "Попробуйте другое слово или очистите поиск, чтобы увидеть все заметки.",
      "sortLabel": "Сортировка",
      "sortUpdatedDesc": "Недавно обновлённые",
      "sortUpdatedAsc": "Давно не обновлявшиеся",
      "sortCreatedDesc": "Сначала новые",
      "sortCreatedAsc": "Сначала старые",
      "sortTitleAsc": "Название A–Z",
      "sortDueAsc": "Ближайший срок",
      "dueInputLabel": "Время напоминания (необязательно)",
      "dueClear": "Убрать напоминание",
      "dueBadge": "Срок: {when}",
      "overdueBadge": "Просрочено: {when}",
      "trash": "Корзина",
      "trashEmptyTitle": "Корзина пуста",
      "trashEmptyHint": "Удалённые заметки сначала попадают сюда. Их можно восстановить или удалить навсегда.",
      "restore": "Восстановить",
      "deletedAt": "Удалено: {when}",
      "deleteForever": "Удалить навсегда",
      "deleteForeverConfirm": "Удалить эту заметку навсегда? Это действие нельзя отменить.",
      "emptyTrash": "Очистить корзину",
      "emptyTrashConfirm": "Удалить все заметки из корзины? Это действие нельзя отменить.",
      "errTrashLimit": "Корзина заполнена (максимум 100). Сначала удалите несколько заметок навсегда.",
      "errTrashNoteNotFound": "Удалённая заметка не найдена. Возможно, она уже восстановлена или удалена навсегда.",
      "errInvalidDue": "Неверное время напоминания. Выберите его ещё раз.",
    }

    const pt = {
      "title": "Notas adesivas",
      "guideTitle": "Notas adesivas",
      "guideDescription": "Guarde pontos importantes, tarefas e lembretes do DSH em uma pilha colorida de notas adesivas",
      "subtitle": "Deixe o que importa ao lado da conversa. Adicione uma nota ou passe para a próxima.",
      "newNote": "Nova nota",
      "newNoteTitle": "Escrever uma nova nota",
      "editNote": "Editar nota",
      "categories": "Categorias",
      "categoriesTitle": "Categorias e cores",
      "categoriesHint": "Dê um significado a cada cor: prioridade, status, assunto ou o que combinar com seu fluxo. Clique em uma amostra para mudar a cor; renomeie e pressione Enter ou saia do campo para salvar.",
      "addCategory": "Adicionar categoria",
      "newCategoryPlaceholder": "ex.: Esta semana, Aguardando, Ideias",
      "categoryName": "Nome da categoria",
      "pickColor": "Escolher cor",
      "colorMeaning": "Cor da categoria",
      "deleteCategory": "Excluir categoria",
      "deleteCategoryConfirm": "Confirmar exclusão",
      "deleteCategoryCancel": "Cancelar",
      "categoryInUse": "Ainda há notas usando esta categoria — mude-as de categoria primeiro",
      "categoryMin": "Mantenha pelo menos uma categoria",
      "categoryLimitReached": "Limite de categorias atingido (24)",
      "deckLabel": "Pilha de notas adesivas",
      "prev": "Nota anterior",
      "next": "Próxima nota",
      "goToNote": "Ir para a nota {number}",
      "emptyTitle": "Nenhuma nota adesiva ainda",
      "emptyHint": "Clique em “Nova nota” para escrever uma ou diga ao DSH: “Coloque isto nas minhas notas adesivas.”",
      "emptyAction": "Escrever a primeira nota",
      "byUser": "Eu",
      "byDsh": "DSH",
      "pin": "Fixar",
      "pinTitle": "Mover para o topo",
      "unpin": "Desafixar",
      "edit": "Editar",
      "delete": "Excluir",
      "deleteConfirm": "Mover esta nota para a lixeira?",
      "cancel": "Cancelar",
      "confirmDelete": "Mover para lixeira",
      "titleLabel": "Título (opcional)",
      "titlePlaceholder": "Dê um título curto a esta nota",
      "contentLabel": "Conteúdo",
      "contentPlaceholder": "Escreva algo… várias linhas permitidas",
      "saveChanges": "Salvar alterações",
      "stickIt": "Colar nota",
      "saving": "Salvando…",
      "backToNotes": "Voltar às notas",
      "timeJustNow": "agora mesmo",
      "timeMinutes": "min atrás",
      "timeHours": "h atrás",
      "timeDays": "d atrás",
      "dateLocale": "pt-BR",
      "noteCount": "notas",
      "localOnly": "Dados salvos apenas neste dispositivo",
      "dshHint": "Você também pode dizer ao DSH: “Adicione isto às minhas notas adesivas.”",
      "share": "Enviar para conversa",
      "shareTitle": "Enviar esta nota para outra conversa",
      "shareHint": "Ela será colocada na caixa de entrada da conversa de destino como rascunho ainda não enviado. O rascunho termina com o ID da nota e o caminho do índice local para que a conversa destinatária possa consultar a origem.",
      "shareSearch": "Pesquisar conversas…",
      "shareEmpty": "Nenhuma outra conversa encontrada",
      "shareUntitled": "Conversa sem título",
      "shareBlank": "Conversa em branco",
      "shareSending": "Colocando…",
      "shareSentPrefix": "Enviado para “",
      "shareSentSuffix": "”. Está na caixa de entrada como rascunho ainda não enviado.",
      "shareFailed": "Não foi possível enviar a nota para essa conversa. Tente novamente.",
      "shareBlocked": "Essa conversa não pode aceitar um rascunho agora. Tente novamente.",
      "shareTargetChanged": "Essa conversa foi arquivada ou saiu deste espaço de trabalho. Escolha outra conversa.",
      "shareNavFailed": "O rascunho foi adicionado, mas a navegação automática falhou. Abra essa conversa pela barra lateral.",
      "shareBadge": "Nota adesiva",
      "shareSourceLabel": "Origem da nota adesiva do DSH",
      "shareIndexLabel": "Índice",
      "shareFootHint": "Só grava um rascunho — nunca é enviado automaticamente",
      "openSidebar": "Abrir na barra lateral",
      "details": "Detalhes",
      "inlineEmpty": "Nenhuma nota adesiva ainda",
      "inlineEmptyHint": "Escreva uma nota aqui ou abra a barra lateral para ver todas.",
      "inlineLoading": "Carregando notas adesivas…",
      "syncIssue": "Sincronização interrompida — tentando novamente…",
      "retry": "Tentar novamente",
      "loading": "Carregando notas adesivas…",
      "loadFailed": "Não foi possível carregar as notas adesivas. Tente novamente.",
      "saveFailed": "Não deu certo. Tente novamente.",
      "networkError": "Não é possível conectar ao serviço de notas adesivas",
      "errEmpty": "Uma nota adesiva não pode ficar vazia",
      "errContentLong": "O conteúdo é longo demais (máximo de 6000 caracteres)",
      "errTitleLong": "O título é longo demais (máximo de 120 caracteres)",
      "errColorNotFound": "Essa categoria não existe mais. Escolha outra.",
      "errNoteNotFound": "Essa nota adesiva não existe mais. Ela pode ter sido excluída.",
      "errCategoryInUse": "Ainda há notas usando esta categoria (incluindo na lixeira). Reatribua-as ou exclua-as definitivamente primeiro.",
      "errCategoryMin": "Pelo menos uma categoria deve permanecer",
      "errCategoryLimit": "Limite de categorias atingido (24)",
      "errNoteLimit": "As notas adesivas estão cheias (100)",
      "errCategoryNameEmpty": "O nome da categoria não pode ficar vazio",
      "errCategoryNameLong": "O nome da categoria é longo demais (máximo de 40 caracteres)",
      "errInvalidColor": "Formato de cor inválido",
      "errNothing": "Nada para atualizar",
      "errForbidden": "Sem permissão para usar o serviço de notas adesivas",
      "errAuth": "O serviço de notas adesivas ainda não está pronto. Tente novamente em instantes.",
      "errGeneric": "Não deu certo. Tente novamente.",
      "defaultUrgent": "Urgente · P0",
      "defaultImportant": "Importante · A fazer",
      "defaultProgress": "Em andamento · Info",
      "defaultDone": "Concluído · Confirmado",
      "defaultIdea": "Ideia · Depois",
      "defaultNote": "Normal · Nota",
      "searchPlaceholder": "Pesquisar notas…",
      "searchClear": "Limpar pesquisa",
      "searchEmptyTitle": "Nenhuma nota encontrada",
      "searchEmptyHint": "Tente outra palavra-chave ou limpe a pesquisa para ver todas as notas.",
      "sortLabel": "Ordenar por",
      "sortUpdatedDesc": "Atualizadas recentemente",
      "sortUpdatedAsc": "Atualizadas há mais tempo",
      "sortCreatedDesc": "Criadas recentemente",
      "sortCreatedAsc": "Criadas primeiro",
      "sortTitleAsc": "Título A–Z",
      "sortDueAsc": "Prazo mais próximo",
      "dueInputLabel": "Horário do lembrete (opcional)",
      "dueClear": "Limpar lembrete",
      "dueBadge": "Prazo: {when}",
      "overdueBadge": "Atrasada: {when}",
      "trash": "Lixeira",
      "trashEmptyTitle": "A lixeira está vazia",
      "trashEmptyHint": "As notas excluídas chegam aqui primeiro. Você pode restaurá-las ou excluí-las definitivamente.",
      "restore": "Restaurar",
      "deletedAt": "Excluída em {when}",
      "deleteForever": "Excluir definitivamente",
      "deleteForeverConfirm": "Excluir esta nota definitivamente? Não é possível desfazer.",
      "emptyTrash": "Esvaziar lixeira",
      "emptyTrashConfirm": "Excluir todas as notas da lixeira? Não é possível desfazer.",
      "errTrashLimit": "A lixeira está cheia (máx. 100). Exclua definitivamente algumas notas primeiro.",
      "errTrashNoteNotFound": "Essa nota excluída não foi encontrada. Talvez tenha sido restaurada ou excluída definitivamente.",
      "errInvalidDue": "O horário do lembrete é inválido. Escolha novamente.",
    }

    const ICONS = {
      note: [
        ['path', { d: 'M6 3h8.5L19 7.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z' }],
        ['path', { d: 'M14.5 3v4.5H19' }],
        ['path', { d: 'M8 12h7M8 16h4.5' }],
      ],
      plus: [['path', { d: 'M12 5v14M5 12h14' }]],
      close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
      check: [['path', { d: 'M5 12.5l4.2 4.2L19 7' }]],
      left: [['path', { d: 'M15 5l-7 7 7 7' }]],
      right: [['path', { d: 'M9 5l7 7-7 7' }]],
      back: [['path', { d: 'M19 12H5M11 6l-6 6 6 6' }]],
      tag: [
        ['path', { d: 'M20.6 13.4 12 22l-9-9V4h9l8.6 8.6a2 2 0 0 1 0 2.8Z' }],
        ['circle', { cx: '7.5', cy: '8.5', r: '1.3', fill: 'currentColor', stroke: 'none' }],
      ],
      edit: [
        ['path', { d: 'M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z' }],
        ['path', { d: 'M13.5 6.5l3 3' }],
      ],
      trash: [
        ['path', { d: 'M4 7h16M9 7V4h6v3M6 7l1 12.5A2 2 0 0 0 9 21h6a2 2 0 0 0 2-1.5L18 7' }],
        ['path', { d: 'M10 11v6M14 11v6' }],
      ],
      pin: [['path', { d: 'M12 20V5M6 11l6-6 6 6' }]],
      unpin: [['path', { d: 'M12 4v15M6 13l6 6 6-6' }]],
      sort: [
        ['path', { d: 'M4 7h10M4 12h7M4 17h4' }],
        ['path', { d: 'M17 5v14M14 8l3-3 3 3M14 16l3 3 3-3' }],
      ],
      clock: [
        ['circle', { cx: '12', cy: '12', r: '8.5' }],
        ['path', { d: 'M12 7.2v5l3.2 2' }],
      ],
      restore: [
        ['path', { d: 'M4 12a8 8 0 1 0 2.5-5.8' }],
        ['path', { d: 'M4 4.5V9h4.5' }],
      ],
      user: [
        ['circle', { cx: '12', cy: '8', r: '3.5' }],
        ['path', { d: 'M5 20c.6-3.7 3.3-5.8 7-5.8s6.4 2.1 7 5.8' }],
      ],
      sparkles: [
        ['path', { d: 'M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z' }],
        ['path', { d: 'M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z' }],
      ],
      shield: [
        ['path', { d: 'M12 21s7-3.7 7-9.2V5.5L12 3 5 5.5V11.8C5 17.3 12 21 12 21Z' }],
        ['path', { d: 'M9 12l2.2 2.2L15.5 10' }],
      ],
      retry: [
        ['path', { d: 'M20 11a8 8 0 1 0-2 6.3' }],
        ['path', { d: 'M20 5v6h-6' }],
      ],
      send: [
        ['path', { d: 'M21 3 10.5 13.5' }],
        ['path', { d: 'M21 3l-6.5 18-4-8.5L2 8.5 21 3Z' }],
      ],
      search: [
        ['circle', { cx: '11', cy: '11', r: '7' }],
        ['path', { d: 'm20 20-4.2-4.2' }],
      ],
      chat: [
        ['path', { d: 'M4 5h16v11H9l-5 4V5Z' }],
        ['path', { d: 'M8 9h8M8 12h5' }],
      ],
      external: [
        ['path', { d: 'M14 4h6v6' }],
        ['path', { d: 'M20 4 11 13' }],
        ['path', { d: 'M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6' }],
      ],
    }

    const ERROR_KEYS = {
      EMPTY_CONTENT: 'errEmpty',
      CONTENT_TOO_LONG: 'errContentLong',
      TITLE_TOO_LONG: 'errTitleLong',
      COLOR_NOT_FOUND: 'errColorNotFound',
      CATEGORY_NOT_FOUND: 'errColorNotFound',
      NOTE_NOT_FOUND: 'errNoteNotFound',
      CATEGORY_IN_USE: 'errCategoryInUse',
      CATEGORY_MIN: 'errCategoryMin',
      CATEGORY_LIMIT: 'errCategoryLimit',
      NOTE_LIMIT: 'errNoteLimit',
      TRASH_LIMIT: 'errTrashLimit',
      TRASH_NOTE_NOT_FOUND: 'errTrashNoteNotFound',
      INVALID_DUE_AT: 'errInvalidDue',
      CATEGORY_NAME_EMPTY: 'errCategoryNameEmpty',
      CATEGORY_NAME_TOO_LONG: 'errCategoryNameLong',
      INVALID_COLOR: 'errInvalidColor',
      NOTHING_TO_UPDATE: 'errNothing',
      NETWORK_ERROR: 'networkError',
      BAD_RESPONSE: 'networkError',
      FORBIDDEN: 'errForbidden',
      AUTH_UNAVAILABLE: 'errAuth',
      INTERNAL: 'errGeneric',
      BAD_REQUEST: 'errGeneric',
      BODY_TOO_LARGE: 'errGeneric',
      INVALID_JSON: 'errGeneric',
    }

    function Icon({ name, size = 16 }) {
      const parts = ICONS[name] || []
      return h(
        'svg',
        {
          className: 'dsn-icon',
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        parts.map(([tag, attrs], index) => h(tag, { key: index, ...attrs })),
      )
    }

    class ApiError extends Error {
      constructor(code, message) {
        super(message)
        this.name = 'ApiError'
        this.code = code
      }
    }

    function directoryBase(baseUrl) {
      try {
        const url = new URL(baseUrl || 'http://dsh.internal/')
        url.search = ''
        url.hash = ''
        if (!url.pathname.endsWith('/')) url.pathname += '/'
        return url.href
      } catch {
        return 'http://dsh.internal/'
      }
    }

    function apiUrl(endpoint) {
      return new URL('sticky-notes/api/' + endpoint, directoryBase(document.baseURI)).href
    }

    async function api(endpoint, body, signal) {
      let response
      try {
        response = await fetch(apiUrl(endpoint), {
          method: 'POST',
          credentials: 'same-origin',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body || {}),
          signal,
        })
      } catch (error) {
        if (error?.name === 'AbortError') throw error
        throw new ApiError('NETWORK_ERROR', 'Unable to reach the sticky-notes service.')
      }
      let parsed
      try {
        parsed = await response.json()
      } catch {
        throw new ApiError('BAD_RESPONSE', 'The sticky-notes service returned an invalid response.')
      }
      if (!response.ok || parsed === null || typeof parsed !== 'object' || parsed.ok !== true) {
        const failure = parsed && typeof parsed === 'object' && parsed.error ? parsed.error : {}
        throw new ApiError(failure.code || ('HTTP_' + response.status), failure.message || 'Request failed.')
      }
      return parsed.value
    }

    function errorText(error, t) {
      const code = error && typeof error === 'object' ? error.code : undefined
      const key = ERROR_KEYS[code]
      if (key !== undefined) return t(key)
      if (error && typeof error.message === 'string' && error.message !== '') return error.message
      return t('saveFailed')
    }

    function relativeTime(iso, t, now = Date.now()) {
      const parsed = Date.parse(iso)
      if (!Number.isFinite(parsed)) return ''
      const diff = Math.max(0, now - parsed)
      const minutes = Math.floor(diff / 60000)
      if (minutes < 1) return t('timeJustNow')
      try {
        const rtf = new Intl.RelativeTimeFormat(t('dateLocale') || 'en-US', { numeric: 'always', style: 'short' })
        if (minutes < 60) return rtf.format(-minutes, 'minute')
        const hours = Math.floor(minutes / 60)
        if (hours < 24) return rtf.format(-hours, 'hour')
        const days = Math.floor(hours / 24)
        if (days < 7) return rtf.format(-days, 'day')
      } catch {
        // Fall through to an absolute date when Intl.RelativeTimeFormat is unavailable.
      }
      const date = new Date(parsed)
      try {
        const options = { month: 'short', day: 'numeric' }
        if (date.getFullYear() !== new Date(now).getFullYear()) options.year = 'numeric'
        return date.toLocaleDateString(t('dateLocale') || 'zh-CN', options)
      } catch {
        return date.toLocaleDateString()
      }
    }

    function fullTime(iso, t) {
      try {
        return new Date(iso).toLocaleString(t('dateLocale') || 'zh-CN')
      } catch {
        return String(iso)
      }
    }

    function formatDateTime(iso, t) {
      const date = new Date(iso)
      if (!Number.isFinite(date.getTime())) return ''
      try {
        return date.toLocaleString(t('dateLocale') || 'zh-CN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      } catch {
        return date.toLocaleString()
      }
    }

    function toDateTimeLocal(iso) {
      if (typeof iso !== 'string' || iso === '') return ''
      const date = new Date(iso)
      if (!Number.isFinite(date.getTime())) return ''
      const pad = value => String(value).padStart(2, '0')
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
    }

    function fromDateTimeLocal(value) {
      if (typeof value !== 'string' || value.trim() === '') return null
      const date = new Date(value)
      return Number.isFinite(date.getTime()) ? date.toISOString() : undefined
    }

    function dueInfo(note, t, now = Date.now()) {
      if (!note || typeof note.dueAt !== 'string') return null
      const parsed = Date.parse(note.dueAt)
      if (!Number.isFinite(parsed)) return null
      const overdue = parsed < now
      const when = formatDateTime(note.dueAt, t)
      return { overdue, text: t(overdue ? 'overdueBadge' : 'dueBadge', { when }) }
    }

    function useNow(intervalMs = 30000) {
      const [now, setNow] = useState(() => Date.now())
      useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), intervalMs)
        return () => clearInterval(timer)
      }, [intervalMs])
      return now
    }

    const SORT_MODES = ['updated_desc', 'updated_asc', 'created_desc', 'created_asc', 'title_asc', 'due_asc']
    const SORT_MODE_KEYS = {
      updated_desc: 'sortUpdatedDesc',
      updated_asc: 'sortUpdatedAsc',
      created_desc: 'sortCreatedDesc',
      created_asc: 'sortCreatedAsc',
      title_asc: 'sortTitleAsc',
      due_asc: 'sortDueAsc',
    }

    function selectVisibleNotes(notes, query, sortMode, paletteById, t) {
      const needle = String(query || '').trim().toLocaleLowerCase()
      const mode = SORT_MODES.includes(sortMode) ? sortMode : 'updated_desc'
      const matched = (notes || []).filter(note => {
        if (needle === '') return true
        const category = categoryOf(note, paletteById)
        return [
          note.title || '',
          note.content || '',
          note.colorId || '',
          categoryLabel(category, t),
          category?.name || '',
        ].some(value => String(value).toLocaleLowerCase().includes(needle))
      })
      const locale = t('dateLocale') || undefined
      const time = note => Date.parse(note.updatedAt)
      const compareTitle = (a, b) => {
        const aTitle = String(a.title || '').trim()
        const bTitle = String(b.title || '').trim()
        if (aTitle === '' || bTitle === '') {
          if (aTitle === bTitle) return 0
          return aTitle === '' ? 1 : -1
        }
        return aTitle.localeCompare(bTitle, locale, { numeric: true, sensitivity: 'base' })
      }
      const compare = (a, b) => {
        const aPinned = typeof a.pinnedAt === 'string'
        const bPinned = typeof b.pinnedAt === 'string'
        if (aPinned !== bPinned) return aPinned ? -1 : 1
        let delta = 0
        if (mode === 'title_asc') {
          delta = compareTitle(a, b)
        } else if (mode === 'due_asc') {
          const aTime = typeof a.dueAt === 'string' ? Date.parse(a.dueAt) : NaN
          const bTime = typeof b.dueAt === 'string' ? Date.parse(b.dueAt) : NaN
          const aHas = Number.isFinite(aTime)
          const bHas = Number.isFinite(bTime)
          if (aHas !== bHas) delta = aHas ? -1 : 1
          else if (aHas && aTime !== bTime) delta = aTime - bTime
        } else {
          const field = mode.startsWith('created') ? 'createdAt' : 'updatedAt'
          const aTime = Date.parse(a[field])
          const bTime = Date.parse(b[field])
          if (Number.isFinite(aTime) && Number.isFinite(bTime) && aTime !== bTime) {
            delta = mode.endsWith('_asc') ? aTime - bTime : bTime - aTime
          }
        }
        if (delta !== 0) return delta
        const aUpdated = time(a)
        const bUpdated = time(b)
        if (Number.isFinite(aUpdated) && Number.isFinite(bUpdated) && aUpdated !== bUpdated) {
          return bUpdated - aUpdated
        }
        return 0
      }
      return matched
        .map((note, index) => ({ note, index }))
        .sort((a, b) => compare(a.note, b.note) || a.index - b.index)
        .map(entry => entry.note)
    }

    function colorOf(note, paletteById) {
      const category = paletteById.get(note.colorId)
      return category?.color || '#64748b'
    }

    function categoryOf(note, paletteById) {
      return paletteById.get(note.colorId) || { id: note.colorId, name: note.colorId, color: '#64748b' }
    }

    function categoryLabel(category, t) {
      if (!category) return ''
      if (typeof category.nameKey === 'string' && category.nameKey !== '') {
        const localized = t(category.nameKey)
        if (typeof localized === 'string' && localized !== '' && localized !== category.nameKey) return localized
      }
      return category.name || category.id || ''
    }

    function localizedCount(count, t) {
      const locale = t('dateLocale') || 'en-US'
      const forms = NOTE_COUNT_FORMS[locale] || NOTE_COUNT_FORMS['en-US']
      let form = forms.other
      try {
        const rule = new Intl.PluralRules(locale).select(count)
        if (forms[rule]) form = forms[rule]
      } catch {
        // Keep the language's general plural form.
      }
      return `${count} ${form}`
    }

    function suggestedColor(palette) {
      const used = new Set((palette || []).map(item => String(item.color || '').toLowerCase()))
      return SUGGESTED_COLORS.find(color => !used.has(color)) || SUGGESTED_COLORS[(palette || []).length % SUGGESTED_COLORS.length]
    }

    function defaultColorId(palette) {
      const chosen = (palette || []).find(item => item.id === 'note') || (palette || [])[(palette || []).length - 1] || (palette || [])[0]
      return chosen ? chosen.id : ''
    }

    function promptForNote(note, category, t, indexFile) {
      const label = `${t('shareBadge')} · ${categoryLabel(category, t)}`
      const lines = [`[${label}]`]
      if (note.title && note.title.trim() !== '') lines.push(note.title.trim())
      lines.push(note.content)
      const body = lines.join('\n\n')
      if (typeof indexFile !== 'string' || indexFile.trim() === '') return body
      return `${body}\n\n---\n${t('shareSourceLabel')} · ID: ${note.id}\n${t('shareIndexLabel')}: ${indexFile.trim()}`
    }

    const CSS = `
.dsn-root{
  --dsn-text:var(--dsw-alias-label-primary,#1f2937);
  --dsn-text-2:var(--dsw-alias-label-secondary,#475569);
  --dsn-text-3:var(--dsw-alias-label-tertiary,#64748b);
  --dsn-border:var(--dsw-alias-border-l1,rgba(15,23,42,.11));
  --dsn-card:var(--dsw-alias-card-fill,#ffffff);
  --dsn-hover:var(--dsw-alias-interactive-bg-hover,rgba(15,23,42,.055));
  --dsn-danger:var(--dsw-alias-state-error-primary,#dc2626);
  --dsn-warn:var(--dsw-alias-state-warn-primary,#b45309);
  box-sizing:border-box;width:100%;min-height:100%;container-type:inline-size;color:var(--dsn-text);font-size:13px;line-height:1.5;text-align:left
}
.dsn-root *,.dsn-root *::before,.dsn-root *::after{box-sizing:border-box}
.dsn-root button,.dsn-root input,.dsn-root textarea{font-family:inherit}
.dsn-sheet{width:100%;max-width:584px;margin:0 auto;padding:20px 24px 32px}
.dsn-icon{display:block;flex:none}
.dsn-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:4px}
.dsn-heading{min-width:0;flex:1 1 220px}
.dsn-title-row{display:flex;align-items:center;gap:9px;min-width:0}
.dsn-logo{width:32px;height:32px;border-radius:11px;display:inline-flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,#fbbf24,#f97316);box-shadow:0 8px 16px -8px rgba(234,88,12,.65);flex:none}
.dsn-title{margin:0;font-size:17px;line-height:1.25;font-weight:700;letter-spacing:-.01em;color:var(--dsn-text)}
.dsn-count{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:999px;padding:0 7px;font-size:11px;font-weight:700;color:var(--dsn-text-2);background:var(--dsn-hover);border:1px solid var(--dsn-border);font-variant-numeric:tabular-nums;flex:none}
.dsn-subtitle{margin:7px 0 0;color:var(--dsn-text-2);font-size:12px;line-height:1.55}
.dsn-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex:0 1 auto;min-width:0;max-width:100%;flex-wrap:wrap}
.dsn-btn{appearance:none;border:1px solid transparent;border-radius:10px;padding:8px 13px;margin:0;font-size:12px;font-weight:600;line-height:16px;display:inline-flex;align-items:center;justify-content:center;gap:6px;flex:0 0 auto;cursor:pointer;white-space:nowrap;background:transparent;color:var(--dsn-text);transition:transform .12s ease,background .15s,border-color .15s,box-shadow .15s,filter .15s}
.dsn-btn:active:not(:disabled){transform:translateY(1px)}
.dsn-btn:disabled{opacity:.48;cursor:not-allowed}
.dsn-btn-primary{color:#fff;background:linear-gradient(135deg,#f59e0b,#ea580c);box-shadow:0 7px 14px -7px rgba(234,88,12,.58)}
.dsn-btn-primary:hover:not(:disabled){filter:brightness(1.04);box-shadow:0 9px 16px -7px rgba(234,88,12,.62)}
.dsn-btn-ghost{color:var(--dsn-text-2);background:color-mix(in srgb,var(--dsn-card) 72%,transparent);border-color:var(--dsn-border)}
.dsn-btn-ghost:hover:not(:disabled){color:var(--dsn-text);background:var(--dsn-hover)}
.dsn-btn-danger{color:#fff;background:var(--dsn-danger)}
.dsn-btn-danger:hover:not(:disabled){filter:brightness(1.06)}
.dsn-btn-sm{padding:5px 9px;font-size:11px;border-radius:8px}
.dsn-root button:focus-visible,.dsn-root input:focus-visible,.dsn-root textarea:focus-visible,.dsn-root [tabindex]:focus-visible{outline:2px solid var(--dsw-alias-link,#2563eb);outline-offset:2px}
.dsn-notice{margin-top:12px;display:flex;align-items:flex-start;gap:8px;border-radius:11px;padding:8px 9px 8px 10px;background:color-mix(in srgb,var(--dsn-danger) 8%,var(--dsn-card));border:1px solid color-mix(in srgb,var(--dsn-danger) 24%,var(--dsn-border));color:var(--dsn-text);font-size:12px;line-height:1.55}
.dsn-notice-icon{width:17px;height:17px;border-radius:50%;background:var(--dsn-danger);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex:none;margin-top:1px}
.dsn-notice-text{flex:1;min-width:0;overflow-wrap:anywhere}
.dsn-notice-close{appearance:none;border:0;background:transparent;color:var(--dsn-text-2);padding:3px;margin:-2px -2px 0 0;border-radius:6px;cursor:pointer;display:inline-flex;flex:none}
.dsn-notice-close:hover{background:var(--dsn-hover);color:var(--dsn-text)}
.dsn-sync{margin-top:12px;display:flex;align-items:center;gap:6px;font-size:11px;line-height:16px;color:var(--dsn-warn)}
.dsn-spin{display:inline-flex;animation:dsnSpin 1.1s linear infinite}
.dsn-center{margin-top:16px;min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:36px 20px;text-align:center;color:var(--dsn-text-2);border:1px dashed var(--dsn-border);border-radius:20px;background:color-mix(in srgb,var(--dsn-card) 55%,transparent)}
.dsn-spinner{width:24px;height:24px;border-radius:50%;border:2px solid var(--dsn-border);border-top-color:#f59e0b;animation:dsnSpin .8s linear infinite}
.dsn-center-text{margin:0;font-size:12px;line-height:1.65}
.dsn-legend{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 18px}
.dsn-legend-item{display:inline-flex;align-items:center;gap:6px;max-width:100%;min-width:0;padding:4px 9px;border-radius:999px;border:1px solid var(--dsn-border);background:color-mix(in srgb,var(--dsn-card) 65%,transparent);color:var(--dsn-text-2);font-size:11px;line-height:16px}
.dsn-legend-item[data-active="true"]{border-color:color-mix(in srgb,var(--dsn-accent) 48%,var(--dsn-border));background:color-mix(in srgb,var(--dsn-accent) 10%,var(--dsn-card));color:var(--dsn-text)}
.dsn-legend-label{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsn-dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none;box-shadow:0 0 0 2px color-mix(in srgb,var(--dsn-accent) 16%,transparent)}
.dsn-stack{position:relative;padding-bottom:24px;isolation:isolate}
.dsn-layer{position:absolute;left:0;right:0;top:0;bottom:24px;border-radius:20px;border:1px solid color-mix(in srgb,var(--dsn-accent) 24%,var(--dsn-border));background-color:var(--dsn-card);background-image:linear-gradient(160deg,color-mix(in srgb,var(--dsn-accent) 13%,var(--dsn-card)),color-mix(in srgb,var(--dsn-accent) 4%,var(--dsn-card)));box-shadow:0 8px 16px -10px rgba(15,23,42,.22);pointer-events:none;transform-origin:50% 100%;transition:transform .22s ease,opacity .22s ease}
.dsn-layer-1{transform:translateY(10px) scale(.968);opacity:.88;z-index:1}
.dsn-layer-2{transform:translateY(19px) scale(.938);opacity:.68;z-index:0}
.dsn-card{position:relative;z-index:2;border-radius:20px;min-height:270px;padding:22px 24px 16px;display:flex;flex-direction:column;background-color:var(--dsn-card);background-image:linear-gradient(155deg,color-mix(in srgb,var(--dsn-accent) 13%,var(--dsn-card)),color-mix(in srgb,var(--dsn-accent) 4%,var(--dsn-card)));border:1px solid color-mix(in srgb,var(--dsn-accent) 29%,var(--dsn-border));box-shadow:0 18px 34px -18px rgba(15,23,42,.28),0 5px 12px -6px rgba(15,23,42,.12);transform-origin:50% 100%;animation:dsnCardIn .22s cubic-bezier(.2,.8,.2,1)}
.dsn-card::before{content:"";position:absolute;top:10px;left:26px;width:46px;height:4px;border-radius:999px;background:var(--dsn-accent);opacity:.9}
.dsn-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px 10px;flex-wrap:wrap;margin-top:2px}
.dsn-tag{display:inline-flex;align-items:center;gap:6px;max-width:100%;min-width:0;border:1px solid color-mix(in srgb,var(--dsn-accent) 34%,transparent);background:color-mix(in srgb,var(--dsn-accent) 13%,transparent);color:var(--dsn-text);border-radius:999px;padding:4px 10px 4px 8px;font-size:11px;font-weight:600;line-height:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsn-meta{display:flex;align-items:center;gap:8px;color:var(--dsn-text-3);font-size:11px;flex:none}
.dsn-author{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:999px;border:1px solid var(--dsn-border);background:color-mix(in srgb,var(--dsn-card) 70%,transparent);font-weight:600;color:var(--dsn-text-2);line-height:16px;white-space:nowrap}
.dsn-author[data-by="dsh"]{color:color-mix(in srgb,var(--dsn-accent) 55%,var(--dsn-text));border-color:color-mix(in srgb,var(--dsn-accent) 34%,var(--dsn-border))}
.dsn-time{white-space:nowrap}
.dsn-note-title{margin:18px 0 0;font-size:17px;font-weight:700;letter-spacing:-.01em;line-height:1.4;color:var(--dsn-text);overflow-wrap:anywhere;word-break:break-word}
.dsn-note-content{margin-top:15px;margin-bottom:18px;font-size:15px;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;color:var(--dsn-text);max-height:min(42vh,340px);overflow:auto;padding-right:4px;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--dsn-accent) 32%,transparent) transparent}
.dsn-note-title + .dsn-note-content{margin-top:10px}
.dsn-note-content::-webkit-scrollbar{width:6px}
.dsn-note-content::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--dsn-accent) 30%,transparent);border-radius:999px}
.dsn-note-content::-webkit-scrollbar-track{background:transparent}
.dsn-card-foot{margin-top:auto;padding-top:14px;display:flex;align-items:center;justify-content:space-between;gap:8px 10px;flex-wrap:wrap;border-top:1px dashed color-mix(in srgb,var(--dsn-accent) 25%,var(--dsn-border))}
.dsn-foot-hint{display:inline-flex;align-items:center;gap:5px;flex:0 0 auto;max-width:100%;color:var(--dsn-text-3);font-size:11px;line-height:16px;white-space:nowrap}
.dsn-card-actions{display:flex;align-items:center;justify-content:flex-end;gap:3px 1px;max-width:100%;min-width:0;margin-left:auto;flex-wrap:wrap}
.dsn-icon-btn{appearance:none;border:0;background:transparent;color:var(--dsn-text-2);font-size:11px;font-weight:500;line-height:16px;display:inline-flex;align-items:center;justify-content:center;gap:4px;flex:0 0 auto;padding:5px 8px;margin:0;border-radius:8px;cursor:pointer;white-space:nowrap;transition:background .15s,color .15s}
.dsn-icon-btn:hover:not(:disabled){background:color-mix(in srgb,var(--dsn-accent) 11%,var(--dsn-hover));color:var(--dsn-text)}
.dsn-icon-btn:disabled{opacity:.42;cursor:not-allowed}
.dsn-icon-btn[aria-pressed="true"]{color:var(--dsn-accent);font-weight:600}
.dsn-icon-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--dsn-danger) 10%,transparent);color:var(--dsn-danger)}
.dsn-confirm{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;flex-wrap:wrap;color:var(--dsn-danger);font-size:12px;font-weight:600;line-height:18px}
.dsn-confirm-btns{display:flex;align-items:center;gap:6px;margin-left:auto}
.dsn-pager{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:14px}
.dsn-nav{appearance:none;width:34px;height:34px;border-radius:999px;border:1px solid var(--dsn-border);background:var(--dsn-card);color:var(--dsn-text-2);display:inline-flex;align-items:center;justify-content:center;padding:0;margin:0;cursor:pointer;flex:none;transition:background .15s,color .15s,transform .12s,border-color .15s}
.dsn-nav:hover:not(:disabled){background:var(--dsn-hover);color:var(--dsn-text);border-color:color-mix(in srgb,var(--dsn-border) 60%,var(--dsn-text-3))}
.dsn-nav:active:not(:disabled){transform:scale(.95)}
.dsn-nav:disabled{opacity:.32;cursor:default}
.dsn-pager-mid{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}
.dsn-counter{font-size:12px;font-weight:600;color:var(--dsn-text-2);font-variant-numeric:tabular-nums;letter-spacing:.02em;white-space:nowrap}
.dsn-dots{display:flex;align-items:center;justify-content:center;gap:5px;max-width:260px;overflow-x:auto;padding:2px 2px 4px;scrollbar-width:none}
.dsn-dots::-webkit-scrollbar{display:none}
.dsn-page-dot{appearance:none;border:0;padding:0;margin:0;width:6px;height:6px;border-radius:999px;background:var(--dsn-accent);opacity:.32;cursor:pointer;flex:none;transition:width .18s ease,opacity .18s ease}
.dsn-page-dot:hover{opacity:.66}
.dsn-page-dot[data-active="true"]{width:18px;opacity:1}
.dsn-footnote{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:14px;color:var(--dsn-text-3);font-size:11px;line-height:1.55;text-align:center;flex-wrap:wrap}
.dsn-empty{margin-top:18px;min-height:320px;border-radius:22px;border:1px dashed color-mix(in srgb,#f59e0b 38%,var(--dsn-border));background-color:var(--dsn-card);background-image:radial-gradient(circle at 50% 0%,rgba(251,191,36,.15),transparent 60%);padding:34px 24px 30px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px}
.dsn-empty-icon{width:58px;height:58px;border-radius:18px;display:inline-flex;align-items:center;justify-content:center;color:#d97706;background:color-mix(in srgb,#f59e0b 16%,var(--dsn-card));border:1px solid color-mix(in srgb,#f59e0b 27%,var(--dsn-border));box-shadow:0 12px 24px -16px rgba(180,83,9,.5);margin-bottom:4px;transform:rotate(-4deg)}
.dsn-empty-title{margin:0;font-size:16px;line-height:1.4;font-weight:700;color:var(--dsn-text)}
.dsn-empty-hint{margin:0 0 10px;max-width:390px;color:var(--dsn-text-2);font-size:12px;line-height:1.7}
.dsn-editor{margin-top:16px;border-radius:20px;border:1px solid color-mix(in srgb,var(--dsn-accent) 30%,var(--dsn-border));background-color:var(--dsn-card);background-image:linear-gradient(155deg,color-mix(in srgb,var(--dsn-accent) 11%,var(--dsn-card)),color-mix(in srgb,var(--dsn-accent) 2%,var(--dsn-card)));box-shadow:0 16px 32px -22px rgba(15,23,42,.32);padding:22px 22px 18px;display:flex;flex-direction:column;gap:14px}
.dsn-editor-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.dsn-editor-title{margin:0;font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;color:var(--dsn-text)}
.dsn-field{display:flex;flex-direction:column;gap:6px;margin:0;min-width:0}
.dsn-label{font-size:11px;font-weight:600;color:var(--dsn-text-2);letter-spacing:.02em;line-height:16px}
.dsn-input,.dsn-textarea{box-sizing:border-box;width:100%;border:1px solid var(--dsn-border);background:color-mix(in srgb,var(--dsn-card) 82%,transparent);color:var(--dsn-text);border-radius:12px;padding:10px 12px;margin:0;font-size:13px;line-height:1.6;outline:none;transition:border-color .15s,box-shadow .15s,background .15s}
.dsn-input{height:40px}
.dsn-textarea{min-height:190px;max-height:52vh;resize:vertical;white-space:pre-wrap}
.dsn-input::placeholder,.dsn-textarea::placeholder{color:var(--dsn-text-3);opacity:.78}
.dsn-input:focus,.dsn-textarea:focus{border-color:color-mix(in srgb,var(--dsn-accent) 55%,var(--dsn-border));box-shadow:0 0 0 3px color-mix(in srgb,var(--dsn-accent) 15%,transparent);background:var(--dsn-card)}
.dsn-textarea-wrap{position:relative}
.dsn-textarea-wrap .dsn-textarea{padding-bottom:28px}
.dsn-counter{position:absolute;right:10px;bottom:8px;font-size:10px;line-height:14px;color:var(--dsn-text-3);font-variant-numeric:tabular-nums;pointer-events:none;background:color-mix(in srgb,var(--dsn-card) 78%,transparent);padding:0 4px;border-radius:4px}
.dsn-color-field{display:flex;flex-direction:column;gap:7px;min-width:0}
.dsn-color-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;align-items:stretch;min-width:0}
.dsn-color-choice{appearance:none;display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;width:100%;max-width:100%;min-width:0;min-height:30px;padding:6px 9px;margin:0;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsn-accent) 26%,var(--dsn-border));background:color-mix(in srgb,var(--dsn-accent) 6%,var(--dsn-card));color:var(--dsn-text-2);font-size:11px;line-height:16px;cursor:pointer;transition:border-color .15s,background .15s,color .15s,box-shadow .15s}
.dsn-color-choice:hover:not(:disabled){border-color:color-mix(in srgb,var(--dsn-accent) 52%,var(--dsn-border));color:var(--dsn-text)}
.dsn-color-choice[aria-pressed="true"]{border-color:var(--dsn-accent);color:var(--dsn-text);background:color-mix(in srgb,var(--dsn-accent) 15%,var(--dsn-card));box-shadow:0 0 0 2px color-mix(in srgb,var(--dsn-accent) 15%,transparent);font-weight:600}
.dsn-color-choice:disabled{opacity:.6;cursor:default}
.dsn-choice-label{display:-webkit-box;flex:1 1 auto;min-width:0;text-align:left;overflow:hidden;overflow-wrap:anywhere;white-space:normal;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.35}
.dsn-choice-check{display:inline-flex;align-items:center;justify-content:center;flex:none;width:13px;height:13px;color:var(--dsn-accent);visibility:hidden}
.dsn-color-choice[aria-pressed="true"] .dsn-choice-check{visibility:visible}
.dsn-editor-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:2px;flex-wrap:wrap}
.dsn-editor-actions .dsn-btn{padding:9px 16px}
.dsn-categories{margin-top:16px;display:flex;flex-direction:column;gap:10px}
.dsn-cat-hint{margin:0 0 2px;color:var(--dsn-text-2);font-size:12px;line-height:1.7}
.dsn-cat-list{display:flex;flex-direction:column;gap:8px}
.dsn-cat-row{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;padding:10px 12px;border-radius:14px;border:1px solid color-mix(in srgb,var(--dsn-accent) 25%,var(--dsn-border));background-color:var(--dsn-card);background-image:linear-gradient(145deg,color-mix(in srgb,var(--dsn-accent) 8%,var(--dsn-card)),color-mix(in srgb,var(--dsn-accent) 2%,var(--dsn-card)))}
.dsn-color-picker{appearance:none;-webkit-appearance:none;width:32px;height:32px;padding:0;margin:0;border:0;border-radius:10px;background:transparent;cursor:pointer;flex:none;overflow:hidden}
.dsn-color-picker::-webkit-color-swatch-wrapper{padding:0}
.dsn-color-picker::-webkit-color-swatch{border:1px solid rgba(15,23,42,.18);border-radius:9px}
.dsn-cat-fields{flex:1 1 150px;min-width:0;display:flex;flex-direction:column;gap:2px}
.dsn-cat-name-input{appearance:none;border:1px solid transparent;background:transparent;color:var(--dsn-text);font-size:13px;font-weight:600;line-height:1.4;padding:4px 6px;margin:0 -6px;border-radius:8px;min-width:0;width:calc(100% + 12px);outline:none;transition:background .15s,border-color .15s,box-shadow .15s}
.dsn-cat-name-input:hover{background:var(--dsn-hover)}
.dsn-cat-name-input:focus{background:var(--dsn-card);border-color:color-mix(in srgb,var(--dsn-accent) 45%,var(--dsn-border));box-shadow:0 0 0 3px color-mix(in srgb,var(--dsn-accent) 13%,transparent)}
.dsn-cat-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:10px;line-height:14px;color:var(--dsn-text-3)}
.dsn-cat-code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:10px;color:var(--dsn-text-3)}
.dsn-cat-dot-sep{opacity:.45}
.dsn-cat-actions{display:flex;align-items:center;justify-content:flex-end;gap:4px;margin-left:auto;flex:none;flex-wrap:wrap}
.dsn-cat-add{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px;margin-top:2px;border-radius:14px;border:1px dashed var(--dsn-border);background:color-mix(in srgb,var(--dsn-card) 60%,transparent)}
.dsn-cat-add-label{width:100%;font-size:11px;font-weight:600;line-height:16px;color:var(--dsn-text-2)}
.dsn-cat-add .dsn-input{flex:1 1 180px;width:auto;min-width:0;height:36px;padding:7px 10px}
.dsn-cat-add .dsn-btn{height:36px}
@keyframes dsnCardIn{from{opacity:.65;transform:translateY(6px) scale(.988)}to{opacity:1;transform:none}}
@keyframes dsnSpin{to{transform:rotate(360deg)}}
@container (max-width:430px){
  .dsn-sheet{padding:16px 14px 24px}
  .dsn-top{gap:10px}
  .dsn-subtitle{font-size:11px}
  .dsn-card{padding:20px 16px 14px;border-radius:16px;min-height:235px}
  .dsn-layer{border-radius:16px}
  .dsn-card::before{left:18px}
  .dsn-foot-hint{display:none}
  .dsn-card-actions{width:100%;justify-content:flex-end}
  .dsn-icon-btn{padding:6px}
  .dsn-icon-btn > span{display:none}
  .dsn-card-actions .dsn-icon-btn{width:30px;height:30px;padding:0}
  .dsn-editor{padding:18px 14px 14px}
  .dsn-cat-row{padding:9px 10px}
}
@media (prefers-reduced-motion:reduce){
  .dsn-card,.dsn-layer,.dsn-btn,.dsn-nav,.dsn-page-dot{animation:none!important;transition:none!important}
  .dsn-spinner,.dsn-spin{animation:none!important}
}
.dsi-root{
  --dsi-text:var(--dsw-alias-label-primary,#1f2937);
  --dsi-text-2:var(--dsw-alias-label-secondary,#475569);
  --dsi-text-3:var(--dsw-alias-label-tertiary,#64748b);
  --dsi-border:var(--dsw-alias-border-l1,rgba(15,23,42,.11));
  --dsi-card:var(--dsw-alias-card-fill,#ffffff);
  --dsi-hover:var(--dsw-alias-interactive-bg-hover,rgba(15,23,42,.055));
  --dsi-warn:var(--dsw-alias-state-warn-primary,#b45309);
  --dsi-danger:var(--dsw-alias-state-error-primary,#dc2626);
  box-sizing:border-box;width:100%;color:var(--dsi-text);font-size:12px;line-height:1.55;text-align:left
}
.dsi-root *{box-sizing:border-box}
.dsi-root button{font-family:inherit}
.dsi-root .dsn-icon{display:block;flex:none}
.dsi-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.dsi-top-title{display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--dsi-text-2);font-size:11px;font-weight:600;line-height:16px}
.dsi-top-title-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsi-top-actions{display:flex;align-items:center;gap:2px;margin-left:auto}
.dsi-btn{appearance:none;border:0;margin:0;padding:4px 7px;border-radius:8px;background:transparent;color:var(--dsi-text-2);display:inline-flex;align-items:center;justify-content:center;gap:4px;flex:0 0 auto;font-size:11px;font-weight:600;line-height:16px;cursor:pointer;white-space:nowrap}
.dsi-btn:hover:not(:disabled){background:var(--dsi-hover);color:var(--dsi-text)}
.dsi-btn:disabled{opacity:.42;cursor:not-allowed}
.dsi-btn[aria-pressed="true"]{color:var(--dsi-accent);font-weight:700}
.dsi-btn-accent{color:var(--dsi-text)}
.dsi-btn-delete{color:var(--dsi-danger)}
.dsi-btn-delete:hover:not(:disabled){background:color-mix(in srgb,var(--dsi-danger) 10%,transparent);color:var(--dsi-danger)}
.dsi-btn-danger{color:#fff;background:var(--dsi-danger)}
.dsi-btn-danger:hover:not(:disabled){color:#fff;background:color-mix(in srgb,var(--dsi-danger) 88%,#000)}
.dsi-btn:focus-visible,.dsi-nav:focus-visible{outline:2px solid var(--dsw-alias-link,#2563eb);outline-offset:2px}
.dsi-card{--dsi-accent:#f59e0b;position:relative;border-radius:14px;padding:13px 14px 9px;display:flex;flex-direction:column;background-color:var(--dsi-card);background-image:linear-gradient(155deg,color-mix(in srgb,var(--dsi-accent) 12%,var(--dsi-card)),color-mix(in srgb,var(--dsi-accent) 3%,var(--dsi-card)));border:1px solid color-mix(in srgb,var(--dsi-accent) 28%,var(--dsi-border));box-shadow:0 12px 24px -18px rgba(15,23,42,.25),0 3px 8px -6px rgba(15,23,42,.1);animation:dsnCardIn .18s ease}
.dsi-card-top{display:flex;align-items:center;justify-content:space-between;gap:6px 8px;flex-wrap:wrap}
.dsi-tag{display:inline-flex;align-items:center;gap:5px;max-width:100%;min-width:0;padding:2px 8px 2px 6px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsi-accent) 34%,transparent);background:color-mix(in srgb,var(--dsi-accent) 13%,transparent);color:var(--dsi-text);font-size:10px;font-weight:600;line-height:16px}
.dsi-tag-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsi-dot{display:inline-block;width:7px;height:7px;border-radius:50%;flex:none;background:var(--dsi-accent)}
.dsi-meta{display:flex;align-items:center;gap:5px;flex:none;color:var(--dsi-text-3);font-size:10px;line-height:14px}
.dsi-author{display:inline-flex;align-items:center;gap:3px;padding:1px 6px;border-radius:999px;border:1px solid var(--dsi-border);background:color-mix(in srgb,var(--dsi-card) 68%,transparent);color:var(--dsi-text-2);font-weight:600;line-height:16px;white-space:nowrap}
.dsi-author[data-by="dsh"]{color:color-mix(in srgb,var(--dsi-accent) 55%,var(--dsi-text));border-color:color-mix(in srgb,var(--dsi-accent) 34%,var(--dsi-border))}
.dsi-note-title{margin:9px 0 0;font-size:13px;line-height:1.45;font-weight:700;color:var(--dsi-text);overflow-wrap:anywhere}
.dsi-content{margin:7px 0 9px;max-height:132px;overflow:auto;padding-right:2px;color:var(--dsi-text);font-size:12px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--dsi-accent) 32%,transparent) transparent}
.dsi-note-title + .dsi-content{margin-top:5px}
.dsi-content::-webkit-scrollbar{width:5px}
.dsi-content::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--dsi-accent) 30%,transparent);border-radius:999px}
.dsi-foot{display:flex;align-items:center;justify-content:space-between;gap:4px 8px;margin-top:auto;padding-top:6px;border-top:1px dashed color-mix(in srgb,var(--dsi-accent) 24%,var(--dsi-border));flex-wrap:wrap}
.dsi-foot-hint{display:inline-flex;align-items:center;gap:4px;flex:0 0 auto;max-width:100%;color:var(--dsi-text-3);font-size:10px;line-height:16px;white-space:nowrap}
.dsi-card-actions{display:flex;align-items:center;justify-content:flex-end;gap:2px 1px;max-width:100%;min-width:0;margin-left:auto;flex-wrap:wrap}
.dsi-confirm{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;flex-wrap:wrap;color:var(--dsi-danger);font-size:11px;font-weight:600;line-height:16px}
.dsi-confirm-text{min-width:0;overflow-wrap:anywhere}
.dsi-confirm-btns{display:flex;align-items:center;gap:6px;margin-left:auto}
.dsi-confirm-btns .dsi-btn{padding:5px 9px;border-radius:8px}
.dsi-pager{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px}
.dsi-nav{appearance:none;width:26px;height:26px;border-radius:999px;padding:0;margin:0;border:1px solid var(--dsi-border);background:var(--dsi-card);color:var(--dsi-text-2);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:none;transition:background .15s,color .15s,border-color .15s}
.dsi-nav:hover:not(:disabled){background:var(--dsi-hover);color:var(--dsi-text);border-color:color-mix(in srgb,var(--dsi-border) 60%,var(--dsi-text-3))}
.dsi-nav:disabled{opacity:.32;cursor:default}
.dsi-mid{display:flex;align-items:center;gap:7px;min-width:0}
.dsi-counter{font-size:10px;font-weight:600;color:var(--dsi-text-2);font-variant-numeric:tabular-nums;white-space:nowrap}
.dsi-dots{display:flex;align-items:center;gap:4px;max-width:140px;overflow-x:auto;padding:2px 0;scrollbar-width:none}
.dsi-dots::-webkit-scrollbar{display:none}
.dsi-page-dot{appearance:none;border:0;padding:0;margin:0;width:5px;height:5px;border-radius:999px;background:var(--dsi-accent);opacity:.32;cursor:pointer;flex:none;transition:width .18s ease,opacity .18s ease}
.dsi-page-dot:hover{opacity:.66}
.dsi-page-dot[data-active="true"]{width:15px;opacity:1}
.dsi-empty{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 0 2px}
.dsi-empty-icon{width:34px;height:34px;border-radius:11px;display:inline-flex;align-items:center;justify-content:center;color:#d97706;background:color-mix(in srgb,#f59e0b 16%,var(--dsi-card));border:1px solid color-mix(in srgb,#f59e0b 27%,var(--dsi-border));flex:none}
.dsi-empty-text{flex:1;min-width:120px}
.dsi-empty-title{margin:0;font-size:12px;font-weight:700;color:var(--dsi-text)}
.dsi-empty-hint{margin:2px 0 0;font-size:11px;line-height:1.5;color:var(--dsi-text-3)}
.dsi-status{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 0;color:var(--dsi-text-2);font-size:11px}
.dsi-status .dsn-spinner,.dsi-empty .dsn-spinner,.dsn-share-empty .dsn-spinner{width:16px;height:16px;border-width:2px;border-color:var(--dsi-border);border-top-color:#f59e0b}
.dsi-notice{margin-bottom:8px;display:flex;align-items:flex-start;gap:6px;padding:6px 8px;border-radius:9px;border:1px solid color-mix(in srgb,var(--dsi-warn) 24%,var(--dsi-border));background:color-mix(in srgb,var(--dsi-warn) 8%,transparent);color:var(--dsi-warn);font-size:11px;line-height:1.55}
.dsi-notice-text{flex:1;min-width:0;overflow-wrap:anywhere}
.dsi-notice-close{appearance:none;border:0;background:transparent;color:inherit;padding:1px;margin-left:auto;display:inline-flex;border-radius:5px;cursor:pointer}
.dsi-editor-host.dsn-root{min-height:0;container-type:normal;font-size:13px;line-height:1.5}
.dsi-editor-host .dsn-editor{margin-top:0}
.dsi-editor-host .dsn-textarea{min-height:140px;max-height:36vh}
.dsn-share-overlay{
  --dsn-text:var(--dsw-alias-label-primary,#1f2937);
  --dsn-text-2:var(--dsw-alias-label-secondary,#475569);
  --dsn-text-3:var(--dsw-alias-label-tertiary,#64748b);
  --dsn-border:var(--dsw-alias-border-l1,rgba(15,23,42,.11));
  --dsn-card:var(--dsw-alias-card-fill,#ffffff);
  --dsn-hover:var(--dsw-alias-interactive-bg-hover,rgba(15,23,42,.055));
  position:fixed;inset:0;z-index:10000;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(15,23,42,.46);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);color:var(--dsn-text);font-size:13px;line-height:1.5;text-align:left
}
.dsn-share-overlay *{box-sizing:border-box}
.dsn-share-overlay button,.dsn-share-overlay input{font-family:inherit}
.dsn-share-overlay .dsn-icon{display:block;flex:none}
.dsn-share-modal{width:min(480px,100%);max-height:min(680px,88vh);display:flex;flex-direction:column;overflow:hidden;border-radius:20px;border:1px solid var(--dsn-border);background:var(--dsn-card);box-shadow:0 34px 72px -24px rgba(15,23,42,.52),0 12px 24px -14px rgba(15,23,42,.22);animation:dsnCardIn .18s ease}
.dsn-share-head{display:flex;align-items:flex-start;gap:10px;padding:18px 18px 10px}
.dsn-share-head-icon{width:34px;height:34px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,#f59e0b,#ea580c);box-shadow:0 8px 16px -9px rgba(234,88,12,.65);flex:none}
.dsn-share-heading{flex:1;min-width:0}
.dsn-share-title{margin:0;color:var(--dsn-text);font-size:15px;line-height:1.45;font-weight:700}
.dsn-share-hint{margin:4px 0 0;color:var(--dsn-text-2);font-size:11px;line-height:1.65}
.dsn-share-close{appearance:none;border:0;padding:5px;margin:-3px -3px 0 0;border-radius:8px;background:transparent;color:var(--dsn-text-2);display:inline-flex;cursor:pointer;flex:none}
.dsn-share-close:hover:not(:disabled){background:var(--dsn-hover);color:var(--dsn-text)}
.dsn-share-close:disabled{opacity:.4;cursor:default}
.dsn-share-preview{--dsn-accent:#f59e0b;margin:2px 18px 10px;padding:9px 11px;border-radius:12px;border:1px solid color-mix(in srgb,var(--dsn-accent) 28%,var(--dsn-border));background-color:var(--dsn-card);background-image:linear-gradient(155deg,color-mix(in srgb,var(--dsn-accent) 11%,var(--dsn-card)),color-mix(in srgb,var(--dsn-accent) 3%,var(--dsn-card)));display:flex;flex-direction:column;gap:4px;max-height:150px;overflow:auto}
.dsn-share-preview .dsn-tag{align-self:flex-start}
.dsn-share-note-title{font-size:12px;font-weight:700;line-height:1.5;color:var(--dsn-text);overflow-wrap:anywhere}
.dsn-share-note-content{margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--dsn-text-2);font-size:11px;line-height:1.65}
.dsn-share-search{display:flex;align-items:center;gap:7px;height:36px;margin:0 18px 10px;padding:0 10px;border-radius:10px;border:1px solid var(--dsn-border);background:color-mix(in srgb,var(--dsn-card) 82%,transparent);color:var(--dsn-text-3);flex:none}
.dsn-share-search:focus-within{border-color:rgba(245,158,11,.55);box-shadow:0 0 0 3px rgba(245,158,11,.13)}
.dsn-share-search-input{flex:1;min-width:0;height:32px;padding:0;margin:0;border:0;outline:0;background:transparent;color:var(--dsn-text);font-size:12px;line-height:32px}
.dsn-share-search-input::placeholder{color:var(--dsn-text-3);opacity:.8}
.dsn-share-error{margin:0 18px 8px;padding:7px 9px;border-radius:9px;border:1px solid rgba(220,38,38,.24);background:rgba(220,38,38,.07);color:var(--dsn-text);font-size:11px;line-height:1.6}
.dsn-share-list{flex:1;min-height:110px;overflow-y:auto;padding:0 10px 8px;display:flex;flex-direction:column;gap:2px}
.dsn-share-target{appearance:none;display:flex;align-items:center;gap:10px;width:100%;margin:0;padding:8px;border:0;border-radius:10px;background:transparent;color:var(--dsn-text);text-align:left;cursor:pointer}
.dsn-share-target:hover:not(:disabled){background:var(--dsn-hover)}
.dsn-share-target:focus-visible{outline:2px solid var(--dsw-alias-link,#2563eb);outline-offset:-2px}
.dsn-share-target:disabled{opacity:.55;cursor:default}
.dsn-share-target-icon{width:28px;height:28px;border-radius:9px;background:var(--dsn-hover);display:inline-flex;align-items:center;justify-content:center;color:var(--dsn-text-2);flex:none}
.dsn-share-target-icon .dsn-spinner{width:14px;height:14px;border-width:2px}
.dsn-share-target-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.dsn-share-target-title{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsn-text);font-size:12px;font-weight:600;line-height:1.5}
.dsn-share-target-meta{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsn-text-3);font-size:10px;line-height:1.45}
.dsn-share-target-go{flex:none;display:inline-flex;align-items:center;color:var(--dsn-text-3);font-size:10px;white-space:nowrap}
.dsn-share-empty{margin:auto;padding:20px 12px;text-align:center;color:var(--dsn-text-3);font-size:11px}
.dsn-share-foot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 18px 14px;border-top:1px solid var(--dsn-border);color:var(--dsn-text-3);font-size:10px;line-height:1.5}
.dsn-action-count{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;padding:0 5px;border-radius:999px;background:color-mix(in srgb,var(--dsn-accent,#64748b) 17%,var(--dsn-hover));color:var(--dsn-text);font-size:10px;font-weight:700;line-height:16px;font-variant-numeric:tabular-nums}
.dsn-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:14px 0 0}
.dsn-search{position:relative;display:flex;align-items:center;gap:7px;flex:1 1 170px;min-width:0;height:36px;padding:0 9px;border-radius:11px;border:1px solid var(--dsn-border);background:color-mix(in srgb,var(--dsn-card) 78%,transparent);color:var(--dsn-text-3);transition:border-color .15s,box-shadow .15s,background .15s}
.dsn-search:focus-within{border-color:color-mix(in srgb,var(--dsn-accent,#f59e0b) 50%,var(--dsn-border));background:var(--dsn-card);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsn-accent,#f59e0b) 12%,transparent)}
.dsn-search-input{appearance:none;flex:1 1 auto;min-width:0;width:100%;height:100%;border:0;outline:none;background:transparent;color:var(--dsn-text);font-size:12px;line-height:16px;padding:0;margin:0}
.dsn-search-input::placeholder{color:var(--dsn-text-3);opacity:.82}
.dsn-search-input::-webkit-search-cancel-button,.dsn-search-input::-webkit-search-decoration{-webkit-appearance:none;appearance:none}
.dsn-search-clear{appearance:none;border:0;background:transparent;color:var(--dsn-text-3);display:inline-flex;align-items:center;justify-content:center;flex:none;width:23px;height:23px;padding:0;margin:0;border-radius:7px;cursor:pointer}
.dsn-search-clear:hover{background:var(--dsn-hover);color:var(--dsn-text)}
.dsn-sort{display:flex;align-items:center;gap:5px;flex:0 1 auto;min-width:0;max-width:100%;height:36px;padding:0 7px 0 9px;border-radius:11px;border:1px solid var(--dsn-border);background:color-mix(in srgb,var(--dsn-card) 78%,transparent);color:var(--dsn-text-2)}
.dsn-sort-select{appearance:none;border:0;outline:none;background:transparent;color:var(--dsn-text);font-size:11px;font-weight:600;line-height:16px;height:100%;max-width:180px;min-width:0;width:auto;padding:0 2px;margin:0;cursor:pointer}
.dsn-sort-select:focus-visible{outline:2px solid var(--dsw-alias-link,#2563eb);outline-offset:2px;border-radius:5px}
.dsn-due{display:inline-flex;align-items:center;gap:5px;align-self:flex-start;max-width:100%;margin-top:10px;padding:3px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsn-accent,#f59e0b) 26%,var(--dsn-border));background:color-mix(in srgb,var(--dsn-accent,#f59e0b) 9%,var(--dsn-card));color:var(--dsn-text-2);font-size:11px;font-weight:600;line-height:16px;overflow-wrap:anywhere}
.dsn-due[data-overdue="true"]{color:var(--dsn-danger);border-color:color-mix(in srgb,var(--dsn-danger) 34%,var(--dsn-border));background:color-mix(in srgb,var(--dsn-danger) 9%,var(--dsn-card))}
.dsi-due{display:inline-flex;align-items:center;gap:4px;align-self:flex-start;max-width:100%;margin-top:7px;padding:2px 7px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsi-accent,#f59e0b) 25%,var(--dsi-border));background:color-mix(in srgb,var(--dsi-accent,#f59e0b) 8%,var(--dsi-card));color:var(--dsi-text-2);font-size:10px;font-weight:600;line-height:15px;overflow-wrap:anywhere}
.dsi-due[data-overdue="true"]{color:var(--dsi-danger);border-color:color-mix(in srgb,var(--dsi-danger) 34%,var(--dsi-border));background:color-mix(in srgb,var(--dsi-danger) 9%,var(--dsi-card))}
.dsn-due-input-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
.dsn-due-input{flex:1 1 185px;width:auto;min-width:0;height:38px;color-scheme:light dark;padding:8px 10px;font-size:12px}
.dsn-due-clear{flex:0 0 auto;padding:7px 10px;font-size:11px}
.dsn-trash{margin-top:16px;min-width:0}
.dsn-trash-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.dsn-trash-title{display:inline-flex;align-items:center;gap:6px;color:var(--dsn-text-2);font-size:12px;font-weight:600;line-height:18px}
.dsn-trash-confirm{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;width:100%;margin-bottom:10px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--dsn-danger) 7%,var(--dsn-card));border:1px solid color-mix(in srgb,var(--dsn-danger) 25%,var(--dsn-border));color:var(--dsn-danger);font-size:12px;font-weight:600;line-height:18px}
.dsn-trash-list{display:flex;flex-direction:column;gap:12px}
.dsn-trash-item{--dsn-accent:#f59e0b;min-width:0;border-radius:16px;padding:14px 16px 12px;display:flex;flex-direction:column;gap:4px;background-color:var(--dsn-card);background-image:linear-gradient(155deg,color-mix(in srgb,var(--dsn-accent) 10%,var(--dsn-card)),color-mix(in srgb,var(--dsn-accent) 3%,var(--dsn-card)));border:1px solid color-mix(in srgb,var(--dsn-accent) 24%,var(--dsn-border));box-shadow:0 10px 22px -18px rgba(15,23,42,.24)}
.dsn-trash-item-top{display:flex;align-items:center;justify-content:space-between;gap:6px 8px;flex-wrap:wrap}
.dsn-trash-deleted{display:inline-flex;align-items:center;gap:4px;color:var(--dsn-text-3);font-size:10px;line-height:16px;overflow-wrap:anywhere}
.dsn-trash-item-title{margin:6px 0 0;font-size:15px;font-weight:700;line-height:1.45;color:var(--dsn-text);overflow-wrap:anywhere}
.dsn-trash-item-content{margin:3px 0 8px;font-size:13px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--dsn-text);max-height:130px;overflow:auto}
.dsn-trash-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;margin-top:6px}
.dsn-trash-item .dsn-confirm{margin-top:6px;padding-top:8px;border-top:1px dashed color-mix(in srgb,var(--dsn-accent) 24%,var(--dsn-border))}
.dsn-trash-item .dsn-btn{flex:0 0 auto}
.dsn-empty-trash{min-height:280px;border-color:color-mix(in srgb,var(--dsn-danger) 24%,var(--dsn-border));background-image:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--dsn-danger) 8%,transparent),transparent 60%)}
.dsn-empty-trash .dsn-empty-icon{color:var(--dsn-text-2);background:var(--dsn-hover);border-color:var(--dsn-border);box-shadow:none;transform:none}
.dsn-empty-search{min-height:260px}
@media (max-width:560px){.dsn-share-overlay{padding:12px}.dsn-share-modal{border-radius:16px}}
@media (prefers-reduced-motion:reduce){
  .dsi-card,.dsn-share-modal,.dsn-share-target,.dsi-nav,.dsi-page-dot,.dsi-btn{animation:none!important;transition:none!important}
}
`

    function ensureStyle() {
      const existing = document.querySelector('style[data-plugin="' + ID + '"]')
      if (existing !== null) return existing
      const style = document.createElement('style')
      style.dataset.plugin = ID
      style.textContent = CSS
      document.head.appendChild(style)
      return style
    }

    function NoteCard({
      note,
      category,
      total,
      t,
      busy,
      confirming,
      onEdit,
      onPin,
      onShare,
      onAskDelete,
      onCancelDelete,
      onConfirmDelete,
    }) {
      const accentStyle = { '--dsn-accent': category.color }
      const categoryName = categoryLabel(category, t)
      const now = useNow()
      const due = dueInfo(note, t, now)
      return h(
        'article',
        {
          className: 'dsn-card',
          style: accentStyle,
          'aria-label': `${categoryName}: ${note.title || note.content.slice(0, 48)}`,
        },
        h(
          'div',
          { className: 'dsn-card-top' },
          h(
            'span',
            { className: 'dsn-tag', title: categoryName },
            h('span', { className: 'dsn-dot', style: { background: category.color } }),
            h('span', { className: 'dsn-tag-label' }, categoryName),
          ),
          h(
            'div',
            { className: 'dsn-meta' },
            h(
              'span',
              { className: 'dsn-author', 'data-by': note.updatedBy },
              h(Icon, { name: note.updatedBy === 'dsh' ? 'sparkles' : 'user', size: 13 }),
              note.updatedBy === 'dsh' ? t('byDsh') : t('byUser'),
            ),
            h('span', { className: 'dsn-time', title: fullTime(note.updatedAt, t) }, relativeTime(note.updatedAt, t)),
          ),
        ),
        due
          ? h(
              'div',
              { className: 'dsn-due', 'data-overdue': due.overdue ? 'true' : 'false' },
              h(Icon, { name: 'clock', size: 13 }),
              h('span', null, due.text),
            )
          : null,
        note.title ? h('h3', { className: 'dsn-note-title' }, note.title) : null,
        h('div', { className: 'dsn-note-content' }, note.content),
        h(
          'div',
          { className: 'dsn-card-foot' },
          confirming
            ? h(
                'div',
                { className: 'dsn-confirm', role: 'alert' },
                h('span', { className: 'dsn-confirm-text' }, t('deleteConfirm')),
                h(
                  'div',
                  { className: 'dsn-confirm-btns' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsn-btn dsn-btn-ghost dsn-btn-sm',
                      onClick: onCancelDelete,
                      disabled: busy,
                    },
                    t('cancel'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsn-btn dsn-btn-danger dsn-btn-sm',
                      onClick: onConfirmDelete,
                      disabled: busy,
                    },
                    t('confirmDelete'),
                  ),
                ),
              )
            : h(
                React.Fragment,
                null,
                h(
                  'span',
                  { className: 'dsn-foot-hint' },
                  h(Icon, { name: 'shield', size: 13 }),
                  t('localOnly'),
                ),
                h(
                  'div',
                  { className: 'dsn-card-actions' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsn-icon-btn',
                      onClick: onPin,
                      disabled: busy,
                      title: t(note.pinnedAt ? 'unpin' : 'pinTitle'),
                      'aria-label': t(note.pinnedAt ? 'unpin' : 'pinTitle'),
                      'aria-pressed': Boolean(note.pinnedAt),
                    },
                    h(Icon, { name: note.pinnedAt ? 'unpin' : 'pin', size: 15 }),
                    h('span', null, t(note.pinnedAt ? 'unpin' : 'pin')),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsn-icon-btn',
                      onClick: onShare,
                      disabled: busy,
                      title: t('share'),
                      'aria-label': t('shareTitle'),
                    },
                    h(Icon, { name: 'send', size: 14 }),
                    h('span', null, t('share')),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsn-icon-btn',
                      onClick: onEdit,
                      disabled: busy,
                      title: t('edit'),
                      'aria-label': t('edit'),
                    },
                    h(Icon, { name: 'edit', size: 15 }),
                    h('span', null, t('edit')),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsn-icon-btn dsn-icon-btn-danger',
                      onClick: onAskDelete,
                      disabled: busy,
                      title: t('delete'),
                      'aria-label': t('delete'),
                    },
                    h(Icon, { name: 'trash', size: 15 }),
                    h('span', null, t('delete')),
                  ),
                ),
              ),
        ),
      )
    }

    function DeckView({
      notes,
      palette,
      paletteById,
      activeIndex,
      t,
      busy,
      confirmDeleteId,
      totalNotes,
      query,
      sortMode,
      onQueryChange,
      onSortChange,
      onPrev,
      onNext,
      onGoTo,
      onNew,
      onEdit,
      onPin,
      onShare,
      onAskDelete,
      onCancelDelete,
      onConfirmDelete,
    }) {
      const toolbar = h(
        'div',
        { className: 'dsn-toolbar' },
        h(
          'div',
          { className: 'dsn-search' },
          h(Icon, { name: 'search', size: 15 }),
          h('input', {
            type: 'search',
            className: 'dsn-search-input',
            value: query,
            placeholder: t('searchPlaceholder'),
            'aria-label': t('searchPlaceholder'),
            autoComplete: 'off',
            spellCheck: false,
            onChange: event => onQueryChange(event.target.value),
          }),
          query
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'dsn-search-clear',
                  onClick: () => onQueryChange(''),
                  title: t('searchClear'),
                  'aria-label': t('searchClear'),
                },
                h(Icon, { name: 'close', size: 13 }),
              )
            : null,
        ),
        h(
          'div',
          { className: 'dsn-sort' },
          h(Icon, { name: 'sort', size: 14 }),
          h(
            'select',
            {
              className: 'dsn-sort-select',
              value: sortMode,
              title: t('sortLabel'),
              'aria-label': t('sortLabel'),
              onChange: event => onSortChange(event.target.value),
            },
            SORT_MODES.map(mode => h('option', { key: mode, value: mode }, t(SORT_MODE_KEYS[mode]))),
          ),
        ),
      )

      if (totalNotes === 0) {
        return h(
          React.Fragment,
          null,
          h(
            'div',
            { className: 'dsn-empty' },
            h('span', { className: 'dsn-empty-icon' }, h(Icon, { name: 'note', size: 30 })),
            h('h3', { className: 'dsn-empty-title' }, t('emptyTitle')),
            h('p', { className: 'dsn-empty-hint' }, t('emptyHint')),
            h(
              'button',
              { type: 'button', className: 'dsn-btn dsn-btn-primary', onClick: onNew },
              h(Icon, { name: 'plus', size: 16 }),
              t('emptyAction'),
            ),
          ),
          h(
            'div',
            { className: 'dsn-footnote' },
            h(Icon, { name: 'sparkles', size: 13 }),
            h('span', null, t('dshHint')),
          ),
        )
      }

      if (notes.length === 0) {
        return h(
          React.Fragment,
          null,
          toolbar,
          h(
            'div',
            { className: 'dsn-empty dsn-empty-search' },
            h('span', { className: 'dsn-empty-icon' }, h(Icon, { name: 'search', size: 28 })),
            h('h3', { className: 'dsn-empty-title' }, t('searchEmptyTitle')),
            h('p', { className: 'dsn-empty-hint' }, t('searchEmptyHint')),
            h(
              'button',
              { type: 'button', className: 'dsn-btn dsn-btn-ghost', onClick: () => onQueryChange('') },
              h(Icon, { name: 'close', size: 15 }),
              t('searchClear'),
            ),
          ),
          h(
            'div',
            { className: 'dsn-footnote' },
            h(Icon, { name: 'sparkles', size: 13 }),
            h('span', null, t('dshHint')),
          ),
        )
      }

      const active = notes[activeIndex] || notes[0]
      const activeCategory = categoryOf(active, paletteById)
      const nextNote = notes.length > 1 ? notes[(activeIndex + 1) % notes.length] : null
      const nextNote2 = notes.length > 2 ? notes[(activeIndex + 2) % notes.length] : null
      const handleKeyDown = event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return
        const target = event.target
        const tag = target && target.tagName ? target.tagName.toLowerCase() : ''
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) return
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          onPrev()
        } else if (event.key === 'ArrowRight') {
          event.preventDefault()
          onNext()
        }
      }

      return h(
        'section',
        {
          className: 'dsn-deck',
          tabIndex: 0,
          'aria-label': t('deckLabel'),
          onKeyDown: handleKeyDown,
        },
        toolbar,
        h(
          'div',
          { className: 'dsn-legend', 'aria-label': t('categoriesTitle') },
          palette.map(item =>
            h(
              'span',
              {
                key: item.id,
                className: 'dsn-legend-item',
                style: { '--dsn-accent': item.color },
                'data-active': item.id === active.colorId ? 'true' : 'false',
                title: categoryLabel(item, t),
              },
              h('span', { className: 'dsn-dot', style: { background: item.color } }),
              h('span', { className: 'dsn-legend-label' }, categoryLabel(item, t)),
            ),
          ),
        ),
        h(
          'div',
          { className: 'dsn-stack' },
          nextNote2
            ? h('div', {
                className: 'dsn-layer dsn-layer-2',
                'aria-hidden': 'true',
                style: { '--dsn-accent': colorOf(nextNote2, paletteById) },
              })
            : null,
          nextNote
            ? h('div', {
                className: 'dsn-layer dsn-layer-1',
                'aria-hidden': 'true',
                style: { '--dsn-accent': colorOf(nextNote, paletteById) },
              })
            : null,
          h(NoteCard, {
            key: active.id,
            note: active,
            category: activeCategory,
            total: notes.length,
            t,
            busy,
            confirming: confirmDeleteId === active.id,
            onEdit,
            onPin,
            onShare,
            onAskDelete,
            onCancelDelete,
            onConfirmDelete,
          }),
        ),
        h(
          'div',
          { className: 'dsn-pager' },
          h(
            'button',
            {
              type: 'button',
              className: 'dsn-nav',
              onClick: onPrev,
              disabled: notes.length <= 1,
              title: t('prev'),
              'aria-label': t('prev'),
            },
            h(Icon, { name: 'left', size: 18 }),
          ),
          h(
            'div',
            { className: 'dsn-pager-mid' },
            h('span', { className: 'dsn-counter', 'aria-live': 'polite' }, `${activeIndex + 1} / ${notes.length}`),
            notes.length > 1 && notes.length <= 12
              ? h(
                  'div',
                  { className: 'dsn-dots' },
                  notes.map((note, index) =>
                    h('button', {
                      key: note.id,
                      type: 'button',
                      className: 'dsn-page-dot',
                      style: { '--dsn-accent': colorOf(note, paletteById) },
                      'data-active': index === activeIndex ? 'true' : 'false',
                      onClick: () => onGoTo(index),
                      title: t('goToNote', { number: index + 1 }),
                      'aria-label': t('goToNote', { number: index + 1 }),
                      'aria-current': index === activeIndex ? 'true' : undefined,
                    }),
                  ),
                )
              : null,
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'dsn-nav',
              onClick: onNext,
              disabled: notes.length <= 1,
              title: t('next'),
              'aria-label': t('next'),
            },
            h(Icon, { name: 'right', size: 18 }),
          ),
        ),
        h(
          'div',
          { className: 'dsn-footnote' },
          h(Icon, { name: 'sparkles', size: 13 }),
          h('span', null, t('dshHint')),
        ),
      )
    }

    function EditorView({ editor, palette, paletteById, t, busy, onChange, onSubmit, onCancel }) {
      const chosen = paletteById.get(editor.colorId) || palette[0]
      const accent = chosen ? chosen.color : '#f59e0b'
      const contentLength = (editor.content || '').length
      const canSubmit = !busy && contentLength > 0 && editor.colorId !== ''
      return h(
        'form',
        {
          className: 'dsn-editor',
          style: { '--dsn-accent': accent },
          onSubmit: event => {
            event.preventDefault()
            if (canSubmit) onSubmit()
          },
        },
        h(
          'div',
          { className: 'dsn-editor-head' },
          h(
            'h3',
            { className: 'dsn-editor-title' },
            h('span', { className: 'dsn-dot', style: { background: accent } }),
            editor.id ? t('editNote') : t('newNoteTitle'),
          ),
        ),
        h(
          'label',
          { className: 'dsn-field', htmlFor: 'dsn-note-title' },
          h('span', { className: 'dsn-label' }, t('titleLabel')),
          h('input', {
            id: 'dsn-note-title',
            className: 'dsn-input',
            type: 'text',
            value: editor.title || '',
            placeholder: t('titlePlaceholder'),
            maxLength: MAX_TITLE,
            readOnly: busy,
            onChange: event => onChange({ title: event.target.value }),
          }),
        ),
        h(
          'label',
          { className: 'dsn-field', htmlFor: 'dsn-note-content' },
          h('span', { className: 'dsn-label' }, t('contentLabel')),
          h(
            'div',
            { className: 'dsn-textarea-wrap' },
            h('textarea', {
              id: 'dsn-note-content',
              className: 'dsn-textarea',
              value: editor.content || '',
              placeholder: t('contentPlaceholder'),
              maxLength: MAX_CONTENT,
              rows: 8,
              autoFocus: true,
              readOnly: busy,
              onChange: event => onChange({ content: event.target.value }),
            }),
            h('span', { className: 'dsn-counter' }, `${contentLength} / ${MAX_CONTENT}`),
          ),
        ),
        h(
          'div',
          { className: 'dsn-field dsn-due-field' },
          h('label', { className: 'dsn-label', htmlFor: 'dsn-note-due' }, t('dueInputLabel')),
          h(
            'div',
            { className: 'dsn-due-input-row' },
            h('input', {
              id: 'dsn-note-due',
              className: 'dsn-input dsn-due-input',
              type: 'datetime-local',
              value: editor.dueLocal || '',
              disabled: busy,
              onChange: event => onChange({ dueLocal: event.target.value }),
            }),
            editor.dueLocal
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsn-btn dsn-btn-ghost dsn-due-clear',
                    onClick: () => {
                      if (!busy) onChange({ dueLocal: '' })
                    },
                    disabled: busy,
                    title: t('dueClear'),
                    'aria-label': t('dueClear'),
                  },
                  h(Icon, { name: 'close', size: 13 }),
                  h('span', null, t('dueClear')),
                )
              : null,
          ),
        ),
        h(
          'div',
          { className: 'dsn-color-field', role: 'group', 'aria-label': t('colorMeaning') },
          h('span', { className: 'dsn-label' }, t('colorMeaning')),
          h(
            'div',
            { className: 'dsn-color-choices' },
            palette.map(item => {
              const selected = item.id === editor.colorId
              return h(
                'button',
                {
                  key: item.id,
                  type: 'button',
                  className: 'dsn-color-choice',
                  style: { '--dsn-accent': item.color },
                  'aria-pressed': selected,
                  disabled: busy,
                  title: categoryLabel(item, t),
                  onClick: () => onChange({ colorId: item.id }),
                },
                h('span', { className: 'dsn-dot', style: { background: item.color } }),
                h('span', { className: 'dsn-choice-label' }, categoryLabel(item, t)),
                h('span', { className: 'dsn-choice-check', 'aria-hidden': 'true' }, h(Icon, { name: 'check', size: 13 })),
              )
            }),
          ),
        ),
        h(
          'div',
          { className: 'dsn-editor-actions' },
          h(
            'button',
            { type: 'button', className: 'dsn-btn dsn-btn-ghost', onClick: onCancel, disabled: busy },
            t('cancel'),
          ),
          h(
            'button',
            { type: 'submit', className: 'dsn-btn dsn-btn-primary', disabled: !canSubmit },
            h(Icon, { name: editor.id ? 'check' : 'pin', size: 15 }),
            busy ? t('saving') : editor.id ? t('saveChanges') : t('stickIt'),
          ),
        ),
      )
    }

    function CategoryRow({ category, count, canDelete, t, onSave, onDelete }) {
      const displayName = categoryLabel(category, t)
      const [name, setName] = useState(displayName)
      const [confirming, setConfirming] = useState(false)

      useEffect(() => {
        setName(displayName)
      }, [displayName])

      const commitName = async () => {
        const nextName = name.replace(/\s+/g, ' ').trim()
        if (nextName === displayName) {
          if (name !== displayName) setName(displayName)
          return
        }
        if (nextName === '') {
          setName(displayName)
          return
        }
        const ok = await onSave(category.id, { name: nextName })
        if (!ok) setName(displayName)
      }

      const handleNameKeyDown = event => {
        if (event.key === 'Enter') {
          event.preventDefault()
          event.currentTarget.blur()
        } else if (event.key === 'Escape') {
          event.preventDefault()
          setName(displayName)
          event.currentTarget.blur()
        }
      }

      const deleteBlockedTitle = count > 0 ? t('categoryInUse') : t('categoryMin')

      return h(
        'div',
        { className: 'dsn-cat-row', style: { '--dsn-accent': category.color } },
        h('input', {
          type: 'color',
          className: 'dsn-color-picker',
          value: category.color,
          onChange: event => onSave(category.id, { color: event.target.value }),
          'aria-label': `${t('pickColor')}: ${displayName}`,
          title: t('pickColor'),
        }),
        h(
          'div',
          { className: 'dsn-cat-fields' },
          h('input', {
            type: 'text',
            className: 'dsn-cat-name-input',
            value: name,
            maxLength: MAX_CATEGORY_NAME,
            'aria-label': `${t('categoryName')}: ${displayName}`,
            title: t('categoryName'),
            onChange: event => setName(event.target.value),
            onBlur: commitName,
            onKeyDown: handleNameKeyDown,
          }),
          h(
            'div',
            { className: 'dsn-cat-meta' },
            h('span', null, localizedCount(count, t)),
            h('span', { className: 'dsn-cat-dot-sep', 'aria-hidden': 'true' }, '·'),
            h('span', { className: 'dsn-cat-code' }, category.id),
            h('span', { className: 'dsn-cat-dot-sep', 'aria-hidden': 'true' }, '·'),
            h('span', { className: 'dsn-cat-code' }, category.color.toUpperCase()),
          ),
        ),
        h(
          'div',
          { className: 'dsn-cat-actions' },
          confirming
            ? h(
                React.Fragment,
                null,
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsn-btn dsn-btn-danger dsn-btn-sm',
                    onClick: async () => {
                      const ok = await onDelete(category.id)
                      if (ok) setConfirming(false)
                    },
                  },
                  t('deleteCategoryConfirm'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsn-btn dsn-btn-ghost dsn-btn-sm',
                    onClick: () => setConfirming(false),
                  },
                  t('deleteCategoryCancel'),
                ),
              )
            : h(
                'button',
                {
                  type: 'button',
                  className: 'dsn-icon-btn dsn-icon-btn-danger',
                  onClick: () => setConfirming(true),
                  disabled: !canDelete,
                  title: canDelete ? t('deleteCategory') : deleteBlockedTitle,
                  'aria-label': t('deleteCategory'),
                },
                h(Icon, { name: 'trash', size: 15 }),
                h('span', null, t('deleteCategory')),
              ),
        ),
      )
    }

    function CategoriesView({ palette, notes, trash = [], t, onSave, onDelete, onAdd }) {
      const [newName, setNewName] = useState('')
      const [newColor, setNewColor] = useState(() => suggestedColor(palette))
      const counts = new Map()
      for (const note of [...notes, ...trash]) counts.set(note.colorId, (counts.get(note.colorId) || 0) + 1)
      const canAdd = palette.length < MAX_PALETTE

      return h(
        'section',
        { className: 'dsn-categories', 'aria-label': t('categoriesTitle') },
        h('p', { className: 'dsn-cat-hint' }, t('categoriesHint')),
        h(
          'div',
          { className: 'dsn-cat-list' },
          palette.map(item =>
            h(CategoryRow, {
              key: item.id,
              category: item,
              count: counts.get(item.id) || 0,
              canDelete: (counts.get(item.id) || 0) === 0 && palette.length > 1,
              t,
              onSave,
              onDelete,
            }),
          ),
        ),
        h(
          'form',
          {
            className: 'dsn-cat-add',
            onSubmit: async event => {
              event.preventDefault()
              const name = newName.replace(/\s+/g, ' ').trim()
              if (name === '' || !canAdd) return
              const ok = await onAdd({ name, color: newColor })
              if (ok) {
                setNewName('')
                setNewColor(suggestedColor([...palette, { color: newColor }]))
              }
            },
          },
          h('div', { className: 'dsn-cat-add-label' }, t('addCategory')),
          h('input', {
            type: 'color',
            className: 'dsn-color-picker',
            value: newColor,
            onChange: event => setNewColor(event.target.value),
            disabled: !canAdd,
            'aria-label': t('pickColor'),
            title: t('pickColor'),
          }),
          h('input', {
            type: 'text',
            className: 'dsn-input',
            value: newName,
            maxLength: MAX_CATEGORY_NAME,
            disabled: !canAdd,
            placeholder: canAdd ? t('newCategoryPlaceholder') : t('categoryLimitReached'),
            'aria-label': t('newCategoryPlaceholder'),
            onChange: event => setNewName(event.target.value),
          }),
          h(
            'button',
            {
              type: 'submit',
              className: 'dsn-btn dsn-btn-primary',
              disabled: !canAdd || newName.trim() === '',
            },
            h(Icon, { name: 'plus', size: 15 }),
            t('addCategory'),
          ),
        ),
        h(
          'div',
          { className: 'dsn-footnote' },
          h(Icon, { name: 'sparkles', size: 13 }),
          h('span', null, t('dshHint')),
        ),
      )
    }

    function TrashView({ trash, paletteById, t, busy, onRestore, onPurge, onEmpty }) {
      const [confirmPurgeId, setConfirmPurgeId] = useState(null)
      const [confirmEmpty, setConfirmEmpty] = useState(false)
      const now = useNow()

      useEffect(() => {
        setConfirmPurgeId(current => (current && trash.some(note => note.id === current) ? current : null))
        if (trash.length === 0) setConfirmEmpty(false)
      }, [trash])

      if (trash.length === 0) {
        return h(
          'div',
          { className: 'dsn-empty dsn-empty-trash' },
          h('span', { className: 'dsn-empty-icon' }, h(Icon, { name: 'trash', size: 27 })),
          h('h3', { className: 'dsn-empty-title' }, t('trashEmptyTitle')),
          h('p', { className: 'dsn-empty-hint' }, t('trashEmptyHint')),
        )
      }

      return h(
        'section',
        { className: 'dsn-trash', 'aria-label': t('trash') },
        h(
          'div',
          { className: 'dsn-trash-head' },
          h(
            'span',
            { className: 'dsn-trash-title' },
            h(Icon, { name: 'trash', size: 16 }),
            h('span', null, localizedCount(trash.length, t)),
          ),
          confirmEmpty
            ? null
            : h(
                'button',
                {
                  type: 'button',
                  className: 'dsn-btn dsn-btn-ghost dsn-btn-sm',
                  onClick: () => setConfirmEmpty(true),
                  disabled: busy,
                  title: t('emptyTrash'),
                },
                h(Icon, { name: 'trash', size: 14 }),
                h('span', null, t('emptyTrash')),
              ),
        ),
        confirmEmpty
          ? h(
              'div',
              { className: 'dsn-trash-confirm', role: 'alert' },
              h('span', { className: 'dsn-confirm-text' }, t('emptyTrashConfirm')),
              h(
                'div',
                { className: 'dsn-confirm-btns' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsn-btn dsn-btn-ghost dsn-btn-sm',
                    onClick: () => setConfirmEmpty(false),
                    disabled: busy,
                  },
                  t('cancel'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsn-btn dsn-btn-danger dsn-btn-sm',
                    onClick: async () => {
                      if (await onEmpty()) setConfirmEmpty(false)
                    },
                    disabled: busy,
                  },
                  h(Icon, { name: 'trash', size: 14 }),
                  t('emptyTrash'),
                ),
              ),
            )
          : null,
        h(
          'div',
          { className: 'dsn-trash-list' },
          trash.map(note => {
            const category = categoryOf(note, paletteById)
            const categoryName = categoryLabel(category, t)
            const due = dueInfo(note, t, now)
            const confirming = confirmPurgeId === note.id
            return h(
              'article',
              {
                key: note.id,
                className: 'dsn-trash-item',
                style: { '--dsn-accent': category.color },
                'aria-label': `${categoryName}: ${note.title || note.content.slice(0, 48)}`,
              },
              h(
                'div',
                { className: 'dsn-trash-item-top' },
                h(
                  'span',
                  { className: 'dsn-tag', title: categoryName },
                  h('span', { className: 'dsn-dot', style: { background: category.color } }),
                  h('span', { className: 'dsn-tag-label' }, categoryName),
                ),
                h(
                  'span',
                  { className: 'dsn-trash-deleted' },
                  h(Icon, { name: 'clock', size: 12 }),
                  h('span', null, t('deletedAt', { when: formatDateTime(note.deletedAt, t) })),
                ),
              ),
              note.title ? h('h3', { className: 'dsn-trash-item-title' }, note.title) : null,
              h('div', { className: 'dsn-trash-item-content' }, note.content),
              due
                ? h(
                    'div',
                    { className: 'dsn-due', 'data-overdue': due.overdue ? 'true' : 'false' },
                    h(Icon, { name: 'clock', size: 13 }),
                    h('span', null, due.text),
                  )
                : null,
              confirming
                ? h(
                    'div',
                    { className: 'dsn-confirm', role: 'alert' },
                    h('span', { className: 'dsn-confirm-text' }, t('deleteForeverConfirm')),
                    h(
                      'div',
                      { className: 'dsn-confirm-btns' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dsn-btn dsn-btn-ghost dsn-btn-sm',
                          onClick: () => setConfirmPurgeId(null),
                          disabled: busy,
                        },
                        t('cancel'),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dsn-btn dsn-btn-danger dsn-btn-sm',
                          onClick: async () => {
                            if (await onPurge(note.id)) setConfirmPurgeId(null)
                          },
                          disabled: busy,
                        },
                        h(Icon, { name: 'trash', size: 14 }),
                        t('deleteForever'),
                      ),
                    ),
                  )
                : h(
                    'div',
                    { className: 'dsn-trash-actions' },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsn-btn dsn-btn-ghost dsn-btn-sm',
                        onClick: () => onRestore(note.id),
                        disabled: busy,
                        title: t('restore'),
                      },
                      h(Icon, { name: 'restore', size: 14 }),
                      h('span', null, t('restore')),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsn-btn dsn-btn-danger dsn-btn-sm',
                        onClick: () => setConfirmPurgeId(note.id),
                        disabled: busy,
                        title: t('deleteForever'),
                      },
                      h(Icon, { name: 'trash', size: 14 }),
                      h('span', null, t('deleteForever')),
                    ),
                  ),
            )
          }),
        ),
      )
    }

    function StickyNotesPane({ t, ctx, sessionId }) {
      const [state, setState] = useState(null)
      const stateRef = useRef(null)
      const [status, setStatus] = useState('loading')
      const [loadError, setLoadError] = useState('')
      const [syncIssue, setSyncIssue] = useState(false)
      const [retryTick, setRetryTick] = useState(0)
      const [activeId, setActiveId] = useState(null)
      const [query, setQuery] = useState('')
      const [sortMode, setSortMode] = useState('updated_desc')
      const [view, setView] = useState('deck')
      const [editor, setEditor] = useState(null)
      const [confirmDeleteId, setConfirmDeleteId] = useState(null)
      const [notice, setNotice] = useState(null)
      const [busy, setBusy] = useState(false)
      const [share, setShare] = useState(null)
      const pendingRef = useRef(0)

      const acceptSnapshot = useCallback(next => {
        if (
          next === null ||
          typeof next !== 'object' ||
          !Array.isArray(next.notes) ||
          !Array.isArray(next.palette)
        ) {
          return
        }
        setSyncIssue(false)
        setStatus('ready')
        setLoadError('')
        const previous = stateRef.current
        if (
          previous !== null &&
          typeof next.revision === 'number' &&
          next.revision <= previous.revision
        ) {
          return
        }
        stateRef.current = next
        setState(next)
        let added = null
        if (previous !== null) {
          const known = new Set(previous.notes.map(note => note.id))
          added = next.notes.find(note => !known.has(note.id)) || null
        }
        setActiveId(current => {
          if (added !== null) return added.id
          if (current !== null && next.notes.some(note => note.id === current)) return current
          return next.notes[0]?.id ?? null
        })
      }, [])

      useEffect(() => {
        let stopped = false
        let inFlight = false
        let controller = null
        const load = async () => {
          if (stopped || inFlight) return
          inFlight = true
          controller = new AbortController()
          try {
            const next = await api('snapshot', {}, controller.signal)
            if (!stopped) acceptSnapshot(next)
          } catch (error) {
            if (stopped || error?.name === 'AbortError') return
            if (stateRef.current === null) {
              setStatus('error')
              setLoadError(errorText(error, t))
            } else {
              setSyncIssue(true)
            }
          } finally {
            inFlight = false
          }
        }
        load()
        const timer = setInterval(() => {
          if (document.visibilityState !== 'hidden') load()
        }, POLL_MS)
        const onVisibility = () => {
          if (document.visibilityState !== 'hidden') load()
        }
        const onFocus = () => load()
        document.addEventListener('visibilitychange', onVisibility)
        window.addEventListener('focus', onFocus)
        return () => {
          stopped = true
          clearInterval(timer)
          document.removeEventListener('visibilitychange', onVisibility)
          window.removeEventListener('focus', onFocus)
          try {
            controller?.abort()
          } catch {
            // Ignore abort cleanup.
          }
        }
      }, [acceptSnapshot, t, retryTick])

      useEffect(() => {
        if (state === null) return
        if (activeId === null) {
          if (state.notes.length > 0) setActiveId(state.notes[0].id)
        } else if (!state.notes.some(note => note.id === activeId)) {
          setActiveId(state.notes[0]?.id ?? null)
        }
      }, [state, activeId])

      useEffect(() => {
        setConfirmDeleteId(null)
      }, [activeId, view, query])

      useEffect(() => {
        if (!notice) return undefined
        const timer = setTimeout(() => setNotice(null), 6000)
        return () => clearTimeout(timer)
      }, [notice])

      const mutate = useCallback(
        async (action, payload) => {
          pendingRef.current += 1
          setBusy(true)
          setNotice(null)
          try {
            const next = await api('mutate', { action, payload })
            acceptSnapshot(next)
            return next
          } catch (error) {
            setNotice(errorText(error, t))
            return null
          } finally {
            pendingRef.current = Math.max(0, pendingRef.current - 1)
            if (pendingRef.current === 0) setBusy(false)
          }
        },
        [acceptSnapshot, t],
      )

      const notes = state?.notes ?? []
      const trash = state?.trash ?? []
      const palette = state?.palette ?? []
      const paletteById = useMemo(
        () => new Map(palette.map(item => [item.id, item])),
        [palette],
      )
      const visibleNotes = useMemo(
        () => selectVisibleNotes(notes, query, sortMode, paletteById, t),
        [notes, query, sortMode, paletteById, t],
      )
      useEffect(() => {
        if (state === null || visibleNotes.length === 0) return
        if (activeId === null || !visibleNotes.some(note => note.id === activeId)) {
          setActiveId(visibleNotes[0].id)
        }
      }, [state, visibleNotes, activeId])
      const foundIndex = visibleNotes.findIndex(note => note.id === activeId)
      const activeIndex = foundIndex >= 0 ? foundIndex : 0
      const active = visibleNotes[activeIndex] || null
      const activeCategory = active ? categoryOf(active, paletteById) : null

      const step = delta => {
        if (visibleNotes.length <= 1) return
        setActiveId(visibleNotes[(activeIndex + delta + visibleNotes.length) % visibleNotes.length].id)
      }
      const goTo = index => {
        if (visibleNotes[index]) setActiveId(visibleNotes[index].id)
      }
      const openNew = () => {
        if (busy) return
        if (notes.length >= MAX_NOTES) {
          setNotice(t('errNoteLimit'))
          return
        }
        setNotice(null)
        setEditor({ id: null, title: '', content: '', colorId: defaultColorId(palette), dueLocal: '' })
        setConfirmDeleteId(null)
        setView('editor')
      }
      const openEdit = () => {
        if (!active || busy) return
        setNotice(null)
        setEditor({
          id: active.id,
          title: active.title || '',
          content: active.content || '',
          colorId: active.colorId,
          dueLocal: toDateTimeLocal(active.dueAt),
        })
        setConfirmDeleteId(null)
        setView('editor')
      }
      const cancelEditor = () => {
        if (busy) return
        setView('deck')
        setEditor(null)
        setNotice(null)
      }
      const saveEditor = async () => {
        if (!editor || busy) return
        const trimmed = (editor.content || '').trim()
        if (trimmed === '') {
          setNotice(t('errEmpty'))
          return
        }
        const colorId = editor.colorId || defaultColorId(palette)
        const dueAt = fromDateTimeLocal(editor.dueLocal || '')
        if (dueAt === undefined) {
          setNotice(t('errInvalidDue'))
          return
        }
        if (editor.id) {
          const next = await mutate('update', {
            id: editor.id,
            title: editor.title || '',
            content: editor.content || '',
            colorId,
            dueAt,
          })
          if (!next) return
          setActiveId(editor.id)
        } else {
          const known = new Set((stateRef.current?.notes ?? []).map(note => note.id))
          const next = await mutate('add', {
            title: editor.title || '',
            content: editor.content || '',
            colorId,
            dueAt,
          })
          if (!next) return
          const created = next.notes.find(note => !known.has(note.id)) || next.notes[0]
          if (created) setActiveId(created.id)
          setQuery('')
        }
        setView('deck')
        setEditor(null)
      }
      const pinActive = async () => {
        if (!active || busy) return
        await mutate('update', { id: active.id, pin: !active.pinnedAt })
      }
      const askDelete = () => {
        if (active && !busy) setConfirmDeleteId(active.id)
      }
      const cancelDelete = () => setConfirmDeleteId(null)
      const confirmDelete = async () => {
        const id = confirmDeleteId
        if (!id || busy) return
        const before = stateRef.current?.notes ?? []
        const position = Math.max(0, before.findIndex(note => note.id === id))
        const next = await mutate('delete', { id })
        if (!next) return
        const remaining = next.notes
        setActiveId(remaining[Math.min(position, remaining.length - 1)]?.id ?? null)
        setConfirmDeleteId(null)
      }
      const openTrash = () => {
        if (busy) return
        setNotice(null)
        setConfirmDeleteId(null)
        setView('trash')
      }
      const openCategories = () => {
        if (busy) return
        setNotice(null)
        setView('categories')
      }
      const backToDeck = () => {
        if (busy) return
        setNotice(null)
        setView('deck')
      }
      const openShare = () => {
        if (!active || busy || !activeCategory) return
        setNotice(null)
        setShare({ note: active, category: activeCategory })
      }
      const finishShare = row => {
        const title = targetTitle(row, t)
        setShare(null)
        setNotice(`${t('shareSentPrefix')}${title.length > 28 ? title.slice(0, 28) + '…' : title}${t('shareSentSuffix')}`)
      }
      const saveCategory = async (id, patch) => {
        const next = await mutate('saveCategory', { id, ...patch })
        return Boolean(next)
      }
      const addCategory = async input => {
        const next = await mutate('saveCategory', input)
        return Boolean(next)
      }
      const deleteCategory = async id => {
        const next = await mutate('deleteCategory', { id })
        return Boolean(next)
      }
      const restoreNote = async id => {
        const next = await mutate('restore', { id })
        if (next) setQuery('')
        return Boolean(next)
      }
      const purgeNote = async id => {
        const next = await mutate('purge', { id })
        return Boolean(next)
      }
      const emptyTrash = async () => {
        const next = await mutate('emptyTrash', {})
        return Boolean(next)
      }
      const retry = () => {
        setStatus('loading')
        setLoadError('')
        setRetryTick(value => value + 1)
      }

      let actions = null
      if (view === 'deck') {
        actions = h(
          React.Fragment,
          null,
          h(
            'button',
            {
              type: 'button',
              className: 'dsn-btn dsn-btn-ghost',
              onClick: openTrash,
              disabled: busy,
              title: t('trash'),
            },
            h(Icon, { name: 'trash', size: 15 }),
            h('span', null, t('trash')),
            trash.length > 0
              ? h('span', { className: 'dsn-action-count', 'aria-hidden': 'true' }, trash.length)
              : null,
          ),
          h(
            'button',
            { type: 'button', className: 'dsn-btn dsn-btn-ghost', onClick: openCategories, disabled: busy },
            h(Icon, { name: 'tag', size: 15 }),
            t('categories'),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'dsn-btn dsn-btn-primary',
              onClick: openNew,
              disabled: busy || notes.length >= MAX_NOTES,
            },
            h(Icon, { name: 'plus', size: 15 }),
            t('newNote'),
          ),
        )
      } else {
        actions = h(
          'button',
          { type: 'button', className: 'dsn-btn dsn-btn-ghost', onClick: backToDeck, disabled: busy },
          h(Icon, { name: 'back', size: 15 }),
          t('backToNotes'),
        )
      }

      let body = null
      if (view === 'editor' && editor !== null) {
        body = h(EditorView, {
          editor,
          palette,
          paletteById,
          t,
          busy,
          onChange: patch => setEditor(previous => (previous ? { ...previous, ...patch } : previous)),
          onSubmit: saveEditor,
          onCancel: cancelEditor,
        })
      } else if (view === 'trash' && state !== null) {
        body = h(TrashView, {
          trash,
          paletteById,
          t,
          busy,
          onRestore: restoreNote,
          onPurge: purgeNote,
          onEmpty: emptyTrash,
        })
      } else if (view === 'categories' && state !== null) {
        body = h(CategoriesView, {
          palette,
          notes,
          trash,
          t,
          onSave: saveCategory,
          onDelete: deleteCategory,
          onAdd: addCategory,
        })
      } else if (state === null) {
        if (status === 'error') {
          body = h(
            'div',
            { className: 'dsn-center', role: 'alert' },
            h('p', { className: 'dsn-center-text' }, loadError || t('loadFailed')),
            h(
              'button',
              { type: 'button', className: 'dsn-btn dsn-btn-ghost', onClick: retry },
              h(Icon, { name: 'retry', size: 15 }),
              t('retry'),
            ),
          )
        } else {
          body = h(
            'div',
            { className: 'dsn-center', role: 'status' },
            h('span', { className: 'dsn-spinner', 'aria-hidden': 'true' }),
            h('p', { className: 'dsn-center-text' }, t('loading')),
          )
        }
      } else {
        body = h(DeckView, {
          notes: visibleNotes,
          palette,
          paletteById,
          activeIndex,
          t,
          busy,
          confirmDeleteId,
          totalNotes: notes.length,
          query,
          sortMode,
          onQueryChange: setQuery,
          onSortChange: setSortMode,
          onPrev: () => step(-1),
          onNext: () => step(1),
          onGoTo: goTo,
          onNew: openNew,
          onEdit: openEdit,
          onShare: openShare,
          onPin: pinActive,
          onAskDelete: askDelete,
          onCancelDelete: cancelDelete,
          onConfirmDelete: confirmDelete,
        })
      }

      return h(
        'div',
        { className: 'dsn-root' },
        h(
          'div',
          { className: 'dsn-sheet' },
          h(
            'header',
            { className: 'dsn-top' },
            h(
              'div',
              { className: 'dsn-heading' },
              h(
                'div',
                { className: 'dsn-title-row' },
                h('span', { className: 'dsn-logo' }, h(Icon, { name: 'note', size: 19 })),
                h('h2', { className: 'dsn-title' }, t('title')),
                state !== null && notes.length > 0
                  ? h('span', { className: 'dsn-count', title: localizedCount(notes.length, t) }, notes.length)
                  : null,
              ),
              h('p', { className: 'dsn-subtitle' }, t('subtitle')),
            ),
            actions ? h('div', { className: 'dsn-actions' }, actions) : null,
          ),
          notice
            ? h(
                'div',
                { className: 'dsn-notice', role: 'alert' },
                h('span', { className: 'dsn-notice-icon', 'aria-hidden': 'true' }, '!'),
                h('span', { className: 'dsn-notice-text' }, notice),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsn-notice-close',
                    onClick: () => setNotice(null),
                    'aria-label': t('cancel'),
                    title: t('cancel'),
                  },
                  h(Icon, { name: 'close', size: 14 }),
                ),
              )
            : null,
          syncIssue
            ? h(
                'div',
                { className: 'dsn-sync', role: 'status' },
                h('span', { className: 'dsn-spin' }, h(Icon, { name: 'retry', size: 14 })),
                h('span', null, t('syncIssue')),
              )
            : null,
          body,
        ),
        share
          ? h(ShareDialog, {
              note: share.note,
              category: share.category,
              indexFile: state?.indexFile,
              ctx,
              t,
              currentSessionId: sessionId,
              onClose: () => setShare(null),
              onSent: finishShare,
            })
          : null,
      )
    }

    function targetTitle(row, t) {
      const title = row && typeof row.title === 'string' ? row.title.trim() : ''
      const display = row && typeof row.displayTitle === 'string' ? row.displayTitle.trim() : ''
      return title || display || t('shareUntitled')
    }

    // Only chats in the current workspace are navigable from this view.
    // Retaining a session from another workspace or from the archive succeeds,
    // but openSession cannot render it here, so the workspace UI falls back to
    // its new-conversation page. Keep those sessions out of the target list.
    function navigableTargetIds(workspaceSnapshot, currentSessionId) {
      const allowed = new Set()
      if (
        !workspaceSnapshot ||
        workspaceSnapshot.phase !== 'ready' ||
        !Array.isArray(workspaceSnapshot.items)
      ) {
        return allowed
      }
      const archived = new Set(
        Array.isArray(workspaceSnapshot.archivedSessionIds) ? workspaceSnapshot.archivedSessionIds : [],
      )
      const currentWorkspace = workspaceSnapshot.items.find(
        item => item && Array.isArray(item.sessionIds) && item.sessionIds.includes(currentSessionId),
      )
      if (!currentWorkspace) return allowed
      for (const id of currentWorkspace.sessionIds) {
        if (id !== currentSessionId && !archived.has(id)) allowed.add(id)
      }
      return allowed
    }

    function ShareDialog({ note, category, indexFile, ctx, t, currentSessionId, onClose, onSent }) {
      const categoryName = categoryLabel(category, t)
      const [query, setQuery] = useState('')
      const [snapshot, setSnapshot] = useState(() => ctx.sessions.list.getSnapshot())
      const [workspaceSnapshot, setWorkspaceSnapshot] = useState(() => {
        try {
          return ctx.workspaces && ctx.workspaces.list ? ctx.workspaces.list.getSnapshot() : null
        } catch {
          return null
        }
      })
      const [sendingId, setSendingId] = useState(null)
      const [error, setError] = useState('')
      const inputRef = useRef(null)
      const modalRef = useRef(null)
      const previousFocusRef = useRef(null)
      const aliveRef = useRef(true)
      const sendingRef = useRef(false)
      const prompt = useMemo(() => promptForNote(note, category, t, indexFile), [note, category, categoryName, t, indexFile])

      useEffect(() => {
        aliveRef.current = true
        previousFocusRef.current = document.activeElement
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        const focusTimer = setTimeout(() => {
          if (inputRef.current) inputRef.current.focus()
        }, 40)
        return () => {
          aliveRef.current = false
          clearTimeout(focusTimer)
          document.body.style.overflow = previousOverflow
          const previous = previousFocusRef.current
          if (previous && typeof previous.focus === 'function' && document.contains(previous)) {
            try { previous.focus() } catch { /* ignore */ }
          }
        }
      }, [])

      useEffect(() => {
        let stopped = false
        let unsubscribe = null
        const list = ctx.sessions && ctx.sessions.list
        if (!list) return undefined
        const sync = () => {
          if (!stopped) setSnapshot(list.getSnapshot())
        }
        try {
          sync()
          unsubscribe = list.subscribe(sync)
        } catch { /* keep the last usable snapshot */ }
        try {
          const pending = ctx.sessions.refresh && ctx.sessions.refresh()
          if (pending && typeof pending.catch === 'function') pending.catch(() => {})
        } catch { /* opening a dialog must not fail because of a refresh */ }
        return () => {
          stopped = true
          if (typeof unsubscribe === 'function') {
            try { unsubscribe() } catch { /* ignore */ }
          }
        }
      }, [ctx])

      useEffect(() => {
        let stopped = false
        let unsubscribe = null
        const list = ctx.workspaces && ctx.workspaces.list
        if (!list) return undefined
        const sync = () => {
          if (!stopped) setWorkspaceSnapshot(list.getSnapshot())
        }
        try {
          sync()
          unsubscribe = list.subscribe(sync)
        } catch { /* keep the last usable snapshot */ }
        return () => {
          stopped = true
          if (typeof unsubscribe === 'function') {
            try { unsubscribe() } catch { /* ignore */ }
          }
        }
      }, [ctx])

      const allowedIds = useMemo(
        () => navigableTargetIds(workspaceSnapshot, currentSessionId),
        [workspaceSnapshot, currentSessionId],
      )

      const rows = useMemo(() => {
        const source = snapshot || {}
        const ids = Array.isArray(source.ids) ? source.ids : []
        const byId = source.byId || {}
        return ids
          .map(id => byId[id])
          .filter(row => row && allowedIds.has(row.id) && !row.blank && row.origin !== 'subagent' && row.origin !== 'side')
          .sort((a, b) => (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0))
          .map(row => {
            const title = targetTitle(row, t)
            const when = Number(row.updatedAt) > 0
              ? relativeTime(new Date(Number(row.updatedAt)).toISOString(), t)
              : ''
            return {
              row,
              title,
              meta: [row.blank ? t('shareBlank') : '', when].filter(Boolean).join(' · '),
              search: `${title} ${row.displayTitle || ''} ${row.id}`.toLowerCase(),
            }
          })
      }, [snapshot, allowedIds, t])

      const visible = useMemo(() => {
        const term = query.trim().toLowerCase()
        if (term === '') return rows
        return rows.filter(row => row.search.includes(term))
      }, [rows, query])

      useEffect(() => {
        const onKeyDown = event => {
          if (event.key === 'Escape' && !sendingRef.current) {
            event.preventDefault()
            onClose()
            return
          }
          if (event.key !== 'Tab' || !modalRef.current) return
          const focusable = Array.from(modalRef.current.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ))
          if (focusable.length === 0) return
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
      }, [onClose])

      const sendTo = async row => {
        if (!row || sendingRef.current) return
        let allowedNow = new Set()
        try {
          const liveWorkspaces = ctx.workspaces && ctx.workspaces.list
            ? ctx.workspaces.list.getSnapshot()
            : null
          allowedNow = navigableTargetIds(liveWorkspaces, currentSessionId)
        } catch { /* treat a changing workspace as unavailable */ }
        if (!allowedNow.has(row.id)) {
          setError(t('shareTargetChanged'))
          return
        }
        sendingRef.current = true
        setSendingId(row.id)
        setError('')
        let reference = null
        let succeeded = false
        try {
          reference = ctx.sessions.retain(row.id, {
            source: 'dsh-sticky-notes',
            connection: false,
            facets: { conversation: true },
          })
          const binding = await reference.ready
          const liveWorkspaces = ctx.workspaces && ctx.workspaces.list
            ? ctx.workspaces.list.getSnapshot()
            : null
          if (!navigableTargetIds(liveWorkspaces, currentSessionId).has(row.id)) {
            const changed = new Error('The target chat moved out of this workspace')
            changed.code = 'TARGET_CHANGED'
            throw changed
          }
          const actx = ctx.sessions.scope(row.id)
          const conversation = actx && typeof actx.get === 'function' ? actx.get('conversation') : undefined
          if (!conversation || !conversation.input || typeof conversation.input.requestDraftInitialization !== 'function') {
            throw new Error('Conversation input is unavailable')
          }
          const result = conversation.input.requestDraftInitialization(binding, {
            prompt,
            whenDraftExists: 'append',
          })
          if (result !== 'applied') {
            const blockedError = new Error('The target conversation did not accept the draft')
            blockedError.code = 'DRAFT_' + String(result)
            throw blockedError
          }
          try {
            const opening = ctx.uiWorkspace.openSession(row.id)
            if (opening && typeof opening.then === 'function') await opening
          } catch (navigationError) {
            const navError = new Error('Opening the target conversation failed')
            navError.code = 'NAV_FAILED'
            navError.cause = navigationError
            throw navError
          }
          succeeded = true
          if (aliveRef.current && typeof onSent === 'function') onSent(row, row.id)
        } catch (failure) {
          if (aliveRef.current) {
            const refused = failure && (failure.code === 'DRAFT_blocked' || failure.code === 'DRAFT_preserved')
            const changed = failure && failure.code === 'TARGET_CHANGED'
            const navigationFailed = failure && failure.code === 'NAV_FAILED'
            setError(
              navigationFailed
                ? t('shareNavFailed')
                : changed
                  ? t('shareTargetChanged')
                  : refused
                    ? t('shareBlocked')
                    : t('shareFailed'),
            )
          }
        } finally {
          if (reference) {
            try { reference.release() } catch { /* ignore */ }
          }
          if (!succeeded) {
            sendingRef.current = false
            if (aliveRef.current) setSendingId(null)
          }
        }
      }

      const modal = h(
        'div',
        {
          className: 'dsn-share-overlay',
          onMouseDown: event => {
            if (event.target === event.currentTarget && !sendingRef.current) onClose()
          },
        },
        h(
          'div',
          {
            ref: modalRef,
            className: 'dsn-share-modal',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'dsn-share-title',
            'aria-describedby': 'dsn-share-hint',
          },
          h(
            'div',
            { className: 'dsn-share-head' },
            h('span', { className: 'dsn-share-head-icon' }, h(Icon, { name: 'send', size: 18 })),
            h(
              'div',
              { className: 'dsn-share-heading' },
              h('h3', { id: 'dsn-share-title', className: 'dsn-share-title' }, t('shareTitle')),
              h('p', { id: 'dsn-share-hint', className: 'dsn-share-hint' }, t('shareHint')),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsn-share-close',
                onClick: onClose,
                disabled: sendingId !== null,
                title: t('cancel'),
                'aria-label': t('cancel'),
              },
              h(Icon, { name: 'close', size: 17 }),
            ),
          ),
          h(
            'div',
            { className: 'dsn-share-preview', style: { '--dsn-accent': category.color } },
            h(
              'span',
              { className: 'dsn-tag', title: categoryName },
              h('span', { className: 'dsn-dot', style: { background: category.color } }),
              h(
                'span',
                { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
                categoryName,
              ),
            ),
            note.title ? h('div', { className: 'dsn-share-note-title' }, note.title) : null,
            h('p', { className: 'dsn-share-note-content' }, note.content),
          ),
          h(
            'label',
            { className: 'dsn-share-search' },
            h(Icon, { name: 'search', size: 15 }),
            h('input', {
              ref: inputRef,
              className: 'dsn-share-search-input',
              type: 'search',
              value: query,
              onChange: event => setQuery(event.target.value),
              placeholder: t('shareSearch'),
              'aria-label': t('shareSearch'),
              autoComplete: 'off',
              spellCheck: false,
            }),
          ),
          error ? h('div', { className: 'dsn-share-error', role: 'alert' }, error) : null,
          h(
            'div',
            { className: 'dsn-share-list', role: 'list', 'aria-label': t('shareTitle') },
            visible.length === 0
              ? h(
                'div',
                { className: 'dsn-share-empty', role: 'status' },
                ((snapshot && snapshot.phase === 'pending') ||
                  (workspaceSnapshot && workspaceSnapshot.phase === 'pending')) && rows.length === 0
                  ? h('span', { className: 'dsn-spinner', 'aria-hidden': 'true' })
                  : t('shareEmpty'),
                )
              : visible.map(row => {
                  const isSending = sendingId === row.row.id
                  return h(
                    'button',
                    {
                      key: row.row.id,
                      type: 'button',
                      role: 'listitem',
                      className: 'dsn-share-target',
                      onClick: () => sendTo(row.row),
                      disabled: sendingId !== null,
                      title: `${t('share')}: ${row.title}`,
                    },
                    h(
                      'span',
                      { className: 'dsn-share-target-icon', 'aria-hidden': 'true' },
                      isSending
                        ? h('span', { className: 'dsn-spinner' })
                        : h(Icon, { name: 'chat', size: 15 }),
                    ),
                    h(
                      'span',
                      { className: 'dsn-share-target-main' },
                      h('span', { className: 'dsn-share-target-title' }, row.title),
                      h(
                        'span',
                        { className: 'dsn-share-target-meta' },
                        isSending ? t('shareSending') : row.meta || row.row.id,
                      ),
                    ),
                    h('span', { className: 'dsn-share-target-go', 'aria-hidden': 'true' }, t('share')),
                  )
                }),
          ),
          h(
            'div',
            { className: 'dsn-share-foot' },
            h(Icon, { name: 'shield', size: 13 }),
            h('span', null, t('shareFootHint')),
          ),
        ),
      )
      if (typeof document === 'undefined' || !document.body) return modal
      return ReactDOM.createPortal(modal, document.body)
    }

    function InlineNoteCard({
      note,
      category,
      t,
      busy,
      confirming,
      onPin,
      onShare,
      onEdit,
      onAskDelete,
      onCancelDelete,
      onConfirmDelete,
    }) {
      const categoryName = categoryLabel(category, t)
      const now = useNow()
      const due = dueInfo(note, t, now)
      return h(
        'article',
        {
          className: 'dsi-card',
          style: { '--dsi-accent': category.color },
          'aria-label': `${categoryName}: ${note.title || note.content.slice(0, 48)}`,
        },
        h(
          'div',
          { className: 'dsi-card-top' },
          h(
            'span',
            { className: 'dsi-tag', title: categoryName },
            h('span', { className: 'dsi-dot' }),
            h('span', { className: 'dsi-tag-label' }, categoryName),
          ),
          h(
            'div',
            { className: 'dsi-meta' },
            h(
              'span',
              { className: 'dsi-author', 'data-by': note.updatedBy },
              h(Icon, { name: note.updatedBy === 'dsh' ? 'sparkles' : 'user', size: 11 }),
              note.updatedBy === 'dsh' ? t('byDsh') : t('byUser'),
            ),
            h('span', { title: fullTime(note.updatedAt, t) }, relativeTime(note.updatedAt, t)),
          ),
        ),
        due
          ? h(
              'div',
              { className: 'dsi-due', 'data-overdue': due.overdue ? 'true' : 'false' },
              h(Icon, { name: 'clock', size: 12 }),
              h('span', null, due.text),
            )
          : null,
        note.title ? h('h4', { className: 'dsi-note-title' }, note.title) : null,
        h(
          'div',
          { className: 'dsi-content', tabIndex: 0, 'aria-label': t('contentLabel') },
          note.content,
        ),
        h(
          'div',
          { className: 'dsi-foot' },
          confirming
            ? h(
                'div',
                { className: 'dsi-confirm', role: 'alert' },
                h('span', { className: 'dsi-confirm-text' }, t('deleteConfirm')),
                h(
                  'div',
                  { className: 'dsi-confirm-btns' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsi-btn',
                      onClick: onCancelDelete,
                      disabled: busy,
                    },
                    t('cancel'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsi-btn dsi-btn-danger',
                      onClick: onConfirmDelete,
                      disabled: busy,
                    },
                    h(Icon, { name: 'trash', size: 12 }),
                    t('confirmDelete'),
                  ),
                ),
              )
            : h(
                React.Fragment,
                null,
                h(
                  'span',
                  { className: 'dsi-foot-hint' },
                  h(Icon, { name: 'shield', size: 12 }),
                  t('localOnly'),
                ),
                h(
                  'div',
                  { className: 'dsi-card-actions' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsi-btn',
                      onClick: onPin,
                      disabled: busy,
                      title: t(note.pinnedAt ? 'unpin' : 'pinTitle'),
                      'aria-label': t(note.pinnedAt ? 'unpin' : 'pinTitle'),
                      'aria-pressed': Boolean(note.pinnedAt),
                    },
                    h(Icon, { name: note.pinnedAt ? 'unpin' : 'pin', size: 13 }),
                    h('span', null, t(note.pinnedAt ? 'unpin' : 'pin')),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsi-btn',
                      onClick: onShare,
                      disabled: busy,
                      title: t('shareTitle'),
                      'aria-label': t('shareTitle'),
                    },
                    h(Icon, { name: 'send', size: 13 }),
                    h('span', null, t('share')),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsi-btn',
                      onClick: onEdit,
                      disabled: busy,
                      title: t('edit'),
                      'aria-label': t('edit'),
                    },
                    h(Icon, { name: 'edit', size: 13 }),
                    h('span', null, t('edit')),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsi-btn dsi-btn-delete',
                      onClick: onAskDelete,
                      disabled: busy,
                      title: t('delete'),
                      'aria-label': t('delete'),
                    },
                    h(Icon, { name: 'trash', size: 13 }),
                    h('span', null, t('delete')),
                  ),
                ),
              ),
        ),
      )
    }

    function StickyInlineSection({ ctx, t, sessionId, dismissOverlay }) {
      const [state, setState] = useState(null)
      const stateRef = useRef(null)
      const [status, setStatus] = useState('loading')
      const [loadError, setLoadError] = useState('')
      const [syncIssue, setSyncIssue] = useState(false)
      const [retryTick, setRetryTick] = useState(0)
      const [activeId, setActiveId] = useState(null)
      const [editor, setEditor] = useState(null)
      const [notice, setNotice] = useState(null)
      const [busy, setBusy] = useState(false)
      const [share, setShare] = useState(null)
      const [confirmDeleteId, setConfirmDeleteId] = useState(null)
      const aliveRef = useRef(true)
      const pendingRef = useRef(0)

      useEffect(() => {
        aliveRef.current = true
        return () => { aliveRef.current = false }
      }, [])

      const acceptSnapshot = useCallback(next => {
        if (
          next === null ||
          typeof next !== 'object' ||
          !Array.isArray(next.notes) ||
          !Array.isArray(next.palette)
        ) {
          return
        }
        setSyncIssue(false)
        setStatus('ready')
        setLoadError('')
        const previous = stateRef.current
        if (
          previous !== null &&
          typeof next.revision === 'number' &&
          next.revision <= previous.revision
        ) {
          return
        }
        stateRef.current = next
        setState(next)
        setActiveId(current => {
          if (current !== null && next.notes.some(note => note.id === current)) return current
          return next.notes[0]?.id ?? null
        })
      }, [])

      useEffect(() => {
        let stopped = false
        let inFlight = false
        let controller = null
        const load = async () => {
          if (stopped || inFlight) return
          inFlight = true
          controller = new AbortController()
          try {
            const next = await api('snapshot', {}, controller.signal)
            if (!stopped) acceptSnapshot(next)
          } catch (error) {
            if (stopped || error?.name === 'AbortError') return
            if (stateRef.current === null) {
              setStatus('error')
              setLoadError(errorText(error, t))
            } else {
              setSyncIssue(true)
            }
          } finally {
            inFlight = false
          }
        }
        load()
        const timer = setInterval(() => {
          if (document.visibilityState !== 'hidden') load()
        }, POLL_MS)
        const onVisibility = () => {
          if (document.visibilityState !== 'hidden') load()
        }
        const onFocus = () => load()
        document.addEventListener('visibilitychange', onVisibility)
        window.addEventListener('focus', onFocus)
        return () => {
          stopped = true
          clearInterval(timer)
          document.removeEventListener('visibilitychange', onVisibility)
          window.removeEventListener('focus', onFocus)
          try { controller?.abort() } catch { /* ignore */ }
        }
      }, [acceptSnapshot, t, retryTick])

      useEffect(() => {
        if (state === null) return
        if (activeId === null || !state.notes.some(note => note.id === activeId)) {
          setActiveId(state.notes[0]?.id ?? null)
        }
      }, [state, activeId])

      useEffect(() => {
        setConfirmDeleteId(null)
      }, [activeId])

      useEffect(() => {
        if (!notice) return undefined
        const timer = setTimeout(() => setNotice(null), 6000)
        return () => clearTimeout(timer)
      }, [notice])

      const notes = state?.notes ?? []
      const palette = state?.palette ?? []
      const paletteById = useMemo(
        () => new Map(palette.map(item => [item.id, item])),
        [palette],
      )
      const foundIndex = notes.findIndex(note => note.id === activeId)
      const activeIndex = foundIndex >= 0 ? foundIndex : 0
      const active = notes[activeIndex] || null
      const activeCategory = active ? categoryOf(active, paletteById) : null

      const step = delta => {
        if (notes.length <= 1 || editor) return
        setActiveId(notes[(activeIndex + delta + notes.length) % notes.length].id)
      }
      const goTo = index => {
        if (notes[index]) setActiveId(notes[index].id)
      }

      const openNew = () => {
        if (busy) return
        if (notes.length >= MAX_NOTES) {
          setNotice(t('errNoteLimit'))
          return
        }
        setNotice(null)
        setConfirmDeleteId(null)
        setEditor({ id: null, title: '', content: '', colorId: defaultColorId(palette), dueLocal: '' })
      }
      const openEdit = () => {
        if (!active || busy) return
        setNotice(null)
        setConfirmDeleteId(null)
        setEditor({
          id: active.id,
          title: active.title || '',
          content: active.content || '',
          colorId: active.colorId,
          dueLocal: toDateTimeLocal(active.dueAt),
        })
      }
      const cancelEditor = () => {
        if (busy) return
        setEditor(null)
        setNotice(null)
        setConfirmDeleteId(null)
      }

      const saveEditor = async () => {
        if (!editor || busy) return
        const trimmed = (editor.content || '').trim()
        if (trimmed === '') {
          setNotice(t('errEmpty'))
          return
        }
        const colorId = editor.colorId || defaultColorId(palette)
        const dueAt = fromDateTimeLocal(editor.dueLocal || '')
        if (dueAt === undefined) {
          setNotice(t('errInvalidDue'))
          return
        }
        const oldIds = new Set((stateRef.current?.notes ?? []).map(note => note.id))
        pendingRef.current += 1
        setBusy(true)
        setNotice(null)
        try {
          let next
          if (editor.id) {
            next = await api('mutate', {
              action: 'update',
              payload: {
                id: editor.id,
                title: editor.title || '',
                content: editor.content || '',
                colorId,
                dueAt,
              },
            })
          } else {
            next = await api('mutate', {
              action: 'add',
              payload: {
                title: editor.title || '',
                content: editor.content || '',
                colorId,
                dueAt,
              },
            })
          }
          if (!aliveRef.current) return
          acceptSnapshot(next)
          if (editor.id) {
            setActiveId(editor.id)
          } else {
            const created = (next.notes || []).find(note => !oldIds.has(note.id)) || (next.notes || [])[0]
            if (created) setActiveId(created.id)
          }
          setEditor(null)
        } catch (error) {
          if (aliveRef.current) setNotice(errorText(error, t))
        } finally {
          pendingRef.current = Math.max(0, pendingRef.current - 1)
          if (aliveRef.current && pendingRef.current === 0) setBusy(false)
        }
      }

      const askDelete = () => {
        if (active && !busy) setConfirmDeleteId(active.id)
      }
      const cancelDelete = () => {
        if (!busy) setConfirmDeleteId(null)
      }
      const confirmDelete = async () => {
        const id = confirmDeleteId
        if (!id || busy) return
        const before = stateRef.current?.notes ?? []
        const position = Math.max(0, before.findIndex(note => note.id === id))
        pendingRef.current += 1
        setBusy(true)
        setNotice(null)
        try {
          const next = await api('mutate', { action: 'delete', payload: { id } })
          if (!aliveRef.current) return
          acceptSnapshot(next)
          const remaining = Array.isArray(next.notes) ? next.notes : []
          setActiveId(remaining[Math.min(position, remaining.length - 1)]?.id ?? null)
          setConfirmDeleteId(null)
        } catch (error) {
          if (aliveRef.current) setNotice(errorText(error, t))
        } finally {
          pendingRef.current = Math.max(0, pendingRef.current - 1)
          if (aliveRef.current && pendingRef.current === 0) setBusy(false)
        }
      }

      const togglePin = async () => {
        if (!active || busy) return
        const id = active.id
        const pin = !active.pinnedAt
        pendingRef.current += 1
        setBusy(true)
        setNotice(null)
        try {
          const next = await api('mutate', { action: 'update', payload: { id, pin } })
          if (!aliveRef.current) return
          acceptSnapshot(next)
          setActiveId(id)
        } catch (error) {
          if (aliveRef.current) setNotice(errorText(error, t))
        } finally {
          pendingRef.current = Math.max(0, pendingRef.current - 1)
          if (aliveRef.current && pendingRef.current === 0) setBusy(false)
        }
      }

      const openShare = () => {
        if (!active || busy) return
        setNotice(null)
        setShare({ note: active, category: activeCategory })
      }
      const openSidebar = () => {
        try {
          if (ctx.sidebarRight && typeof ctx.sidebarRight.openTab === 'function') {
            ctx.sidebarRight.openTab(KIND)
          }
        } catch { /* the inline cards remain usable when the sidebar is unavailable */ }
        if (typeof dismissOverlay === 'function') {
          try { dismissOverlay() } catch { /* ignore */ }
        }
      }
      const retry = () => {
        setStatus('loading')
        setLoadError('')
        setRetryTick(value => value + 1)
      }
      const onSent = (row, id) => {
        const title = targetTitle(row, t)
        setShare(null)
        setNotice(`${t('shareSentPrefix')}${title.length > 28 ? title.slice(0, 28) + '…' : title}${t('shareSentSuffix')}`)
        if (typeof dismissOverlay === 'function') {
          try { dismissOverlay() } catch { /* ignore */ }
        }
      }
      const onKeyDown = event => {
        if (editor || busy || event.altKey || event.ctrlKey || event.metaKey) return
        const target = event.target
        const tag = target && target.tagName ? target.tagName.toLowerCase() : ''
        if (tag === 'input' || tag === 'textarea' || (target && target.isContentEditable)) return
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          step(-1)
        } else if (event.key === 'ArrowRight') {
          event.preventDefault()
          step(1)
        }
      }

      let body = null
      if (editor !== null) {
        body = h(
          'div',
          { className: 'dsi-root' },
          notice
            ? h(
                'div',
                { className: 'dsi-notice', role: 'alert' },
                h('span', { className: 'dsi-notice-text' }, notice),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsi-notice-close',
                    onClick: () => setNotice(null),
                    title: t('cancel'),
                    'aria-label': t('cancel'),
                  },
                  h(Icon, { name: 'close', size: 13 }),
                ),
              )
            : null,
          h(
            'div',
            { className: 'dsi-editor-host dsn-root' },
            h(EditorView, {
              editor,
              palette,
              paletteById,
              t,
              busy,
              onChange: patch => setEditor(previous => (previous ? { ...previous, ...patch } : previous)),
              onSubmit: saveEditor,
              onCancel: cancelEditor,
            }),
          ),
        )
      } else {
        let content = null
        if (state === null) {
          if (status === 'error') {
            content = h(
              'div',
              { className: 'dsi-status', role: 'alert' },
              h('span', { className: 'dsi-notice-text' }, loadError || t('loadFailed')),
              h(
                'button',
                { type: 'button', className: 'dsi-btn dsi-btn-accent', onClick: retry },
                h(Icon, { name: 'retry', size: 13 }),
                t('retry'),
              ),
            )
          } else {
            content = h(
              'div',
              { className: 'dsi-status', role: 'status' },
              h('span', { className: 'dsn-spinner', 'aria-hidden': 'true' }),
              h('span', null, t('inlineLoading')),
            )
          }
        } else if (notes.length === 0 || active === null) {
          content = h(
            'div',
            { className: 'dsi-empty' },
            h('span', { className: 'dsi-empty-icon' }, h(Icon, { name: 'note', size: 18 })),
            h(
              'div',
              { className: 'dsi-empty-text' },
              h('p', { className: 'dsi-empty-title' }, t('inlineEmpty')),
              h('p', { className: 'dsi-empty-hint' }, t('inlineEmptyHint')),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsi-btn dsi-btn-accent',
                onClick: openNew,
                disabled: busy,
              },
              h(Icon, { name: 'plus', size: 13 }),
              t('newNote'),
            ),
          )
        } else {
          const pageDots = notes.length > 1 && notes.length <= 12
            ? h(
                'div',
                { className: 'dsi-dots' },
                notes.map((note, index) =>
                  h('button', {
                    key: note.id,
                    type: 'button',
                    className: 'dsi-page-dot',
                    style: { '--dsi-accent': colorOf(note, paletteById) },
                    'data-active': index === activeIndex ? 'true' : 'false',
                    onClick: () => goTo(index),
                    title: t('goToNote', { number: index + 1 }),
                    'aria-label': t('goToNote', { number: index + 1 }),
                    'aria-current': index === activeIndex ? 'true' : undefined,
                  }),
                ),
              )
            : null
          content = h(
            React.Fragment,
            null,
            h(InlineNoteCard, {
              note: active,
              category: activeCategory,
              t,
              busy,
              confirming: confirmDeleteId === active.id,
              onPin: togglePin,
              onShare: openShare,
              onEdit: openEdit,
              onAskDelete: askDelete,
              onCancelDelete: cancelDelete,
              onConfirmDelete: confirmDelete,
            }),
            h(
              'div',
              { className: 'dsi-pager' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsi-nav',
                  onClick: () => step(-1),
                  disabled: notes.length <= 1,
                  title: t('prev'),
                  'aria-label': t('prev'),
                },
                h(Icon, { name: 'left', size: 15 }),
              ),
              h(
                'div',
                { className: 'dsi-mid' },
                h('span', { className: 'dsi-counter', 'aria-live': 'polite' }, `${activeIndex + 1} / ${notes.length}`),
                pageDots,
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsi-nav',
                  onClick: () => step(1),
                  disabled: notes.length <= 1,
                  title: t('next'),
                  'aria-label': t('next'),
                },
                h(Icon, { name: 'right', size: 15 }),
              ),
            ),
          )
        }

        body = h(
          'div',
          { className: 'dsi-root' },
          notice
            ? h(
                'div',
                { className: 'dsi-notice', role: 'alert' },
                h('span', { className: 'dsi-notice-text' }, notice),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsi-notice-close',
                    onClick: () => setNotice(null),
                    title: t('cancel'),
                    'aria-label': t('cancel'),
                  },
                  h(Icon, { name: 'close', size: 13 }),
                ),
              )
            : null,
          syncIssue
            ? h(
                'div',
                { className: 'dsi-status', role: 'status' },
                h('span', { className: 'dsi-spin' }, h(Icon, { name: 'retry', size: 12 })),
                h('span', null, t('syncIssue')),
              )
            : null,
          h(
            'div',
            { className: 'dsi-top' },
            h(
              'span',
              { className: 'dsi-top-title' },
              h(Icon, { name: 'note', size: 14 }),
              h(
                'span',
                { className: 'dsi-top-title-label' },
                state === null ? t('title') : localizedCount(notes.length, t),
              ),
            ),
            h(
              'div',
              { className: 'dsi-top-actions' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsi-btn',
                  onClick: openSidebar,
                  title: t('openSidebar'),
                },
                h(Icon, { name: 'external', size: 12 }),
                h('span', null, t('openSidebar')),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsi-btn dsi-btn-accent',
                  onClick: openNew,
                  disabled: busy || (state !== null && notes.length >= MAX_NOTES),
                },
                h(Icon, { name: 'plus', size: 13 }),
                t('newNote'),
              ),
            ),
          ),
          content,
        )
      }

      return h(
        React.Fragment,
        null,
        h(
          'section',
          { className: 'dsi-wrap', onKeyDown, 'aria-label': t('title') },
          body,
        ),
        share
          ? h(ShareDialog, {
              note: share.note,
              category: share.category,
              indexFile: state?.indexFile,
              ctx,
              t,
              currentSessionId: sessionId,
              onClose: () => setShare(null),
              onSent,
            })
          : null,
      )
    }

    return {
      inject: ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs', 'sessions', 'workspaces', 'uiWorkspace'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en, ja, es, fr, de, ru, pt }), 'dsh-sticky-notes: locale')
        const t = ctx.locale.bind(NS)

        ctx.effect(() => {
          const style = ensureStyle()
          return () => style.remove()
        }, 'dsh-sticky-notes: styles')

        ctx.effect(
          () =>
            ctx.sidebarRightTabs.register({
              id: ID,
              kind: KIND,
              priority: 'extension',
              keepMounted: true,
              title: () => t('title'),
              guide: [
                {
                  title: () => t('guideTitle'),
                  description: () => t('guideDescription'),
                },
              ],
            }),
          'dsh-sticky-notes: sidebar type',
        )

        ctx.slots.inject('sidebar.right.pane.tab', () =>
          ctx.slots.register(
            { name: 'sidebar.right.pane.tab', key: ID, locale: NS },
            props => h(StickyNotesPane, { ...props, ctx }),
          ),
        )

        ctx.slots.inject('conversation.session.panel.section', () =>
          ctx.slots.register(
            {
              name: 'conversation.session.panel.section',
              id: 'sticky-notes',
              order: 20,
              label: () => t('title'),
              locale: NS,
            },
            props => h(StickyInlineSection, { ...props, ctx }),
          ),
        )
      },
    }
  },
})
