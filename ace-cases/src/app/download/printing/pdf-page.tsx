import {
  Document,
  Page,
  Text,
  Image,
  Link,
  StyleSheet,
  View,
} from "@react-pdf/renderer";
import { printingPdfData } from "./inner-page";

const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontSize: 10,
    width: "80%",
    fontFamily: "Helvetica",
    color: "#000",
  },
  container: {
    border: "1px solid #ccc",
    borderRadius: 6,
    padding: 16,
  },
  logo: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 24,
  },
  green: {
    color: "#16a34a", // Tailwind green-600
  },
  grid: {
    display: "flex",
    flexDirection: "column",
    rowGap: 8,
  },
  row: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    fontWeight: "bold",
    width: "40%",
    textTransform: "capitalize",
  },
  value: {
    width: "60%",
    textTransform: "capitalize",
  },
  image: {
    width: 72,
    height: "auto",
    border: "1 solid #000",
  },
  nonCapValue: {
    width: "60%",
  },
});

export const PrintingPDFDocument = ({
  decodedData,
}: {
  decodedData: printingPdfData;
}) => (
  <Document>
    <Page size={{ width: 595.28, height: 300.94 }} style={styles.page}>
      <View style={styles.container}>
        {/* Logo */}
        <Text style={styles.logo}>
          <Text style={styles.green}>ace</Text>cases
        </Text>

        {/* Info Table */}
        <View style={styles.grid}>
          <View style={styles.row}>
            <Text style={styles.label}>Order ID</Text>
            <Text style={styles.value}>{decodedData.orderId}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Material</Text>
            <Text style={styles.value}>{decodedData.material}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Color</Text>
            <Text style={styles.value}>{decodedData.color}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Model</Text>
            <Text style={styles.value}>{decodedData.model}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Finish</Text>
            <Text style={styles.value}>{decodedData.finish}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Receiver</Text>
            <Text style={styles.value}>{decodedData.receiverName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.nonCapValue}>{decodedData.email}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Original Image</Text>
            <Link style={styles.value} src={decodedData.originalImageUrl}>
              Download
              {/* <Image style={styles.image} src={decodedData.originalImageUrl} /> */}
            </Link>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Cropped Image</Text>
            <Link style={styles.value} src={decodedData.croppedImageurl}>
              Download
              {/* <Image style={styles.image} src={decodedData.croppedImageurl} /> */}
            </Link>
          </View>
        </View>
      </View>
    </Page>
  </Document>
);
