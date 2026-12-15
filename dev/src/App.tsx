import { useRef, useState } from 'react'
import '@pivottabledev/js/pivottabledev.css'
import type {
  IPTDDatasetInputParams,
  PTDGroupViewType,
  IPTDMainOptionsInputParams,
  IPTDStateInputParams,
} from '@pivottabledev/js'
// Everything comes from the package entry point, which `file:..` resolves to the
// build in ../dist — run `npm run build` in the repo root after changing the wrapper.
import {
  PTDFlatFieldList,
  PTDFlatTable,
  PTDMain,
  PTDGroup,
  PTDPivotFieldList,
  PTDPivotTable,
  PTDToolbar,
  type PTDFlatTableRef,
  type PTDMainRef,
  type PTDPivotTableRef,
  type PTDToolbarRef,
} from '@pivottabledev/react'

// 48 records — enough for filters, sorting and drilldowns to visibly reshape the tables
const YEARS = [2019, 2020, 2021]
const NAMES = [
  { name: 'Liam', gender: 'male' },
  { name: 'Noah', gender: 'male' },
  { name: 'Olivia', gender: 'female' },
  { name: 'Emma', gender: 'female' },
]
const STATES = ['CA', 'NY', 'TX', 'FL']

interface NameRecord {
  State: string
  Name: string
  Gender: string
  Count: number
  Year: number
}

const data: NameRecord[] = YEARS.flatMap((year, y) =>
  NAMES.flatMap((person, n) =>
    STATES.map((state, s) => ({
      State: state,
      Name: person.name,
      Gender: person.gender,
      Count: 5000 + n * 3000 + s * 1500 + y * 900 + ((n + s + y) % 3) * 700,
      Year: year,
    }))
  )
)

const dataset: IPTDDatasetInputParams = {
  dataSource: {
    data,
    type: 'json',
  },
}

const stateMain: IPTDStateInputParams = {
  id: 'state-0',
  dataset,
  slice: {
    rows: [{ fieldName: 'Year' }, { fieldName: 'Gender' }, { fieldName: 'Name' }],
    values: [{ fieldName: 'Count', aggregation: 'sum' }],
    columns: [{ fieldName: 'State' }],
  },
}

const stateMainSimple: IPTDStateInputParams = {
  id: 'state-0',
  dataset,
  slice: {
    rows: [{ fieldName: 'Name' }],
    values: [{ fieldName: 'Count', aggregation: 'sum' }],
    columns: [{ fieldName: 'State' }],
  },
}

const stateFlat: IPTDStateInputParams = {
  id: 'state-1',
  dataset,
}

const statePivot: IPTDStateInputParams = {
  id: 'state-2',
  dataset,
  slice: {
    rows: [{ fieldName: 'Year' }, { fieldName: 'Gender' }, { fieldName: 'Name' }],
    values: [{ fieldName: 'Count', aggregation: 'sum' }],
    columns: [{ fieldName: 'State' }],
  },
}

const disabled = true

const optionsPivot: IPTDMainOptionsInputParams = {
  viewType: 'flat',
  flatTable: { totalRowPosition: 'before' },
}

export default function App() {
  // Component refs — equivalent of Angular's viewChild
  const compositeRef = useRef<PTDMainRef>(null)
  const flatRef = useRef<PTDFlatTableRef>(null)
  const pivotRef = useRef<PTDPivotTableRef>(null)
  const toolbarFlatRef = useRef<PTDToolbarRef>(null)
  const toolbarPivotRef = useRef<PTDToolbarRef>(null)

  const [currentStateMain, setCurrentStateMain] =
    useState<IPTDStateInputParams>(stateMain)

  // API call helpers — the refs are filled once the components are mounted
  function getCellFlat() {
    const cell = flatRef.current!.getCell(0, 0)
    alert(`Value of the first cell: ${cell.value}`)
  }

  function getCellPivot() {
    const cell = pivotRef.current!.getCell(0, 0)
    alert(`Value of the first cell: ${cell.value}`)
  }

  function setViewType(type: PTDGroupViewType) {
    compositeRef.current!.setViewType(type)
  }

  return (
    <main>
      <h1>React PivotTableDev Showcase</h1>

      <h2 id="main">PivotTableDev</h2>
      <ptd-button size="sm" onClick={() => compositeRef.current!.openFieldList()}>
        Open Field List
      </ptd-button>
      <ptd-button size="sm" onClick={() => setViewType('flat')}>
        Flat view
      </ptd-button>
      <ptd-button size="sm" onClick={() => setViewType('pivot')}>
        Pivot view
      </ptd-button>
      <ptd-button size="sm" onClick={() => setCurrentStateMain(stateMainSimple)}>
        Change state
      </ptd-button>

      <PTDMain
        ref={compositeRef}
        state={currentStateMain}
        options={optionsPivot}
      />

      <h2 id="flat">Flat</h2>
      <ptd-button size="sm" onClick={() => toolbarFlatRef.current!.openFieldList()}>
        Open field list
      </ptd-button>
      <ptd-button size="sm" onClick={getCellFlat}>
        Get 1st cell
      </ptd-button>

      <PTDToolbar ref={toolbarFlatRef} state={stateFlat} />
      <PTDFlatTable ref={flatRef} state={stateFlat} />
      <PTDFlatFieldList state={stateFlat} />

      <h2 id="pivot">Pivot</h2>
      <ptd-button size="sm" onClick={() => toolbarPivotRef.current!.openFieldList()}>
        Open field list
      </ptd-button>
      <ptd-button size="sm" onClick={getCellPivot}>
        Get 1st cell
      </ptd-button>

      <PTDToolbar ref={toolbarPivotRef} state={statePivot} />
      <PTDPivotTable ref={pivotRef} state={statePivot} />
      <PTDPivotFieldList state={statePivot} />

      <h2 id="toolkit">Toolkit elements use example</h2>
      <ptd-button size="sm" disabled={disabled}>
        Custom Button
      </ptd-button>
      <fm-selectable-list data-provider="1,2,3" />

      <h2 id="group">PTDGroup Example</h2>
      <PTDGroup state={stateFlat}>
        <PTDToolbar />
        <PTDFlatTable />
        <PTDFlatFieldList />
      </PTDGroup>
    </main>
  )
}
