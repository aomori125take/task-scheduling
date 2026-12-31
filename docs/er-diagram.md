```mermaid
erDiagram

    users ||--o{ tasks : "ユーザーは０個以上のタスクを持つ"
    tasks ||--o{ subtasks : "タスクは０個以上のサブタスクを持つ"
    users ||--o{ tags : "ユーザーは０個以上のタグを持つ"
    tasks ||--o{ taskTags : "タスクは複数のタスクタグを持つ"
    tags ||--o{ taskTags : "タグは複数のタスクタグを持つ"
    taskSeries |o--o{ tasks : "繰り返しは0個以上のタスクを作る"
    users ||--o{ taskSeries : "ユーザーは０個以上の繰り返しタスクを持つ"
    taskSeries ||--o{ seriesTags : "繰り返しタスクは０個以上の繰り返しタスクタグを持つ"
    activeTimers |o--|| users : "ユーザーは０、１個の実行中のタイマーを持つ"
    activeTimers |o--|| tasks : "タスクは０、１個の実行中のタイマーを持つ"

    users {
        String id PK
        String name 
        String email UK
        Boolean emailVerified
        String image
        DateTime createdAt
        DateTime updatedAt
    }

    tasks {
        String id PK
        TaskKind kind "task, event"
        String title
        String userId FK

        DateTime date "空なら保留"
        DateTime heldAt "保留にした日時"
        Int startMinute "開始時刻(分)"
        Int plannedMinutes "予定の時間(分)"
        Int actualMinutes "実際の時間(分)"

        DateTime dueDate
        Priority priority "none, low, medium, high"
        String memo

        DateTime completedAt "完了した日時、空なら未完了"
        Int carryCount "繰り越した回数"
        DateTime leftoverFrom "元の日付"

        String seriesId FK "繰り返し"

        DateTime deletedAt
        DateTime createdAt
        DateTime updatedAt
    }

    subtasks {
        String id PK
        String taskId FK
        String title
        Boolean done
        Int position
    }

    tags {
        String id PK
        String userId FK
        String name
        String color
        DateTime createdAt
    }

    taskTags {
        String tagId PK, FK
        String taskId PK, FK
        Int position
    }

    taskSeries {
        String id PK
        String userId FK

        String frequency "daily, weekly, monthly"
        Int[] weekdays "繰り返す曜日、weekly以外では空"
        Int[] monthDays "繰り返す日(1~31、末日は-1)、monthly以外では空"

        DateTime startsOn "繰り返しの始まりの日"
        DateTime endsOn "繰り返しをやめた日、空ならずっと続く"
        DateTime generatedThrough "いつまでデータを作成したか"

        TaskKind kind "task, event"
        String title

        Int startMinute "開始時刻(分)"
        Int plannedMinutes "予定の時間(分)"

        Priority priority "none, low, medium, high"
        String memo
        String[] subtaskTitles "サブタスクのタイトル一覧"

        DateTime createdAt
        DateTime updatedAt
    }

    seriesTags {
        String seriesId PK, FK
        String tagId PK, FK
        Int position
    }

    activeTimers {
        String userId PK, FK
        String taskId FK, UK
        DateTime startedAt
    }


```